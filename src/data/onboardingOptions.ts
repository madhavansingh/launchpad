import type { ProgrammingLanguage } from '../types/launchpad.ts';

export const DSA_LEVELS = [
  {
    id: 'complete_beginner',
    title: 'Complete Beginner',
    description: 'I am just starting out with coding and problem solving.',
  },
  {
    id: 'beginner',
    title: 'Beginner',
    description: 'I understand basic programming syntax, loops, and functions.',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    description: 'I can solve easy problems and know core data structures.',
  },
  {
    id: 'advanced',
    title: 'Advanced',
    description: 'I regularly solve medium and hard algorithmic problems.',
  },
] as const;

export const ONBOARDING_GOALS = [
  'Crack campus placements',
  'Become strong in DSA',
  'Prepare for internships',
  'Master core CS subjects',
  'Improve SQL and database knowledge',
  'Prepare for technical interviews',
  'Improve aptitude and reasoning',
  'Prepare for product-based companies',
  'Build overall software engineering skills',
] as const;

export const CAREER_PATHS = [
  'Software Development Engineer',
  'Full Stack Developer',
  'AI/ML Engineer',
  'Data Analyst / Data Scientist',
  'Other',
  'Not decided yet',
] as const;

export const JOB_TYPES = [
  'Campus Placement (Full-Time)',
  'Internship',
  'Off-Campus Full-Time',
  'Open to All',
] as const;

export const DAILY_STUDY_TIMES = [
  '30 minutes',
  '1 hour',
  '2 hours',
  '3 hours',
  '4+ hours',
] as const;

export const DAILY_PROBLEM_TARGETS = [1, 2, 3, 5] as const;

export const PROGRAMMING_LANGUAGES: Array<{ id: ProgrammingLanguage; label: string }> = [
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
];

export const PRESET_AVATARS = [
  '/src/assets/images/avatar_engineer_ananya_1796432654687.jpg',
  '/src/assets/images/avatar_engineer_rohan_1796432653536.jpg',
  '/src/assets/images/avatar_engineer_maya_1796432653847.jpg',
];

export const FALLBACK_AVATAR = PRESET_AVATARS[0];

export function isValidAvatarUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/src/assets/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function dsaLevelLabel(id: string): string {
  return DSA_LEVELS.find((l) => l.id === id)?.title || id || 'Not set';
}
