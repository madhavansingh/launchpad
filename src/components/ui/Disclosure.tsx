import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn.ts';

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  meta?: React.ReactNode;
  content: React.ReactNode;
  defaultOpen?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
  className?: string;
}

export function Accordion({ items, multiple = true, className }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    items.filter((i) => i.defaultOpen).map((i) => i.id)
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (multiple) {
        return isOpen ? prev.filter((x) => x !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  return (
    <div
      className={cn(
        'divide-y divide-[var(--lp-divider)] rounded-[var(--lp-radius-lg)]',
        'border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `accordion-panel-${item.id}`;
        const headerId = `accordion-header-${item.id}`;
        return (
          <div key={item.id}>
            <button
              id={headerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
              className={cn(
                'w-full flex items-center justify-between gap-3 px-4 py-3 text-left',
                'transition-colors duration-[var(--lp-duration-fast)]',
                'hover:bg-[var(--lp-surface-2)]',
                isOpen && 'bg-[var(--lp-surface-2)]/60'
              )}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <ChevronDown
                  className={cn(
                    'w-4 h-4 text-[var(--lp-text-muted)] shrink-0',
                    'transition-transform duration-[var(--lp-duration-base)] ease-[var(--lp-ease-standard)]',
                    isOpen && 'rotate-180 text-[var(--lp-accent)]'
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-[var(--lp-text)] truncate">
                    {item.title}
                  </div>
                  {item.subtitle && (
                    <div className="text-xs text-[var(--lp-text-subtle)] truncate mt-0.5">
                      {item.subtitle}
                    </div>
                  )}
                </div>
              </div>
              {item.meta && <div className="shrink-0">{item.meta}</div>}
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                className="px-4 py-3 border-t border-[var(--lp-divider)] lp-animate-accordion"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export interface CollapsibleSectionProps {
  title: React.ReactNode;
  meta?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: React.ReactNode;
}

export function CollapsibleSection({
  title,
  meta,
  defaultOpen = true,
  open: controlledOpen,
  onOpenChange,
  className,
  children,
}: CollapsibleSectionProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? internalOpen;
  const panelId = useId();

  const handleToggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div className={cn('space-y-1', className)}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleToggle}
        className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-[var(--lp-radius-sm)] text-left hover:bg-[var(--lp-surface-2)] transition-colors duration-[var(--lp-duration-fast)]"
      >
        <span className="flex items-center gap-1.5 min-w-0">
          <ChevronDown
            className={cn(
              'w-3.5 h-3.5 text-[var(--lp-text-muted)] shrink-0 transition-transform duration-[var(--lp-duration-fast)]',
              !isOpen && '-rotate-90'
            )}
            aria-hidden="true"
          />
          <span className="truncate">{title}</span>
        </span>
        {meta && <span className="shrink-0">{meta}</span>}
      </button>
      {isOpen && (
        <div id={panelId} className="lp-animate-accordion">
          {children}
        </div>
      )}
    </div>
  );
}
