# Competitor research and differentiation

Two evidence levels, stated separately so one is not mistaken for the other.

1. **Listing pages (16 themes), read 2026-12-18.** Feature lists and marketing copy from themes.shopify.com. Facts about what a theme claims, not how it behaves.
2. **Live demo storefronts (20 themes), captured 2026-12-18.** Real pages opened in a browser: home on desktop (1440px) and mobile (390px), plus the first collection and product page on desktop. **Reviewed: the 20 desktop home pages, 18 usable desktop product pages and 19 desktop collection pages. The mobile captures were taken but not reviewed**, so nothing below is claimed about mobile. Two product captures were not product pages (Broadcast returned a 404 page, Studio returned a gift card page), leaving 18 usable product pages. Screenshots are in `~/cairnfield-work/redesign/competitors/` (not committed: third-party imagery). Contact sheets: `sheet-home.png`, `sheet-product.png`. Themes captured: Broadcast, Colorblock, Craft, Crave, Dawn, Enterprise, Expanse, Horizon, Impulse, Origin, Prestige, Publisher, Refresh, Ride, Sense, Spotlight, Studio, Taste, Trade, Warehouse. Mix, Athens and Symmetry could not be reached (no public demo link found).

No competitor code or assets were inspected or copied. Looking at screenshots is not a substitute for a user study; "distinct enough" is Shopify's decision, not ours.

## What the live storefronts have in common (observed)
- **Hero:** a full-width image with overlaid or adjacent text is the default on most home pages (Dawn, Horizon, Impulse, Broadcast, Ride, Sense, Refresh, Warehouse, Enterprise). Others use a centered statement over a framed image (Craft, Studio, Publisher, Colorblock) or a product grid immediately (Spotlight).
- **Product display (home pages):** products appear as grids of image cards where a home page shows products at all (Spotlight, Expanse, Horizon, Trade, Warehouse, Impulse). No home page showed a ruled or tabular list as the way to browse. **Collection pages (19 reviewed):** all use card grids; Colorblock, Expanse and Warehouse add a filter sidebar and Dawn, Sense, Craft, Trade a filter bar. None defaults to a ruled list. Our collection page with its filter sidebar and grid is conventional by this standard; the ledger list view is the optional difference.
- **Product detail (18 usable pages):** most put information in free-text description, accordions or tabs (Trade, Craft, Dawn, Origin, Impulse). Warehouse and Enterprise show a few key-value rows (brand, SKU, stock, price) and Expanse shows an icon list. None showed merchant-defined technical specification rows tied to filters, cards and comparison, or a compatibility rating. That is an observation about 18 pages, not about each theme's full feature set.
- **Chrome:** a white, black or brand-colored bar with a centered or left logo. No tinted chrome band tied to a paper-like page ground.

## Where Cairnfield is conventional (said plainly)
- The hero is a full-bleed photo with left-aligned text. That composition is close to several demos above. The only hero-level differences are the left-weighted scrim, the three-item feature strip and the serif display face. These are styling decisions of the kind Shopify calls cosmetic, so the hero does not carry the differentiation.
- Photo-over-caption category tiles are also a common pattern.

## Where it differs structurally
| Element | What a shopper sees | Observed in the 20 demos? |
|---|---|---|
| Gear ledger | A ruled, numbered table of products with a detail column and price, on the home page and as the list view on collection pages | Not on any home or collection page reviewed (20 and 19) |
| Spec ledger on card, product and Compare | Label, dotted leader, value rows, taken only from merchant metafields or real product facts, reused on the card, the product page and a 3-product Compare dialog | Key-value rows exist on Warehouse and Enterprise (brand, SKU, stock); no merchant-defined spec ledger reused on cards and a compare dialog was seen |
| Terrain compatibility | Five-step ratings per terrain from merchant metafields (`specs.terrain_*`), hidden when absent | No |
| Illustrative-data flag | `specs.data_status` renders an "Illustrative" tag so demo values cannot read as claims | Not applicable elsewhere |
| Purchase column as blocks | Vendor, title, price, key specs, options, quantity, buy buttons, shipping note, description, Custom Liquid are separate, reorderable blocks | Common requirement, not a differentiator |
| Two layout characters | `ledger` and `gallery` change structure (media ratio, rules, card anatomy, sticky buy box), not only colors | Presets in other themes are mostly color and type variations |
| Paper preset | Olive chrome band, paper ground, serif display, square corners | Distinct palette, but palette alone is a cosmetic difference |

Honest summary: the differentiation that survives the "cosmetic changes don't count" test is the ledger/specification/compatibility system and the ruled list layouts. The hero, tiles and palette are tasteful but conventional. Whether that clears Shopify's uniqueness bar is unknown.

## Gaps in the market this targets (from both evidence levels)
1. Structured, comparable technical data for outdoor gear (specs, terrain fit) instead of prose in accordions.
2. A browse mode that favors comparison (ruled list) over image-led cards.
3. Honest demo data: a visible flag separating illustrative values from claims.
4. Arabic and RTL treated as first-class (reviewers of Refresh and Sense report hard-coded English and weak RTL).

## Listing-page notes (summary of the 16-theme read)
Themes read: Dawn, Horizon, Ride, Expanse, Impulse, Prestige, Enterprise, Sense, Craft, Mix, Refresh, Trade, Athens, Warehouse, Symmetry, Broadcast. Prices run from free (Shopify) to $500 (Impulse); Cairnfield's listing price is $420. Review positivity ranges from 32% (Trade) to 100% (Athens, Mix; both on small samples). Their pages describe mostly feature flags (mega menu, swatches, quick buy, hotspots, lookbooks) and almost no layout or mobile behavior, which is why the live captures above were needed.
