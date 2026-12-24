# Redesign compliance tracker

## 2026-12-24 update

A separate QA report gives mobile Lighthouse averages of approximately 64 for Cairnfield and 63 for Daylight, with accessibility 97–100. The same report says each base-theme cell had three runs, while the CSS variant had only one desktop run per cell. CSS results were mixed and the experiment was not retained. Raw run files were not available in this repository for independent review. See the dated section in `docs/REDESIGN-QA-RESULTS.md`.

The live Partner draft page was checked again. It shows Draft, USD 420, both presets as Info complete, and the saved uniqueness description. The Shopify UI does not expose an uploaded ZIP checksum or a download. The report says the uploaded build is from f9e875e and has SHA-256 prefix `d999f4f9`. The ZIP available in this workspace has SHA-256 `3974e4d75b5d897ef3d11ad7cf609aa25cb184a5d295f83f57cebe94afc194bc`; its 252 packaged theme files match f9e875e byte-for-byte. Both are reported as builds from f9e875e, but package-byte equivalence is unverified. The uploaded bytes cannot be independently compared through the Partner UI, so no replacement upload was made.

Still open: filter types beyond the configured availability and price filters (Search & Discovery remains uninstalled), manual browser/device/screen-reader checks, and the owner's final legal attestation and submission. Read-only admin review on 2026-12-24 confirmed the Cairnfield gift-card product is Active and has an image; the Daylight gift-card image and product were also present in admin. The four remaining ampersand collection titles are Cairnfield “Backpacks & Bags” and “Camp & Shelter”, and Daylight “Camp & Shelter” and “Accessories & Essentials”. No collection titles were changed; they are demo content and no official naming issue was established.

## 2026-12-23 status

- Theme code packaged from `f9e875ef5c0031911329b54395077ef344d2106b`. Subsequent test and documentation changes do not affect the ZIP.
- Shopify Theme Check: 208 files, 0 offenses. JSON and ZIP validation passed. The replacement ZIP is in the reopened draft, and Shopify showed **Info complete** for both presets.
- The uniqueness description, reviewer testing instructions and removal of the optional Lookbooks feature tag were saved and verified after reload. **Submit was not clicked.**
- The prior QA session reported 48 smoke passes, 16/16 feature checks per store, zero axe violations and working Arabic RTL. One cross-browser error involved Shopify telemetry. These browser results were not rerun in this workspace.
- The latest reported Lighthouse averages are Cairnfield mobile 62 and desktop 92 after reruns, Daylight mobile 55.7 and desktop 88.3 after reruns. Accessibility was reported at 97–100. Daylight mobile is below the Shopify minimum of 60. Raw reports were unavailable here. Repeat on a quiet machine and retain the reports. See the QA results for details.
- Check demo collection titles, checkout test mode, gift cards, markets and currency, theme editor, app blocks, and remaining manual tests. Store changes require the appropriate access. Theme Store exclusivity remains for the owner to confirm.
- The public support and documentation URLs returned HTTP 200. Form delivery was not tested.

## Historical tracker

The following entries describe earlier work and may be superseded by the status above.

Branch `redesign/distinctive-outdoor-system`, version 1.1.0 candidate. Status words: **Verified** (checked by running it, evidence named), **Verified (source)** (present in code, not exercised live), **Failed**, **Pending**, **N/A** (with reason). Requirements source: the full text of shopify.dev/docs/storefronts/themes/store/requirements, downloaded and read in full on 2026-12-18. Nothing here predicts Shopify's decision.

## 1-3. Eligibility, uniqueness, design
| Item | Status | Evidence / note |
|---|---|---|
| Not derived from Dawn or Horizon | Verified (code) | Original "AERA" scaffold from 2026-09-22; Dawn/Horizon appear only in docs. Shopify reviewer still decides. |
| Fundamentally different from other themes, including our own two presets | Pending (judgment) | Structural differences and their limits: `docs/REDESIGN-COMPETITOR-RESEARCH.md` (20 live storefronts reviewed). Hero and tiles are conventional; the ledger, spec, terrain and compare system is the differentiator. |
| No designer credits, developer links, affiliate links in theme files | Verified (source) | Only `theme_info` support and documentation URLs; no affiliate links. README links the repo (README is not a storefront file). |
| Exclusive to the Theme Store | Pending | Owner confirmation. |
| Consistent typography, buttons, forms across templates | Verified (visual) | Reviewed on home, collection, product, cart, search, 404 on both presets; no per-template audit of every account page. |
| Complete, realistic demo store, no placeholder text | Partly | Daylight: 12 products with variants, sale, sold-out product and variant. Cairnfield store: not seeded (needs owner auth). Gift card product blocked (see Blockers). |

