# The Markdown: rules for anyone working on this repo

Read this before every change. It applies to GPT (design, `concept-a/`) and Claude (code and copy, `claude-site/`).

## Who does what
- **GPT owns design** in `concept-a/`: layout, colours, fonts, spacing, artwork, new page designs.
- **Claude owns code and copy** in `claude-site/`: all wording, price and savings logic, real products and prices, accessibility, and later the Shopify theme.
- Don't edit the other's folder. Design ideas for wording go in your notes; Claude writes the final words.
- After each push, add one dated line to your folder's `CHANGES.md` saying what changed.
- Current page wording lives in `content/`. Use it as written.

## Every preview page
- Keep these two lines in the `<head>` of every preview HTML page:
  ```html
  <!-- Preview copy only: keeps Google from indexing this mockup. Do NOT copy this tag into the Shopify theme. -->
  <meta name="robots" content="noindex, nofollow">
  ```
- Leave the tag out when the design moves into Shopify (it would hide the real store from Google).
- Pull before you push.

## Prices and comparisons
- **No strikethrough prices anywhere.** The one exception: the cart may strike our own price to show the 3+ items 10% discount.
- **No check marks** next to Amazon or Walmart prices, and no "lowest" tags.
- Show **both Amazon and Walmart** wherever both have a price, each with its own "checked Dec 17 · 8:30am" date and time.
- Each price shows its own saving, named per store: "You save $0.05 vs Walmart / and $0.54 vs Amazon". Same price at both: "vs Amazon and Walmart".
- A price shows a saving only when it is below every Big Guys price shown. Otherwise no saving line, and no "Walmart is lower" line on cards.
- Items that only win in a 3+ order keep this line on the product page: "On its own, this item isn't cheaper than Walmart today. Add 2 more items and it drops to $8.01."
- Items that aren't cheaper even in a 3+ order are not shown.
- Comparisons are for the identical item and pack, the Buy Box price, before shipping.

## Words
- Call Amazon and Walmart "the Big Guys" in headlines and general copy. Name the store only next to its price.
- Never claim every item always beats the Big Guys.
- Price checks run throughout the day. Never say "every morning", "daily" or "before you wake up". Comparisons show the date **and time**.
- The home hero must carry the lawyer's line: "Nearly every item on the site is priced below the Big Guys, either on its own or in any order of 3 or more items. Each product page tells you which."
- The footer must carry the trademark line: "Amazon and Walmart are trademarks of their respective owners. The Markdown is not affiliated with or endorsed by either of them."
- Never mention Haskel Trading.
- Never say "opened items accepted" or anything like it.
- No made-up "was" prices, reviews, ratings or stats.

## Look and feel
- Mobile first. Most shoppers are on phones.
- Background stays white for now (background options are undecided: `claude-site/options/backgrounds.html`).
- Animations quick (under 0.3s) and off when reduced motion is on.
- Buttons and links at least 44px tall. Text contrast at least 4.5:1. Alt text on every product image. One H1 per page.
- Aisles: Shave & deodorant, Health & medicine, Skin, lip & makeup, Bath, body & hair, Oral care, Home & office, Toys & games.
