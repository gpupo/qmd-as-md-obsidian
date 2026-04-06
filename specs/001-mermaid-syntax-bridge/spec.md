# Feature Specification: Mermaid Syntax Bridge

**Feature Branch**: `001-mermaid-syntax-bridge`  
**Created**: 2026-04-06  
**Status**: Draft  
**Input**: User description: "Mermaid Syntax Bridge a feature that deals with
```{mermaid} in qmd files and change to```mermaid in Obsidian preview

Como um cientista de dados usando Obsidian, eu quero que meus diagramas escritos
no formato Quarto (`{mermaid}`) apareçam visualmente no modo de leitura
(Reading View) do Obsidian para que eu não precise alternar entre editores para
ver meus fluxogramas."

## Clarifications

### Session 2026-04-06

- Q: Which Quarto Mermaid fence variants must be supported in Reading View? → A: Support ` ```{mermaid} ` plus common spacing and attribute variants.
- Q: How should invalid Mermaid blocks appear in Reading View? → A: Show the original block text with a clear non-rendered fallback.
- Q: Where should the syntax bridge apply in Obsidian? → A: Apply it in Reading View and Live Preview.
- Q: Which file types should use the syntax bridge? → A: Apply it only to `.qmd` files.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Render Quarto Mermaid Diagrams (Priority: P1)

As an Obsidian user editing a `.qmd` note, I want Mermaid blocks written in the
Quarto form to appear as visual diagrams in Reading View and Live Preview so I
can review my document without leaving Obsidian.

**Why this priority**: This is the core user value. Without in-app rendered
preview modes, the plugin still forces users to switch editors just to verify
diagram output.

**Independent Test**: Open a `.qmd` note containing a valid Quarto Mermaid block,
switch to Reading View and Live Preview, and confirm a rendered diagram appears
in place of the raw fenced content in both modes.

**Acceptance Scenarios**:

1. **Given** a `.qmd` note contains a fenced block starting with
   ```` ```{mermaid} ````, **When** the user opens Reading View, **Then** the
   diagram is displayed visually in the rendered note.
2. **Given** a `.qmd` note contains multiple valid Quarto Mermaid blocks,
   **When** the user opens Reading View or Live Preview, **Then** each block is
   rendered as its own diagram in document order.
3. **Given** a `.qmd` note contains a Quarto Mermaid fence with supported
   spacing or attributes, **When** the user opens Reading View or Live Preview,
   **Then** the diagram is displayed visually in the rendered note.

---

### User Story 2 - Preserve Authoring Format (Priority: P2)

As a user who writes Quarto documents, I want the source text to remain in the
Quarto Mermaid syntax while editing so my file stays compatible with Quarto and
I do not need to rewrite diagram fences manually.

**Why this priority**: The plugin's purpose is to preserve `.qmd` workflows, not
to force a second authoring format that diverges from Quarto documents.

**Independent Test**: Open a `.qmd` note with a Quarto Mermaid block, switch
between editing, Reading View, and Live Preview, and confirm the file content
remains unchanged.

**Acceptance Scenarios**:

1. **Given** a `.qmd` note contains a Quarto Mermaid block, **When** the user
   returns from Reading View or Live Preview to editing, **Then** the source
   still uses the original Quarto fence syntax and has not been rewritten.
2. **Given** a user saves a `.qmd` note after viewing it in Reading View,
   **When** the file is reopened, **Then** the Mermaid block remains in Quarto
   syntax and still renders in Reading View and Live Preview.

---

### User Story 3 - Handle Unsupported or Invalid Diagram Content Gracefully (Priority: P3)

As a user reviewing `.qmd` notes, I want invalid or incomplete Quarto Mermaid
blocks to fail safely in preview modes so the note remains readable and I can
understand what needs correction.

**Why this priority**: Diagram rendering errors should not break the rest of the
note or hide the original content in a confusing way.

**Independent Test**: Open a `.qmd` note with an invalid Quarto Mermaid block in
Reading View and Live Preview and confirm the note stays readable while the
block remains visible as source text with a clear non-rendered fallback.

**Acceptance Scenarios**:

1. **Given** a `.qmd` note contains an invalid Quarto Mermaid block, **When**
   the user opens Reading View or Live Preview, **Then** the note remains
   readable and the block does not break unrelated content rendering and remains
   visible as source text with a clear non-rendered fallback.
