import { Menu, Moon, PanelLeftClose, PanelLeftOpen, Search, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { Breadcrumb, Button, IconButton } from '../ui/index.ts';
import { VIEW_LABELS } from './navigation.ts';
import { UserAccountMenu } from './UserAccountMenu.tsx';

export interface TopNavigationBarProps {
  sidebarCollapsed: boolean;
  onToggleCollapse: () => void;
  onOpenMobileMenu: () => void;
}

export function TopNavigationBar({
  sidebarCollapsed,
  onToggleCollapse,
  onOpenMobileMenu,
}: TopNavigationBarProps) {
  const { view, navigate, session, theme, toggleTheme, setSearchOpen } = useApp();

  return (
    <header className="sticky top-0 z-20 h-14 px-4 sm:px-6 bg-[var(--lp-bg)]/92 backdrop-blur-sm border-b border-[var(--lp-divider)] flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 min-w-0">
        {/* Mobile Drawer Trigger */}
        <IconButton
          label="Open navigation menu"
          variant="ghost"
          size="md"
          onClick={onOpenMobileMenu}
          className="lg:hidden -ml-1.5"
        >
          <Menu className="w-4 h-4" />
        </IconButton>

        {/* Desktop Sidebar Collapse Toggle */}
        <IconButton
          label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          className="hidden lg:inline-flex"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </IconButton>

        <div className="hidden sm:block h-4 w-px bg-[var(--lp-divider)]" aria-hidden="true" />

        <Breadcrumb
          items={[
            { label: 'Launchpad', onClick: () => navigate('landing') },
            { label: VIEW_LABELS[view] },
          ]}
        />
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Global Search Trigger */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Open global search"
          className="inline-flex items-center gap-2 h-8 px-2.5 sm:px-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-xs text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:border-[var(--lp-border-strong)] transition-colors whitespace-nowrap shrink-0"
        >
          <Search className="w-3.5 h-3.5 text-[var(--lp-text-muted)]" aria-hidden="true" />
          <span className="hidden sm:inline">Search...</span>
          <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-[var(--lp-text-subtle)] bg-[var(--lp-surface-2)] border border-[var(--lp-border)] rounded-[var(--lp-radius-sm)]">
            ⌘K
          </kbd>
        </button>

        {/* Theme Switcher */}
        <IconButton
          label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          variant="secondary"
          size="md"
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </IconButton>

        {session ? (
          <UserAccountMenu />
        ) : (
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('auth', { authMode: 'login' })}
          >
            Sign In
          </Button>
        )}
      </div>
    </header>
  );
}
