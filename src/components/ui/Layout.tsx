import React from 'react';
import { cn } from '../../lib/cn.ts';

export interface PageContainerProps {
  children: React.ReactNode;
  width?: 'default' | 'narrow' | 'full';
  className?: string;
}

const WIDTH_CLASSES: Record<NonNullable<PageContainerProps['width']>, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  full: 'max-w-none',
};

export function PageContainer({
  children,
  width = 'default',
  className,
}: PageContainerProps) {
  return (
    <div className={cn('w-full mx-auto space-y-6', WIDTH_CLASSES[width], className)}>
      {children}
    </div>
  );
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[var(--lp-divider)]',
        className
      )}
    >
      <div className="space-y-1 min-w-0">
        {eyebrow && <div className="lp-type-eyebrow text-[var(--lp-accent)]">{eyebrow}</div>}
        <h1 className="lp-type-page-title">{title}</h1>
        {description && <p className="lp-type-muted max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export interface SectionHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  actions,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('flex items-end justify-between gap-3', className)}>
      <div className="space-y-0.5 min-w-0">
        <h2 className="lp-type-section-title">{title}</h2>
        {description && <p className="lp-type-meta">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export interface SplitPaneProps {
  left: React.ReactNode;
  right: React.ReactNode;
  ratio?: 'equal' | 'sidebar-left' | 'sidebar-right';
  className?: string;
}

const RATIO_CLASSES: Record<NonNullable<SplitPaneProps['ratio']>, [string, string]> = {
  equal: ['lg:col-span-6', 'lg:col-span-6'],
  'sidebar-left': ['lg:col-span-4', 'lg:col-span-8'],
  'sidebar-right': ['lg:col-span-8', 'lg:col-span-4'],
};

export function SplitPane({
  left,
  right,
  ratio = 'equal',
  className,
}: SplitPaneProps) {
  const [leftSpan, rightSpan] = RATIO_CLASSES[ratio];
  return (
    <div className={cn('grid grid-cols-1 lg:grid-cols-12 gap-5 items-start', className)}>
      <div className={cn('min-w-0', leftSpan)}>{left}</div>
      <div className={cn('min-w-0', rightSpan)}>{right}</div>
    </div>
  );
}
