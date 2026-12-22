import { Compass, LogOut, User } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { Badge, Dropdown } from '../ui/index.ts';

export function UserAccountMenu() {
  const { session, navigate, startProductTour, logout, loggingOut } = useApp();

  if (!session) return null;

  const roleLabel =
    session.user.role === 'admin'
      ? 'Admin'
      : session.user.role === 'teacher'
      ? 'Teacher'
      : 'Student';

  return (
    <Dropdown
      align="right"
      trigger={
        <button
          type="button"
          aria-label="Account menu"
          className="inline-flex items-center gap-2 pl-1 pr-2.5 h-8 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-border-strong)] transition-colors shrink-0"
        >
          <img
            src={session.profile.avatarUrl}
            alt={session.user.name}
            referrerPolicy="no-referrer"
            className="w-6 h-6 rounded-full object-cover border border-[var(--lp-border-strong)] shrink-0"
          />
          <span className="hidden sm:inline text-xs font-medium text-[var(--lp-text)] max-w-[120px] truncate">
            {session.user.name}
          </span>
        </button>
      }
      header={
        <div className="space-y-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--lp-text)] truncate">
              {session.user.name}
            </span>
            <Badge tone={session.user.role === 'admin' ? 'accent' : 'neutral'}>
              {roleLabel}
            </Badge>
          </div>
          <div className="text-[11px] text-[var(--lp-text-subtle)] truncate">
            {session.user.email}
          </div>
        </div>
      }
      items={[
        {
          id: 'profile',
          label: 'Profile & Settings',
          icon: <User className="w-3.5 h-3.5" aria-hidden="true" />,
          onSelect: () => navigate('profile'),
        },
        {
          id: 'tour',
          label: 'Start Product Tour',
          icon: <Compass className="w-3.5 h-3.5" aria-hidden="true" />,
          onSelect: () => startProductTour(),
        },
        {
          id: 'logout',
          label: loggingOut ? 'Signing out...' : 'Log out',
          icon: <LogOut className="w-3.5 h-3.5" aria-hidden="true" />,
          danger: true,
          disabled: loggingOut,
          separatorBefore: true,
          onSelect: () => void logout(),
        },
      ]}
    />
  );
}