## 4. Features
| Item | Status | Evidence |
|---|---|---|
| Sections everywhere; header and footer section groups | Verified (source) | JSON templates; `header-group.json`, `footer-group.json`. |
| Discounts on cart (item and order level) | Verified (source) | Line-level allocations in `cart-line-item`; order-level rows in the cart ledger. Not exercised with a live discount code. |
| Accelerated checkout on product and cart, default on | Verified (product), source (cart) | `shopify-accelerated-checkout` container renders on the product page (feature test). Buy buttons block: dynamic checkout setting defaults on. Cart: `payment_button` present in source. |
| Faceted filtering (availability, price, type, vendor, options) | Partly | Theme renders every filter type generically (list, boolean, price range) on collection and search. Store-side filter set-up is done in Shopify's Search & Discovery and is not configured on the demo stores, so only availability and price show. Price form bug (wrong action and lost query on search) fixed. |
| Gift card template: code, QR >= 120px, Apple Wallet, logo or shop name | Verified (source) | `templates/gift_card.liquid`: QR via Shopify-hosted `qrcode.js`, 120 x 120px; pass link when `gift_card.pass_url`. Not rendered live (needs an issued gift card). |
| Image focal points | Verified (source) | Hero, banners and split promos read `image.presentation.focal_point`. |
| `page_image` for social sharing; Open Graph and Twitter tags | Verified (source) | `layout/theme.liquid`. |
| Country and currency selector, language selector | Partly | Language: header toggle and footer select; Arabic switch verified (RTL). Country: footer form exists; **not tested** because both stores have one market and the API token lacks `read_markets`. |
| Multi-level menus | Verified (source) | Mega menu and drill-down mobile navigation. |
| Newsletter form | Verified (source) | Home section and footer. |
| Pickup availability | Verified (source) | `pickup` block. Needs a store with pickup locations to test. |
| Related and complementary recommendations | Verified (source) | `product-recommendations` section, related and complementary in templates. |
| Rich media (video, 3D) in product template, featured product, quick view | Verified (source) | Gallery handles image, video, external video, model. Featured product and quick view not re-checked. |
| Search template and predictive search | Verified (search), source (predictive) | Search returns pages and articles as well as products (feature test). |
| Selling plans in the cart | Verified (source) | Plan name shown in `cart-line-item`; purchase options block on the product page. No live subscription product. |
| Shop Pay Installments banner | Verified (source) | `payment_terms` in buy buttons block and cart. |
| Unit pricing on collection, product, cart | Verified (source) | Price snippet and cart line item. |
| Variant images | Verified (source) | Gallery switches to the variant's image on selection. Demo variants share one image, so not visible in the demo. |
| Follow on Shop (`login_button`) | Verified (source) | Footer. |
| `<shopify-account>` visible in desktop and mobile header | Verified | Present in the header at 390px on both presets (screenshot); tab bar uses a plain link so it mounts once. Fixed this milestone: it was hidden on mobile. |

## 5. Templates, sections, blocks
| Item | Status | Evidence |
|---|---|---|
| Required templates and config files | Verified (source) | All present. |
| Custom Liquid section with `liquid` setting | Verified (source) | `sections/custom-liquid.liquid`. |
| Custom Liquid block where app blocks fit | Verified | Product section and featured product section. A test template rendered the block live (output contained the product title). |
| App blocks (`@app`) in main product and featured product | Verified (source) | In both schemas. No app installed on the demo stores, so no live app block. |
| Main product elements as individual blocks | Verified | Vendor, title, rating, badges, price, key specs, promotion, pickup, variant picker, purchase options, quantity, gift recipient, buy buttons, shipping note, description. Block order in the live page matched the template. |
| No `config/markets.json` | Verified | Not in the package. |

## 6. Lighthouse (valid runs only)
See `docs/REDESIGN-QA-RESULTS.md` for the table, method and the retracted first attempt. Summary: desktop performance 92-99, accessibility 97-100; mobile performance 55-68 (average 63), accessibility 97-100. Shopify minimums (60 and 90) are met on average, narrowly on mobile performance. Owner target of 90+ mobile performance is **not met**; the cost is dominated by Shopify's modules for the required account component.

