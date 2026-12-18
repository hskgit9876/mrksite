/* The Markdown, Concept A storefront behaviour (Claude, Dec 18 2026).
   Pages are rendered by Liquid; this adds: cart drawer and quick add (Shopify Ajax Cart API),
   quick view, search suggestions, the aisle menu, the 3-item tracker, aisle filters and sort,
   FAQ-style page search, product gallery, pack sizes and the related-items arrows. */
(() => {
  const root = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const panel = $('#MkdDialog');
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (cents) => '$' + (cents / 100).toFixed(2);
  const icons = {
    bag: '<path d="M4 7h16l1 15H3zM8 9V5a4 4 0 0 1 8 0v4"/>',
    close: '<path d="M5 5l14 14M19 5L5 19"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[n]}</svg>`;
  const json = { 'Content-Type': 'application/json', Accept: 'application/json' };
  let lastFocus = null;

  /* ---------- tracker + count ---------- */
  const trackerHtml = (n) => `<div class="tracker"><div class="dots" aria-hidden="true">${[1, 2, 3]
    .map((i) => `<span${n >= i ? ' class="filled"' : ''}>${i}</span>`).join('')}</div><span>${
    n >= 3 ? '10% off your whole cart' : n === 0 ? 'Buy any 3 items, save 10%' : `Add ${3 - n} more item${3 - n === 1 ? '' : 's'} to save 10%`}</span></div>`;
  function paint(cart) {
    $$('#count').forEach((el) => { el.textContent = cart.item_count; });
    $$('.progress').forEach((el) => { el.innerHTML = trackerHtml(cart.item_count); });
  }
  const getCart = () => fetch(root + 'cart.js', { headers: { Accept: 'application/json' } }).then((r) => r.json());

  /* ---------- dialog ---------- */
  function openPanel(kind, html, label) {
    if (!panel) return;
    if (!panel.open) lastFocus = document.activeElement;
    panel.className = kind;
    panel.setAttribute('aria-label', label);
    panel.innerHTML = `<button type="button" class="close" data-action="close" aria-label="Close">${icon('close')}</button>${html}`;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
  }
  panel && panel.addEventListener('close', () => { if (lastFocus && lastFocus.focus) lastFocus.focus(); });

  /* ---------- cart drawer ---------- */
  function basket(cart) {
    if (!cart.item_count) {
      return `<div class="empty">${icon('bag')}<h2>Your cart is empty.</h2><a class="button yellow" href="${root}collections/all">Continue shopping</a></div>`;
    }
    const lines = cart.items.map((item, i) => {
      const img = item.image ? `<img src="${esc(item.image)}${item.image.includes('?') ? '&' : '?'}width=200" alt="" loading="lazy">` : '<span></span>';
      const variant = item.variant_title && !/default title/i.test(item.variant_title) ? `<small>${esc(item.variant_title)}</small>` : '';
      return `<div class="line">${img}<div><a href="${esc(item.url)}">${esc(item.product_title)}</a>${variant}
        <div class="stepper"><button type="button" data-action="qty" data-line="${i + 1}" data-q="${item.quantity - 1}" aria-label="Decrease quantity of ${esc(item.product_title)}">−</button>
        ${item.quantity}<button type="button" data-action="qty" data-line="${i + 1}" data-q="${item.quantity + 1}" aria-label="Increase quantity of ${esc(item.product_title)}">+</button></div></div>
        <div class="remove"><strong>${money(item.original_line_price)}</strong><button type="button" data-action="qty" data-line="${i + 1}" data-q="0">Remove<span class="visually-hidden"> ${esc(item.product_title)}</span></button></div></div>`;
    }).join('');
    const off = cart.total_discount || 0;
    return `<div class="basket"><h2>Your cart (${cart.item_count})</h2><div class="progress" aria-live="polite">${trackerHtml(cart.item_count)}</div>
      <div class="contents"><div>${lines}</div><aside><h2>Order summary</h2>
      <p>Subtotal <span>${money(cart.original_total_price)}</span></p>
      ${off > 0 ? `<p class="win">3+ items · 10% off <span>−${money(off)}</span></p>` : ''}
      <p>Shipping <span>Free</span></p>
      <p class="total">Total before tax <span>${money(cart.total_price)}</span></p>
      <a class="button ghost" href="${root}cart">View cart →</a>
      <a class="button green" href="${root}checkout">Check out</a>
      <button type="button" class="button yellow" data-action="close">Continue shopping</button>
      </aside></div></div>`;
  }
  async function openDrawer(cart) {
    cart = cart || await getCart();
    paint(cart);
    openPanel('drawer', basket(cart), 'Your cart');
  }
  async function add(id, button) {
    if (button) button.disabled = true;
    try {
      const r = await fetch(root + 'cart/add.js', { method: 'POST', headers: json, body: JSON.stringify({ items: [{ id: Number(id), quantity: 1 }] }) });
      if (!r.ok) {
        const e = await r.json().catch(() => ({}));
        openPanel('popup', `<p role="alert" class="note">${esc(e.description || 'Sorry, we couldn’t add that item.')}</p>`, 'Notice');
        return;
      }
      await openDrawer();
    } finally { if (button) button.disabled = false; }
  }
  async function changeLine(line, q) {
    const r = await fetch(root + 'cart/change.js', { method: 'POST', headers: json, body: JSON.stringify({ line: Number(line), quantity: Math.max(0, Number(q)) }) });
    const cart = await r.json();
    if (document.body.dataset.template === 'cart' && !(panel && panel.open)) { location.reload(); return; }
    await openDrawer(cart);
  }

  /* ---------- quick view (product section rendered by Shopify) ---------- */
  async function quickView(url) {
    try {
      const r = await fetch(url + (url.includes('?') ? '&' : '?') + 'section_id=main');
      const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
      const detail = doc.querySelector('.detail');
      if (!detail) { location.href = url; return; }
      const h1 = detail.querySelector('h1');
      if (h1) { const h2 = doc.createElement('h2'); h2.innerHTML = h1.innerHTML; h1.replaceWith(h2); }
      openPanel('popup', detail.outerHTML, 'Quick view');
      initProduct(panel);
    } catch (e) { location.href = url; }
  }

  /* ---------- aisle menu ---------- */
  function menu() {
    const links = $$('header nav a').map((a) => `<a href="${esc(a.getAttribute('href'))}">${esc(a.textContent)}</a>`).join('');
    openPanel('popup', `<div class="menu"><h2>Shop by aisle</h2><a href="${root}collections/todays-prices">Today’s best prices</a>${links}
      <div class="mini"><a href="${root}pages/faq">FAQ</a><a href="${root}pages/contact">Contact</a><a href="${root}pages/how-we-compare">How we compare</a><a href="${root}account">My orders</a></div></div>`, 'Shop by aisle');
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', (event) => {
    if (panel && event.target === panel) {
      const r = panel.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close();
      return;
    }
    const b = event.target.closest('[data-action]');
    if (!b) return;
    const a = b.dataset.action;
    if (a === 'close') { event.preventDefault(); panel.close(); }
    else if (a === 'add') { event.preventDefault(); add(b.dataset.id, b); }
    else if (a === 'bag') { event.preventDefault(); openDrawer(); }
    else if (a === 'quick') { event.preventDefault(); quickView(b.dataset.url); }
    else if (a === 'qty') { event.preventDefault(); changeLine(b.dataset.line, b.dataset.q); }
    else if (a === 'aisles') { event.preventDefault(); menu(); }
    else if (a === 'reset') { const all = $('[data-filter="0"]', b.closest('[data-listing]') || document); if (all) all.click(); }
  });
  document.addEventListener('submit', (event) => {
    const form = event.target.closest('form.add-form');
    if (!form) return;
    event.preventDefault();
    add(form.querySelector('[name="id"]').value, form.querySelector('[type="submit"]'));
  });

  /* ---------- product: gallery, packs, related arrows ---------- */
  function initProduct(scope) {
    const slides = $('.slides', scope);
    const thumbs = $$('[data-slide]', scope);
    const show = (i) => {
      if (!slides) return;
      slides.scrollTo({ left: i * slides.clientWidth, behavior: 'instant' });
      thumbs.forEach((t, j) => t.setAttribute('aria-pressed', String(i === j)));
    };
    thumbs.forEach((t, i) => t.addEventListener('click', () => show(i)));
    slides && slides.addEventListener('scroll', () => {
      const i = Math.round(slides.scrollLeft / slides.clientWidth);
      thumbs.forEach((t, j) => t.setAttribute('aria-pressed', String(i === j)));
    }, { passive: true });
    $$('[data-pack]', scope).forEach((button) => button.addEventListener('click', () => {
      const id = button.dataset.pack;
      $$('[data-pack]', scope).forEach((x) => x.setAttribute('aria-pressed', String(x === button)));
      let panelEl = null;
      $$('[data-variant]', scope).forEach((p) => { p.hidden = p.dataset.variant !== id; if (!p.hidden) panelEl = p; });
      const form = $('form.add-form', scope);
      if (form) {
        form.querySelector('[name="id"]').value = id;
        const submit = form.querySelector('[type="submit"]');
        const available = panelEl && panelEl.dataset.available === 'true';
        submit.disabled = !available;
        submit.innerHTML = available ? `Add to cart ${icon('plus')}` : 'Sold out';
      }
      const item = $('[data-itemno]', scope);
      if (item && panelEl && panelEl.dataset.item) item.textContent = item.textContent.replace(/Item # [^·]*/, panelEl.dataset.item + ' ');
      if (panelEl && panelEl.dataset.mediaId && slides) {
        const idx = $$('[data-media-id]', slides).findIndex((s) => s.dataset.mediaId === panelEl.dataset.mediaId);
        if (idx >= 0) show(idx);
      }
      if (!scope.closest || !scope.closest('dialog')) {
        const u = new URL(location.href); u.searchParams.set('variant', id); history.replaceState(null, '', u);
      }
    }));
    $$('[data-shift]', scope).forEach((button) => button.addEventListener('click', () => {
      const list = $('.related', scope);
      if (!list) return;
      list.scrollBy({ left: Number(button.dataset.shift) * (list.clientWidth + parseFloat(getComputedStyle(list).gap || 0)), behavior: 'instant' });
    }));
  }
  if ($('[data-product]')) initProduct($('[data-product]'));

  /* ---------- aisle and search grids ---------- */
  $$('[data-listing]').forEach((list) => {
    const grid = $('[data-grid]', list);
    if (!grid) return;
    const cards = $$('[data-card]', grid);
    const num = (c, k) => Number(c.dataset[k] || 0);
    const sort = $('[data-sort]', list);
    let filter = 0;
    function render() {
      const order = [...cards];
      const how = sort ? sort.selectedIndex : 0;
      if (how === 1) order.sort((a, b) => num(a, 'price') - num(b, 'price'));
      if (how === 2) order.sort((a, b) => num(b, 'price') - num(a, 'price'));
      if (how === 3) order.sort((a, b) => num(b, 'save') - num(a, 'save'));
      let shown = 0;
      order.forEach((c) => {
        const ok = [true, c.dataset.kind === 'alone', c.dataset.kind === 'three', num(c, 'price') < 1500][filter];
        c.hidden = !ok; if (ok) shown++;
        grid.appendChild(c);
      });
      const total = $('#total', list);
      if (total) total.textContent = shown + (shown === 1 ? ' item' : ' items');
      const empty = $('[data-empty]', list);
      if (empty) empty.hidden = shown > 0;
    }
    $$('[data-filter]', list).forEach((b) => b.addEventListener('click', () => {
      $$('[data-filter]', list).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      filter = Number(b.dataset.filter); render();
    }));
    sort && sort.addEventListener('change', render);
    render();
  });

  /* ---------- FAQ, Shipping, Returns: group questions under their topic and filter as you type ---------- */
  const questions = $('.questions');
  const lookup = $('#lookup');
  if (questions && lookup) {
    $$(':scope > h2[id]', questions).forEach((h2) => {
      const section = document.createElement('section');
      section.id = h2.id; h2.removeAttribute('id');
      h2.before(section);
      let next = h2;
      const move = [];
      while (next && !(next.tagName === 'H2' && next !== h2) && !(next.matches && next.matches('section, .mkd-faq-end'))) { move.push(next); next = next.nextElementSibling; }
      move.forEach((el) => section.appendChild(el));
    });
    const end = $('.mkd-faq-end', questions); if (end) end.classList.add('still');
    const groups = $$(':scope > section[id]', questions);
    lookup.addEventListener('input', () => {
      const value = lookup.value.toLowerCase().trim();
      let n = 0;
      groups.forEach((g) => {
        $$('details', g).forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(value); if (!row.hidden) n++; });
        g.hidden = !$('details:not([hidden])', g);
        const link = $(`.jump a[href="#${g.id}"]`); if (link) link.hidden = g.hidden;
      });
      $('#matches').textContent = value ? `${n} result${n === 1 ? '' : 's'}` : '';
    });
  }

  /* ---------- search suggestions ---------- */
  const input = $('header input[type="search"]');
  const box = $('#suggestions');
  if (input && box) {
    let active = -1; let timer = null; let seq = 0;
    const dismiss = () => { box.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); active = -1; };
    async function suggest() {
      const q = input.value.trim();
      if (!q) { dismiss(); return; }
      const mine = ++seq;
      const url = `${root}search/suggest.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=6&resources[options][unavailable_products]=hide`;
      const data = await fetch(url).then((r) => r.json()).catch(() => null);
      if (mine !== seq || !data) return;
      const items = (data.resources && data.resources.results && data.resources.results.products) || [];
      box.innerHTML = items.map((p, i) => `<a id="suggest-${i}" role="option" href="${esc(p.url)}">${p.image ? `<img src="${esc(p.image)}${p.image.includes('?') ? '&' : '?'}width=96" alt="" loading="lazy">` : '<span></span>'}<span>${esc(p.title)}</span><b>$${esc(Number(p.price).toFixed(2))}</b></a>`).join('')
        + `<a role="option" id="suggest-all" href="${root}search?q=${encodeURIComponent(q)}&type=product">See all results →</a>`;
      box.hidden = false; input.setAttribute('aria-expanded', 'true'); active = -1;
    }
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(suggest, 120); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); dismiss(); return; }
      if (e.key === 'Enter' && active >= 0) { e.preventDefault(); box.children[active].click(); return; }
      if (!['ArrowDown', 'ArrowUp'].includes(e.key) || box.hidden) return;
      e.preventDefault();
      const options = [...box.children];
      active = e.key === 'ArrowDown' ? (active + 1) % options.length : (active < 1 ? options.length : active) - 1;
      options.forEach((o, i) => o.setAttribute('aria-selected', String(i === active)));
      input.setAttribute('aria-activedescendant', options[active].id);
    });
    document.addEventListener('focusin', (e) => { if (!input.form.contains(e.target)) dismiss(); });
    document.addEventListener('click', (e) => { if (!input.form.contains(e.target)) dismiss(); });
  }
})();
