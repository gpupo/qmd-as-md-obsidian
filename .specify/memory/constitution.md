<!--
Sync Impact Report
- Version change: template/unversioned -> 1.0.0
- Modified principles:
  - Template Principle 1 -> I. Single-Plugin Scope
  - Template Principle 2 -> II. Markdown-Parity QMD Workflow
  - Template Principle 3 -> III. Local-First Quarto Execution
  - Template Principle 4 -> IV. Obsidian Compatibility First
  - Template Principle 5 -> V. Verification and Release Discipline
- Added sections:
  - Product Constraints
  - Delivery Workflow
- Removed sections:
  - None
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/spec-template.md
  - ✅ .specify/templates/tasks-template.md
  - ⚠ pending review not applicable: .specify/templates/commands/ (directory absent)
- Runtime guidance reviewed:
  - ✅ README.md reviewed; no principle-specific changes required
- Follow-up TODOs:
  - None
-->
# QMD as Markdown Obsidian Plugin Constitution

## Core Principles

### I. Single-Plugin Scope
This repository MUST remain focused on one Obsidian community plugin: QMD as
Markdown for Obsidian. Requirements, plans, and implementation tasks MUST
optimize the authoring, viewing, linking, and Quarto-driven preview/compile
workflow for `.qmd` files inside Obsidian. Work that introduces another plugin,
another product surface, or unrelated platform ambitions is out of scope unless
the PRD is explicitly amended first.

Rationale: keeping one product boundary prevents architectural drift and avoids
spending effort on adjacent tools that do not improve this plugin directly.

### II. Markdown-Parity QMD Workflow
Every feature MUST preserve the plugin's primary promise: `.qmd` files behave as
first-class Markdown-like notes inside an Obsidian vault. Changes MUST support
natural vault navigation, linking, and editing without export-based detours.
Feature proposals that add complexity while weakening editing parity or vault
integration MUST be rejected.

Rationale: the product exists to remove context switching for Obsidian users who
author Quarto documents.

### III. Local-First Quarto Execution
Quarto preview and compile features MUST operate on the user's local files and
installed Quarto tooling. The plugin MUST not depend on hosted services,
external sync layers, or hidden export pipelines to deliver its core workflow.
When Quarto is unavailable or execution fails, the plugin MUST surface a clear,
actionable error instead of silently failing.

Rationale: the PRD assumes users already have Quarto installed and want to stay
inside Obsidian while working on in-place `.qmd` documents.

### IV. Obsidian Compatibility First
Implementation decisions MUST stay aligned with Obsidian plugin APIs,
community-plugin packaging, and the declared minimum app version. Changes MUST
avoid breaking standard vault behavior for non-`.qmd` files and MUST consider
whether behavior remains safe on supported desktop and mobile environments. If a
capability is platform-dependent, the limitation MUST be documented in the spec,
task list, and user-facing behavior.

Rationale: plugin value is lost if feature work outpaces what the Obsidian
runtime and distribution model can support reliably.

### V. Verification and Release Discipline
Every shipped change MUST include verification proportional to risk:
`npm run build` MUST pass, impacted `.qmd` workflows MUST be manually validated,
and release-facing metadata MUST stay synchronized across implementation and
docs. Specs and task lists MUST define how a change is verified; work is not
complete until build, behavior, and versioning evidence are recorded.

Rationale: plugin regressions are user-visible immediately, and lightweight but
explicit release discipline is the most reliable way to protect behavior.

## Product Constraints

- The product is a single Obsidian extension implemented in TypeScript against
  the Obsidian plugin API.
- Core scope includes opening, editing, linking, and previewing/compiling `.qmd`
  files in place.
- Advanced code-cell execution, rich theme systems, and unrelated plugin
  ecosystems remain out of scope unless the PRD is amended.
- User machines are assumed to provide Quarto; the plugin integrates with that
  local installation rather than bundling a separate execution environment.

## Delivery Workflow

- Every feature spec MUST state how it improves the `.qmd` workflow inside
  Obsidian and MUST identify any Obsidian or Quarto dependency assumptions.
- Every implementation plan MUST pass a Constitution Check covering
  single-plugin scope, Markdown-parity behavior, local-first Quarto execution,
  compatibility constraints, and required verification.
- Every task list MUST include explicit verification work for build success and
  the affected user journey. Testing may be manual, automated, or both, but it
  MUST be named rather than implied.
- Changes to manifest metadata, minimum app version, commands, or user-facing
  behavior MUST also update the relevant documentation before release.

## Governance

This constitution supersedes conflicting planning or implementation habits for
this repository. Amendments MUST be recorded in `.specify/memory/constitution.md`
and reflected in the dependent templates within the same change. Versioning
follows semantic versioning for governance:

- MAJOR: removes or materially redefines a principle or governance requirement
- MINOR: adds a new principle or materially expands required practice
- PATCH: clarifies wording without changing governance intent

Compliance review is mandatory at plan creation, task generation, implementation
review, and release preparation. Any exception MUST be documented with a clear
justification in the relevant plan or pull request.

**Version**: 1.0.0 | **Ratified**: 2026-04-06 | **Last Amended**: 2026-04-06
