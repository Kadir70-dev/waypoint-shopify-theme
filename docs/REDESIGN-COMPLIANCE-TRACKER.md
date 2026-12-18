# Redesign compliance tracker

Branch `redesign/distinctive-outdoor-system`. Status: Verified / Failed / Pending / N/A. Updated 2026-12-18. Requirements source: shopify.dev/docs/storefronts/themes/store/requirements (the last settings and demo-store sections were read from a summary and must be re-checked on the HTML page).

## Eligibility and uniqueness
| Item | Status | Evidence |
|---|---|---|
| Not derived from Dawn or Horizon | Verified (code) | Git history starts from an original "AERA" scaffold (2026-09-22). "Dawn"/"Horizon" appear only in docs and one copy string. Shopify reviewer still decides. |
| Fundamentally different from other themes, including our own two presets | Pending | Field Ledger started; hero, header, homepage sequence, cart, search not redone. |
| No designer credits, developer links, affiliate links in theme files | Pending | README links the GitHub repo; audit theme files. |
| Distributed only via Theme Store | Pending | Owner confirmation. |

## Required features (source audit 2026-12-18; "Verified (source)" = present in code, not yet exercised live)
| Item | Status | Evidence |
|---|---|---|
| Required JSON templates (404, article, blog, cart, collection, index, list-collections, page, page.contact, password, product, search) and `gift_card.liquid` | Verified (source) | All present in `templates/`. |
| Header/footer section groups | Verified (source) | `header-group.json`, `footer-group.json`. |
| Custom Liquid section with `liquid` setting | Verified (source) | `sections/custom-liquid.liquid`; availability on every template Pending. |
| App blocks in main product and featured product | Verified (source) | `@app` in both schemas. Live app-block test Pending. |
| Accelerated checkout on product and cart | Verified (source) | `dynamic_checkout` in buybox, cart, drawer. Default-on setting Pending. |
| Shop Pay Installments, selling plans, unit pricing | Verified (source) | `payment_terms`, `selling_plan`, `unit_price` in buybox, cart, price snippet. |
| Pickup availability | Verified (source) | Documented in `snippets/product-buybox.liquid`. Needs a store with pickup locations to test. |
| Follow on Shop (`login_button`), `<shopify-account>` | Verified (source) | Footer and header. |
| Country/currency and language selectors | Verified (source) | Footer localization form, header language toggle. Currency/markets test Pending. |
| Structured data (product, article, breadcrumb) | Verified (source) | JSON-LD in main-product, main-article, breadcrumb. |
| Open Graph / Twitter / `page_image` | Verified (source) | `layout/theme.liquid`. |
| Predictive search, product recommendations | Verified (source) | Sections and snippets exist; smoke covers search results only. |
| Payment icons in full colour | Partly | Cart page only. Footer icons Pending. |
| No `config/markets.json`, `robots.txt.liquid`, SCSS | Verified | `config/` holds only settings files; none found. |
| No minified own CSS/JS | Verified | Mean line length < 300 for every own asset (MapLibre excluded as third party). |
| Faceted filtering by availability, price, type, vendor, options | Pending | Admin filter configuration is store-side; earlier audit saw availability and price only. |
| Gift card QR 120px+, Apple Wallet | Pending | Template exists; render test needs a gift card. |
| `rel="nofollow"` on Shopify-domain links | Pending | Not found. |
| No app-like features | Pending | Compare (client-side, 3 items) judged a native comparison aid; owner/reviewer to confirm. No wishlist, countdown or fake stock found. |

## Quality gates
| Gate | Status | Evidence |
|---|---|---|
| Theme Check | Verified (latest run) | 0 offenses, 214 files, after milestone 2 plus collection banner. Re-run after each change. |
| Lighthouse avg perf >= 60, a11y >= 90 | Verified (measured) | Perf 90-98 on 12 page/device runs across both stores; a11y 93 (only failure is Shopify's injected /admin link on password-protected stores). See `docs/REDESIGN-QA-RESULTS.md`. Owner target a11y 95 not demonstrated. |
| axe-core | Verified (automated only) | 0 violations, 20 page-views after fixing one header-contrast regression. |
| Browsers | Partly | Chromium, Firefox and WebKit engines pass the functional script. Edge, Samsung Internet, real Safari, in-app webviews, real devices, manual screen reader: not run. |
| Smoke E2E | Verified (44/44) | Both stores, desktop and mobile, incl. variant selection and price change. Not covered: sold-out, localization, theme editor. |
| Theme editor testing | Pending | |
| Demo store: realistic, complete, original copy, test gateway | Pending | Daylight: 4 of 12 products now have variants and illustrative specs. Cairnfield store: not seeded (needs owner auth). |
| Asset licensing audit | Pending | docs/pexels, docs/third-party exist; verify. |
| Submission ZIP + SHA-256 | Candidate only, not final | `~/cairnfield-release/redesign/Cairnfield-redesign-candidate.zip` built from commit e6a6b7d, SHA-256 `436c6309ec24c746acbfdd6d5bfab2b12aace84638084c6c9dd406dcf09082c9`. Passes `validate_theme_store_zip.py` (structure only). Rebuild after the remaining redesign work; do not submit this one. |

## Redesign scope (from docs/REDESIGN-AUDIT-AND-DIRECTION.md section 5)
Done (milestones 1-2): paper/olive preset, serif display, editorial hero with feature strip (F8), tokenised header and tab bar, photo category tiles, homepage re-sequence, terrain compatibility block, single mobile bottom bar on product pages (F7), Daylight demo products with variants and illustrative specs.
Also done: collection banner (eyebrow, serif title, directional scrim), RTL check of hero.
Still generic: cart page and drawer, search page (use the shared tokens only, no dedicated redesign), 404/password/gift card/account templates (inherit tokens, not reviewed individually).
Pending: typography reform beyond paper preset (F6), motion/reduced-motion review, Cairnfield-store demo data (blocked: needs owner `shopify store auth`), Lighthouse, cross-browser, final ZIP.

## Release stance
Not ready for resubmission. Nothing has been submitted or published. Demo-store changes so far: unpublished "Redesign preview" themes on both stores (Cairnfield 189170942061, Daylight 147405668403), and on the Daylight store four products (summit-45l-travel-pack, ridge-28l-daypack, trailnest-two-person-tent, trailsteel-water-bottle) were given variants, illustrative specs (`specs.data_status` note) and terrain ratings. Live themes untouched.
