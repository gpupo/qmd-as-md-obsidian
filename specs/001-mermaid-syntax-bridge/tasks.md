---

description: "Task list for Mermaid Syntax Bridge implementation"
---

# Tasks: Mermaid Syntax Bridge

**Input**: Design documents from `/specs/001-mermaid-syntax-bridge/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: This feature uses explicit verification tasks plus final `npm run build` validation. Manual Obsidian checks are required for Reading View and Live Preview behavior.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., [US1], [US2], [US3])
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the feature workspace and reusable validation assets

- [X] T001 Create syntax-bridge module scaffolding in `src/rendering/mermaidBridge.ts` and `src/rendering/previewModeHooks.ts`
- [X] T002 [P] Create manual fixture notes in `specs/001-mermaid-syntax-bridge/manual-fixtures/valid-mermaid.qmd` and `specs/001-mermaid-syntax-bridge/manual-fixtures/mixed-mermaid.qmd`
- [X] T003 [P] Align `specs/001-mermaid-syntax-bridge/quickstart.md` with the fixture note names and validation sequence

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared bridge logic that all user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Implement `.qmd`-only file gating and Quarto Mermaid block discovery in `src/rendering/mermaidBridge.ts`
- [X] T005 [P] Implement shared normalization for exact, spaced, and attributed Quarto Mermaid fences in `src/rendering/mermaidBridge.ts`
- [X] T006 [P] Implement preview-mode registration helpers for Reading View and Live Preview in `src/rendering/previewModeHooks.ts`
- [X] T007 Wire syntax-bridge lifecycle registration and cleanup into `src/main.ts`
- [X] T008 Add source-preservation safeguards for preview-only transformation in `src/main.ts` and `src/rendering/mermaidBridge.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Render Quarto Mermaid Diagrams (Priority: P1) 🎯 MVP

**Goal**: Render supported Quarto Mermaid fences as diagrams in Reading View and Live Preview for `.qmd` notes

**Independent Test**: Open `specs/001-mermaid-syntax-bridge/manual-fixtures/valid-mermaid.qmd` in Obsidian and confirm supported Mermaid blocks render visually in both Reading View and Live Preview

### Verification for User Story 1 ⚠️

- [X] T009 [US1] Document manual validation for valid Mermaid rendering in `specs/001-mermaid-syntax-bridge/quickstart.md`

### Implementation for User Story 1

- [X] T010 [US1] Implement Reading View transformation from Quarto Mermaid fences to renderable Mermaid output in `src/rendering/previewModeHooks.ts`
- [X] T011 [US1] Implement Live Preview transformation from Quarto Mermaid fences to renderable Mermaid output in `src/rendering/previewModeHooks.ts`
- [X] T012 [US1] Connect shared bridge parsing and normalized render output in `src/rendering/mermaidBridge.ts` and `src/main.ts`

**Checkpoint**: User Story 1 should render supported Quarto Mermaid blocks in both preview modes

---

## Phase 4: User Story 2 - Preserve Authoring Format (Priority: P2)

**Goal**: Keep Quarto-authored Mermaid fences unchanged while previewing diagrams

**Independent Test**: Open `specs/001-mermaid-syntax-bridge/manual-fixtures/valid-mermaid.qmd`, switch between editing, Reading View, and Live Preview, then save and reopen the note to confirm the source remains in Quarto syntax

### Verification for User Story 2 ⚠️

- [X] T013 [US2] Document source-fidelity, save, and reopen checks in `specs/001-mermaid-syntax-bridge/quickstart.md`

### Implementation for User Story 2

- [X] T014 [US2] Preserve original Quarto fence text while generating preview-only Mermaid render output in `src/rendering/mermaidBridge.ts`
- [X] T015 [US2] Prevent syntax-bridge activation for non-`.qmd` notes in `src/main.ts` and `src/rendering/previewModeHooks.ts`

**Checkpoint**: User Story 2 should preserve `.qmd` source fidelity and leave `.md` notes unaffected

---

