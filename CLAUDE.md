# Cairnfield (Waypoint codebase) — working notes

Shopify Online Store 2.0 theme, original code (not derived from Dawn or Horizon). Repo `Kadir70-dev/waypoint-shopify-theme`. Two presets: **Cairnfield** and **Daylight**.

## Branches and safety
- `main` at a119745 = the submission Shopify rejected on 2026-11-17. Do not rewrite it. Rollback ZIP: `~/cairnfield-release/Cairnfield-1.0.0.zip`.
- Redesign work: `redesign/distinctive-outdoor-system`. Push milestones here only.
- Never submit, resubmit, publish a live theme or tick the agreement checkbox without the owner's explicit approval. Never type or print the demo-store password (`~/.cairnfield_pw`).
- Do not invent product claims or certifications. Illustrative demo specs must carry the `specs.data_status` note.

## Design system ("Field Ledger", paper + olive)
- Tokens: `assets/tokens.css`. Presets: `dark`, `daylight`, `paper` (Cairnfield). `--chrome-bg/--chrome-fg` colour the header and tab bar; `--font-label` keeps small caps labels in the body face on paper.
- Identity layer: `assets/identity.css` (ledger rows, markers, contour motif, terrain bars, category tiles, mobile bottom bar). Hero: `assets/component-hero.css`; its selectors use a `:root` prefix because `component-motion.css` is linked again by later sections.
- `layout_character` = `ledger` (Cairnfield) or `gallery` (Daylight) changes structure, not just colour.
- Spec data comes only from merchant metafields (`specs.*`, plus `specs.terrain_<name>` integers 1-5) or real product facts.
- Valid serif font handle for the display face: `cormorant_n6` (`cormorant_garamond_*` is invalid).

## Checks
- `shopify theme check --fail-level error` (last: 0 offenses, 214 files).
- `python3 scripts/validate_theme_json.py`, `python3 scripts/validate_theme_store_zip.py <zip>`.
- Preview and tests live outside the repo in `~/cairnfield-work/redesign/tools` (`deploy-preview.sh cairnfield|daylight`, `shoot.cjs`, `smoke.cjs`, `axe.cjs`, `test-compare.cjs`). Browser: `/usr/bin/google-chrome`. The storefront returns 429 after bursts of requests; wait it out.
- Demo-store Admin access: Daylight works via `shopify store execute`; Cairnfield needs the owner to run `shopify store auth` (OAuth).

## Status
See `docs/REDESIGN-COMPLIANCE-TRACKER.md` (requirements) and `docs/REDESIGN-AUDIT-AND-DIRECTION.md` (audit, direction).
