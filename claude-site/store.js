const aisles = [
  'Shave & deodorant', 'Health & medicine', 'Skin, lip & makeup',
  'Bath, body & hair', 'Oral care', 'Home & office', 'Toys & games'
];
// The live site takes an item down when it isn't cheaper than the Big Guys even in a 3+ order.
for (let i = catalog.length - 1; i >= 0; i--) {
  const low = [...catalog[i].checks].sort((a, b) => a.price - b.price)[0];
  if (low && Math.round(catalog[i].price * 9 / 10) >= low.price) catalog.splice(i, 1);
}
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const find = id => catalog.find(item => item.id === Number(id));
const money = cents => '$' + (cents / 100).toFixed(2);
const trio = item => Math.round(item.price * 9 / 10);
const best = item => [...item.checks].sort((a, b) => a.price - b.price)[0];
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const $ = selector => document.querySelector(selector);
const panel = $('dialog');
const main = $('main');
const shop = 'index.html';
const storageKey = 'markdown-claude-site-v1';
const cartExample = {2: 1, 83: 1, 3: 1};
let cart = {};
try { cart = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch {}
Object.keys(cart).forEach(id => { if (!find(id)) delete cart[id]; });
if (['cart','cart-drawer'].includes(page) && !params.has('basket') && !Object.keys(cart).length) {
  cart = {...cartExample};
}
const count = () => Object.values(cart).reduce((sum, n) => sum + n, 0);
const cartLink = 'cart.html?basket=current';
const names = {
  bag: '<path d="M4 7h16l1 15H3zM8 9V5a4 4 0 0 1 8 0v4"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/>',
  eye: '<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M5 5l14 14M19 5L5 19"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${names[name]}</svg>`;
const photo = item => `<img src="images/${item.id}.webp" alt="${escapeText(item.name)}">`;
const url = item => (best(item)?.price < item.price && trio(item) < best(item).price
  ? 'product-three.html' : 'product.html') + '?id=' + item.id;
const aisleLinks = aisles.map((name,i) => `<a href="collection.html?aisle=${i}">${name}</a>`).join('');

$('header').innerHTML = `
  <div class="promo">Free shipping on every order <span>•</span> Buy any 3 items, save 10%</div>
  <div class="wrap bar">
    <a class="logo" href="${shop}">The Markdown</a>
    <form action="search.html" role="search">
      <button aria-label="Search">${icon('search')}</button>
      <input type="search" name="q" aria-label="Find a product or brand" placeholder="Find a product or brand"
        value="${escapeText(params.get('q') ?? (page==='search' ? 'lip' : ''))}">
    </form>
    <a class="how" href="how-we-compare.html">How we compare</a>
    <button class="bag" data-action="bag" aria-label="Open cart">${icon('bag')}<span id="count"></span></button>
  </div>
  <nav class="wrap" aria-label="Aisles">${aisleLinks}<button class="more" data-action="aisles">More ↓</button></nav>`;
$('footer').innerHTML = `<div class="wrap">
  <a class="logo" href="${shop}">The Markdown</a>
  <a href="how-we-compare.html">How we compare</a>
  <a href="collection.html?aisle=all">Shop all</a>
  <a href="${cartLink}">View cart</a>
  <small>Claude version · Design preview · December 2026 · No orders processed</small>
  <small class="legal">Amazon and Walmart are trademarks of their respective owners. The Markdown is not affiliated with or endorsed by either of them.</small></div>`;

// Compare single-item prices even when the cart reaches three items.
// Big Guys rows, cheapest first, under a plain heading. No "lowest" tags (Matt, Dec 17).
function comparison(item) {
  if (!best(item)) return '<p class="note">No matching price available.</p>';
  const rows = [...item.checks].sort((x, y) => x.price - y.price);
  return `<div class="vs-head">The Big Guys, same pack</div>
    ${rows.map(check => `<div class="retailer">
      <span>${check.store}<small>checked ${check.checked}</small></span>
      <span>${money(check.price)}</span></div>`).join('')}`;
}
// Product page line for items that only win in a 3+ order (the store's Nov 25 wording).
function basketNote(item) {
  const lowest = best(item);
  if (!lowest || item.price < lowest.price) return '';
  const tie = item.checks.filter(check => check.price === lowest.price).length > 1;
  const who = tie ? 'the Big Guys' : lowest.store;
  return `<p class="note basket-note">On its own, this item isn't cheaper than ${who} today.
    Add 2 more items and it drops to ${money(trio(item))}.</p>`;
}
// Each price carries its own saving against each Big Guys store, smallest saving first:
// "You save $0.05 vs Walmart / and $0.54 vs Amazon". A price gets a line only when it is below
// every Big Guys price shown, so we never claim a saving while another store is cheaper (Matt, Dec 17).
function savings(item, ours) {
  const checks = [...item.checks].sort((x, y) => x.price - y.price);
  if (!checks.length || checks[0].price <= ours) return '';
  const groups = [];
  checks.forEach(check => {
    const last = groups[groups.length - 1];
    if (last && last.price === check.price) last.stores.push(check.store);
    else groups.push({price: check.price, stores: [check.store]});
  });
  return groups.map((g, i) => `<span class="sv">${i ? 'and ' : 'You save '}${money(g.price - ours)} vs ${g.stores.join(' and ')}</span>`).join('');
}
function pricing(item) {
  const t = trio(item);
  const one = savings(item, item.price);
  const three = savings(item, t);
  return `<div class="tier"><span class="tier-label">Buy 1</span><span class="price">${money(item.price)}</span></div>
    ${one ? `<div class="tier-save win">${one}</div>` : ''}
    <div class="deal"><span class="tier-label">In a 3+ item order</span>
      <span class="deal-row"><strong>${money(t)}</strong> <span>each</span></span>
      ${three ? `<span class="deal-save">${three}</span>` : ''}</div>`;
}
function card(item) {
  return `<article class="card">
    <a class="picture" href="${url(item)}">${photo(item)}</a>
    <button class="quick" data-action="quick" data-id="${item.id}"
      aria-label="Quick view ${escapeText(item.name)}">${icon('eye')}</button>
    <h3><a href="${url(item)}">${item.name}</a></h3>
    <div class="buy">${pricing(item)}
      <button class="add" data-action="add" data-id="${item.id}"
        aria-label="Add ${escapeText(item.name)} to cart">${icon('plus')}</button>
    </div>${comparison(item)}
  </article>`;
}
function tracker() {
  const n = count();
  return `<div class="tracker"><div class="dots" aria-hidden="true">
    ${[1,2,3].map(i => `<span class="${n >= i ? 'filled' : ''}">${i}</span>`).join('')}
    </div><span>${n >= 3 ? '10% off your whole cart' : n === 0 ? 'Buy any 3 items, save 10%' :
      `Add ${3-n} more item${n === 1 ? 's' : ''} to save 10%`}</span></div>`;
}
const track = '<div class="progress" aria-live="polite"></div>';
const section = (title, ids) => `<section class="wrap deals"><div class="row">
  <h2>${title}</h2><a href="collection.html?aisle=all">Shop all →</a></div>
  <div class="grid">${ids.map(find).map(card).join('')}</div></section>`;
function home() {
  main.innerHTML = `<section class="banner"><div class="scene">
    <div class="copy"><h1>Big brands.<br><em>Smaller bills.</em></h1>
      <p>Compare prices with the Big Guys.</p>
      <a class="button yellow" href="#deals">Shop deals <span>→</span></a></div>
    <div class="art" role="img" aria-label="Coppertone, e.l.f. and Nivea on a yellow stand"></div>
  </div></section>
  <section class="wrap aisles"><h2>Shop by aisle</h2>
    <div class="circles">${[2,3,4,0,1,5,6].map((i,j) => `
      <a href="collection.html?aisle=${i}">
        <div class="round" style="--offset:${([149,330,511,692,0,873,1055][j]-75)/1386*100}%">
        ${i===1 ? photo(find(29)) : ''}</div>${aisles[i]}</a>`).join('')}</div>
  </section>
  <div class="wrap" id="deals">${track}</div>
  ${section('Top deals',[8,1,3,83,2,13,21,40])}`;
}
const crumbs = label => `<div class="crumbs"><a href="${shop}">Home</a> / ${label}</div>`;
function browse() {
  const search = page === 'search';
  const query = (params.get('q') ?? 'lip').trim();
  const aisle = params.get('aisle') ?? '2';
  const title = search ? (query ? 'Results for “'+escapeText(query)+'”' : 'All products')
    : aisles[aisle] || 'All products';
  const items = catalog.filter(item => search
    ? query.toLowerCase().split(/\s+/).every(word => item.name.toLowerCase().includes(word))
    : !aisles[aisle] || item.aisle === Number(aisle));
  main.innerHTML = `<section class="wrap listing">
    ${crumbs(search ? 'Search' : 'Shop by aisle')}
    <div class="row"><h1>${title}</h1>${track}</div>
    <div class="tools"><div class="filters">
      ${['All','Cheaper on its own','Cheaper only with 3+','Under $15'].map((name,i) =>
        `<button data-filter="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
      <select aria-label="Sort products"><option>Featured</option><option>Price low to high</option>
      <option>Price high to low</option><option>Biggest savings</option></select></div>
    <p id="total" aria-live="polite"></p><div class="grid"></div></section>`;
  let filter = 0;
  function render() {
    const shown = items.filter(item => {
      const rival = best(item)?.price;
      return [true,item.price < rival,item.price >= rival && trio(item) < rival,item.price < 1500][filter];
    });
    const saving = item => (best(item)?.price ?? item.price) - item.price;
    const sort = [null,(a,b)=>a.price-b.price,(a,b)=>b.price-a.price,
      (a,b)=>saving(b)-saving(a)][$('select').selectedIndex];
    if (sort) shown.sort(sort);
    $('#total').textContent = shown.length + (shown.length===1 ? ' item' : ' items');
    $('.grid').innerHTML = shown.map(card).join('') ||
      '<p>No matches. Try another filter or <a href="collection.html?aisle=all">shop all products</a>.</p>';
  }
  $('select').onchange = render;
  document.querySelectorAll('[data-filter]').forEach(button => button.onclick = () => {
    $('[aria-pressed=true]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    filter = Number(button.dataset.filter);
    render();
  });
  render();
}
function detail(item, quick=false) {
  const tag = quick ? 'h2' : 'h1';
  return `<div class="detail"><div class="studio">${photo(item)}</div>
    <div class="description"><a href="collection.html?aisle=${item.aisle}">${aisles[item.aisle]}</a>
      <${tag}>${item.name}</${tag}>
      ${pricing(item)}${comparison(item)}${basketNote(item)}
      <a class="method" href="how-we-compare.html">How we compare →</a>
      <button class="button green" data-action="add" data-id="${item.id}">Add to cart ${icon('plus')}</button>
      ${quick ? `<a class="method" href="${url(item)}">View product details →</a>` : track}
    </div></div>`;
}
function product() {
  const item = find(params.get('id')) || find(page === 'product' ? 2 : 83);
  main.innerHTML = `<section class="wrap">${crumbs(aisles[item.aisle])}${detail(item)}</section>
    ${section('More to explore',[3,8,21,13,40].filter(id=>id!==item.id).slice(0,4))}`;
}
function about() {
  main.innerHTML = `<section class="wrap">${crumbs('How we compare')}
    <div class="about"><div><h1>How we compare</h1>
    <p>See how our price stacks up against the Big Guys, one pack at a time.</p>
    <h2>Match the pack</h2><p>We compare the same product, size and pack count before tax and shipping.
    If we don’t have a matching price, we leave it out.</p>
    <h2>Check the time</h2><p>Each price has its own check time in Eastern time.
    This preview uses December 2026 store data. Prices can change after a check.</p>
    <h2>Start with the lower price</h2><p>We show savings only when our single-item price beats the lowest
    listed price. If the Big Guys cost less, we show the difference.</p>
    <h2>Mix any three</h2><p>Three or more items take 10% off your whole cart. Multipacks count as
    one item. We round the discount once on the subtotal, so individual estimates may differ by a cent.</p>
    <a class="button yellow" href="collection.html?aisle=all">Shop deals →</a></div>
    <aside><h2>See the numbers</h2>${card(find(83))}</aside></div></section>`;
}
function basket(drawer=false) {
  const entries = Object.entries(cart);
  const sum = entries.reduce((total,[id,n]) => total + find(id).price*n,0);
  const off = count() >= 3 ? Math.round(sum/10) : 0;
  const lines = entries.map(([id,n]) => {
    const item = find(id);
    return `<div class="line">${photo(item)}<div><a href="${url(item)}">${item.name}</a>
      <div class="stepper"><button data-action="minus" data-id="${id}" aria-label="Decrease quantity">−</button>
      ${n}<button data-action="more" data-id="${id}" aria-label="Increase quantity">+</button></div></div>
      <strong>${money(n*item.price)}</strong></div>`;
  }).join('');
  const heading = drawer ? 'h2' : 'h1';
  return `<div class="basket"><${heading}>Your cart (${count()})</${heading}>
    ${tracker()}<div class="contents"><div>${lines || '<p>Your cart is empty.</p>'}</div>
    <aside><h2>Order summary</h2>
    <p>Subtotal <span>${money(sum)}</span></p>
    ${off ? `<p class="win">3+ items · 10% off <span>−${money(off)}</span></p>` : ''}
    <p>Shipping <span>Free</span></p>
    <p class="total">Total before tax <span>${money(sum-off)}</span></p>
    ${drawer ? `<a class="button green" href="${cartLink}">View cart →</a>` : ''}
    <a class="button yellow" href="collection.html?aisle=all">Continue shopping</a>
    </aside></div></div>`;
}
function sync() {
  $('#count').textContent = count();
  document.querySelectorAll('.progress').forEach(el => el.innerHTML = tracker());
  if (page === 'cart') main.innerHTML = `<section class="wrap">${basket()}</section>`;
}
function openPanel(drawer, html) {
  panel.className = drawer ? 'drawer' : 'popup';
  panel.setAttribute('aria-label',drawer ? 'Your cart' : 'Quick view');
  panel.innerHTML = `<button class="close" data-action="close" aria-label="Close">${icon('close')}</button>${html}`;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
document.addEventListener('click', event => {
  if (event.target === panel) {
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  }
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const {action,id} = button.dataset;
  if (action === 'aisles') {
    openPanel(false,'<div class="menu"><h2>Shop by aisle</h2>'+aisleLinks+'<a href="collection.html?aisle=all">Shop all</a><a href="how-we-compare.html">How we compare</a></div>');
    panel.setAttribute('aria-label','Shop by aisle');
    return;
  }
  if (action === 'close') return panel.close();
  if (action === 'quick') return openPanel(false,detail(find(id),true));
  if (['add','more','minus'].includes(action)) {
    cart[id] = (cart[id] || 0) + (action === 'minus' ? -1 : 1);
    if (!cart[id]) delete cart[id];
    sync();
  }
  try { localStorage.setItem(storageKey,JSON.stringify(cart)); } catch {}
  if (action === 'bag' || action === 'add' || panel.open) openPanel(true,basket(true));
});
if (page === 'collection' || page === 'search') browse();
else if (page === 'product' || page === 'product-three') product();
else if (page === 'how-we-compare') about();
else if (page !== 'cart') home();
sync();
if (page === 'cart-drawer') {
  try { localStorage.setItem(storageKey,JSON.stringify(cart)); } catch {}
  openPanel(true,basket(true));
}
if (page === 'quick-view') openPanel(false,detail(find(2),true));
