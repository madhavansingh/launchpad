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

export interface DailyPlanBlock {
  id: string;
  title: string;
  subtitle: string;
  minutes: number;
  targetView: 'learn' | 'sheets' | 'roadmaps' | 'practice' | 'sql' | 'placement';
  cta: string;
}

export interface PersonalizedPlan {
  totalMinutes: number;
  headline: string;
  summary: string;
  blocks: DailyPlanBlock[];
}

function parseStudyMinutes(label: string): number {
  if (label === '30 minutes') return 30;
  if (label === '1 hour') return 60;
  if (label === '2 hours') return 120;
  if (label === '3 hours') return 180;
  if (label === '4+ hours') return 240;
  return 60;
}

export function buildPersonalizedPlan(params: {
  dsaLevel: string;
  onboardingGoals: string[];
  careerPath: string;
  dailyStudyTime: string;
  preferredLanguage: ProgrammingLanguage;
  dailyGoal: number;
  solvedCount: number;
  easySolved: number;
}): PersonalizedPlan {
  const totalMinutes = parseStudyMinutes(params.dailyStudyTime);
  const langLabel =
    PROGRAMMING_LANGUAGES.find((l) => l.id === params.preferredLanguage)?.label || 'C++';
  const goalsLower = params.onboardingGoals.map((g) => g.toLowerCase());
  const careerLower = (params.careerPath || '').toLowerCase();

  const isBeginner =
    params.dsaLevel === 'complete_beginner' ||
    params.dsaLevel === 'beginner' ||
    (params.solvedCount < 3 && params.dsaLevel !== 'advanced');
  const wantsSql =
    goalsLower.some((g) => g.includes('sql') || g.includes('database')) ||
    careerLower.includes('data') ||
    careerLower.includes('full stack');
  const wantsPlacement =
    goalsLower.some((g) => g.includes('placement') || g.includes('interview') || g.includes('aptitude'));
  const wantsAiMl = careerLower.includes('ai/ml') || careerLower.includes('data');

  const learnMins = Math.round(totalMinutes * (isBeginner ? 0.45 : 0.25));
  const practiceMins = Math.round(totalMinutes * (isBeginner ? 0.35 : 0.5));
  const bonusMins = Math.max(10, totalMinutes - learnMins - practiceMins);

  const blocks: DailyPlanBlock[] = [];

  blocks.push({
    id: 'concepts',
    title: wantsAiMl
      ? 'Python & Core Fundamentals'
      : isBeginner
      ? 'Programming & DSA Fundamentals'
      : 'Core CS & Pattern Review',
    subtitle: isBeginner
      ? `Read structured introductory lessons in ${langLabel}.`
      : `Review high-yield concepts and templates in ${langLabel}.`,
    minutes: learnMins,
    targetView: isBeginner ? 'learn' : 'roadmaps',
    cta: isBeginner ? 'Open Library' : 'View Roadmap',
  });

  blocks.push({
    id: 'practice',
    title: isBeginner
      ? `Solve ${params.dailyGoal} Easy DSA Problem${params.dailyGoal === 1 ? '' : 's'}`
      : params.solvedCount >= 10
      ? `Solve ${params.dailyGoal} Medium/Hard Problem${params.dailyGoal === 1 ? '' : 's'}`
      : `Solve ${params.dailyGoal} Topic-wise Problem${params.dailyGoal === 1 ? '' : 's'}`,
    subtitle: `Use ${langLabel} inside Launchpad DSA Sheets & Practice.`,
    minutes: practiceMins,
    targetView: params.dsaLevel === 'advanced' ? 'practice' : 'sheets',
    cta: params.dsaLevel === 'advanced' ? 'Start Practice' : 'Open DSA Sheets',
  });

  if (wantsSql) {
    blocks.push({
      id: 'sql',
      title: 'SQL Query Drill',
      subtitle: 'Run real SELECT/JOIN/Window exercises in the SQL Sandbox.',
      minutes: bonusMins,
      targetView: 'sql',
      cta: 'Open SQL Sandbox',
    });
  } else if (wantsPlacement) {
    blocks.push({
      id: 'placement',
      title: 'Placement & Aptitude Prep',
      subtitle: 'Practice aptitude questions and core CS interview topics.',
      minutes: bonusMins,
      targetView: 'placement',
      cta: 'Placement Prep',
    });
  } else {
    blocks.push({
      id: 'roadmap',
      title: 'Structured Roadmap Step',
      subtitle: 'Complete one focused module to keep steady momentum.',
      minutes: bonusMins,
      targetView: 'roadmaps',
      cta: 'Resume Roadmap',
    });
  }

  return {
    totalMinutes,
    headline: `${params.dailyStudyTime || '1 hour'} · ${params.dailyGoal} problem${params.dailyGoal === 1 ? '' : 's'}/day in ${langLabel}`,
    summary: wantsAiMl
      ? 'Tailored for Python, data fundamentals, and steady algorithmic problem solving.'
      : careerLower.includes('full stack')
      ? 'Balanced across DSA, DBMS/SQL, and core engineering fundamentals.'
      : isBeginner
      ? 'Focused on building strong fundamentals before ramping up difficulty.'
      : 'Prioritizing topic-wise DSA mastery and placement readiness.',
    blocks,
  };
}
