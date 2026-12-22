import React from 'react';
import { cn } from '../../lib/cn.ts';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const BADGE_CLASSES: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] border border-[var(--lp-border)]',
  accent:
    'bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)] border border-[var(--lp-accent-border)]',
  success:
    'bg-[var(--lp-success-subtle)] text-[var(--lp-success)] border border-[var(--lp-success-border)]',
  warning:
    'bg-[var(--lp-warning-subtle)] text-[var(--lp-warning)] border border-[var(--lp-warning-border)]',
  danger:
    'bg-[var(--lp-danger-subtle)] text-[var(--lp-danger)] border border-[var(--lp-danger-border)]',
};

export function Badge({ tone = 'neutral', className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--lp-radius-sm)]',
        'text-[11px] font-medium whitespace-nowrap shrink-0 leading-4',
        BADGE_CLASSES[tone],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

export interface StatusIndicatorProps {
  tone: BadgeTone;
  label: string;
  className?: string;
}

const DOT_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-[var(--lp-text-muted)]',
  accent: 'bg-[var(--lp-accent)]',
  success: 'bg-[var(--lp-success)]',
  warning: 'bg-[var(--lp-warning)]',
  danger: 'bg-[var(--lp-danger)]',
};

export function StatusIndicator({ tone, label, className }: StatusIndicatorProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lp-text-secondary)] whitespace-nowrap',
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', DOT_CLASSES[tone])} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  tone?: 'accent' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
  className?: string;
}

const BAR_FILL: Record<NonNullable<ProgressBarProps['tone']>, string> = {
  accent: 'bg-[var(--lp-accent)]',
  success: 'bg-[var(--lp-success)]',
  warning: 'bg-[var(--lp-warning)]',
  danger: 'bg-[var(--lp-danger)]',
};

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  tone = 'accent',
  size = 'sm',
  className,
}: ProgressBarProps) {
  const safeMax = max <= 0 ? 1 : max;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
          {label ? (
            <span className="text-[var(--lp-text-secondary)] truncate">{label}</span>
          ) : (
            <span />
          )}
          {showValue && (
            <span className="font-mono text-[var(--lp-text-subtle)]">{pct}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
        className={cn(
          'w-full rounded-full overflow-hidden bg-[var(--lp-surface-3)]',
          size === 'sm' ? 'h-1.5' : 'h-2'
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-[width] duration-[var(--lp-duration-slow)] ease-[var(--lp-ease-standard)]',
            BAR_FILL[tone]
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export interface ProgressRingProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

export function ProgressRing({
  value,
  max = 100,
  size = 44,
  strokeWidth = 3.5,
  label,
  className,
}: ProgressRingProps) {
  const safeMax = max <= 0 ? 1 : max;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div
      className={cn('relative inline-flex items-center justify-center shrink-0', className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || `${pct}% complete`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--lp-surface-3)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--lp-accent)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset var(--lp-duration-slow) var(--lp-ease-standard)',
          }}
        />
      </svg>
      <span className="absolute text-[10px] font-mono font-semibold tabular-nums text-[var(--lp-text)]">
        {pct}%
      </span>
    </div>
  );
}

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  render: (row: T, index: number) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  emptyState?: React.ReactNode;
  onRowClick?: (row: T) => void;
  className?: string;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyState,
  onRowClick,
  className,
}: DataTableProps<T>) {
  if (rows.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div
      className={cn(
        'w-full overflow-x-auto rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]',
        className
      )}
    >
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  'px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)] whitespace-nowrap',
                  col.align === 'right' && 'text-right',
                  col.align === 'center' && 'text-center',
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--lp-divider)]">
          {rows.map((row, idx) => (
            <tr
              key={rowKey(row, idx)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={cn(
                'transition-colors duration-[var(--lp-duration-fast)]',
                onRowClick
                  ? 'cursor-pointer hover:bg-[var(--lp-surface-2)]'
                  : 'hover:bg-[var(--lp-surface-2)]/60'
              )}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    'px-3.5 py-2.5 text-sm text-[var(--lp-text)] align-middle',
                    col.align === 'right' && 'text-right',
                    col.align === 'center' && 'text-center',
                    col.className
                  )}
                >
                  {col.render(row, idx)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
