# Implementation Plan: Mermaid Syntax Bridge

**Branch**: `001-mermaid-syntax-bridge` | **Date**: 2026-04-06 | **Spec**: [spec.md](/Users/gpupo/work/bpstrat-jekyll-2026-website/.obsidian/plugins/qmd-as-md-obsidian/specs/001-mermaid-syntax-bridge/spec.md)
**Input**: Feature specification from `/specs/001-mermaid-syntax-bridge/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Render Quarto Mermaid fences inside `.qmd` notes as native Mermaid diagrams in
Obsidian Reading View and Live Preview without rewriting source files. The plan
adds a syntax bridge in the plugin's markdown rendering path, limits activation
to `.qmd` files, preserves Quarto-authored fences, and keeps invalid blocks
visible as source text with a clear fallback.

## Technical Context

**Language/Version**: TypeScript 5.x targeting ES2021 bundle output  
**Primary Dependencies**: Obsidian plugin API, Rollup, `@rollup/plugin-typescript`,
`@rollup/plugin-node-resolve`, `@rollup/plugin-commonjs`  
**Storage**: N/A  
**Testing**: `npm run build` plus manual Obsidian validation for Reading View and
Live Preview on representative `.qmd` files  
**Target Platform**: Obsidian plugin runtime (`minAppVersion` `0.10.12`),
desktop-first validation with behavior kept safe for any supported platform  
**Project Type**: Single-package Obsidian plugin  
**Performance Goals**: Preview rendering remains effectively immediate for
typical note usage; no noticeable lag when opening `.qmd` notes with a small
number of Mermaid blocks  
**Constraints**: Must preserve `.qmd` source text, activate only for `.qmd`
files, avoid changing non-Mermaid Quarto fences, and fail safely when Mermaid
content is invalid  
**Scale/Scope**: Single plugin entrypoint in `src/main.ts`; feature scoped to
Quarto Mermaid rendering in Reading View and Live Preview

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Scope remains limited to the single QMD Obsidian plugin; no parallel product or
  plugin work is introduced.
- The feature directly improves `.qmd` editing, linking, preview, or compile
  behavior inside Obsidian.
- Any Quarto interaction is local-first and documents user prerequisites plus
  failure handling.
- Obsidian API compatibility, minimum app version impact, and platform
  constraints are identified.
- Verification is explicit: include build validation and the user journey checks
  needed to prove the change works.

Gate status: PASS before research. The feature stays within single-plugin scope,
preserves Markdown-parity for `.qmd`, introduces no hosted dependency, and
defines explicit verification.

Post-design status: PASS after research and design. The generated research,
data model, preview contract, and quickstart keep the bridge `.qmd`-scoped,
preserve source fidelity, and define explicit build plus manual validation.

## Project Structure

### Documentation (this feature)

```text
specs/001-mermaid-syntax-bridge/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
└── main.ts

specs/
└── 001-mermaid-syntax-bridge/
    ├── plan.md
    ├── research.md
    ├── data-model.md
    ├── quickstart.md
    ├── contracts/
    └── tasks.md

manifest.json
package.json
rollup.config.js
tsconfig.json
```

**Structure Decision**: Use the existing single-package plugin structure. The
feature is implemented in `src/main.ts` with any helper extraction kept inside
`src/` as needed, while planning artifacts live under
`specs/001-mermaid-syntax-bridge/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
