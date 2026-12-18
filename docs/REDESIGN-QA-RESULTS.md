# Redesign QA results (actual runs)

Run 2026-12-18 against unpublished preview themes on the two demo stores (password-protected dev stores, so Shopify injects its own elements). Tools: Lighthouse 12.8.2 (headless Chrome, simulated throttling, default mobile profile and desktop preset), axe-core 4.x through Playwright, Playwright smoke test. Scripts live outside the repo in `~/cairnfield-work/redesign/tools`.

## Lighthouse (performance / accessibility)
**RETRACTED 2026-12-18.** An earlier version of this section reported performance 90-98 and accessibility 93. Those runs were invalid: the cookie header did not authenticate, so Lighthouse audited Shopify's storefront password page (`/password`, 26 DOM elements) on every run, not the theme's home, collection or product pages. The "accessibility 93 caused by Shopify's /admin link" explanation described that password page. No valid Lighthouse result exists yet; see the section below once it is filled in.

## axe-core (WCAG 2.1 A/AA)
0 violations on 20 page-views (home, collection, product, cart, search x desktop, mobile x both stores). One real violation was found and fixed during this run: the Daylight transparent header's tagline lost contrast after a header rule overrode the transparent state. Automated only; not a substitute for a manual screen-reader review.

## Playwright smoke (both stores, desktop and mobile)
44 PASS, 0 FAIL: collection price filter and sort, product price, variant selection (radio becomes selected, price updates 229.00 to 239.00), add to cart, cart page, quantity change, search results, search empty state, no uncaught JS errors. The first run of the new variant test failed because the test forced a click on a visually-hidden radio; clicking the label as a shopper does passes.

## Cross-engine (Playwright Firefox 1543 build and WebKit 2359 build, Daylight preview, desktop and mobile viewports)
Per engine and viewport: hero heading visible, no horizontal scroll, collection shows products, variant selectable, add to cart (cart count 1), terrain ratings rendered. All pass on Firefox and WebKit at both viewports. One WebKit run logged a page error from Shopify's own telemetry endpoint (`otlp-http-production.shopifysvc.com`, an access-control failure); it is not theme code. This is engine coverage, not the full Theme Store browser matrix (Safari releases, Edge, Samsung Internet, in-app webviews and real devices are still not run).

## Not run yet
Samsung Internet, Edge, real Safari releases, in-app webviews, real devices, manual screen reader, Shopify theme editor interaction, app-block insertion, Markets/currency switching, gift card render, sold-out and quantity-rule products, Cairnfield-store variants (store not seeded).