2. **Given** a `.qmd` note contains a fenced block that resembles Quarto syntax
   but is not Mermaid, **When** the user opens Reading View or Live Preview,
   **Then** the block is not rendered as a Mermaid diagram incorrectly.

### Edge Cases

- Supported Quarto Mermaid fences include the exact form ` ```{mermaid} ` and
  common spacing or attribute variants that still explicitly declare Mermaid.
- How does the system handle empty Mermaid blocks in Reading View or Live Preview?
- `.md` files and other Markdown-rendered file types do not use this bridge;
  the feature remains scoped to `.qmd` behavior unless explicitly broadened
  later.
- How does the note behave when one invalid Mermaid block appears alongside
  valid Mermaid blocks in the same document?
- Invalid Mermaid blocks remain visible as source text and include a clear
  non-rendered fallback instead of disappearing or replacing the content with a
  generic-only error state.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Feature scope MUST stay within this single Obsidian plugin and
  improve the `.qmd` reading workflow inside Obsidian.
- **FR-002**: System MUST detect Mermaid diagram fences written in the Quarto
  form within `.qmd` notes during Reading View and Live Preview rendering, including the exact
  ` ```{mermaid} ` fence and common spacing or attribute variants that still
  explicitly declare Mermaid.
- **FR-003**: System MUST render detected Quarto Mermaid fences as visual
  diagrams in Reading View and Live Preview with behavior equivalent to native
  Mermaid code fences from the user's perspective.
- **FR-004**: System MUST preserve the original Quarto fence syntax in the note
  source and MUST NOT rewrite file contents solely to achieve preview behavior.
- **FR-005**: System MUST limit this rendering bridge to `.qmd` notes unless a
  future feature explicitly expands support to other file types.
- **FR-006**: System MUST ignore non-Mermaid Quarto fences and leave them to the
  existing reading behavior.
- **FR-007**: System MUST fail gracefully when Mermaid content is invalid,
  incomplete, or cannot be rendered, without breaking the rest of the note.
  Invalid Mermaid blocks MUST remain visible as source text and include a clear
  non-rendered fallback.
- **FR-008**: System MUST preserve document order and surrounding content when
  multiple Mermaid blocks are present in the same note.
- **FR-009**: System MUST identify whether any Obsidian compatibility,
  manifest, or minimum-version updates are required before release.
- **FR-010**: System MUST define verification that includes build validation and
  Reading View and Live Preview checks for valid, invalid, and mixed-content
  `.qmd` documents.

### Key Entities *(include if feature involves data)*

- **QMD Note**: A vault file with the `.qmd` extension whose content is treated
  like a Markdown-like document inside Obsidian.
- **Quarto Mermaid Block**: A fenced code block authored with Quarto Mermaid
  syntax, including common spacing and attribute variants, that signals the
  user's intent to render a Mermaid diagram.
- **Reading View Render Output**: The visual representation of note content shown
  in Obsidian preview modes, including any rendered diagram or a visible
  source-text fallback for non-rendered Mermaid content.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In validation notes used for release, 100% of valid Quarto
  Mermaid blocks render visually in Reading View and Live Preview without
  requiring users to edit the fence syntax.
- **SC-002**: Users can switch from editing to Reading View or Live Preview and
  confirm the diagram result in one uninterrupted in-app step for the primary
  `.qmd` workflow.
- **SC-003**: In release validation, source fidelity is preserved for 100% of
  tested `.qmd` notes, with no unintended syntax rewrite after viewing or
  saving.
- **SC-004**: Invalid or unsupported Mermaid content does not prevent the rest
  of the note from remaining readable in 100% of validation cases, and the
  original invalid block remains visible with a clear fallback in every tested
  case.

## Assumptions

- Users operate inside a single Obsidian vault and want `.qmd` files to behave
  like first-class notes.
- Users author Mermaid diagrams in Quarto syntax and expect Reading View to
  bridge that syntax automatically for display in Obsidian preview modes.
- The feature is limited to Reading View and Live Preview behavior and does not
  require new editing syntax, hosted services, or expansion into another plugin.
- Verification may combine automated coverage with manual Reading View checks if
  full diagram rendering cannot be validated entirely in automated tests.
