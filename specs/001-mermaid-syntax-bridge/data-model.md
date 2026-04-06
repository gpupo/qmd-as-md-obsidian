# Data Model: Mermaid Syntax Bridge

## QmdNote

- **Description**: A vault file with extension `.qmd` that the plugin treats as
  a Markdown-like document.
- **Key fields**:
  - `path`: vault-relative path used for file-type gating
  - `extension`: must equal `qmd` for the bridge to activate
  - `content`: note body supplied to Obsidian rendering flows
- **Validation rules**:
  - The syntax bridge MUST NOT activate for non-`.qmd` files.
  - The note content MUST remain unchanged after rendering.

## QuartoMermaidBlock

- **Description**: A Quarto fenced code block that explicitly declares Mermaid
  content and may include common spacing or supported inline attributes.
- **Key fields**:
  - `openingFence`: original Quarto fence text such as ` ```{mermaid} ` or a
    supported variant
  - `body`: Mermaid diagram source between the opening and closing fences
  - `attributes`: optional attribute text preserved from the Quarto fence
  - `isValidRenderable`: whether the block is suitable for native Mermaid
    rendering
- **Validation rules**:
  - The block MUST explicitly declare Mermaid.
  - Non-Mermaid Quarto fences MUST remain untouched.
  - Empty or invalid diagram bodies MUST produce fallback output instead of
    disappearing.

## PreviewRenderTarget

- **Description**: The Obsidian preview surface that displays the transformed
  or fallback rendering for a `QuartoMermaidBlock`.
- **Key fields**:
  - `mode`: `reading-view` or `live-preview`
  - `renderedState`: `rendered-diagram` or `fallback-source`
  - `sourceBlockRef`: link to the originating `QuartoMermaidBlock`
- **Validation rules**:
  - Preview order MUST match the source document order.
  - A failure in one block MUST NOT prevent other content from rendering.

## State Transitions

- `QuartoMermaidBlock` in `.qmd` note + supported preview mode + valid body ->
  `PreviewRenderTarget.renderedState = rendered-diagram`
- `QuartoMermaidBlock` in `.qmd` note + supported preview mode + invalid or
  empty body -> `PreviewRenderTarget.renderedState = fallback-source`
- Any non-`.qmd` note or non-Mermaid Quarto fence -> no syntax bridge applied
