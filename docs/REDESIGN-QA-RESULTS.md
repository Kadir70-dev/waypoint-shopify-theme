# Redesign QA results (actual runs)

## 2026-12-23 candidate status

Theme source: `f9e875ef5c0031911329b54395077ef344d2106b`. The subsequent regression-test correction changes no shipping files. The local official Theme Check inspected 208 files with zero offenses. JSON validation passed for 149 files and schemas. The Shopify CLI package passed ZIP integrity and preset validation (252 files, 6,492,862 bytes, SHA-256 `3974e4d75b5d897ef3d11ad7cf609aa25cb184a5d295f83f57cebe94afc194bc`).

The preceding QA session reported 48 smoke passes, 16/16 feature checks per store, zero axe violations, and successful Arabic RTL rendering. Cross-browser testing reported one Shopify telemetry CORS error. These browser results were reported by that session and were not rerun in this workspace.

### Latest Lighthouse results reported by the QA session

The session marked these runs valid after checking the authenticated page. Only results received so far are included. Background CPU contention was observed, especially during the Cairnfield desktop home and collection runs. Repeat those pages on a quieter machine before treating their scores as stable.

| Store | Page | Mobile performance / accessibility | Desktop performance / accessibility |
|---|---|---|---|
| Cairnfield | Home | 60 / 100 | 76 / 100 |
| Cairnfield | Collection | 69 / 100 | 69 / 100 |
| Cairnfield | Product | 57 / 100 | 96 / 100 |
| Daylight | Home | 54 / 97 | Pending |
| Daylight | Collection | Pending | Pending |
| Daylight | Product | Pending | Pending |

Cairnfield three-page averages are 62 mobile and 80.3 desktop for performance, and 100 for accessibility on both. Daylight averages remain unknown. Shopify specifies averages of at least 60 performance and 90 accessibility for both devices. These observations do not guarantee the review team's results. The owner's 90+ mobile performance target remains unmet.

Shopify's Partner Dashboard confirmed the reopened listing accepted the replacement ZIP and showed both presets as Info complete. The listing remains unsubmitted.

The listing's uniqueness description was updated to cover the gear ledger, merchant-defined specifications, terrain ratings, comparison, preset layouts and localization. The dashboard confirmed the draft was saved. Support and documentation URLs returned HTTP 200; support form delivery was not tested.

## Historical runs from 2026-12-18

Run 2026-12-18 against unpublished preview themes on the two demo stores (password-protected dev stores, so Shopify injects its own elements). Tools: Lighthouse 12.8.2 (headless Chrome, simulated throttling, default mobile profile and desktop preset), axe-core 4.x through Playwright, Playwright smoke test. Scripts live outside the repo in `~/cairnfield-work/redesign/tools`.

## Lighthouse (performance / accessibility), valid runs
Method: one headless Chrome authenticated with the storefront password through Playwright, Lighthouse 12.8.2 attached by remote-debugging port with `--disable-storage-reset`, default mobile profile (simulated slow 4G, 4x CPU) and the desktop preset. **Each run is checked against `finalDisplayedUrl` and DOM size** so an audit of Shopify's password gate (which invalidated the first attempt, see below) cannot pass as a real result. Preview themes, hero slideshow autoplay off. Date 2026-12-18.

Two complete valid runs are shown (run 1 earlier in the session, run 2 on commit 89de902 with both previews redeployed), because single runs on this setup vary by about 5 points.

