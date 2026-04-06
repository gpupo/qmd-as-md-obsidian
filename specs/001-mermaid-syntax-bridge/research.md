# Research: Mermaid Syntax Bridge

## Decision 1: Scope the bridge to `.qmd` notes only

- **Decision**: Run the Mermaid syntax bridge only when the active rendered file
  has the `.qmd` extension.
- **Rationale**: The product promise is Quarto support inside Obsidian, not a
  global markdown syntax rewrite. Keeping the bridge `.qmd`-only avoids changing
  normal Markdown behavior and keeps the feature aligned with the constitution.
- **Alternatives considered**:
  - Apply to all Markdown notes: rejected because it changes behavior outside
    the plugin's product boundary.
  - Apply to every rendered Markdown-like file: rejected because it increases
    regression risk without improving the defined user story.

## Decision 2: Support common Quarto Mermaid fence variants

- **Decision**: Recognize the exact ` ```{mermaid} ` fence and common spacing or
  attribute variants that still explicitly declare Mermaid.
- **Rationale**: Real `.qmd` documents frequently include attributes, captions,
  or spaced braces. Supporting only the literal fence would under-serve common
  Quarto authoring patterns and create avoidable false negatives.
- **Alternatives considered**:
  - Support only the exact fence: rejected because it is too narrow for common
    Quarto documents.
  - Treat any Quarto fenced block containing `mermaid` anywhere as supported:
    rejected because it risks matching unrelated content too loosely.

## Decision 3: Preserve source text and transform only the rendered view

- **Decision**: Convert Quarto Mermaid fences to native Mermaid rendering only
  in the preview pipeline, without rewriting the underlying note text.
- **Rationale**: The spec requires Quarto compatibility and source fidelity.
  Render-time transformation keeps the file valid for Quarto while still giving
  users diagram previews inside Obsidian.
- **Alternatives considered**:
  - Rewrite note contents to native Mermaid fences: rejected because it breaks
    Quarto-authored source and violates the preservation requirement.
  - Require users to maintain two diagram formats: rejected because it defeats
    the feature's purpose.

## Decision 4: Use mode-specific rendering hooks for Reading View and Live Preview

- **Decision**: Plan for two render integration points: one for Reading View and
  one for Live Preview, with shared detection and normalization logic.
- **Rationale**: The clarified spec explicitly includes both preview modes.
  Treating detection and normalization as shared logic reduces drift, while
  separate integration points accommodate Obsidian's distinct rendering paths.
- **Alternatives considered**:
  - Implement Reading View only: rejected because it no longer satisfies the
    clarified scope.
  - Implement separate parsing logic per mode: rejected because duplicated
    parsing increases maintenance risk and inconsistency.

## Decision 5: Invalid Mermaid blocks stay visible with a fallback

- **Decision**: When a Quarto Mermaid block is invalid or empty, keep the source
  block visible and attach a clear non-rendered fallback rather than hiding it.
- **Rationale**: Users need to see the authored content to fix it. A visible
  fallback preserves readability and prevents silent failure.
- **Alternatives considered**:
  - Hide the block completely: rejected because it obscures user content.
  - Replace the block with a generic-only error message: rejected because it
    removes the exact content users need to correct.

## Decision 6: Validation strategy is build plus manual preview checks

- **Decision**: Validate the feature with `npm run build` and manual Obsidian
  checks covering valid fences, attribute variants, invalid content, mixed valid
  and invalid diagrams, and non-`.qmd` notes.
- **Rationale**: The repository does not currently include an automated test
  harness for Obsidian preview rendering. Build verification plus explicit
  manual scenarios is the highest-signal validation available for this feature.
- **Alternatives considered**:
  - Require automated rendering tests before any implementation: rejected for
    now because there is no existing preview test harness in the repo.
  - Rely on ad hoc manual checks only: rejected because the constitution
    requires explicit, repeatable verification.
