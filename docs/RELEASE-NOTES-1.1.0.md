# Release notes: Cairnfield 1.1.0

Version 1.0.0 was submitted and rejected during the initial design review on 2026-11-17, so it was never published. 1.1.0 is the redesign submitted in response. Version compatibility: no merchant has 1.0.0 installed from the Theme Store, so there is nothing to migrate. The 1.1.0 changes to settings (the new `paper` color preset, the `layout_character` and `show_compare` settings, `spec_metafields`, a payment icons setting in the footer, a cart note setting) all have defaults, and no setting was renamed.

## Design
- New **paper** color preset: warm paper surfaces, olive header bar and buttons, serif display type, square corners. Cairnfield uses it.
- Two layout characters: **ledger** (Cairnfield) and **gallery** (Daylight) now change structure, not only color.
- Editorial hero with a feature strip, directional scrims and a header-safe top scrim.
- Photo category tiles with a fallback to collection and product images.
- A **gear ledger** section: a ruled, numbered list of products with detail and price columns. The same treatment is the list view on collection pages in the ledger layout.
- Rebuilt cart page (ledger summary, order note), cart drawer, search results (products, pages and articles), 404, password and gift card pages.
- One heading scale (h1 to h6 visibly different) and shared rich text rules.

## Merchant features
- **Specifications** from your own metafields, shown on cards, the product page and a 3-product **Compare** dialog. Nothing is invented: rows appear only when you have entered data.
- **Terrain compatibility**: optional 1 to 5 ratings from `specs.terrain_<name>` metafields.
- **Buying guide** block: best for, less ideal for, pairs with, in the box.
- The product page purchase column is now a set of **reorderable blocks**, including a Custom Liquid block. Quantity rules (minimum, maximum, increment) are honored.
- Sale badges are computed from the real compare-at price.
- Footer payment icons, a powered-by link, and the account component visible in the mobile header.

## Removed
- The pre-order campaign page and product template, and the back-in-stock email form: both depended on an app to work.
- Tag-driven "20% off", "10% off" and "Limited offer" badges, which could state things the price did not show.
- The demo-only navigation section.

## Fixes
- Price filter on the search page kept the wrong form action and dropped the search term.
- Search results rendered only products even when pages and articles matched.
- Hero text was dimmed by a shared image filter.
- Header tagline contrast over a bright hero image.

## Known limits (see `docs/REDESIGN-QA-RESULTS.md`)
- Mobile performance averages 63 on a simulated slow phone; most of the cost is Shopify's own modules for the required account component.
- Not yet tested: Edge, Samsung Internet, real Safari, in-app webviews, real devices, a manual screen reader pass, the real theme editor, app blocks, Markets and currency switching, gift card rendering.
