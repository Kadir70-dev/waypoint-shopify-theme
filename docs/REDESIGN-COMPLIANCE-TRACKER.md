# Redesign compliance tracker

Branch `redesign/distinctive-outdoor-system`. Status: Verified / Failed / Pending / N/A. Updated 2026-12-18. Requirements source: shopify.dev/docs/storefronts/themes/store/requirements (the last settings and demo-store sections were read from a summary and must be re-checked on the HTML page).

## Eligibility and uniqueness
| Item | Status | Evidence |
|---|---|---|
| Not derived from Dawn or Horizon | Verified (code) | Git history starts from an original "AERA" scaffold (2026-09-22). "Dawn"/"Horizon" appear only in docs and one copy string. Shopify reviewer still decides. |
| Fundamentally different from other themes, including our own two presets | Pending | Field Ledger started; hero, header, homepage sequence, cart, search not redone. |
| No designer credits, developer links, affiliate links in theme files | Pending | README links the GitHub repo; audit theme files. |
| Distributed only via Theme Store | Pending | Owner confirmation. |

## Required features
| Item | Status |
|---|---|
| JSON templates and required files (404, article, blog, cart, collection, index, list-collections, page, page.contact, password, product, search, gift_card) | Pending (audit) |
| Header/footer section groups | Verified (header-group.json, footer-group.json exist) |
| Custom Liquid section with `liquid` setting | Pending (section exists; check setting name) |
| App blocks in main product and featured product | Pending |
| Accelerated checkout on product and cart, default on | Pending |
| Faceted filtering (availability, price, type, vendor, options) | Pending (earlier audit: availability and price only) |
| Predictive search | Pending |
| Gift card template, QR 120px+, Apple Wallet | Pending |
| Pickup availability, Shop Pay Installments, selling plans, unit pricing | Pending |
| Follow on Shop (`login_button`), `<shopify-account>` in header | Pending |
| Country/currency and language selectors | Pending (language toggle exists) |
| No `config/markets.json`, no `robots.txt.liquid`, no SCSS, no minified own CSS/JS | Pending (check) |
| No app-like features | Pending: confirm Compare is not treated as such. Wishlist/countdown/fake stock must not exist. |

## Quality gates
| Gate | Status | Evidence |
|---|---|---|
| Theme Check | Verified at commit 27de7c1 | 0 offenses (213 files). Re-run after each change. |
| Lighthouse avg perf >= 60, a11y >= 90 (home, collection, product, desktop and mobile) | Pending | Never run on this redesign. |
| axe-core | Verified (automated only) | 0 violations, 20 page-views. |
| Manual screen reader, real devices, Safari/Firefox/Edge, in-app webviews | Pending | Not run. |
| Smoke E2E | Verified at 27de7c1 | 40/40. Does not cover variants, sold-out, localization, theme editor. |
| Theme editor testing | Pending | |
| Demo store: realistic, complete, original copy, test gateway | Pending | Specs and variants missing from demo products. |
| Asset licensing audit | Pending | docs/pexels, docs/third-party exist; verify. |
| Submission ZIP + SHA-256 | Pending | Only after everything above. |

## Redesign scope (from docs/REDESIGN-AUDIT-AND-DIRECTION.md section 5)
Pending: hero (F8), header and navigation, homepage re-sequencing, cart, search, mobile sticky bar stacking (F7), typography reform (F6), motion/reduced-motion review, real spec data, multi-variant demo product.

## Release stance
Not ready for resubmission. No submission, publish or demo-store change has been made in this session.
