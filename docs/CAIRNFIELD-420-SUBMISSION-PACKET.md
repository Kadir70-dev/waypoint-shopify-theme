# Cairnfield Theme Store submission packet

Updated 2026-12-23. Theme Store listing 7265 is a reopened, **unsubmitted draft**. Shopify showed Info complete for Cairnfield and Daylight. The listing description, testing instructions and optional Lookbooks tag were corrected and verified after reload. No live store theme was published.

## 2026-12-24 update

The current Partner page still shows a Draft at USD 420 with both presets marked Info complete. It displays the saved uniqueness description. The Shopify page does not provide a ZIP download or checksum. The separate Claude report identifies an uploaded build with SHA-256 prefix `d999f4f9`, built from f9e875e. The workspace candidate has SHA-256 `3974e4d75b5d897ef3d11ad7cf609aa25cb184a5d295f83f57cebe94afc194bc`; its 252 theme files match f9e875e byte-for-byte. Both builds are reported as sourced from f9e875e, but the uploaded package bytes cannot be compared from the Partner UI. No replacement upload was made because it could clear preset fields.

Latest separate Lighthouse report: 60 valid runs. Base-theme mobile averages were reported as approximately 64 (Cairnfield) and 63 (Daylight); mobile home medians were 54 and 55. Accessibility was 97–100 and desktop performance 93–99. The CSS comparison was mixed, with only one desktop run per cell, and no CSS change was retained. Raw results are not present in this repository. See the QA results document for the evidence limits.

Before submission, filter coverage beyond availability and price remains unverified because Search & Discovery is not installed. Read-only admin review confirmed active gift-card products with images on both demo stores. Four demo collection titles still contain ampersands: Cairnfield “Backpacks & Bags” and “Camp & Shelter”; Daylight “Camp & Shelter” and “Accessories & Essentials”. They were left unchanged because no official issue was established. Manual browser/device/screen-reader checks remain outstanding. Abdul must personally review the Partner Agreement and submit.


## Candidate

- Theme code: `f9e875ef5c0031911329b54395077ef344d2106b` on `redesign/distinctive-outdoor-system`.
- Theme version: 1.1.0. Price in the draft: USD 420.
- Uploaded package built in this workspace: 252 files, 6,492,862 bytes, SHA-256 `3974e4d75b5d897ef3d11ad7cf609aa25cb184a5d295f83f57cebe94afc194bc`. Another local build may have a different checksum. Compare extracted theme files before treating packages as equivalent.
- Official Theme Check: 208 files, zero offenses. JSON and package structure validation passed.
- Theme Store exclusivity and rights to all code and assets require owner confirmation. The source repository is publicly visible; review how it is distributed before making an exclusivity attestation. No visibility change has been made.

## Draft and previews

- [Partner listing](https://partners.shopify.com/5312540/themes/7265)
- [Edit draft](https://themes.shopify.com/services/v2/themes/submission/edit/cairnfield)
- Cairnfield preview: https://cairnfield-outdoor-demo-y0g6jech.myshopify.com?preview_theme_id=189170942061
- Daylight preview: https://daylight-demo-f75kjfvv.myshopify.com?preview_theme_id=147405668403

Both previews are unpublished and password protected. The draft contains the demo password. Do not put it in public documents.

## Listing copy

The draft's uniqueness description explains the gear ledger, merchant-defined specifications, terrain ratings, comparison of up to three products, structural preset differences and English/Arabic RTL support. The optional locations map requires a merchant-provided MapTiler key. Only claim features that are configured and visible in the relevant demo.

The testing instructions guide reviewers through slide controls, collection filters and comparison, product variants and available data, cart, search, theme editor and the EN / عربي controls. The checkout instruction is conditional on a verified test gateway. Confirm both gateways before describing test-card behavior.

## Reported QA

See `docs/REDESIGN-QA-RESULTS.md` for the latest reported runs and limitations. Cairnfield mobile performance averaged 62. Daylight mobile averaged 55.7, below Shopify's minimum of 60. Both desktop averages after selective reruns exceeded 60. Accessibility was reported at 97–100. Raw Lighthouse reports were not available in this workspace. The 90+ mobile performance target remains unmet.

The external QA session reported 48 smoke passes, 16/16 feature checks per store and no axe violations. A WebKit run encountered a Shopify telemetry CORS error. Automated checks do not replace manual accessibility and device testing.

## Before final review

1. Repeat the mobile home, collection and product benchmarks on a quiet machine against authenticated, real preview pages. Retain the raw reports and record the three-page averages for each preset and device.
2. Verify the store type meets Shopify's client-transfer demo-store requirement, that each installed demo matches its preset, and that both checkout gateways are in test mode. The connected Cairnfield store reported a Development plan; plan alone does not establish store type.
3. Confirm collection titles and any menus that reference them. The reported names to review are Cairnfield's Accessories & Essentials and Daylight's Backpacks & Bags. Preserve handles unless a redirect is deliberately planned.
4. Verify gift-card rendering and recipient fields, Daylight presentment currency, theme-editor and app-block behavior, and manual browser, device and screen-reader checks. Configure filters where needed.
5. Check screenshot freshness, support form delivery, rights and Theme Store exclusivity. Review the Shopify Partner Agreement personally.
6. Obtain the owner's explicit final approval before clicking Submit. Approval is subject to Shopify's review.

## References

- https://shopify.dev/docs/storefronts/themes/store/requirements
- https://shopify.dev/docs/storefronts/themes/store/review-process/listings
- https://shopify.dev/docs/storefronts/themes/store/review-process/submit-theme
- https://shopify.dev/docs/storefronts/themes/tools/lighthouse-ci
