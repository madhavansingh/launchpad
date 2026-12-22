import type { LucideIcon } from 'lucide-react';
import {
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  ClipboardCheck,
  Code2,
  Compass,
  Database,
  GraduationCap,
  Layers,
  LayoutDashboard,
  ListChecks,
  Newspaper,
  Route,
  ShieldCheck,
  TerminalSquare,
  User,
  Users,
} from 'lucide-react';
import type { AppView } from '../../context/AppContext.tsx';
import type { UserRole } from '../../types/launchpad.ts';

export const VIEW_LABELS: Record<AppView, string> = {
  landing: 'Home',
  auth: 'Account',
  onboarding: 'Setup',
  dashboard: 'Dashboard',
  prephub: 'PrepHub',
  paths: 'Guided Paths',
  learn: 'Learning Library',
  sheets: 'DSA Sheets',
  problem: 'Problem Studio',
  roadmaps: 'Roadmaps',
  planner: 'Personal Planner',
  practice: 'Practice',
  sql: 'SQL Sandbox',
  placement: 'Placement Prep',
  academics: 'My Academics',
  assessments: 'My Assessments',
  teacher: 'Teacher Portal',
  profile: 'Profile & Settings',
  achievements: 'Achievements',
  blogs: 'Blogs',
  admin: 'Admin',
};

export interface NavItemConfig {
  id: AppView;
  label: string;
  icon: LucideIcon;
  dataTour?: string;
  roles?: UserRole[];
}

export interface NavGroupConfig {
  id: string;
  label: string;
  items: NavItemConfig[];
  defaultOpen?: boolean;
}

/**
 * Only real, implemented AppView routes are listed here.
 * Deferred IA items (PrepHub, Personal Planner, Achievements, Bookmarks, Notes, Blogs, Help)
 * are documented in docs/redesign/INFORMATION_ARCHITECTURE.md and must not be added as dead links.
 */
export const NAV_GROUPS: NavGroupConfig[] = [
  {
    id: 'preparation',
    label: 'Preparation',
    defaultOpen: true,
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, dataTour: 'dashboard' },
      { id: 'paths', label: 'Guided Paths', icon: Route, dataTour: 'paths' },
      { id: 'prephub', label: 'PrepHub', icon: Layers, dataTour: 'prephub' },
      { id: 'learn', label: 'Learning Library', icon: BookOpen, dataTour: 'learn' },
      { id: 'placement', label: 'Placement Prep', icon: Briefcase, dataTour: 'placement' },
    ],
  },
  {
    id: 'practice',
    label: 'Practice',
    defaultOpen: true,
    items: [
      { id: 'sheets', label: 'DSA Sheets', icon: ListChecks, dataTour: 'sheets' },
      { id: 'practice', label: 'Practice', icon: Code2, dataTour: 'practice' },
      { id: 'problem', label: 'Problem Studio', icon: TerminalSquare, dataTour: 'problem' },
      { id: 'sql', label: 'SQL Sandbox', icon: Database, dataTour: 'sql' },
    ],
  },
  {
    id: 'management',
    label: 'Learning Management',
    defaultOpen: true,
    items: [
      { id: 'roadmaps', label: 'Roadmaps', icon: Compass, dataTour: 'roadmaps' },
      { id: 'planner', label: 'Personal Planner', icon: CalendarDays, dataTour: 'planner' },
      { id: 'academics', label: 'My Academics', icon: GraduationCap, dataTour: 'academics' },
      { id: 'assessments', label: 'My Assessments', icon: ClipboardCheck, dataTour: 'assessments' },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    defaultOpen: true,
    items: [
      { id: 'blogs', label: 'Blogs', icon: Newspaper, dataTour: 'blogs' },
    ],
  },
  {
    id: 'personal',
    label: 'Personal',
    defaultOpen: true,
    items: [
      { id: 'profile', label: 'Profile & Settings', icon: User, dataTour: 'profile' },
      { id: 'achievements', label: 'Achievements', icon: Award, dataTour: 'achievements' },
    ],
  },
  {
    id: 'administration',
    label: 'Administration',
    defaultOpen: true,
    items: [
      {
        id: 'teacher',
        label: 'Teacher Portal',
        icon: Users,
        dataTour: 'teacher',
        roles: ['teacher', 'admin'],
      },
      {
        id: 'admin',
        label: 'Admin',
        icon: ShieldCheck,
        dataTour: 'admin',
        roles: ['admin'],
      },
    ],
  },
];

export function isNavItemVisible(item: NavItemConfig, role?: UserRole | null): boolean {
  if (!item.roles) return true;
  if (!role) return false;
  return item.roles.includes(role);
}
