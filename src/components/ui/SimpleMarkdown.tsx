import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|_[^_\n]+_)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#1E293B] font-mono text-[11px] text-[#635BFF] dark:text-[#A5B4FC]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length >= 4) {
      return (
        <strong key={i} className="font-semibold text-[#111827] dark:text-[#F8FAFC]">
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

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="my-3 rounded-lg overflow-hidden border border-[#1E293B] bg-[#0F172A]">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#1E293B]/60 text-[10px] text-[#94A3B8] font-mono">
        <span>{lang || 'code'}</span>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-1 hover:text-white"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-3.5 text-xs font-mono text-[#E2E8F0] overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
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
      blocks.push(<CodeBlock key={`code-${i}`} code={codeLines.join('\n')} lang={lang} />);
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const lvl = hMatch[1].length;
      const text = hMatch[2].trim();
      if (lvl === 1) {
        blocks.push(
          <h1 key={`h-${i}`} className="font-display text-lg font-bold mt-4 mb-2 text-[#111827] dark:text-[#F8FAFC]">
            {renderInline(text)}
          </h1>
        );
      } else if (lvl === 2) {
        blocks.push(
          <h2 key={`h-${i}`} className="font-display text-base font-bold mt-4 mb-1.5 text-[#111827] dark:text-[#F8FAFC]">
            {renderInline(text)}
          </h2>
        );
      } else {
        blocks.push(
          <h3 key={`h-${i}`} className="font-display text-sm font-semibold mt-3 mb-1 text-[#111827] dark:text-[#F8FAFC]">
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
        <ul key={`ul-${i}`} className="list-disc pl-5 space-y-1 my-2 text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1]">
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
        <div key={`tbl-${i}`} className="my-3 overflow-x-auto rounded-lg border border-[#E2E8F0] dark:border-[#1E293B]">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#F8FAFC] dark:bg-[#0B0F19]">
              <tr>
                {headerCells.map((hc, idx) => (
                  <th key={idx} className="px-3 py-2 font-semibold border-b border-[#E2E8F0] dark:border-[#1E293B]">
                    {renderInline(hc)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className="border-b last:border-b-0 border-[#E2E8F0] dark:border-[#1E293B]">
                  {r.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-[#334155] dark:text-[#CBD5E1]">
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
      <p key={`p-${i}`} className="my-2 text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return <div>{blocks}</div>;
}
