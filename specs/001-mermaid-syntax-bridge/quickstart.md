# Quickstart: Mermaid Syntax Bridge

## Prerequisites

- Repository dependencies installed
- Obsidian plugin build succeeds with `npm run build`
- A vault with this plugin loaded

## Validation Setup

1. Build the plugin with `npm run build`.
2. Load or reload the plugin in an Obsidian vault.
3. Open `specs/001-mermaid-syntax-bridge/manual-fixtures/valid-mermaid.qmd`.
4. Open `specs/001-mermaid-syntax-bridge/manual-fixtures/mixed-mermaid.qmd`.
5. Create a `.md` note with similar Quarto-style fences for regression checks.

## Validation Steps

1. Open `specs/001-mermaid-syntax-bridge/manual-fixtures/valid-mermaid.qmd` in
   Reading View.
2. Confirm the basic Mermaid block and the attributed Mermaid block both render
   visually.
3. Switch `specs/001-mermaid-syntax-bridge/manual-fixtures/valid-mermaid.qmd` to
   Live Preview and confirm both Mermaid blocks still render.
4. Return to editing, save, and reopen
   `specs/001-mermaid-syntax-bridge/manual-fixtures/valid-mermaid.qmd`.
5. Confirm the source still uses Quarto fence syntax and has not been rewritten.
6. Open `specs/001-mermaid-syntax-bridge/manual-fixtures/mixed-mermaid.qmd` in
   Reading View.
7. Confirm the valid Mermaid block renders visually.
8. Confirm the invalid and empty Mermaid blocks remain visible as source text
   with a clear fallback.
9. Confirm the non-Mermaid Quarto block is not rendered as Mermaid.
10. Switch `specs/001-mermaid-syntax-bridge/manual-fixtures/mixed-mermaid.qmd`
    to Live Preview and confirm the same valid, invalid, empty, and non-Mermaid
    behaviors hold there.
11. Open the `.md` regression note and verify the bridge does not activate there.

## Expected Result

- `.qmd` notes render supported Quarto Mermaid blocks in both Reading View and
  Live Preview.
- Invalid blocks remain visible with fallback messaging.
- Source text is not rewritten.
- Non-`.qmd` files are unaffected.
