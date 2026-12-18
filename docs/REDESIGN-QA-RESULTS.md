# Redesign QA results (actual runs)

Run 2026-12-18 against unpublished preview themes on the two demo stores (password-protected dev stores, so Shopify injects its own elements). Tools: Lighthouse 12.8.2 (headless Chrome, simulated throttling, default mobile profile and desktop preset), axe-core 4.x through Playwright, Playwright smoke test. Scripts live outside the repo in `~/cairnfield-work/redesign/tools`.

## Lighthouse (performance / accessibility)
| Store | Page | Mobile perf | Desktop perf | LCP mobile / desktop | CLS | TBT mobile |
|---|---|---|---|---|---|---|
| Cairnfield | Home | 93 | 98 | 2.8 s / 1.0 s | 0 | 130 ms |
| Cairnfield | Collection | 94 | 97 | 2.9 s / 1.1 s | 0 | 110 ms |
| Cairnfield | Product | 97 | 98 (79 on the first run, 98 on rerun) | 2.3 s / 1.0 s | 0 | 120 ms |
| Daylight | Home | 91 | 93 | 2.4 s / 1.2 s | 0 | 280 ms |
| Daylight | Collection | 92 | 97 | 2.8 s / 1.2 s | 0 | 190 ms |
| Daylight | Product (3 variants) | 93 | 90 | 2.7 s / 1.7 s | 0 | 150 ms |

Targets set by the owner: performance 90+. Shopify's stated minimum: average performance 60+. Met on every page above. The single 79 was a run dominated by redirect and server-latency findings (not theme assets); the rerun gave 98. Treat run-to-run variance as roughly 10 points on a dev store.

**Accessibility score is 93 on every page, below the 95 target.** The only failing audit on every page is `color-contrast` on `<a href="/admin">` (colour #479ccf on white, 3.03:1). That link is injected by Shopify on password-protected stores. It is not in the theme source (`grep 'href="/admin"'` finds nothing in layout, sections, snippets or templates). With that element excluded the theme itself has no failing Lighthouse accessibility audit. This should be re-measured on a store without a storefront password before quoting a theme score; until then the honest figure is 93 as measured.

## axe-core (WCAG 2.1 A/AA)
0 violations on 20 page-views (home, collection, product, cart, search x desktop, mobile x both stores). One real violation was found and fixed during this run: the Daylight transparent header's tagline lost contrast after a header rule overrode the transparent state. Automated only; not a substitute for a manual screen-reader review.

## Playwright smoke (both stores, desktop and mobile)
44 PASS, 0 FAIL: collection price filter and sort, product price, variant selection (radio becomes selected, price updates 229.00 to 239.00), add to cart, cart page, quantity change, search results, search empty state, no uncaught JS errors. The first run of the new variant test failed because the test forced a click on a visually-hidden radio; clicking the label as a shopper does passes.

## Cross-engine (Playwright Firefox 1543 build and WebKit 2359 build, Daylight preview, desktop and mobile viewports)
Per engine and viewport: hero heading visible, no horizontal scroll, collection shows products, variant selectable, add to cart (cart count 1), terrain ratings rendered. All pass on Firefox and WebKit at both viewports. One WebKit run logged a page error from Shopify's own telemetry endpoint (`otlp-http-production.shopifysvc.com`, an access-control failure); it is not theme code. This is engine coverage, not the full Theme Store browser matrix (Safari releases, Edge, Samsung Internet, in-app webviews and real devices are still not run).

## Not run yet
Samsung Internet, Edge, real Safari releases, in-app webviews, real devices, manual screen reader, Shopify theme editor interaction, app-block insertion, Markets/currency switching, gift card render, sold-out and quantity-rule products, Cairnfield-store variants (store not seeded).
