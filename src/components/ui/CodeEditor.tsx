import React, { useMemo, useRef, useState } from 'react';
import { cn } from '../../lib/cn.ts';

export interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  language?: string;
  ariaLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  minHeight?: number;
  maxHeight?: number;
  className?: string;
  showStatusBar?: boolean;
  statusRight?: React.ReactNode;
}

const AUTO_CLOSE_PAIRS: Record<string, string> = {
  '(': ')',
  '[': ']',
  '{': '}',
  '"': '"',
  "'": "'",
};

const CLOSING_CHARS = new Set(Object.values(AUTO_CLOSE_PAIRS));

export function CodeEditor({
  value,
  onChange,
  onKeyDown,
  language,
  ariaLabel = 'Code editor',
  placeholder,
  disabled = false,
  readOnly = false,
  minHeight = 320,
  maxHeight,
  className,
  showStatusBar = true,
  statusRight,
}: CodeEditorProps) {
  const gutterRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [cursor, setCursor] = useState<{ line: number; col: number }>({ line: 1, col: 1 });

  const lineCount = useMemo(() => Math.max(1, value.split('\n').length), [value]);

  const updateCursor = (el: HTMLTextAreaElement) => {
    const before = el.value.slice(0, el.selectionStart || 0);
    const lines = before.split('\n');
    setCursor({ line: lines.length, col: (lines[lines.length - 1]?.length || 0) + 1 });
  };

  const syncScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || disabled || readOnly) return;

    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    // Tab / Shift+Tab indentation (2 spaces)
    if (e.key === 'Tab') {
      e.preventDefault();
      if (start === end && !e.shiftKey) {
        const next = `${value.slice(0, start)}  ${value.slice(end)}`;
        onChange(next);
        requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + 2;
          updateCursor(el);
        });
        return;
      }

      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const lineEndIdx = value.indexOf('\n', end);
      const lineEnd = lineEndIdx === -1 ? value.length : lineEndIdx;
      const block = value.slice(lineStart, lineEnd);
      const lines = block.split('\n');

      if (e.shiftKey) {
        let removedFirst = 0;
        let totalRemoved = 0;
        const updated = lines
          .map((line, i) => {
            if (line.startsWith('  ')) {
              if (i === 0) removedFirst = 2;
              totalRemoved += 2;
              return line.slice(2);
            }
            if (line.startsWith(' ') || line.startsWith('\t')) {
              if (i === 0) removedFirst = 1;
              totalRemoved += 1;
              return line.slice(1);
            }
            return line;
          })
          .join('\n');
        onChange(`${value.slice(0, lineStart)}${updated}${value.slice(lineEnd)}`);
        requestAnimationFrame(() => {
          el.selectionStart = Math.max(lineStart, start - removedFirst);
          el.selectionEnd = Math.max(el.selectionStart, end - totalRemoved);
          updateCursor(el);
        });
      } else {
        const updated = lines.map((line) => `  ${line}`).join('\n');
        onChange(`${value.slice(0, lineStart)}${updated}${value.slice(lineEnd)}`);
        requestAnimationFrame(() => {
          el.selectionStart = start + 2;
          el.selectionEnd = end + lines.length * 2;
          updateCursor(el);
        });
      }
      return;
    }

    // Enter preserves indentation and bumps after { or :
    if (e.key === 'Enter' && start === end) {
      e.preventDefault();
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const indent = (currentLine.match(/^\s*/) || [''])[0];
      const prevChar = value[start - 1];
      const nextChar = value[start];
      const shouldIndent = prevChar === '{' || prevChar === ':';

      if (prevChar === '{' && nextChar === '}') {
        const insert = `\n${indent}  \n${indent}`;
        onChange(`${value.slice(0, start)}${insert}${value.slice(end)}`);
        requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + indent.length + 3;
          updateCursor(el);
        });
        return;
      }

      const insert = `\n${indent}${shouldIndent ? '  ' : ''}`;
      onChange(`${value.slice(0, start)}${insert}${value.slice(end)}`);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + insert.length;
        updateCursor(el);
      });
      return;
    }

    // Auto-close brackets and quotes
    if (AUTO_CLOSE_PAIRS[e.key] && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const close = AUTO_CLOSE_PAIRS[e.key];
      // Skip over existing quote if typing the same quote with no selection
      if ((e.key === '"' || e.key === "'") && start === end && value[start] === e.key) {
        e.preventDefault();
        requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + 1;
          updateCursor(el);
        });
        return;
      }
      if (start !== end) {
        e.preventDefault();
        const selected = value.slice(start, end);
        onChange(`${value.slice(0, start)}${e.key}${selected}${close}${value.slice(end)}`);
        requestAnimationFrame(() => {
          el.selectionStart = start + 1;
          el.selectionEnd = end + 1;
          updateCursor(el);
        });
        return;
      }
      const nextChar = value[start];
      if (!nextChar || /[\s)\]},;:]/.test(nextChar)) {
        e.preventDefault();
        onChange(`${value.slice(0, start)}${e.key}${close}${value.slice(end)}`);
        requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + 1;
          updateCursor(el);
        });
        return;
      }
    }

    // Skip over closing bracket if already immediately ahead
    if (CLOSING_CHARS.has(e.key) && start === end && value[start] === e.key && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 1;
        updateCursor(el);
      });
    }
  };

  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden bg-[var(--lp-code-bg)] text-[var(--lp-code-text)]',
        'border border-[var(--lp-border)] focus-within:border-[var(--lp-accent)]',
        'transition-colors duration-[var(--lp-duration-fast)]',
        className
      )}
    >
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="select-none overflow-hidden py-3.5 pl-3 pr-2.5 text-right font-mono text-[12px] leading-[1.65] text-[var(--lp-text-muted)] border-r border-[var(--lp-divider)] bg-[#0A0A0A] shrink-0 min-w-[2.75rem]"
          style={{
            minHeight,
            ...(maxHeight ? { maxHeight } : {}),
          }}
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx + 1} className="tabular-nums">
              {idx + 1}
            </div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            updateCursor(e.currentTarget);
          }}
          onScroll={syncScroll}
          onKeyDown={handleKeyDown}
          onClick={(e) => updateCursor(e.currentTarget)}
          onKeyUp={(e) => updateCursor(e.currentTarget)}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          disabled={disabled}
          readOnly={readOnly}
          placeholder={placeholder}
          aria-label={ariaLabel}
          className={cn(
            'flex-1 w-full py-3.5 px-3.5 bg-transparent text-[var(--lp-code-text)] font-mono text-[13px] leading-[1.65]',
            'placeholder:text-[var(--lp-text-muted)] focus:outline-none resize-none overflow-auto',
            'whitespace-pre tabular-nums',
            disabled && 'opacity-60 cursor-not-allowed'
          )}
          style={{
            minHeight,
            ...(maxHeight ? { maxHeight } : {}),
            tabSize: 2,
          }}
        />
      </div>

      {showStatusBar && (
        <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-t border-[var(--lp-divider)] bg-[#0C0C0C] text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
          <div className="flex items-center gap-3 min-w-0">
            {language && <span className="uppercase tracking-wider text-[var(--lp-accent)]">{language}</span>}
            <span>
              Ln {cursor.line}, Col {cursor.col}
            </span>
            <span className="hidden sm:inline">{lineCount} lines</span>
          </div>
          {statusRight && <div className="truncate">{statusRight}</div>}
        </div>
      )}
    </div>
  );
}
