import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn.ts';

export interface SidebarSectionProps {
  label: string;
  collapsed?: boolean;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function SidebarSection({
  label,
  collapsed = false,
  defaultOpen = true,
  children,
}: SidebarSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const groupId = useId();

  if (collapsed) {
    return (
      <div className="space-y-1 pt-2 first:pt-0 border-t first:border-t-0 border-[var(--lp-divider)]">
        {children}
      </div>
    );
  }

  return (
    <div className="space-y-0.5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={groupId}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[var(--lp-radius-sm)] text-left group hover:bg-[var(--lp-surface-2)]/60 transition-colors"
      >
        <span className="lp-type-eyebrow group-hover:text-[var(--lp-text-secondary)] transition-colors">
          {label}
        </span>
        <ChevronDown
          className={cn(
            'w-3 h-3 text-[var(--lp-text-muted)] shrink-0 transition-transform duration-[var(--lp-duration-fast)]',
            !open && '-rotate-90'
          )}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div id={groupId} className="space-y-0.5 pt-0.5">
          {children}
        </div>
      )}
    </div>
  );
}
