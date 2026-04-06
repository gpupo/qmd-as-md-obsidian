export interface ParsedFenceBlock {
  openingFence: string;
  info: string;
  attributes: string;
  body: string;
  raw: string;
  isQuartoMermaid: boolean;
  isRenderable: boolean;
}

const QUARTO_MERMAID_INFO_PATTERN = /^\{\s*mermaid(?:\s+[^}]*)?\s*\}$/i;

export function isQmdPath(path: string | null | undefined): boolean {
  return !!path && path.toLowerCase().endsWith('.qmd');
}

export function parseFencedCodeBlocks(source: string): ParsedFenceBlock[] {
  const lines = source.split(/\r?\n/);
  const blocks: ParsedFenceBlock[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.startsWith('```')) {
      continue;
    }

    const info = line.slice(3).trim();
    const bodyLines: string[] = [];
    const openingFence = line;
    let closingFence = '';
    let cursor = index + 1;

    while (cursor < lines.length) {
      const currentLine = lines[cursor];
      if (currentLine.startsWith('```')) {
        closingFence = currentLine;
        break;
      }

      bodyLines.push(currentLine);
      cursor += 1;
    }

    if (!closingFence) {
      continue;
    }

    const body = bodyLines.join('\n');
    const attributes = extractAttributes(info);
    const isQuartoMermaid = QUARTO_MERMAID_INFO_PATTERN.test(info);

    blocks.push({
      openingFence,
      info,
      attributes,
      body,
      raw: [openingFence, ...bodyLines, closingFence].join('\n'),
      isQuartoMermaid,
      isRenderable: isQuartoMermaid && body.trim().length > 0,
    });

    index = cursor;
  }

  return blocks;
}

export function extractQuartoMermaidBlocks(source: string): ParsedFenceBlock[] {
  return parseFencedCodeBlocks(source).filter((block) => block.isQuartoMermaid);
}

export function toNativeMermaidFence(block: ParsedFenceBlock): string {
  const body = block.body.endsWith('\n') ? block.body : `${block.body}\n`;
  return `\`\`\`mermaid\n${body}\`\`\``;
}

export function buildMermaidSignature(blocks: ParsedFenceBlock[]): string {
  return blocks
    .map((block, index) => {
      return [
        index,
        block.openingFence,
        block.body.replace(/\r/g, ''),
        block.attributes,
      ].join('::');
    })
    .join('||');
}

export function normalizeCodeContent(content: string): string {
  return content.replace(/\r/g, '').replace(/\n+$/, '');
}

export function createFallbackMessage(reason: string): string {
  return `Mermaid preview unavailable: ${reason}`;
}

function extractAttributes(info: string): string {
  if (!QUARTO_MERMAID_INFO_PATTERN.test(info)) {
    return '';
  }

  const inner = info.trim().slice(1, -1).trim();
  if (!inner.toLowerCase().startsWith('mermaid')) {
    return '';
  }

  return inner.slice('mermaid'.length).trim();
}
