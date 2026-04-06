import {
  Component,
  MarkdownRenderer,
  MarkdownView,
  Plugin,
} from 'obsidian';

import {
  buildMermaidSignature,
  createFallbackMessage,
  extractQuartoMermaidBlocks,
  isQmdPath,
  normalizeCodeContent,
  ParsedFenceBlock,
  toNativeMermaidFence,
} from './mermaidBridge';

const BRIDGE_ATTR = 'data-qmd-mermaid-bridge';
const HIDDEN_ATTR = 'data-qmd-mermaid-hidden';
const ORIGINAL_DISPLAY_ATTR = 'data-qmd-mermaid-original-display';
const SIGNATURE_ATTR = 'data-qmd-mermaid-signature';
const BRIDGE_SCAN_INTERVAL_MS = 1200;

export class MermaidPreviewModeBridge {
  private observers = new Map<HTMLElement, MutationObserver>();
  private pendingRefreshes = new Map<HTMLElement, number>();
  private renderComponents = new Map<HTMLElement, Component>();

  constructor(private readonly plugin: Plugin) {}

  install(): void {
    this.refreshAllMarkdownViews();

    this.plugin.registerEvent(
      this.plugin.app.workspace.on('layout-change', () => {
        this.refreshAllMarkdownViews();
      })
    );

    this.plugin.registerEvent(
      this.plugin.app.workspace.on('file-open', () => {
        this.refreshAllMarkdownViews();
      })
    );

    this.plugin.registerEvent(
      this.plugin.app.vault.on('modify', (file) => {
        if (isQmdPath(file.path)) {
          this.refreshAllMarkdownViews();
        }
      })
    );

    this.plugin.registerInterval(
      window.setInterval(() => {
        this.refreshAllMarkdownViews();
      }, BRIDGE_SCAN_INTERVAL_MS)
    );

    this.plugin.register(() => this.destroy());
  }

  private destroy(): void {
    this.observers.forEach((observer) => observer.disconnect());
    this.observers.clear();

    this.pendingRefreshes.forEach((handle) => window.clearTimeout(handle));
    this.pendingRefreshes.clear();

    this.renderComponents.forEach((component) => component.unload());
    this.renderComponents.clear();

    this.plugin.app.workspace.getLeavesOfType('markdown').forEach((leaf) => {
      if (leaf.view instanceof MarkdownView) {
        this.cleanupContainer(leaf.view.containerEl);
      }
    });
  }

  private refreshAllMarkdownViews(): void {
    this.plugin.app.workspace.getLeavesOfType('markdown').forEach((leaf) => {
      if (!(leaf.view instanceof MarkdownView)) {
        return;
      }

      this.ensureObserver(leaf.view);
      this.scheduleRefresh(leaf.view);
    });
  }

  private ensureObserver(view: MarkdownView): void {
    const container = view.containerEl;
    if (this.observers.has(container)) {
      return;
    }

    const observer = new MutationObserver(() => {
      this.scheduleRefresh(view);
    });

    observer.observe(container, {
      childList: true,
      subtree: true,
    });

    this.observers.set(container, observer);
  }

  private scheduleRefresh(view: MarkdownView): void {
    const container = view.containerEl;
    const existing = this.pendingRefreshes.get(container);
    if (existing) {
      window.clearTimeout(existing);
    }

    const handle = window.setTimeout(() => {
      this.pendingRefreshes.delete(container);
      void this.processView(view);
    }, 50);

    this.pendingRefreshes.set(container, handle);
  }

