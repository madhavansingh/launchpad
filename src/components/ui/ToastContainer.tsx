import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role={toast.tone === 'error' ? 'alert' : 'status'}
          className="pointer-events-auto flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[var(--lp-radius-lg)] bg-[var(--lp-surface-3)] border border-[var(--lp-border-strong)] [box-shadow:var(--lp-shadow-overlay)] text-xs font-medium text-[var(--lp-text)] lp-animate-fade-in"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {toast.tone === 'success' && (
              <CheckCircle2 className="w-4 h-4 text-[var(--lp-success)] shrink-0" aria-hidden="true" />
            )}
            {toast.tone === 'error' && (
              <AlertCircle className="w-4 h-4 text-[var(--lp-danger)] shrink-0" aria-hidden="true" />
            )}
            {toast.tone === 'info' && (
              <Info className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[var(--lp-text-muted)] hover:text-[var(--lp-text)] p-1 rounded-[var(--lp-radius-sm)] transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
