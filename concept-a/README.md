# The Markdown · Concept A

Open [the storefront](index.html) with a static web server. No build or external dependencies are required. The storefront runs on sample cart data and never submits an order. This is a design prototype for Shopify, with no checkout.

## Screen guide

| View | HTML | Phone · 390 px | Desktop · 1440 px |
| --- | --- | --- | --- |
| Home | [index.html](index.html) | [Phone](screenshots/index-390.webp) | [Desktop](screenshots/index-1440.webp) |
| Collection | [collection.html](collection.html) | [Phone](screenshots/collection-390.webp) | [Desktop](screenshots/collection-1440.webp) |
| Cheaper on its own | [product.html](product.html) | [Phone](screenshots/product-390.webp) | [Desktop](screenshots/product-1440.webp) |
| Cheaper with three | [product-three.html](product-three.html) | [Phone](screenshots/product-three-390.webp) | [Desktop](screenshots/product-three-1440.webp) |
| Cart drawer | [cart-drawer.html](cart-drawer.html) | [Phone](screenshots/cart-drawer-390.webp) | [Desktop](screenshots/cart-drawer-1440.webp) |
| Cart | [cart.html](cart.html) | [Phone](screenshots/cart-390.webp) | [Desktop](screenshots/cart-1440.webp) |
| Search | [search.html](search.html) | [Phone](screenshots/search-390.webp) | [Desktop](screenshots/search-1440.webp) |
| How we compare | [how-we-compare.html](how-we-compare.html) | [Phone](screenshots/how-we-compare-390.webp) | [Desktop](screenshots/how-we-compare-1440.webp) |
| Quick view | [quick-view.html](quick-view.html) | [Phone](screenshots/quick-view-390.webp) | [Desktop](screenshots/quick-view-1440.webp) |

The dedicated cart previews start with three items when opened with an empty basket. In the shopping flow the cart reflects the shopper’s selections, including an empty cart. To review the initial states again use a fresh browser profile. The search preview opens with “lip”. The eye icon opens a quick view. The round plus adds a product.

## Design reference

| Role | Value |
| --- | --- |
| Page and card | #FFFFFF |
| Body, yellow button text | #092D1D |
| Primary buttons, tracker circles | #004326 |
| Hero | #003F24 with #17603C shading |
| Offer and action | #FFDC00 |
| Savings and progress | #E3F7EC |
| Product stage and summary | #F3FAF5 |
| Secondary text | #486354 |
| Rules and control outlines | #D3E0D8 and #809588 |
| Keyboard outline | #1763A4 |
| Health aisle | #F1DDFF |
| Typeface | DM Sans variable, local WOFF2, weights 400–1000. See OFL.txt |
| Wordmark | 25–40 px, 960 |
| Hero | 10.4vw on phones up to 58 px, 7.35vw on desktop up to 106 px, 960 |
| Shop deals | 17 px phone, up to 28 px desktop, 740, natural spacing |
| Page and section titles | 32–46 px and 26–37 px, 840, tracking −0.022 em |
| Product titles | Cards 14/17 px, 620. Detail 28–46 px, 840 |
| Prices | Card 22/29 px, 630. Yellow offer 20/23 px, 710. Detail 36/28 px. Tabular lining figures with zero tracking |
| Body and supporting type | 16 px body, 11–13 px time labels, 13–18 px navigation and comparison labels |
| Corners | Savings 9 px, offer 10 px, tracker 14 px, cards 14/18 px, summary and popup 22 px, stage 24 px, pill buttons 40 px, circular controls 50% |
| Layout | Centered content up to 1312 px, 92% phone and 91% desktop. Four columns above 1050 px, three on tablets and two through 760 px |
| Spacing | 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 32, 36 and 60 px. Grid gaps 10 px phone and 12–22 px desktop. Card padding 10/14/18 px |
| Interaction | Minimum 44 px buttons. 160 ms colour and 180 ms transform transitions. Reduced motion removes both |

## Data and implementation

- **catalog.js** contains 32 store listings with source URLs, pack descriptions, prices in cents and retailer check times in Eastern time. The December 17, 2026 snapshot was read from The Markdown product pages. Some checks predate the snapshot. These are store-reported checks, not an independent retailer feed. Oral-B Glide picks and Palmolive Ultra Oxy had no listed comparison.
- **store.js** renders the shared header, product cards, dialogs, comparison logic, search, sorting, filters and local cart. Single-item savings use the lowest available comparison. The yellow estimate is 90% of the item price rounded to cents. Cart discount is 10% of the whole subtotal rounded once.
- **store.css** contains the shared visual rules. The original Concept A board in images/board.png supplies the decorative hero and six aisle illustrations through CSS cropping. The actual offers use separate store product photos under images/. Product names, sizes and prices on cards are authoritative for the prototype.
- **screenshots/** contains full-page WebP captures. Dialogs use the visible viewport at 390 × 844 and 1440 × 1080.

