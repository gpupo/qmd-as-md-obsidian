# PRD — QMD as Markdown for Obsidian

## 1. Context

- Obsidian users increasingly work with Quarto (`.qmd`) files that mix Markdown and executable code.
- Native Obsidian handling of `.qmd` is limited, forcing users to switch tools or rely on export-based workflows.
- This plugin lets users edit and compile `.qmd` directly inside Obsidian, treating them like Markdown notes.

## 2. Problem (Detailed)

- Who is affected:
  - Obsidian users who author Quarto documents, especially data scientists and technical writers.
- When/where it occurs:
  - While editing `.qmd` in Obsidian vaults and needing preview/compilation without external editors or export steps.
- Impact (quantify if possible):
  - Workflow fragmentation: users juggle Obsidian plus RStudio/VS Code or exporters to manage Quarto content.
  - Higher friction for adopting Quarto inside existing Obsidian-centric knowledge bases.

## 3. Objective

- Enable users to open, edit, and compile `.qmd` files in Obsidian with parity to regular Markdown notes, reducing external tool switching by at least one step per edit–preview cycle (assumption).

## 4. Proposed Solution

- Treat `.qmd` files as first-class Markdown-like documents in Obsidian, including basic editing and viewing.
- Provide an in-app command to run Quarto preview/compile on the current `.qmd` without exporting or relocating files.
- Integrate with Obsidian’s file detection so `.qmd` is linkable and appears naturally in vault navigation.

## 5. Alternatives Considered

- Use RStudio or VS Code exclusively for `.qmd` (requires leaving Obsidian; breaks single-vault workflow).
- Use “Quarto Exporter” to convert Markdown to `.qmd` in a separate structure (extra export step, fragmented sources).
- Use “Ridian” only for code execution in Markdown (does not address native `.qmd` editing and compilation).

## 6. MVP Scope

- Core features:
  - Open and edit `.qmd` files as Markdown in Obsidian.
  - Run Quarto preview/compile on the current `.qmd` file from Obsidian.
  - Support Obsidian file detection for `.qmd` links.
- Explicitly out of scope:
  - Advanced in-editor execution of code cells. (covered by other plugins; assumption)
  - Rich CSS theming and callout styling beyond basic support.

## 7. User Journey

- Trigger:
  - User opens or creates a `.qmd` file in their Obsidian vault.
- Key actions:
  - Edit content as usual, then invoke Quarto preview/compile from a command or UI control.
- Expected outcome:
  - The `.qmd` is compiled or previewed by Quarto while remaining in place, and the user continues working in Obsidian.

## 8. Success Metrics

- Adoption:
  - Number of active vaults with `.qmd` files opened per week (assumption).
- Retention or engagement:
  - Frequency of Quarto preview/compile commands per active `.qmd` user per week (assumption).

## 9. Assumptions

- Users already have Quarto installed and configured on their systems.
- Target users prioritize staying inside Obsidian over using dedicated IDEs.
- Obsidian 0.10.12+ is available in the target user base.

## 10. Risks

- Product risks:
  - Overlap and confusion with other Quarto-related plugins (Ridian, Quarto Exporter).
  - Limited appeal if users only occasionally use `.qmd`.
- Execution risks:
  - Obsidian plugin API changes (alpha status) may break functionality.
  - Quarto or Obsidian updates can impact preview/compile reliability.
