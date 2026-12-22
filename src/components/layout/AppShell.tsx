import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn.ts';
import { IconButton } from '../ui/index.ts';
import { PrimarySidebar } from './PrimarySidebar.tsx';
import { TopNavigationBar } from './TopNavigationBar.tsx';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem('launchpad_sidebar_collapsed') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('launchpad_sidebar_collapsed', sidebarCollapsed ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [sidebarCollapsed]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen flex bg-[var(--lp-bg)] text-[var(--lp-text)] overflow-x-hidden">
      {/* Desktop Persistent Sidebar */}
      <aside
        className={cn(
          'hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 z-30',
          sidebarCollapsed ? 'lg:w-[68px]' : 'lg:w-60'
        )}
      >
        <PrimarySidebar collapsed={sidebarCollapsed} />
      </aside>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="relative z-10 w-72 max-w-[85vw] h-full lp-animate-drawer-in"
          >
            <IconButton
              label="Close navigation menu"
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-3 right-3 z-20"
            >
              <X className="w-4 h-4" />
            </IconButton>
            <PrimarySidebar onNavigate={() => setMobileMenuOpen(false)} />
          </div>
          <button
            type="button"
            aria-label="Dismiss navigation drawer"
            className="flex-1 h-full bg-[var(--lp-overlay)] backdrop-blur-[2px] cursor-default"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div
        className={cn(
          'flex-1 flex flex-col min-w-0',
          sidebarCollapsed ? 'lg:pl-[68px]' : 'lg:pl-60'
        )}
      >
        <TopNavigationBar
          sidebarCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
