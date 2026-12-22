import React from 'react';
import { CodeBlock } from './Code.tsx';

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|_[^_\n]+_)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded-[var(--lp-radius-sm)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] font-mono text-[11px] text-[var(--lp-accent)]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length >= 4) {
      return (
        <strong key={i} className="font-semibold text-[var(--lp-text)]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (
      ((tok.startsWith('*') && tok.endsWith('*')) || (tok.startsWith('_') && tok.endsWith('_'))) &&
      tok.length >= 2
    ) {
      return <em key={i}>{tok.slice(1, -1)}</em>;
    }
    return tok;
  });
}

export function SimpleMarkdown({ content }: { content: string }) {
  const blocks: React.ReactNode[] = [];
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push(<CodeBlock key={`code-${i}`} className="my-3" code={codeLines.join('\n')} language={lang} />);
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const lvl = hMatch[1].length;
      const text = hMatch[2].trim();
      if (lvl === 1) {
        blocks.push(
          <h1 key={`h-${i}`} className="font-display text-lg font-bold mt-4 mb-2 text-[var(--lp-text)]">
            {renderInline(text)}
          </h1>
        );
      } else if (lvl === 2) {
        blocks.push(
          <h2 key={`h-${i}`} className="font-display text-base font-bold mt-4 mb-1.5 text-[var(--lp-text)]">
            {renderInline(text)}
          </h2>
        );
      } else {
        blocks.push(
          <h3 key={`h-${i}`} className="font-display text-sm font-semibold mt-3 mb-1 text-[var(--lp-text)]">
            {renderInline(text)}
          </h3>
        );
      }
      i++;
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(
          <li key={`li-${i}`} className="leading-relaxed">
            {renderInline(lines[i].replace(/^\s*[-*]\s+/, ''))}
          </li>
        );
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="list-disc pl-5 space-y-1 my-2 text-xs sm:text-sm text-[var(--lp-text-secondary)]">
          {items}
        </ul>
      );
      continue;
    }

    // Table block (simple pipe-delimited markdown table)
    if (line.trim().startsWith('|') && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim())) {
      const headerCells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
        i++;
      }
      blocks.push(
        <div key={`tbl-${i}`} className="my-3 overflow-x-auto rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)]">
          <table className="w-full text-xs text-left">
            <thead className="bg-[var(--lp-surface-2)]">
              <tr>
                {headerCells.map((hc, idx) => (
                  <th
                    key={idx}
                    className="px-3 py-2 font-semibold text-[var(--lp-text-subtle)] border-b border-[var(--lp-divider)]"
                  >
                    {renderInline(hc)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--lp-divider)]">
              {rows.map((r, rIdx) => (
                <tr key={rIdx}>
                  {r.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-[var(--lp-text-secondary)]">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Empty line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Paragraph
    blocks.push(
      <p key={`p-${i}`} className="my-2 text-xs sm:text-sm text-[var(--lp-text-secondary)] leading-relaxed">
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return <div>{blocks}</div>;
}