  private async processView(view: MarkdownView): Promise<void> {
    const container = view.containerEl;
    const sourcePath = view.file?.path;

    if (!sourcePath || !isQmdPath(sourcePath)) {
      this.cleanupContainer(container);
      container.removeAttribute(SIGNATURE_ATTR);
      return;
    }

    const source = this.getViewSource(view);
    const mermaidBlocks = extractQuartoMermaidBlocks(source);
    const nextSignature = buildMermaidSignature(mermaidBlocks);
    const bridgeCount = container.querySelectorAll(`[${BRIDGE_ATTR}]`).length;

    if (
      container.getAttribute(SIGNATURE_ATTR) === nextSignature &&
      (mermaidBlocks.length === 0 || bridgeCount > 0)
    ) {
      return;
    }

    this.cleanupContainer(container);

    if (mermaidBlocks.length === 0) {
      container.setAttribute(SIGNATURE_ATTR, '');
      return;
    }

    const codeBlocks = Array.from(container.querySelectorAll('pre > code'));
    let searchStart = 0;
    let renderedCount = 0;

    for (const block of mermaidBlocks) {
      const match = this.findMatchingCodeBlock(codeBlocks, block, searchStart);
      if (!match) {
        continue;
      }

      searchStart = match.index + 1;
      await this.renderBridge(match.codeElement.parentElement as HTMLElement, block, sourcePath);
      renderedCount += 1;
    }

    container.setAttribute(
      SIGNATURE_ATTR,
      renderedCount === 0 ? '' : nextSignature
    );
  }

  private getViewSource(view: MarkdownView): string {
    try {
      return view.getViewData();
    } catch (_error) {
      return view.editor?.getValue?.() ?? '';
    }
  }

  private findMatchingCodeBlock(
    codeBlocks: Element[],
    block: ParsedFenceBlock,
    searchStart: number
  ): { codeElement: HTMLElement; index: number } | null {
    const expected = normalizeCodeContent(block.body);

    for (let index = searchStart; index < codeBlocks.length; index += 1) {
      const codeElement = codeBlocks[index] as HTMLElement;
      const codeContent = normalizeCodeContent(codeElement.innerText);
      if (codeContent !== expected) {
        continue;
      }

      const parent = codeElement.parentElement;
      if (!parent || parent.hasAttribute(HIDDEN_ATTR)) {
        continue;
      }

      return { codeElement, index };
    }

    return null;
  }

  private async renderBridge(
    preElement: HTMLElement,
    block: ParsedFenceBlock,
    sourcePath: string
  ): Promise<void> {
    const bridgeElement = document.createElement('div');
    bridgeElement.setAttribute(BRIDGE_ATTR, 'true');
    bridgeElement.addClass('qmd-mermaid-bridge');

    if (block.isRenderable) {
      preElement.setAttribute(HIDDEN_ATTR, 'true');
      preElement.setAttribute(ORIGINAL_DISPLAY_ATTR, preElement.style.display);
      preElement.style.display = 'none';

      preElement.insertAdjacentElement('afterend', bridgeElement);

      const renderComponent = new Component();
      this.plugin.addChild(renderComponent);
      this.renderComponents.set(bridgeElement, renderComponent);

      try {
        await MarkdownRenderer.renderMarkdown(
          toNativeMermaidFence(block),
          bridgeElement,
          sourcePath,
          renderComponent
        );
        return;
      } catch (error) {
        bridgeElement.empty();
        const fallback = document.createElement('p');
        fallback.setText(
          createFallbackMessage(
            error instanceof Error ? error.message : 'rendering error'
          )
        );
        bridgeElement.appendChild(fallback);
        preElement.style.display = preElement.getAttribute(ORIGINAL_DISPLAY_ATTR) ?? '';
        preElement.removeAttribute(HIDDEN_ATTR);
      }

      return;
    }

    const fallback = document.createElement('p');
    fallback.setText(createFallbackMessage('block is empty or invalid'));
    bridgeElement.appendChild(fallback);
    preElement.insertAdjacentElement('afterend', bridgeElement);
  }

  private cleanupContainer(container: HTMLElement): void {
    container.querySelectorAll<HTMLElement>(`[${BRIDGE_ATTR}]`).forEach((bridge) => {
      const renderComponent = this.renderComponents.get(bridge);
      if (renderComponent) {
        renderComponent.unload();
        this.renderComponents.delete(bridge);
      }

      bridge.remove();
    });

    container.querySelectorAll<HTMLElement>(`pre[${HIDDEN_ATTR}]`).forEach((pre) => {
      pre.style.display = pre.getAttribute(ORIGINAL_DISPLAY_ATTR) ?? '';
      pre.removeAttribute(HIDDEN_ATTR);
      pre.removeAttribute(ORIGINAL_DISPLAY_ATTR);
    });
  }
}