| Store | Page | Mobile perf run 1 / run 2 | Mobile a11y | Desktop perf run 1 / run 2 | Desktop a11y | LCP mobile (run 2) | TBT mobile (run 2) |
|---|---|---|---|---|---|---|---|
| Cairnfield | Home | 60 / 56 | 97 | 95 / 96 | 97 | 5.3 s | 1,160 ms |
| Cairnfield | Collection | 66 / 71 | 99 | 99 / 98 | 100 | 3.1 s | 820 ms |
| Cairnfield | Product | 63 / 67 | 100 | 98 / 98 | 100 | 3.9 s | 660 ms |
| Daylight | Home | 55 / 56 | 97 | 92 / 95 | 97 | 5.1 s | 1,100 ms |
| Daylight | Collection | 67 / 62 | 99 | 99 / 99 | 100 | 3.8 s | 1,350 ms |
| Daylight | Product (3 variants) | 68 / 69 | 99 | 98 / 97 | 99 | 3.8 s | 600 ms |

Averages (run 2): Cairnfield mobile 65, desktop 97. Daylight mobile 62, desktop 97. Accessibility averages 98-99 on both devices. The mobile home page is 55-60 on both presets across the two runs; the three-page averages are above 60.

Against the requirement and your targets:
- Shopify minimum (performance average 60+, accessibility average 90+): met on this setup on the three-page average; mobile performance only narrowly, and the mobile home page alone is 55-60.
- Your targets (performance 90+, accessibility 95+): accessibility met. Desktop performance met. **Mobile performance is not met (55-68).**

Why mobile is low, from the traces:
- Same-machine calibration with the same method: Dawn demo 83, Ride demo 75, Horizon demo 59 (mobile home). So the machine is not unusually slow, and our mobile score is below Dawn and Ride and level with Horizon.
- Our own scripts do not appear among the top bootup costs. The main-thread time comes from Shopify's `shop-js` modules: the required `<shopify-account>` component fans out into about 70 module requests (a page with the component removed made 72 fewer requests), plus the Follow on Shop button, the performance kit and cart sync. Our pages make about 126 script requests against 35-40 on the Dawn and Ride demos.
- Not done on purpose: lazy-mounting `<shopify-account>` after load. It would likely help mobile performance, but the requirements say the component must be in the header, and hiding it from the initial markup risks being read as missing. Decision for the owner.
- Other levers not yet tried: merging the 12 render-blocking stylesheets (the audit estimates about 500 ms), and trimming hero image weight.

## Earlier invalid attempt (retracted)
The first Lighthouse attempt reported performance 90-98 and accessibility 93. Those runs were invalid: the cookie header did not authenticate, so Lighthouse audited Shopify's `/password` page (26 DOM elements) every time. They were retracted and must not be quoted.

## axe-core (WCAG 2.1 A/AA)
0 violations on 20 page-views (home, collection, product, cart, search x desktop, mobile x both stores). One real violation was found and fixed during this run: the Daylight transparent header's tagline lost contrast after a header rule overrode the transparent state. Automated only; not a substitute for a manual screen-reader review.

## Playwright smoke (both stores, desktop and mobile)
44 PASS, 0 FAIL: collection price filter and sort, product price, variant selection (radio becomes selected, price updates 229.00 to 239.00), add to cart, cart page, quantity change, search results, search empty state, no uncaught JS errors. The first run of the new variant test failed because the test forced a click on a visually-hidden radio; clicking the label as a shopper does passes.

## Cross-engine (Playwright Firefox 1543 build and WebKit 2359 build, Daylight preview, desktop and mobile viewports)
Per engine and viewport: hero heading visible, no horizontal scroll, collection shows products, variant selectable, add to cart (cart count 1), terrain ratings rendered. All pass on Firefox and WebKit at both viewports. One WebKit run logged a page error from Shopify's own telemetry endpoint (`otlp-http-production.shopifysvc.com`, an access-control failure); it is not theme code. This is engine coverage, not the full Theme Store browser matrix (Safari releases, Edge, Samsung Internet, in-app webviews and real devices are still not run).

## Not run yet
Samsung Internet, Edge, real Safari releases, in-app webviews, real devices, manual screen reader, Shopify theme editor interaction, app-block insertion, Markets/currency switching, gift card render, sold-out and quantity-rule products, Cairnfield-store variants (store not seeded).