## 7. Pages
| Page | Status | Note |
|---|---|---|
| Product: untruncated title, price, unit price, compare-at, description, options, quantity, variants, add to cart, taxes note | Verified | Smoke and feature tests (variant change updates price, sold-out variant disables the button, compare-at price shown). |
| Product: swatches (`swatch.image`, `swatch.color`) | Verified (source) | Any option with a swatch renders one; no swatch options on the demo catalogue. |
| Product: gift card recipient fields | Verified (source), not rendered live | Fields sit inside the product form and read `form.email`, `form.name`, `form.message`, `form.send_on`; the gift card page shows `gift_card.send_on`. No gift card product exists to test (Blocker 3). |
| Collection: title, description, image, grid, sort, empty message, price range, pagination, sale badge | Verified | Smoke (filter, sort), feature test (sale badge, list view). |
| Collection list: featured image | Verified (source) | Falls back to the first product's image. |
| Cart: line fields, total, taxes note, checkout, quantity change, empty message, cart note | Verified | Cart note persisted through the cart form (feature test). Selling plans and automatic discounts: source only. |
| Page: title, content, contact form template | Verified (source) | `page.contact.json` and `page.contact-premium.json`. |
| Blog and article: comments, `published_at`, `excerpt_or_content` | Verified (source) | Not exercised live. |
| Search: no-results message, multiple object types, pagination | Verified | Feature test. |
| 404: message and way forward | Verified | Heading, search form and home link (feature test). |
| Gift card | Verified (source) | See features. |
| Password page: logo or shop name, message, form | Verified (source) | `layout/password.liquid`. The theme's page cannot be exercised on a development store because Shopify serves its own password page. |

## 8-13. Functionality, browsers, assets, SEO, accessibility, social
| Item | Status | Evidence |
|---|---|---|
| Consistent rich text styling | Verified (source) | Shared `.rte` rules and one heading scale. |
| Scripts hosted on Shopify; no app-dependent or app-like features | Verified (source) | Removed the pre-order page, back-in-stock email form and tag-driven badge claims. Compare (3 products, client-side) is judged a native comparison aid and flagged for reviewer judgment. |
| No fake urgency, stock or viewer counts | Verified (source) | Badges use real prices or merchant tags. |
| Links to Shopify domains carry `rel="nofollow"` | Verified (source) | No such anchors in theme code. `powered_by_link` is Shopify-generated and unaltered. |
| No hard-coded http or https asset URLs | Verified (source) | |
| No SCSS, no minified own CSS or JS, no `robots.txt.liquid` | Verified | |
| Browsers | Partly | Chromium, Firefox and WebKit engines pass the functional script at desktop and mobile viewports. Edge, Samsung Internet, real Safari releases, Instagram, Facebook and Pinterest webviews, real devices: not run. |
| SEO metadata, structured data | Verified (source) | Product, article, breadcrumb JSON-LD. |
| Accessibility: keyboard, focus, alt, contrast, targets, headings | Partly | axe-core: 0 violations on 20 page-views. Lighthouse accessibility 97-100. Manual screen reader and full keyboard walkthrough: not run. |
| Social icons, Open Graph, Twitter tags | Verified (source) | |

## 14-18. Settings, fonts, colors, images, naming
| Item | Status | Evidence |
|---|---|---|
| Labels, American English, no ampersands, sentence case, terminology | Verified (scripted scan) | Scan of every schema label, name and info; the hits (CTA labels, ampersands in defaults, "Menu" label, "Branch Locations") were fixed. Spell check beyond these patterns: not run. |
| `theme_info`, favicon setting, logo upload | Verified (source) | |
| `link_list` header and footer defaults | Verified | `main-menu`, `footer`. |
| Font picker with bold, italic, bold-italic via `font_modify` | Verified | Added; valid handle `cormorant_n6`. |
| Color system with foreground for each background | Verified (source) | Tokens for each preset. |
| Responsive images, lazy loading | Verified (source) | `image_tag` with widths and sizes; below-fold lazy. |
| Theme and preset names | Verified (source) | "Cairnfield", "Daylight". Uniqueness against live Theme Store names: not searched. |
| Preset parity and `/listings` | Verified | `validate_theme_store_zip.py` passes; listing home templates match the cleaned demo. |

## 19-22. Versions, demo stores, documentation, support
| Item | Status | Note |
|---|---|---|
| Version and release notes | Verified | 1.1.0 in `theme_info`; `docs/RELEASE-NOTES-1.1.0.md`. |
| Demo stores: test gateway, no apps, authentic text | Pending | Demo copy cleaned in the preview (theme-feature text and unsupported sections removed). Daylight: "Upcoming collection" menu link and page removed, menus renamed to sentence case without ampersands (2026-12-18, Admin API). Cairnfield: the same cleanup is blocked on `shopify store auth`. Payment test gateway state still needs checking in each admin. |
| Documentation with FAQ, contact form | Pending (owner) | Support and documentation URLs exist; content review not done here. |

