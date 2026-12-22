import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn.ts';

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps<T extends string = string> {
  items: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel = 'Section tabs',
  className,
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'flex items-center gap-1 border-b border-[var(--lp-divider)] overflow-x-auto',
        className
      )}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            tabIndex={active ? 0 : -1}
            aria-selected={active}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => {
              const enabled = items.filter((it) => !it.disabled);
              const pos = enabled.findIndex((it) => it.id === item.id);
              if (pos === -1) return;
              let next: TabItem<T> | undefined;
              if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
              else if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
              else if (e.key === 'Home') next = enabled[0];
              else if (e.key === 'End') next = enabled[enabled.length - 1];
              if (next) {
                e.preventDefault();
                onChange(next.id);
                const nextDomIdx = items.findIndex((it) => it.id === next!.id);
                const btns = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
                btns?.[nextDomIdx]?.focus();
              }
            }}
            className={cn(
              'relative inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium whitespace-nowrap shrink-0',
              'transition-colors duration-[var(--lp-duration-fast)]',
              'disabled:opacity-40 disabled:pointer-events-none',
              active
                ? 'text-[var(--lp-text)]'
                : 'text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)]'
            )}
          >
            {item.icon && <span className={active ? 'text-[var(--lp-accent)]' : 'text-[var(--lp-text-muted)]'}>{item.icon}</span>}
            <span>{item.label}</span>
            {typeof item.count === 'number' && (
              <span
                className={cn(
                  'text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded-[var(--lp-radius-sm)]',
                  active
                    ? 'bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                    : 'bg-[var(--lp-surface-2)] text-[var(--lp-text-subtle)]'
                )}
              >
                {item.count.toLocaleString()}
              </span>
            )}
            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--lp-accent)]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export interface SegmentedControlProps<T extends string = string> {
  items: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function SegmentedControl<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel = 'View selector',
  size = 'sm',
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-0.5 p-1 rounded-[var(--lp-radius-md)]',
        'bg-[var(--lp-surface-1)] border border-[var(--lp-border)]',
        className
      )}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            tabIndex={active ? 0 : -1}
            aria-selected={active}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => {
              const enabled = items.filter((it) => !it.disabled);
              const pos = enabled.findIndex((it) => it.id === item.id);
              if (pos === -1) return;
              let next: TabItem<T> | undefined;
              if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
              else if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
              else if (e.key === 'Home') next = enabled[0];
              else if (e.key === 'End') next = enabled[enabled.length - 1];
              if (next) {
                e.preventDefault();
                onChange(next.id);
                const nextDomIdx = items.findIndex((it) => it.id === next!.id);
                const btns = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
                btns?.[nextDomIdx]?.focus();
              }
            }}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[var(--lp-radius-sm)] font-medium whitespace-nowrap shrink-0',
              'transition-colors duration-[var(--lp-duration-fast)]',
              'disabled:opacity-40 disabled:pointer-events-none',
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm',
              active
                ? 'bg-[var(--lp-surface-3)] text-[var(--lp-text)] border border-[var(--lp-border-strong)]'
                : 'text-[var(--lp-text-secondary)] border border-transparent hover:text-[var(--lp-text)]'
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 min-w-0', className)}>
      <ol className="flex items-center gap-1.5 min-w-0 text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-[var(--lp-text-muted)] shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast || !item.onClick ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(
                    'truncate',
                    isLast
                      ? 'font-semibold text-[var(--lp-text)]'
                      : 'text-[var(--lp-text-secondary)]'
                  )}
                >
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] transition-colors truncate"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
