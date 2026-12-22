import { cn } from '../../lib/cn.ts';
import type { NavItemConfig } from './navigation.ts';

export interface SidebarNavigationItemProps {
  item: NavItemConfig;
  active: boolean;
  collapsed?: boolean;
  onSelect: () => void;
}

export function SidebarNavigationItem({
  item,
  active,
  collapsed = false,
  onSelect,
}: SidebarNavigationItemProps) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      data-tour={item.dataTour}
      onClick={onSelect}
      title={collapsed ? item.label : undefined}
      aria-label={collapsed ? item.label : undefined}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative w-full flex items-center rounded-[var(--lp-radius-md)] text-[13px] font-medium whitespace-nowrap',
        'transition-colors duration-[var(--lp-duration-fast)] ease-[var(--lp-ease-standard)]',
        collapsed ? 'justify-center h-9 px-0' : 'gap-2.5 h-8.5 px-2.5',
        active
          ? 'bg-[var(--lp-accent-subtle)] text-[var(--lp-text)]'
          : 'text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:bg-[var(--lp-surface-2)]'
      )}
    >
      {active && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[var(--lp-accent)]"
        />
      )}
      <Icon
        className={cn(
          'w-4 h-4 shrink-0 transition-colors duration-[var(--lp-duration-fast)]',
          active
            ? 'text-[var(--lp-accent)]'
            : 'text-[var(--lp-text-muted)] group-hover:text-[var(--lp-text-secondary)]'
        )}
        aria-hidden="true"
      />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </button>
  );
}
