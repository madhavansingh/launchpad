import React, { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/cn.ts';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent-outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--lp-accent)] text-[var(--lp-accent-ink)] hover:bg-[var(--lp-accent-hover)] border border-transparent font-semibold',
  secondary:
    'bg-[var(--lp-surface-2)] text-[var(--lp-text)] border border-[var(--lp-border)] hover:bg-[var(--lp-surface-3)] hover:border-[var(--lp-border-strong)] font-medium',
  ghost:
    'bg-transparent text-[var(--lp-text-secondary)] border border-transparent hover:text-[var(--lp-text)] hover:bg-[var(--lp-surface-2)] font-medium',
  danger:
    'bg-[var(--lp-danger-subtle)] text-[var(--lp-danger)] border border-[var(--lp-danger-border)] hover:bg-[var(--lp-danger)] hover:text-white font-medium',
  'accent-outline':
    'bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)] border border-[var(--lp-accent-border)] hover:border-[var(--lp-accent)] font-medium',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-[var(--lp-radius-md)]',
  md: 'h-9 px-3.5 text-sm gap-2 rounded-[var(--lp-radius-md)]',
  lg: 'h-10 px-4 text-sm gap-2 rounded-[var(--lp-radius-md)]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size = 'md',
    loading = false,
    leftIcon,
    rightIcon,
    className,
    disabled,
    type = 'button',
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap shrink-0 select-none',
        'transition-all duration-[var(--lp-duration-fast)] ease-[var(--lp-ease-standard)]',
        'active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
});

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'w-7 h-7 rounded-[var(--lp-radius-md)]',
  md: 'w-8 h-8 rounded-[var(--lp-radius-md)]',
  lg: 'w-10 h-10 rounded-[var(--lp-radius-md)]',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    variant = 'ghost',
    size = 'md',
    loading = false,
    className,
    disabled,
    type = 'button',
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={rest.title ?? label}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center shrink-0 select-none',
        'transition-all duration-[var(--lp-duration-fast)] ease-[var(--lp-ease-standard)]',
        'active:scale-[0.96] disabled:opacity-50 disabled:pointer-events-none',
        VARIANT_CLASSES[variant],
        ICON_SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : children}
    </button>
  );
});
