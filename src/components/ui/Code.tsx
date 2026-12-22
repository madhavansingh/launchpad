import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '../../lib/cn.ts';

export interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be denied in insecure/restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={copied ? copiedLabel : label}
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1 rounded-[var(--lp-radius-sm)]',
        'text-[11px] font-mono text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)]',
        'hover:bg-[var(--lp-surface-3)] transition-colors duration-[var(--lp-duration-fast)]',
        copied && 'text-[var(--lp-success)]',
        className
      )}
    >
      {copied ? (
        <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export function CodeBlock({ code, language, title, className }: CodeBlockProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--lp-radius-lg)] overflow-hidden border border-[var(--lp-border)] bg-[var(--lp-code-bg)]',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[var(--lp-surface-2)] border-b border-[var(--lp-divider)]">
        <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] truncate">
          {title || language || 'code'}
        </span>
        <CopyButton value={code} />
      </div>
      <pre className="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto text-[var(--lp-code-text)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
