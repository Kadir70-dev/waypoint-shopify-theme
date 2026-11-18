# Cairnfield / Daylight redesign: audit, direction, status

Branch: `redesign/distinctive-outdoor-system`. Nothing here is published to a live store, and nothing is resubmitted. This document does not predict Shopify's decision.

## 1. What Shopify actually said (rejected 17 Nov 2026, initial design/UX screening)

Only the following is confirmed. Shopify gave no item list and no screenshots.

- The theme did not meet the originality and distinctive-design standard.
- Technical compliance and visual polish alone are not enough.
- Expected: clear merchant value, deliberate design choices, a recognisable identity, distinctive layouts and interactions.
- Quality must be consistent across homepage, product, collection, cart, search and mobile.
- A substantial redesign across the whole theme is expected.
- Resubmission is allowed after 30 days (earliest about 17 Dec 2026) through the existing Partner Dashboard submission. Repeated non-compliant submissions can lead to suspension.

## 2. Our own findings (not Shopify's), with evidence

Screenshots: `~/cairnfield-work/redesign/before/` (40 images, both demo stores, desktop 1440 and mobile 390). Side-by-sides: `~/cairnfield-work/redesign/compare/`.

| # | Finding | Evidence |
|---|---|---|
| F1 | Daylight is a recolour of Cairnfield: same sections in the same order. The two presets differ only in colour, type scale, corner style and grid density. | `config/settings_data.json` presets; `before/*-desktop-home-full.png` |
| F2 | Category tiles are generic: faint line icons on a gradient. They show no real data. `path_cards: true` in `templates/index.json` routed to the generic path style. | `before/cairnfield-desktop-home-full.png`, `snippets/card-category.liquid` |
| F3 | The product page gives no purchase-decision information. The Specifications block only read the `specs` metafield namespace, and no demo product had any. There was no comparison. | `before/*-desktop-product.png`, `sections/main-product.liquid` |
| F4 | The collection page filters only by availability and price. No spec-aware discovery, no comparison. | `before/*-desktop-collection.png` |
| F5 | An empty "Locations will appear here" finder was shown to shoppers on the homepage. | `sections/branch-locations.liquid` |
| F6 | Typography is loud: 85 `text-transform: uppercase` declarations and 8+ different letter-spacing values across assets, sections and snippets. | `grep` count |
| F7 | On the mobile product page the sticky add-to-cart bar and the bottom tab bar stack at the bottom. | `before/daylight-mobile-product.png` |
| F8 | Hero copy sits under a heavy dark overlay and reads dim grey. | `before/cairnfield-desktop-home.png` |

Correction to my own earlier note: the blank panels in my first Daylight screenshots were an artefact of lazy-loaded images in a full-page capture, not a theme defect. The capture script now scrolls first.

## 3. Design direction: "Field Ledger"

The merchant is an outdoor or adventure seller. The shopper is deciding between pieces of gear. The identity is built from things that do not depend on photos or a logo:

| Choice | Merchant problem it solves |
|---|---|
| Spec ledger (label, dotted leader, value). Rows come only from merchant-mapped metafields, the `specs` namespace, or real product facts (type, option values). Nothing is invented. | Shoppers can compare technical goods at a glance, and merchants cannot publish claims they never entered. |
| Compare (up to 3 products) on collection pages, reading the same verified rows. State survives filtering and reloads. | Choosing between similar packs or tents is the core outdoor purchase decision. |
| Numbered scale-bar markers on section headings (CSS counter, decorative). | Gives pages a recognisable structure that survives changing demo photos and logos. |
| Topographic contour motif as tile and empty-state texture. | A recognisable look that needs no imagery, so a merchant with weak photos still looks deliberate. |
| `layout_character` setting: `ledger` (Cairnfield) or `gallery` (Daylight). It changes structure: ledger has square media, a 2px top rule, 0 radius, spec-forward cards and a split info grid. Gallery has 4:5 media, 18px radius, one spec line and a sticky buybox. | Two presets that are two layouts, not one layout in two colours. |
| Buying-guide block: best for, less ideal for, pairs with, in the box. All fields are optional, merchant-written and hidden when empty. | Purchase guidance without us writing product claims. |
| Real product counts on category tiles. | Shoppers see how deep a category is before clicking. |

