# Preview Rendering Contract

## Purpose

Define the user-visible contract for how Quarto Mermaid fences in `.qmd` notes
must behave inside Obsidian preview surfaces.

## Inputs

- A vault note with file extension `.qmd`
- One or more fenced Quarto blocks that explicitly declare Mermaid
- A supported Obsidian preview surface:
  - Reading View
  - Live Preview

## Behavior Contract

1. The bridge activates only for `.qmd` files.
2. A supported Quarto Mermaid fence is treated as Mermaid content for preview
   rendering.
3. The note source remains in Quarto syntax before and after rendering.
4. Valid Mermaid content renders as a diagram in both Reading View and Live
   Preview.
5. Invalid or empty Mermaid content stays visible as source text and shows a
   clear non-rendered fallback.
6. Non-Mermaid Quarto fences are not rendered as Mermaid.
7. Multiple Mermaid blocks preserve document order and do not block one another.

## Supported Fence Shapes

- Exact form: ` ```{mermaid} `
- Common spacing variants that still explicitly declare Mermaid
- Common attribute variants that still explicitly declare Mermaid

## Out of Scope

- Applying the bridge to `.md` or other Markdown-rendered file types
- Rewriting note contents on disk
- Adding hosted rendering services or external export pipelines
- Extending this feature to non-Mermaid Quarto executable blocks

## Verification Scenarios

- Valid single Mermaid block in `.qmd`
- Multiple Mermaid blocks in `.qmd`
- Mermaid block with supported attributes
- Invalid Mermaid block
- Empty Mermaid block
- Non-Mermaid Quarto block
- Similar content in `.md` file remains unchanged
