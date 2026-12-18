# Redesign QA results (actual runs)

Run 2026-12-18 against unpublished preview themes on the two demo stores (password-protected dev stores, so Shopify injects its own elements). Tools: Lighthouse 12.8.2 (headless Chrome, simulated throttling, default mobile profile and desktop preset), axe-core 4.x through Playwright, Playwright smoke test. Scripts live outside the repo in `~/cairnfield-work/redesign/tools`.

## Lighthouse (performance / accessibility), valid runs
Method: one headless Chrome authenticated with the storefront password through Playwright, Lighthouse 12.8.2 attached by remote-debugging port with `--disable-storage-reset`, default mobile profile (simulated slow 4G, 4x CPU) and the desktop preset. **Each run is checked against `finalDisplayedUrl` and DOM size** so an audit of Shopify's password gate (which invalidated the first attempt, see below) cannot pass as a real result. Preview themes, hero slideshow autoplay off. Date 2026-12-18.

| Store | Page | Mobile perf / a11y | Desktop perf / a11y | LCP mobile / desktop | TBT mobile |
|---|---|---|---|---|---|
| Cairnfield | Home | 60 / 97 | 95 / 97 | 4.7 s / 1.2 s | 690 ms |
| Cairnfield | Collection | 66 / 99 | 99 / 100 | 3.2 s / 0.9 s | 980 ms |
| Cairnfield | Product | 63 / 100 | 98 / 100 | 3.9 s / 0.9 s | 830 ms |
| Daylight | Home | 55 / 97 | 92 / 97 | 4.6 s / 1.2 s | 1,210 ms |
| Daylight | Collection | 67 / 99 | 99 / 100 | 3.8 s / 0.9 s | 780 ms |
| Daylight | Product (3 variants) | 68 / 99 | 98 / 99 | 3.8 s / 0.8 s | 650 ms |

Averages: Cairnfield mobile 63, desktop 97. Daylight mobile 63, desktop 96. Accessibility averages 98-99 on both devices.

Against the requirement and your targets:
- Shopify minimum (performance average 60+, accessibility average 90+): met on this setup, mobile performance only narrowly.
- Your targets (performance 90+, accessibility 95+): accessibility met. Desktop performance met. **Mobile performance is not met (55-68).**

Why mobile is low, from the traces:
- Same-machine calibration with the same method: Dawn demo 83, Ride demo 75, Horizon demo 59 (mobile home). So the machine is not unusually slow, and our mobile score is below Dawn and Ride and level with Horizon.
- Our own scripts do not appear among the top bootup costs. The main-thread time comes from Shopify's `shop-js` modules: the required `<shopify-account>` component fans out into about 70 module requests (a page with the component removed made 72 fewer requests), plus the Follow on Shop button, the performance kit and cart sync. Our pages make about 126 script requests against 35-40 on the Dawn and Ride demos.
- Not done on purpose: lazy-mounting `<shopify-account>` after load. It would likely help mobile performance, but the requirements say the component must be in the header, and hiding it from the initial markup risks being read as missing. Decision for the owner.
- Other levers not yet tried: merging the 12 render-blocking stylesheets (the audit estimates about 500 ms), and trimming hero image weight.

## Earlier invalid attempt (retracted)
The first Lighthouse attempt reported performance 90-98 and accessibility 93. Those runs were invalid: the cookie header did not authenticate, so Lighthouse audited Shopify's `/password` page (26 DOM elements) every time. They were retracted in commit `fix` history and must not be quoted.

## axe-core (WCAG 2.1 A/AA)
0 violations on 20 page-views (home, collection, product, cart, search x desktop, mobile x both stores). One real violation was found and fixed during this run: the Daylight transparent header's tagline lost contrast after a header rule overrode the transparent state. Automated only; not a substitute for a manual screen-reader review.

## Playwright smoke (both stores, desktop and mobile)
44 PASS, 0 FAIL: collection price filter and sort, product price, variant selection (radio becomes selected, price updates 229.00 to 239.00), add to cart, cart page, quantity change, search results, search empty state, no uncaught JS errors. The first run of the new variant test failed because the test forced a click on a visually-hidden radio; clicking the label as a shopper does passes.

## Cross-engine (Playwright Firefox 1543 build and WebKit 2359 build, Daylight preview, desktop and mobile viewports)
Per engine and viewport: hero heading visible, no horizontal scroll, collection shows products, variant selectable, add to cart (cart count 1), terrain ratings rendered. All pass on Firefox and WebKit at both viewports. One WebKit run logged a page error from Shopify's own telemetry endpoint (`otlp-http-production.shopifysvc.com`, an access-control failure); it is not theme code. This is engine coverage, not the full Theme Store browser matrix (Safari releases, Edge, Samsung Internet, in-app webviews and real devices are still not run).

## Not run yet
Samsung Internet, Edge, real Safari releases, in-app webviews, real devices, manual screen reader, Shopify theme editor interaction, app-block insertion, Markets/currency switching, gift card render, sold-out and quantity-rule products, Cairnfield-store variants (store not seeded).