## Phase 5: User Story 3 - Handle Unsupported or Invalid Diagram Content Gracefully (Priority: P3)

**Goal**: Keep invalid, empty, or unsupported Quarto Mermaid content readable without breaking the rest of the note

**Independent Test**: Open `specs/001-mermaid-syntax-bridge/manual-fixtures/mixed-mermaid.qmd` and confirm invalid or empty Mermaid blocks stay visible with fallback text while valid blocks and surrounding content still render correctly

### Verification for User Story 3 ⚠️

- [X] T016 [US3] Document invalid, empty, and mixed-content validation checks in `specs/001-mermaid-syntax-bridge/quickstart.md`

### Implementation for User Story 3

- [X] T017 [US3] Implement visible fallback rendering for invalid or empty Mermaid blocks in `src/rendering/previewModeHooks.ts`
- [X] T018 [US3] Ensure non-Mermaid Quarto fences and neighboring content remain unaffected in `src/rendering/mermaidBridge.ts`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize docs, compatibility review, and release validation

- [X] T019 [P] Review user-facing compatibility notes and update `README.md` and `manifest.json` if release-facing behavior or requirements changed
- [ ] T020 Run `npm run build` and complete the manual validation flow in `specs/001-mermaid-syntax-bridge/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and integrates with the preview bridge from User Story 1
- **User Story 3 (Phase 5)**: Depends on Foundational completion and extends the same bridge with fallback handling
- **Polish (Phase 6)**: Depends on desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: First shippable MVP after Foundational
- **User Story 2 (P2)**: Can begin after Foundational, but is easiest after User Story 1 establishes the render path
- **User Story 3 (P3)**: Can begin after Foundational, but is easiest after User Story 1 establishes the render path

### Within Each User Story

- Verification task first
- Shared bridge logic before mode-specific rendering changes
- Preview integration before release validation
- Complete one story and validate it before moving to the next priority when working solo

### Parallel Opportunities

- `T002` and `T003` can run in parallel during Setup
- `T005` and `T006` can run in parallel after `T004`
- After Foundational, User Stories 2 and 3 can be split across contributors once User Story 1 defines the core render path

---

## Parallel Example: User Story 1

```bash
Task: "Implement Reading View transformation from Quarto Mermaid fences to renderable Mermaid output in src/rendering/previewModeHooks.ts"
Task: "Implement Live Preview transformation from Quarto Mermaid fences to renderable Mermaid output in src/rendering/previewModeHooks.ts"
```

## Parallel Example: User Story 2

```bash
Task: "Preserve original Quarto fence text while generating preview-only Mermaid render output in src/rendering/mermaidBridge.ts"
Task: "Prevent syntax-bridge activation for non-.qmd notes in src/main.ts and src/rendering/previewModeHooks.ts"
```

## Parallel Example: User Story 3

```bash
Task: "Implement visible fallback rendering for invalid or empty Mermaid blocks in src/rendering/previewModeHooks.ts"
Task: "Ensure non-Mermaid Quarto fences and neighboring content remain unaffected in src/rendering/mermaidBridge.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate supported Mermaid rendering in both preview modes
5. Stop for review if an MVP release is desired

### Incremental Delivery

1. Complete Setup + Foundational
2. Deliver User Story 1 for core diagram rendering
3. Deliver User Story 2 for source preservation and non-`.qmd` protection
4. Deliver User Story 3 for invalid-content fallback behavior
5. Finish with docs, build verification, and release validation

### Parallel Team Strategy

1. One contributor completes Setup + Foundational
2. Once the shared bridge exists:
   - Contributor A finishes User Story 1 preview-mode rendering
   - Contributor B finishes User Story 2 source-preservation safeguards
   - Contributor C finishes User Story 3 fallback handling
3. Rejoin for final docs and validation

---

## Notes

- All tasks follow the required checklist format with IDs, optional `[P]`, required story labels in story phases, and exact file paths
- Manual validation is explicit because the repo does not yet have an Obsidian preview test harness
- Suggested MVP scope: Phase 3 only (`US1`)