## 4. Implemented on this branch

- Foundation: `assets/identity.css`, `snippets/spec-rows.liquid`, `snippets/compare-tray.liquid`, `assets/compare.js`, settings (`layout_character`, `spec_metafields`, `show_compare`), English and Arabic strings, `data-character` on `<html>`.
- Product card: spec line, compare control, character styling.
- Collection: compare tray and dialog (max 3, keyboard and RTL aware). Card ratio now follows the character token instead of a hard-coded 4/5.
- Product page: ledger-style Specifications, At a glance rows in the buybox, new Buying guide block, character-specific layout.
- Homepage: tiles are collection-aware (real counts, contour fallback), numbered markers, the empty location finder is hidden from shoppers (still visible in the editor).

## 5. Not done yet (do not read the above as a finished redesign)

- Hero redesign (F8), header and navigation redesign, homepage section re-sequencing and new homepage sections.
- Cart and search pages have had no redesign beyond the shared typography and card changes.
- The mobile sticky add-to-cart plus tab bar stacking (F7) is not fixed.
- The global typography reform (F6) is not done. Uppercase and tracking are unchanged outside the new components.
- Motion has not been reviewed. Reduced-motion handling is inherited from the existing theme.
- Real spec data has not been exercised. The demo stores have no verified specs, so the ledger and buying-guide rendering with real metafields is unverified on a live preview. We deliberately did not add invented specs to the demo stores.
- Neither demo store has a multi-variant product, so variant switching on the product page was not exercised.

## 6. QA results (actual)

| Check | Result |
|---|---|
| Shopify Theme Check | 0 offenses (213 files) |
| `scripts/validate_theme_json.py` | PASS. Store-specific collection handles are kept out of the repo templates (portability gate); they are bound only in the preview staging copy. |
| `scripts/validate_theme_store_zip.py` on a `shopify theme package` ZIP | PASS (255 files) |
| Functional smoke test (collection filter and sort, product price, add to cart, cart quantity change, search results and empty state, no uncaught JS errors) | 40/40 PASS: Cairnfield and Daylight previews, desktop and mobile |
| Compare: max 3 enforced, dialog opens, selection persists after reload | PASS on desktop and mobile |
| axe-core WCAG 2.1 A/AA, 5 pages x 2 devices x 2 stores | 0 violations across 20 page-views. Automated only; this does not replace a manual screen-reader review. |
| RTL (Arabic) collection and Compare dialog | Mirrors correctly in a screenshot; Arabic strings render. Not a full-site RTL audit. |
| Bugs found and fixed during QA | Both presets rendered as `ledger` because the previews dropped the new setting; a collection-page rule forced 4/5 and no border over the character tokens; "Title: Default Title" appeared as a spec row on single-variant products. |
| Not run | Lighthouse, real devices, other browsers, screen reader. |

## 7. How this maps to Shopify's criteria

| Shopify criterion | What the redesign changes so far | Gap |
|---|---|---|
| Distinctive design / identity | Field Ledger system (ledger rows, markers, contour motif) | The hero, header and homepage sequence still look conventional |
| Layouts and interactions | `layout_character` structural variants; Compare | Cart and search not yet redesigned |
| Clear merchant value | Verified specs, comparison, buying guide, real counts | Needs real spec data on the demo to show it |
| Consistency across pages | Shared tokens, cards and markers on home, collection and product | Cart, search and mobile stacking still pending |
| Substantial redesign of the whole theme | Foundation plus three templates | Not yet substantial; see section 5 |

Resubmission should wait for section 5 to be addressed and for real demo spec content to be reviewed by the owner.
