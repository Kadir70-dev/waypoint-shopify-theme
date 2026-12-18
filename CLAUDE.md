# Cairnfield (Waypoint codebase) — working notes

Shopify Online Store 2.0 theme, original code (not derived from Dawn or Horizon). Repo `Kadir70-dev/waypoint-shopify-theme`. Two presets: **Cairnfield** and **Daylight**.

## Branches and safety
- `main` at a119745 = the submission Shopify rejected on 2026-11-17. Do not rewrite it. Rollback ZIP: `~/cairnfield-release/Cairnfield-1.0.0.zip`.
- Redesign work: `redesign/distinctive-outdoor-system`. Push milestones here only.
- Never submit, resubmit, publish a live theme or tick the agreement checkbox without the owner's explicit approval. Never type or print the demo-store password (`~/.cairnfield_pw`).
- Do not invent product claims or certifications. Illustrative demo specs must carry the `specs.data_status` note.

## Design system ("Field Ledger", paper + olive)
- Tokens: `assets/tokens.css`. Presets: `dark`, `daylight`, `paper` (Cairnfield uses paper; version 1.1.0). `--chrome-bg/--chrome-fg` colour the header and tab bar; `--font-label` keeps small caps labels in the body face on paper.
- Identity layer: `assets/identity.css` (ledger rows, markers, contour motif, terrain bars, category tiles, mobile bottom bar). Hero: `assets/component-hero.css`; its selectors use a `:root` prefix because `component-motion.css` is linked again by later sections.
- `layout_character` = `ledger` (Cairnfield) or `gallery` (Daylight) changes structure, not just colour.
- Spec data comes only from merchant metafields (`specs.*`, plus `specs.terrain_<name>` integers 1-5) or real product facts.
- Valid serif font handle for the display face: `cormorant_n6` (`cormorant_garamond_*` is invalid).

## Checks
- `shopify theme check --fail-level error` (last: 0 offenses, 208 files). Run `python3 scripts/validate_theme_json.py` too, and READ its output before committing: it reports missing section files that Theme Check does not.
- `python3 scripts/validate_theme_store_zip.py` validates the package structure only. It looks for a ZIP in the repo root, so copy the candidate there first and remove it afterwards.
- Preview and tests live outside the repo in `~/cairnfield-work/redesign/tools`: `deploy-preview.sh cairnfield|daylight` (stages the demo store JSON over the repo code, cleans demo content, pushes to the unpublished "Redesign preview" theme), `smoke.cjs`, `features.cjs <store>`, `axe.cjs`, `xbrowser.cjs` (Firefox, WebKit), `wait-clear.sh`. Browser: `/usr/bin/google-chrome`.
- The storefront answers 429 after bursts of requests. Always run `wait-clear.sh` first; the scripts retry and pause between pages.
- **Lighthouse**: use `~/cairnfield-work/redesign/tools/lh2.cjs` runs only (`node lh2.cjs <store> <label> <path> <mobile|desktop>`; `lh-all.sh` runs the full set from its own scratch directory, edit the path first) (one Chrome with a remote debugging port, log in through Playwright, disconnect, then `lighthouse --port --disable-storage-reset`) and reject any run whose `finalDisplayedUrl` is `/password` or whose DOM size is small. A header-cookie approach silently audited Shopify's password page and produced invalid scores.
- `pkill -f` with a pattern that appears in your own command kills the shell. Kill by PID.
- Demo-store Admin access: `shopify store execute` works for Daylight; Cairnfield needs the owner to run `shopify store auth` (scopes listed in `docs/REDESIGN-COMPLIANCE-TRACKER.md`). Seed with `~/.claude/jobs/22564a36/scripts/seed_catalogue.py <store>`.

## Product page
The purchase column is built from blocks (`snippets/product-block.liquid`, dispatched by `snippets/product-buybox.liquid`). The product form is rendered by the buy buttons block; other blocks join it with the HTML `form` attribute. Gift card recipient fields live inside the form and read `form.*`. Information-area blocks (specifications, terrain, buying guide, accordion, Custom Liquid, app blocks) render below the gallery.

## Removed on purpose (app-dependent or deceptive)
Pre-order campaign page and product template, back-in-stock email form, tag-driven "x% off" and "limited offer" badges. Do not reintroduce them: the Theme Store forbids app-dependent features and false urgency.

## Status
See `docs/REDESIGN-COMPLIANCE-TRACKER.md` (requirements and blockers), `docs/REDESIGN-QA-RESULTS.md` (test evidence), `docs/REDESIGN-COMPETITOR-RESEARCH.md` (comparison), `docs/RELEASE-NOTES-1.1.0.md`.