## Quality gates and test evidence
See `docs/REDESIGN-QA-RESULTS.md`. In short: Theme Check 0 offenses; Playwright smoke 44/44; feature tests 16/16 on Daylight (the Cairnfield store lacks the seeded catalogue, so its catalogue-dependent checks do not apply); axe 20/20 clean; Firefox and WebKit pass. Real theme editor, app blocks, Markets and currency, gift card rendering, quantity rules: not tested (see Blockers).

## Blockers and open items
1. **Cairnfield store Admin access** (OAuth, owner): `shopify store auth --store cairnfield-outdoor-demo-y0g6jech.myshopify.com --scopes read_products,write_products,read_inventory,write_inventory,read_publications,write_publications,read_files,write_files,read_content,write_content,read_markets,write_markets`. Then `python3 ~/.claude/jobs/22564a36/scripts/seed_catalogue.py cairnfield-outdoor-demo-y0g6jech.myshopify.com`.
2. **Daylight scopes** for Markets and inventory: same command with `--store daylight-demo-f75kjfvv.myshopify.com`.
3. **Gift card product**: gift cards must be activated by the merchant in the admin before a gift card product can be created (the API refused). Also needed to test the gift card page.
4. **Gift card recipient fields**: now use the `form` object and the gift card page shows `gift_card.send_on`. `form.send_on` is assumed from the documented pattern and unverified until a gift card product can be tested.
5. **Store configuration**: filters (Search & Discovery), a second market, a pickup location, the payment test gateway, (the "Upcoming collection" cleanup is done on Daylight, pending on Cairnfield).
6. **Theme editor, real devices, other browsers, screen reader**: manual testing that cannot be automated from here without an admin login.
7. **Mobile performance 90+**: not met. Decision (owner): the account component stays as required. 2026-12-18 analysis of the mobile home run: about 1.4 s of script time is Shopify-injected (wpm, shop-js, perf-kit, product_model_events) and not controllable by the theme; first-party scripting is about 0.2 s. Image `sizes` are already tight. Merging the 12 render-blocking stylesheets might gain a few points and was not done (needs a build step that would add generated files). No theme code changed, so the ZIP and checksum are unchanged.
8. **Markets and currency (Daylight, 2026-12-18)**: a second market (United States) was created and activated through the Admin API. Storefront test with `?country=US`: the localization country changes to US and the theme's country selector renders, but the active currency stays AED, so currency switching is NOT verified. The API refuses currency settings (`UNIFIED_MARKETS_ENABLED`) and this dev store has no Shopify Payments for presentment currencies. Needs the owner to enable a presentment currency for the market in the admin.
9. **Cairnfield (2026-12-18)**: auth completed. Done through the Admin API: menus renamed to sentence case and Contact added, "Upcoming collection" page deleted, 12 products seeded with variants and illustrative specs (sale on Trail Bottle, sold-out Campsite Ground Layer, sold-out variant on Ridge Trail Pack), local pickup enabled on the one location. `features.cjs cairnfield`: 16/16 pass. Gift card product could not be created (gift cards not activated). Pickup on Daylight not done (that store's token lacks `read_locations`/`write_locations`). Pickup display on the product page was not checked.
10. **Real theme editor test**: the connected Chrome is not signed in to the Shopify admin (redirects to accounts.shopify.com). Needs the owner to sign in; not tested, not marked passed.

## Package
`~/cairnfield-release/redesign/Cairnfield-1.1.0-release-candidate.zip`, built by `shopify theme package` from commit `7d314fe` with a clean working tree. SHA-256 `a02ef806367e730a9bbc2d2b3cee3662e650c7228a5d816d606129b3a7adf52d`. 252 files, `theme_version` 1.1.0. Passes `validate_theme_store_zip.py` (structure and preset parity only). It is a release candidate, not a submission: the blockers above are open and nothing has been submitted. Documentation files do not ship in the package, so later doc-only commits do not change it; any theme-code change requires a rebuild and a new checksum.

## Release stance
Not ready to resubmit. Nothing has been submitted or published. Demo-store changes so far: unpublished "Redesign preview" themes on both stores (Cairnfield 189170942061, Daylight 147405668403) and, on the Daylight store only, variants, illustrative specs (flagged by `specs.data_status`), a sale price and sold-out states on its 12 products. Live themes untouched.
