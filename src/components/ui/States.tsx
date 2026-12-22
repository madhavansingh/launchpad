import React from 'react';
import { AlertCircle, Inbox, Loader2, RefreshCw } from 'lucide-react';
import { cn } from '../../lib/cn.ts';
import { Button } from './Button.tsx';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center px-6 py-12',
        'rounded-[var(--lp-radius-lg)] border border-dashed border-[var(--lp-border)] bg-[var(--lp-surface-1)]',
        className
      )}
    >
      <div className="w-10 h-10 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-border)] flex items-center justify-center text-[var(--lp-text-muted)] mb-3">
        {icon || <Inbox className="w-5 h-5" aria-hidden="true" />}
      </div>
      <h3 className="lp-type-card-title">{title}</h3>
      {description && <p className="lp-type-muted mt-1 max-w-md">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retryLabel = 'Retry',
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center text-center px-6 py-10',
        'rounded-[var(--lp-radius-lg)] border border-[var(--lp-danger-border)] bg-[var(--lp-danger-subtle)]',
        className
      )}
    >
      <AlertCircle className="w-5 h-5 text-[var(--lp-danger)] mb-2.5" aria-hidden="true" />
      <h3 className="lp-type-card-title">{title}</h3>
      <p className="lp-type-muted mt-1 max-w-md">{message}</p>
      {onRetry && (
        <Button
          variant="secondary"
          size="sm"
          className="mt-4"
          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          onClick={onRetry}
        >
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-[var(--lp-radius-md)] lp-skeleton', className)}
    />
  );
}

export interface LoadingIndicatorProps {
  label?: string;
  className?: string;
}

export function LoadingIndicator({ label = 'Loading...', className }: LoadingIndicatorProps) {
  return (
    <div
      role="status"
      className={cn(
        'inline-flex items-center gap-2 text-xs font-medium text-[var(--lp-text-secondary)]',
        className
      )}
    >
      <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--lp-accent)]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
