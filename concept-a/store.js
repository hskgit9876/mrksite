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
if (page==='404' && location.hostname==='hskgit9876.github.io') document.querySelector('head').insertAdjacentHTML('afterbegin','<base href="/mrksite/concept-a/">');
for (const pack of variants) {
  const source = catalog.find(item => item.id === pack.parent);
  pack.features = source.features;
  pack.description = source.description;
}
const find = id => [...catalog,...variants].find(item => item.id === Number(id));
const money = cents => '$' + (cents / 100).toFixed(2);
const trio = item => Math.round(item.price * 9 / 10);
const best = item => [...item.checks].sort((a, b) => a.price - b.price)[0];
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const $ = selector => document.querySelector(selector);
const panel = $('dialog');
const main = $('main');
const shop = 'index.html';
const storageKey = 'markdown-round2';
const cartExample = {2: 1, 83: 1, 3: 1};
let cart = {};
try { cart = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch {}
Object.keys(cart).forEach(id => { if (!find(id)) delete cart[id]; });
if (params.has('empty')) cart = {};
if (['cart','cart-drawer','checkout','order-status','orders'].includes(page) && !params.has('empty') && !params.has('basket') && !Object.keys(cart).length) {
  cart = {...cartExample};
}
if (page==='cart' && params.has('two')) cart = {2:1,83:1};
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
const photo = item => `<img src="images/${item.parent ?? item.id}.webp" alt="${escapeText(item.name)}">`;
const url = item => (best(item)?.price < item.price && trio(item) < best(item).price
  ? 'product-three.html' : 'product.html') + '?id=' + item.id;
const aisleLinks = aisles.map((name,i) => `<a href="collection.html?aisle=${i}">${name}</a>`).join('');

$('header').innerHTML = `
  <div class="promo">Free shipping on every order <span>•</span> Buy any 3 items, save 10%</div>
  <div class="wrap bar">
    <a class="logo" href="${shop}">The Markdown</a>
    <form autocomplete="off" action="search.html" role="search">
      <button aria-label="Search">${icon('search')}</button>
      <input type="search" name="q" aria-label="Find a product or brand" placeholder="Find a product or brand"
        value="${escapeText(params.get('q') ?? (page==='search' ? 'lip' : ''))}">
    <div id="suggestions" hidden></div></form>
    <a class="how" href="how-we-compare.html">How we compare</a>
    <a class="account" aria-label="Sign in" href="sign-in.html"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M3 22a9 9 0 0 1 18 0Z"/></svg></a><button class="bag" data-action="bag" aria-label="Open cart">${icon('bag')}<span id="count"></span></button>
  </div>
  <nav class="wrap" aria-label="Aisles">${aisleLinks}<button class="more" data-action="aisles">More ↓</button></nav>`;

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
  <h2>${title}</h2><a href="shop-all.html">Shop all →</a></div>
  <div class="grid">${ids.map(find).map(card).join('')}</div></section>`;

const qualifier = "Most items cost less than at the Big Guys, on their own or in a 3+ order. Each product page shows which.";
const steps = [
  "We pull their prices. Straight from the Big Guys, for the exact same pack we sell.",
  "We beat them. Our price lands below the lowest Big Guys price we found, on its own or in a 3+ item order.",
  "We post the time. Every comparison shows the date and time we checked, so you know it's current.",
  "We tell you. If an item only wins in a 3+ order, its page says so. No comparison where we can't win, and no made-up \"was\" prices."
];
const story = "<h2>Why we started The Markdown</h2>\n<p>Shopping around for the best price on everyday brands takes time. You check one site, then another, then wonder if the price changed since this morning.</p>\n<p>We do that work for you. We sell name-brand personal care, health and household basics, and throughout the day we check what Amazon and Walmart charge for the same items, in the same counts, that we carry. Most of what we sell comes in below them on its own, and nearly all of the rest does when your order has 3 or more items. Each product page shows the comparison, with the date and time we checked.</p>\n<p>No made-up \"was\" prices and no memberships. Every order ships free from our warehouse in New York, and a real person answers every message.</p>\n<p><a href=\"how-we-compare.html\">How we compare</a> · <a href=\"contact.html\">Contact us</a></p>";
const tiles = () => `  <section class="wrap aisles"><h2>Shop by aisle</h2>
    <div class="circles">${[2,3,4,0,1,5,6].map((i,j) => `
      <a href="collection.html?aisle=${i}">
        <div class="round" style="--offset:${([149,330,511,692,0,873,1055][j]-75)/1386*100}%">
        ${i===1 ? photo(find(29)) : ''}</div>${aisles[i]}</a>`).join('')}</div>
  </section>
`;

const crumbs = label => `<div class="crumbs"><a href="${shop}">Home</a> / ${label}</div>`;
function browse() {
  const search = page === 'search';
  const query = (params.get('q') ?? 'lip').trim();
  const aisle = page==='collection' ? (params.get('aisle') ?? '2') : 'all';
  const title = search ? (query ? 'Results for “'+escapeText(query)+'”' : 'All products')
    : page==='best-prices' ? "Today's best prices" : aisles[aisle] || 'Shop all';
  const items = catalog.filter(item => search
    ? query.toLowerCase().split(/\s+/).every(word => item.name.toLowerCase().includes(word))
    : page==='best-prices' ? item.price < best(item)?.price : !aisles[aisle] || item.aisle === Number(aisle));
  main.innerHTML = `<section class="wrap listing">
    ${crumbs(search ? 'Search' : 'Shop by aisle')}
    <div class="row"><h1>${title}</h1>${track}</div>
    <div class="tools"><div class="filters">
      ${['All','Cheaper on its own','Cheaper only with 3+','Under $15'].map((name,i) =>
        `<button data-filter="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
      <select aria-label="Sort products"><option>Featured</option><option>Price low to high</option>
      <option>Price high to low</option><option>Biggest savings</option></select></div>
    <p id="total" aria-live="polite"></p><div class="grid"></div><button id="load" class="button green">Load more</button></section>`;
  let filter = 0, limit = params.has('more') ? 16 : 8;
  $('#load').onclick=()=>{limit+=8;render()};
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
    $('.grid').innerHTML = shown.slice(0,limit).map(card).join('') || emptyResults(search && !items.length);
    $('#load').hidden = shown.length<=limit;
  }
  $('select').onchange = render;
  document.querySelectorAll('[data-filter]').forEach(button => button.onclick = () => {
    $('[aria-pressed=true]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    filter = Number(button.dataset.filter); limit=8;
    render();
  });
  render();
  if(params.has('filter'))document.querySelectorAll('[data-filter]')[Number(params.get('filter'))]?.click();
}

function basket(drawer=false) {
  const entries = Object.entries(cart);
  if(!entries.length)return emptyBasket(drawer);
  const sum = entries.reduce((total,[id,n]) => total + find(id).price*n,0);
  const off = count() >= 3 ? Math.round(sum/10) : 0;
  const lines = entries.map(([id,n]) => {
    const item = find(id);
    return `<div class="line">${photo(item)}<div><a href="${url(item)}">${item.name}</a>
      <div class="stepper"><button data-action="minus" data-id="${id}" aria-label="Decrease quantity">−</button>
      ${n}<button data-action="more" data-id="${id}" aria-label="Increase quantity">+</button></div></div>
      <div class="remove"><strong>${money(n*item.price)}</strong><button data-action="remove" data-id="${id}">Remove</button></div></div>`;
  }).join('');
  const heading = drawer ? 'h2' : 'h1';
  return `<div class="basket"><${heading}>Your cart (${count()})</${heading}>
    ${tracker()}<div class="contents"><div>${lines || '<p>Your cart is empty.</p>'}</div>
    <aside><h2>Order summary</h2>
    <p>Subtotal <span>${money(sum)}</span></p>
    ${off ? `<p class="win">3+ items · 10% off <span>−${money(off)}</span></p>` : ''}
    <p>Shipping <span>Free</span></p>
    <p class="total">Total before tax <span>${money(sum-off)}</span></p>
    ${drawer ? `<a class="button ghost" href="${cartLink}">View cart →</a>` : ''}
    <a class="button green" href="checkout.html?basket=current">Check out</a><a class="button yellow" href="shop-all.html">Continue shopping</a>
    </aside></div></div>`;
}
function sync() {
  if ($('#count')) $('#count').textContent = count();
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

const draft = 'data-copy="draft"';
const policyLinks = [
  ['privacy-policy','Privacy policy'],['terms-of-service','Terms of service'],
  ['refund-policy','Refund policy'],['shipping-policy','Shipping policy'],
  ['contact-information','Contact information'],['legal-notice','Legal notice'],
  ['your-privacy-choices','Your privacy choices']
];
const links = list => list.map(([key,label])=>`<a href="${key}.html">${label}</a>`).join('');
const bestLink = `<a href="best-prices.html">Today's best prices</a>`;
const helpLinks = links([['faq','FAQ'],['contact','Contact'],['shipping','Shipping'],['returns','Returns'],['search?q=','Search']]).replace('search?q=.html','search.html?q=');
const mark = 'Amazon and Walmart are trademarks of their respective owners. The Markdown is not affiliated with or endorsed by either of them.';
$('footer').innerHTML = `<div class="wrap">
  <div class="signup">
    <div><h2>Stick around. We check all day.</h2><p>New items and price drops, by email.</p></div>
    <form id="emailForm"><input required aria-label="Email" placeholder="Email" type="email"><button class="button green">Sign up</button></form>
  </div>
  <div class="footnav">
    <div><a class="logo" href="index.html">The Markdown</a>
      <div class="accounts">${links([['sign-in','Sign in'],['orders','My orders']])}</div></div>
    <div><h3>Shop</h3>${bestLink}${aisleLinks}</div>
    <div><h3>Help</h3>${helpLinks}</div>
    <div><h3>The Markdown</h3>${links([['about','About'],['how-we-compare','How we compare'],policyLinks[1],policyLinks[0]])}</div>
  </div>
  <small>${mark}</small>
  <div class="policies"><small>© 2026 The Markdown</small>${links(policyLinks)}</div>
</div>`;
$('#emailForm').onsubmit = event=>{
  event.preventDefault();
  event.currentTarget.outerHTML = `<p role="status" ${draft}>Thanks for signing up.</p>`;
};
function home(){
  const inside = page !== 'index-option2';
  main.innerHTML = `<section class="banner"><div class="scene">
    <div class="copy"><h1>Big brands.<br><em>Smaller bills.</em></h1>
      <p>Compare prices with the Big Guys.</p>
      <a class="button yellow" href="#deals">Shop deals <span>→</span></a>
      ${inside ? `<small>${qualifier}</small>` : ''}</div>
    <div class="art" role="img" aria-label="Coppertone, e.l.f. and Nivea on a yellow stand"></div>
  </div></section>
  ${inside?'':`<small class="wrap below">${qualifier}</small>`}
  ${tiles()}<div class="wrap" id="deals">${track}</div>
  ${section('Top deals',[8,1,3,83,2,13,21,40])}
  <section class="wrap explainer"><h2>How it works</h2><div class="grid">
  ${steps.map((s,i)=>`<div><b>${i+1}</b><h3>${s.slice(0,s.indexOf('.')+1)}</h3><p>${s.slice(s.indexOf('.')+1)}</p></div>`).join('')}</div>
  <a class="method" href="how-we-compare.html">How we compare →</a></section>`;
}
function menu(){
  openPanel(false,`<div class="menu"><h2>Shop by aisle</h2><a href="shop-all.html">Shop all</a>${bestLink}${aisleLinks}
    <div class="mini">${links([['faq','FAQ'],['contact','Contact'],['how-we-compare','How we compare'],['orders','My orders']])}</div></div>`);
  panel.setAttribute('aria-label','Shop by aisle');
}
function emptyResults(noResults){
  return `<div class="empty"><h2 ${draft}>${noResults ? 'No results found' : 'No matching items'}</h2>
    ${noResults ? tiles() : '<button class="button green" data-copy="draft" data-action="reset">Clear filters</button>'}</div>`;
}
function emptyBasket(drawer){
  const tag = drawer?'h2':'h1';
  return `<div class="empty">${icon('bag')}<${tag}>Your cart is empty.</${tag}>
    <a class="button yellow" href="shop-all.html">Continue shopping</a></div>`;
}

// The input keeps focus as arrow keys move the active suggestion.
const input = $('header input');
const suggestions = $('#suggestions');
input.setAttribute('role','combobox');
input.setAttribute('aria-controls','suggestions');
input.setAttribute('aria-autocomplete','list');
suggestions.setAttribute('role','listbox');
let active = -1;
function dismiss(){
  suggestions.hidden = true;
  input.setAttribute('aria-expanded','false');
  input.removeAttribute('aria-activedescendant');
  active = -1;
}
function suggest(){
  dismiss();
  const q = input.value.trim().toLowerCase();
  if(!q) return;
  const hits = catalog.filter(item => q.split(/\s+/).every(w=>item.name.toLowerCase().includes(w))).slice(0,6);
  suggestions.innerHTML = hits.map((item,i)=>`<a id="suggest-${i}" role="option" href="${url(item)}">${photo(item)}<span>${escapeText(item.name)}</span><b>${money(item.price)}</b></a>`).join('')+
    `<a role="option" id="suggest-all" href="search.html?q=${encodeURIComponent(input.value)}">See all results →</a>`;
  suggestions.hidden = false;
  input.setAttribute('aria-expanded','true');
}
dismiss();
input.oninput = suggest;
input.onkeydown = event=>{
  if(event.key==='Escape'){ event.preventDefault(); dismiss(); return; }
  if(event.key==='Enter' && active>=0){
    event.preventDefault(); suggestions.children[active].click(); return;
  }
  if(!['ArrowDown','ArrowUp'].includes(event.key)) return;
  event.preventDefault();
  if(suggestions.hidden) suggest();
  if(suggestions.hidden) return;
  const options = [...suggestions.children];
  active = event.key==='ArrowDown' ? (active+1)%options.length : (active<1?options.length:active)-1;
  options.forEach((a,i)=>a.setAttribute('aria-selected',i===active));
  input.setAttribute('aria-activedescendant',options[active].id);
  options[active].scrollIntoView({block:'nearest'});
};
document.addEventListener('focusin',e=>{if(!input.form?.contains(e.target))dismiss()});

function helpSearch(){
  const lookup = $('#lookup');
  const groups = [...document.querySelectorAll('.questions section[id]')];
  lookup.oninput = ()=>{
    const value=lookup.value.toLowerCase().trim();
    let n=0;
    groups.forEach(group=>{
      group.querySelectorAll('details').forEach(row=>{
        row.hidden = !row.textContent.toLowerCase().includes(value);
        if(!row.hidden) n++;
      });
      group.hidden = !group.querySelector('details:not([hidden])');
      $(`.jump a[href="#${group.id}"]`).hidden = group.hidden;
    });
    $('#matches').innerHTML = value ? `<span ${draft}>${n} results</span>` : '';
  };
  if(params.has('filter')){ lookup.value=params.get('filter');lookup.oninput(); }
  if(params.has('open'))$('details:not([hidden])').open=true;
}
function about(){
  main.innerHTML = `<div class="wrap"><div class="aboutHero">
    <div><h1>Why pay more for the same everyday essentials?</h1><p>We check the prices. You get the savings.</p></div>
    <div class="art" role="img" aria-label="Coppertone, e.l.f. and Nivea on a yellow stand"></div>
    </div><div class="promises">${['Price checked','No memberships','Free shipping'].map((t,i)=>`<div>${icon(['search','close','bag'][i])}${t}</div>`).join('')}</div>
    <article class="story">${story}</article></div>${tiles().replace('Shop by aisle','Shop the aisles')}
    <div class="center"><a class="button yellow" href="shop-all.html">Shop all products</a></div>`;
}
const field = (name,type='text',required=true)=>`<label>${name}<input type="${type}" ${required?'required':''}></label>`;
function contact(sent=false){
  main.innerHTML = `<div class="wrap contact"><div><h1>Contact</h1><a class="method" href="faq.html">Most answers are on our FAQ.</a></div>
    ${sent ? `<section role="status" class="confirm"><h2 ${draft}>Message sent</h2><a class="button yellow" href="index.html">Home</a></section>` :
    `<form id="contact">${field('Name')}${field('Email','email')}${field('Phone (optional)','tel',false)}
    <label>What's this about?<select>${['Order question','Product question','Price question','Wholesale inquiry','Other'].map(o=>`<option>${o}</option>`).join('')}</select></label>
    <label>Message<textarea rows="6" required></textarea></label><button class="button green">Send</button></form>`}</div>`;
  if(!sent)$('#contact').onsubmit=e=>{e.preventDefault();contact(true);scrollTo(0,0)};
}
function gallery(item){
  const labels=['Photo','What you get','Features'];
  const features=item.features.length?item.features:[item.name];
  return `<div class="gallery"><div class="slides" tabindex="0" aria-label="Product gallery">
    <div class="studio">${photo(item)}</div>
    <div class="infoSlide"><h2>What you get</h2>${photo(item)}<p>${escapeText(item.name)}</p></div>
    <div class="infoSlide"><h2>Features</h2><ul>${features.map(t=>`<li>${escapeText(t)}</li>`).join('')}</ul></div>
    </div><div class="thumbs">${labels.map((label,i)=>`<button data-slide="${i}" aria-label="${label}" aria-pressed="${i===0}">${i?label:photo(item)}</button>`).join('')}</div></div>`;
}
function detail(item,quick=false){
  const tag=quick?'h2':'h1';
  const sold=page==='product-sold-out' && !quick;
  const packs=[find(item.parent??item.id),...variants.filter(v=>v.parent===(item.parent??item.id))];
  const previewMeta = item.id===2 && !quick;
  const previewDate = new Date(2026,11,18);
  const monthsToExpiry=(2027-previewDate.getFullYear())*12+2-previewDate.getMonth();
  return `<div class="detail">${quick?`<div class="studio">${photo(item)}</div>`:gallery(item)}
    <div class="description"><a href="collection.html?aisle=${item.aisle}">${aisles[item.aisle]}</a>
      <${tag}>${escapeText(item.name)}</${tag}>
      ${previewMeta?`<small ${draft}>Item # 69193 ${monthsToExpiry>=0&&monthsToExpiry<=12?' · Best by Mar 2027':''}</small>`:''}
      ${!quick && packs.length>1?`<div class="packs">${packs.map(p=>`<button data-pack="${p.id}" aria-pressed="${p.id===item.id}">${p.pack}</button>`).join('')}</div>`:''}
      ${pricing(item)}${comparison(item)}${basketNote(item)}
      <a class="method" href="how-we-compare.html">How we compare →</a>
      ${sold?'<button class="button green" disabled>Sold out</button>':`<button class="button green" data-action="add" data-id="${item.id}">Add to cart ${icon('plus')}</button>`}
      ${quick?`<a class="method" href="${url(item)}">View product details →</a>`:track}
    </div></div>`;
}
function product(id){
  const item=find(id) || find(page==='product-three'?83:2);
  const related=catalog.filter(p=>p.id!==(item.parent??item.id)).sort((a,b)=>(b.aisle===item.aisle)-(a.aisle===item.aisle)).slice(0,8);
  main.innerHTML = `<section class="wrap">${crumbs(aisles[item.aisle])}${detail(item)}
    <div class="trust"><span>Free shipping</span><span>Ships from New York</span><a href="returns.html">30-day returns</a><a href="contact.html">Have a question? Ask us</a></div>
    <article class="descriptionText"><h2>About this item</h2><p>${escapeText(item.description)}</p></article>
    <div class="row"><h2>Add 2 more</h2><div class="arrows"><button aria-label="Previous products" data-shift="-1">←</button><button aria-label="Next products" data-shift="1">→</button></div></div>
    <div class="grid related">${related.map(card).join('')}</div></section>`;
  const slides=$('.slides');
  const thumbs=[...document.querySelectorAll('[data-slide]')];
  const showSlide=i=>{
    slides.scrollLeft=i*slides.clientWidth;
    thumbs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j));
  };
  thumbs.forEach((button,i)=>button.onclick=()=>showSlide(i));
  slides.onscroll=()=>thumbs.forEach((t,i)=>t.setAttribute('aria-pressed',i===Math.round(slides.scrollLeft/slides.clientWidth)));
  showSlide(Number(params.get('slide')||0));
  document.querySelectorAll('[data-shift]').forEach(button=>button.onclick=()=>{
    const list=$('.related');
    list.scrollBy({left:Number(button.dataset.shift)*(list.clientWidth+parseFloat(getComputedStyle(list).gap)),behavior:'instant'});
  });
  document.querySelectorAll('[data-pack]').forEach(button=>button.onclick=()=>{
    params.set('id',button.dataset.pack);
    history.replaceState(null,'','?'+params);
    product(button.dataset.pack);sync();
    $(`[data-pack="${button.dataset.pack}"]`).focus({preventScroll:true});
  });
}
// Branded Shopify previews use sample values. No credentials or payment details are submitted.
function hosted(){
  $('header').innerHTML = `<div class="wrap hostedBar"><a href="index.html" class="logo">The Markdown</a>
    <a class="bag" aria-label="View cart" href="${cartLink}">${icon('bag')}</a></div>`;
  const entries=Object.entries(cart);
  const subtotal=entries.reduce((sum,[id,n])=>sum+find(id).price*n,0);
  const discount=count()>=3?Math.round(subtotal*.1):0;
  const summary=`<div class="summary"><h2>Order summary</h2>${entries.map(([id,n])=>
    `<div class="orderItem"><div>${photo(find(id))}<b>${n}</b></div><span>${escapeText(find(id).name)}</span><span>${money(n*find(id).price)}</span></div>`).join('')}
    <p>Subtotal <span>${money(subtotal)}</span></p>
    ${discount?`<p class="win">3+ items · 10% off <span>−${money(discount)}</span></p>`:''}
    <p>Shipping <span>Free</span></p><p class="total">Total before tax <span>${money(subtotal-discount)}</span></p></div>`;
  const sample=`<small class="sample" ${draft}>Preview only · No orders or payments</small>`;
  const mock=(label,value='')=>`<label>${label}<input readonly value="${value}" placeholder="${label}"></label>`;
  const order='Order #1001';
  if(page==='sign-in'){
    main.innerHTML=`<section class="login" ${draft}><h1>Sign in</h1>${sample}
      ${mock('Email','shopper@example.com')}<a class="button green" href="orders.html">Continue</a><a href="index.html">Return to store</a></section>`;
    return;
  }
  if(page==='orders'){
    main.innerHTML=`<section class="wrap history" ${draft}><h1>My orders</h1>${sample}
      <div class="row"><strong>${order}</strong><span>Dec 18, 2026</span><span class="win">Confirmed</span></div>
      ${summary}<a class="button green" href="order-status.html">View order</a></section>`;
    return;
  }
  const confirmed=page==='order-status';
  const status=`<small>${order}</small><h1>Thank you!</h1>${sample}
    <div class="group"><h2>Order confirmed</h2><p>We'll email you when your order ships.</p>
    <div class="timeline"><b>Confirmed</b><span>Shipped</span><span>Delivered</span></div></div>
    <h2>Order details</h2><div class="group"><h3>Contact</h3><p>shopper@example.com</p><h3>Delivery</h3>
    <p>Standard shipping · Free</p></div><a class="button green" href="orders.html">My orders</a>`;
  const checkout=`<h1>Checkout</h1>${sample}<div class="row"><h2>Contact</h2><a href="sign-in.html">Sign in</a></div>
    ${mock('Email','shopper@example.com')}<h2>Delivery</h2>
    ${mock('Country / Region','United States')}<div class="pair">${mock('First name')}${mock('Last name')}</div>
    ${mock('Address')}${mock('Apartment, suite, etc. (optional)')}
    <div class="pair">${mock('City')}${mock('State')}</div>${mock('ZIP code')}
    <h2>Shipping method</h2><div class="group selected row">Standard shipping <b>Free</b></div>
    <h2>Payment</h2><div class="group"><h3>Credit card</h3>
    ${mock('Card number','•••• •••• •••• 0000')}<div class="pair">${mock('Expiration date')}${mock('Security code')}</div>
    ${mock('Name on card')}</div>`;
  main.innerHTML=`<section class="hosted wrap" ${draft}><div>${confirmed?status:checkout}</div>${summary}
    ${confirmed?'':`<a href="order-status.html" class="button green">Pay now · Preview</a>`}</section>`;
}
function cookies(manage=false){
  $('#consent')?.remove();
  if(manage){
    openPanel(false,`<div class="privacy" ${draft}><h2>Your privacy choices</h2>
      <label><input type="checkbox" checked disabled> Essential</label>
      <label><input type="checkbox" id="optional"> Analytics</label>
      <label><input type="checkbox" id="marketing"> Advertising</label>
      <button class="button green" data-action="save">Save choices</button></div>`);
    panel.setAttribute('aria-label','Your privacy choices');
    return;
  }
  document.body.insertAdjacentHTML('beforeend',`<section id="consent" ${draft}>
    <div><h2>Cookie preferences</h2><p>Choose how we use optional cookies.</p></div>
    <button data-action="manage">Manage</button><button class="button ghost" data-action="decline">Decline</button>
    <button class="button green" data-action="accept">Accept</button></section>`);
}
document.addEventListener('click',event=>{
  if(!input.form?.contains(event.target))dismiss();
  if(event.target===panel){
    const rect=panel.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)panel.close();
  }
  const button=event.target.closest('[data-action]');
  if(!button)return;
  const {action,id}=button.dataset;
  if(action==='close')return panel.close();
  if(action==='aisles')return menu();
  if(action==='reset')return $('[data-filter="0"]').click();
  if(action==='quick')return openPanel(false,detail(find(id),true));
  if(action==='manage')return cookies(true);
  if(['decline','accept','save'].includes(action)){
    const allowed=action==='save'?[$('#optional').checked,$('#marketing').checked]:[action==='accept',action==='accept'];
    try{localStorage.setItem('preview-consent',JSON.stringify(allowed))}catch{}
    $('#consent')?.remove();panel.close();return;
  }
  if(['add','more','minus','remove'].includes(action)){
    cart[id]=(cart[id]||0)+(action==='minus'?-1:1);
    if(action==='remove'||cart[id]<=0)delete cart[id];
    sync();
  }
  try{localStorage.setItem(storageKey,JSON.stringify(cart))}catch{}
  if(action==='bag'||action==='add'||panel.open)openPanel(true,basket(true));
});
const state=params.get('state');
if(['collection','shop-all','best-prices','search'].includes(page))browse();
else if(page.startsWith('product'))product(params.get('id') || (page==='product-three'?83:2));
else if(page==='how-we-compare')$('#example').innerHTML=card(find(83));
else if(['shipping','faq','returns'].includes(page))helpSearch();
else if(page==='about')about();
else if(page==='contact')contact(state==='sent');
else if(['checkout','order-status','orders','sign-in'].includes(page))hosted();
else if(page==='404')main.innerHTML=`<div class="wrap empty"><h1 ${draft}>404 · Page not found</h1>
  <form action="search.html"><input name="q" type="search" placeholder="Find a product or brand" aria-label="Search"><button aria-label="Search">${icon('search')}</button></form></div>${tiles()}`;
else if(['index','index-option2','quick-view','cart-drawer'].includes(page))home();
sync();
if(page==='cart-drawer'){
  try{localStorage.setItem(storageKey,JSON.stringify(cart))}catch{}
  openPanel(true,basket(true));
}
if(page==='quick-view')openPanel(false,detail(find(2),true));
if(params.has('next') && $('.related')) $('[data-shift="1"]').click();
if(params.has('signup')) $('#emailForm').outerHTML = '<p role="status" data-copy="draft">Thanks for signing up.</p>';
if(state==='menu')menu();
if(state==='suggest'){input.value='lip';input.focus();suggest()}
if(state==='cookies'||state==='manage')cookies(state==='manage');
