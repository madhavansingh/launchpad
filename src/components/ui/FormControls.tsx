import React, { forwardRef, useId } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/cn.ts';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, leftIcon, rightSlot, className, id, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-medium text-[var(--lp-text-secondary)]"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="absolute left-3 text-[var(--lp-text-muted)] pointer-events-none flex items-center"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={descId}
          className={cn(
            'w-full h-9 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] text-sm text-[var(--lp-text)]',
            'border border-[var(--lp-border)] placeholder:text-[var(--lp-text-muted)]',
            'transition-colors duration-[var(--lp-duration-fast)]',
            'hover:border-[var(--lp-border-strong)] focus:border-[var(--lp-accent)] focus:outline-none',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            leftIcon ? 'pl-9' : 'pl-3',
            rightSlot ? 'pr-9' : 'pr-3',
            error && 'border-[var(--lp-danger)] focus:border-[var(--lp-danger)]',
            className
          )}
          {...rest}
        />
        {rightSlot && (
          <span className="absolute right-2 flex items-center">{rightSlot}</span>
        )}
      </div>
      {error && (
        <p id={descId} role="alert" className="text-xs text-[var(--lp-danger)]">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={descId} className="text-xs text-[var(--lp-text-subtle)]">
          {hint}
        </p>
      )}
    </div>
  );
});

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value: string;
  onValueChange: (value: string) => void;
  shortcut?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { value, onValueChange, shortcut, className, placeholder = 'Search...', ...rest },
  ref
) {
  return (
    <div className={cn('relative flex items-center w-full', className)}>
      <Search
        className="w-3.5 h-3.5 text-[var(--lp-text-muted)] absolute left-3 pointer-events-none"
        aria-hidden="true"
      />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full h-9 pl-9 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] text-sm text-[var(--lp-text)]',
          'border border-[var(--lp-border)] placeholder:text-[var(--lp-text-muted)]',
          'transition-colors duration-[var(--lp-duration-fast)]',
          'hover:border-[var(--lp-border-strong)] focus:border-[var(--lp-accent)] focus:outline-none',
          value || shortcut ? 'pr-9' : 'pr-3'
        )}
        {...rest}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onValueChange('')}
          aria-label="Clear search"
          className="absolute right-2 p-1 rounded text-[var(--lp-text-muted)] hover:text-[var(--lp-text)] transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      ) : (
        shortcut && (
          <kbd className="absolute right-2.5 hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-[var(--lp-text-subtle)] bg-[var(--lp-surface-3)] border border-[var(--lp-border)] rounded-[var(--lp-radius-sm)] pointer-events-none">
            {shortcut}
          </kbd>
        )
      )}
    </div>
  );
});

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, options, error, className, id, ...rest },
  ref
) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-medium text-[var(--lp-text-secondary)]"
        >
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        aria-invalid={error ? true : undefined}
        className={cn(
          'w-full h-9 px-3 rounded-[var(--lp-radius-md)] whitespace-nowrap',
          'bg-[var(--lp-surface-2)] text-sm text-[var(--lp-text)]',
          'border border-[var(--lp-border)] transition-colors duration-[var(--lp-duration-fast)]',
          'hover:border-[var(--lp-border-strong)] focus:border-[var(--lp-accent)] focus:outline-none',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error && 'border-[var(--lp-danger)]',
          className
        )}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p role="alert" className="text-xs text-[var(--lp-danger)]">
          {error}
        </p>
      )}
    </div>
  );
});

export interface FilterBarProps {
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function FilterBar({ children, actions, className }: FilterBarProps) {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-2.5 px-3',
        'rounded-[var(--lp-radius-lg)] bg-[var(--lp-surface-1)] border border-[var(--lp-border)]',
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">{children}</div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
