import { Flame, Rocket } from 'lucide-react';
import { cn } from '../../lib/cn.ts';
import { useApp } from '../../context/AppContext.tsx';
import { Button, ProgressBar } from '../ui/index.ts';
import { isNavItemVisible, NAV_GROUPS } from './navigation.ts';
import { SidebarNavigationItem } from './SidebarNavigationItem.tsx';
import { SidebarSection } from './SidebarSection.tsx';

export interface PrimarySidebarProps {
  collapsed?: boolean;
  onNavigate?: () => void;
  className?: string;
}

export function PrimarySidebar({
  collapsed = false,
  onNavigate,
  className,
}: PrimarySidebarProps) {
  const { view, navigate, session, problems, userProgress } = useApp();

  const solvedCount = Object.values(userProgress).filter((p) => p.solved).length;
  const role = session?.user.role ?? null;

  const handleSelect = (id: Parameters<typeof navigate>[0]) => {
    navigate(id);
    onNavigate?.();
  };

  return (
    <div
      className={cn(
        'flex flex-col h-full bg-[var(--lp-sidebar)] border-r border-[var(--lp-border)]',
        className
      )}
    >
      {/* Brand Header */}
      <div
        className={cn(
          'h-14 flex items-center border-b border-[var(--lp-divider)] shrink-0',
          collapsed ? 'justify-center px-2' : 'px-4'
        )}
      >
        <button
          type="button"
          onClick={() => handleSelect('landing')}
          title="Launchpad Home"
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-[var(--lp-radius-sm)]"
        >
          <span className="w-7 h-7 rounded-[var(--lp-radius-md)] bg-[var(--lp-accent-subtle)] border border-[var(--lp-accent-border)] text-[var(--lp-accent)] flex items-center justify-center shrink-0">
            <Rocket className="w-4 h-4" aria-hidden="true" />
          </span>
          {!collapsed && (
            <span className="font-display text-[15px] font-bold tracking-tight text-[var(--lp-text)]">
              Launchpad
            </span>
          )}
        </button>
      </div>

      {/* Collapsible Navigation Groups */}
      <nav
        aria-label="Workspace navigation"
        className={cn(
          'flex-1 overflow-y-auto py-3',
          collapsed ? 'px-2 space-y-2' : 'px-2.5 space-y-4'
        )}
      >
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) => isNavItemVisible(item, role));
          if (visibleItems.length === 0) return null;

          return (
            <SidebarSection
              key={group.id}
              label={group.label}
              collapsed={collapsed}
              defaultOpen={group.defaultOpen}
            >
              {visibleItems.map((item) => (
                <SidebarNavigationItem
                  key={item.id}
                  item={item}
                  active={view === item.id}
                  collapsed={collapsed}
                  onSelect={() => handleSelect(item.id)}
                />
              ))}
            </SidebarSection>
          );
        })}
      </nav>

      {/* Compact Footer — Real Progress or Sign In */}
      <div
        className={cn(
          'border-t border-[var(--lp-divider)] shrink-0',
          collapsed ? 'p-2 flex flex-col items-center gap-2' : 'p-3.5 space-y-3'
        )}
      >
        {session ? (
          collapsed ? (
            <button
              type="button"
              onClick={() => handleSelect('profile')}
              title={`${session.user.name} · ${solvedCount}/${problems.length} solved`}
              aria-label="Open profile"
              className="rounded-full"
            >
              <img
                src={session.profile.avatarUrl}
                alt={session.user.name}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-[var(--lp-border-strong)]"
              />
            </button>
          ) : (
            <>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] tabular-nums">
                  <span className="text-[var(--lp-text-subtle)] font-medium">Problems solved</span>
                  <span className="font-mono text-[var(--lp-text)]">
                    {solvedCount} / {problems.length}
                  </span>
                </div>
                <ProgressBar value={solvedCount} max={problems.length || 1} size="sm" />
              </div>

              <button
                type="button"
                onClick={() => handleSelect('profile')}
                className="w-full flex items-center justify-between gap-2 pt-1 text-left rounded-[var(--lp-radius-md)] hover:bg-[var(--lp-surface-2)] p-1.5 -mx-1.5 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={session.profile.avatarUrl}
                    alt={session.user.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover border border-[var(--lp-border-strong)] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--lp-text)] truncate">
                      {session.user.name}
                    </div>
                    <div className="text-[11px] text-[var(--lp-text-subtle)] truncate capitalize">
                      {session.user.role}
                    </div>
                  </div>
                </div>
                <span
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--lp-accent)] tabular-nums shrink-0"
                  title="Current streak"
                >
                  <Flame className="w-3 h-3" aria-hidden="true" />
                  {session.profile.currentStreak}d
                </span>
              </button>
            </>
          )
        ) : collapsed ? (
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('auth', { authMode: 'login' })}
            className="w-full px-0"
            title="Sign in"
            aria-label="Sign in"
          >
            In
          </Button>
        ) : (
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('auth', { authMode: 'login' })}
            className="w-full"
          >
            Sign In to Track Progress
          </Button>
        )}
      </div>
    </div>
  );
}
