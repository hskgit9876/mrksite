# Brief for GPT: finish the Concept A redesign (round 2)

Goal: design **every page and state of the store** in one pass, so the whole site can be built from it. Matt reviews on his phone and doesn't want back and forth, so please cover everything below in this round.

Before you start, read:
- `RULES.md` (price, wording and accessibility rules; they're firm)
- `content/` (the current wording for each page; use it as written)
- your own `concept-a/` files (keep that look)

## What's already done (keep, only adjust where noted)
Home · aisle page · product page (cheaper on its own) · product page (cheaper only in 3+) · cart drawer · cart page · search results · How we compare · quick view.

Adjust in those:
- **Home hero:** keep it clean. Matt wants to see the lawyer's line done two ways, both in **small, light text** (not large):
  - **Option 1** (`index.html`): one short line under the "Shop deals" button, inside the hero.
  - **Option 2** (`index-option2.html`): the hero exactly as now; the line sits just below the hero, in the 3-item tracker strip or as a thin line above "Shop by aisle".
  Wording for both: see `content/home.md` (Hero).
- **Price blocks:** use the current savings pattern from `claude-site/` (each price has its own saving, named per store; no "lowest" tags). See `claude-site/screenshots/product-390.webp`.
- **How we compare:** use the wording in `content/how-we-compare.md` word for word (it was reviewed by Matt's lawyer). Design around it.
- **Cart page and cart drawer:** add a green **Check out** button, an empty-cart state, and a remove option for each line.

## Pages and pieces still to design

### 1. Header and search
- **Search suggestions as you type:** a dropdown under the search box with up to 6 products (photo, name, price) and a "See all results" link. Keyboard friendly (arrow keys, Enter, Escape).
- **Phone menu** ("More"): Shop all, Today's best prices, all 7 aisles, FAQ, Contact, How we compare.
- **Account** icon or link (Sign in / My orders).

### 2. Full footer (on every page)
Everything listed under "Footer" in `content/home.md`: email sign-up, the Shop / Help / The Markdown link columns, the trademark line, and the bottom row with all the policy links. Terms and policies matter here, so every one needs to be there and easy to find.

### 3. FAQ page
- Wording: `content/faq.md` (8 topics, 39 questions).
- **Keep the search box** at the top: "Try: coupon, returns, Walmart". As the shopper types, the list filters to matching questions instantly. Matt likes this.
- Topic buttons that jump to each section, click-to-open questions, and a "Still have questions?" box linking to Contact at the end.

### 4. Shipping page and Returns page
Same style as the FAQ, including the search box. Wording: `content/shipping.md` and `content/returns.md`. Each links to its full policy.

### 5. Contact page
Form and wording in `content/home.md` (Contact page). Include a "message sent" confirmation state.

### 6. About page
Layout and wording in `content/about.md`.

### 7. Policy pages
One template for the long legal pages: Privacy policy, Terms of service, Refund policy, Shipping policy, Contact information, Legal notice. Plus "Your privacy choices" (`content/your-privacy-choices.md`). Easy-to-read type, a title, a "last updated" line and headings. Use any placeholder legal text; the real policies get filled in later.

### 8. Product page: missing pieces
- **Pack-size picker** (for example Single / 2-Pack / 3-Pack). Choosing one changes the price, the 3+ price, the savings and the Big Guys rows.
- **Photo gallery:** main photo plus extra cards ("What you get", "Features"), with thumbnails on desktop and swipe on phone.
- **"About this item"** description section under the main area.
- Small lines: "Item # 69193" and "Best by Mar 2027" (best-by shows only when the date is within 12 months).
- **Trust row:** Free shipping · Ships from New York · 30-day returns (links to Returns) · "Have a question? Ask us" (links to Contact).
- **"Add 2 more" carousel** of related products with arrows (green circles, yellow on hover).
- **Sold-out state:** Add to cart replaced by "Sold out".

### 9. Aisle and collection states
- "Today's best prices" collection (items cheaper on their own) and "Shop all" (85 items) pages.
- Empty state when a filter matches nothing.
- "Load more" or pages when an aisle has many items.

### 10. Search states
- No results: a friendly message plus popular aisles.

### 11. Checkout, order status and accounts (Shopify's own pages)
Shopify's checkout can't be redesigned, only branded. Please give:
- A **branding spec**: logo, colours (background, buttons, accent, errors), fonts, corner rounding, and an optional header image.
- **Mockups of the standard Shopify checkout** with that branding, phone and desktop: contact, delivery, payment, and the order summary with the "3+ items · 10% off" discount line.
- The same branding on the **order status / thank-you page** and the **sign-in and order history** pages.

### 12. Other pages
- **404 page** with search and a few aisles.
- **Cookie consent banner** in the site's style (choices: Accept, Decline, Manage).

## How to deliver
- Same format as before, in `concept-a/`: one HTML file per page, the shared `store.css` and `store.js`, real products from `catalog.js`.
- Keep the noindex tag in every page (see `RULES.md`).
- Screenshots of every page and state at 390px and 1440px in `concept-a/screenshots/`, listed in the README table.
- One dated line per change in `concept-a/CHANGES.md`.
- Where a page needs words that aren't in `content/`, write short placeholder text and mark it with `data-copy="draft"`. Claude writes the final wording.
- Background stays white.
