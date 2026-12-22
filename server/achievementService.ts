import crypto from 'crypto';
import { prisma } from './db.ts';

export type AchievementGroup = 'consistency' | 'problems' | 'learning' | 'assessments';
export type AchievementState = 'EARNED' | 'IN_PROGRESS' | 'LOCKED';

export interface EvaluatedAchievement {
  code: string;
  group: AchievementGroup;
  title: string;
  description: string;
  criteria: string;
  current: number;
  target: number;
  state: AchievementState;
  unlockedAt: string | null;
}

export function todayKolkataDateStr(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function yesterdayKolkataDateStr(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

interface MilestoneDef {
  code: string;
  group: AchievementGroup;
  title: string;
  description: string;
  criteria: string;
  target: number;
  getCurrent: (m: UserMetrics) => number;
}

interface UserMetrics {
  longestStreak: number;
  activeDays: number;
  solvedProblems: number;
  completedLessons: number;
  completedCourses: number;
  submittedAssessments: number;
  passedAssessments: number;
  bestAccuracy: number;
}

const MILESTONES: MilestoneDef[] = [
  // Consistency (Asia/Kolkata)
  {
    code: 'first-study-day',
    group: 'consistency',
    title: 'First Study Day',
    description: 'Completed your first tracked learning activity.',
    criteria: 'Log activity on 1 day (Asia/Kolkata).',
    target: 1,
    getCurrent: (m) => m.activeDays,
  },
  {
    code: 'streak-3',
    group: 'consistency',
    title: '3-Day Streak',
    description: 'Practiced across 3 consecutive calendar days.',
    criteria: 'Reach a 3-day learning streak.',
    target: 3,
    getCurrent: (m) => m.longestStreak,
  },
  {
    code: 'streak-7',
    group: 'consistency',
    title: '7-Day Streak',
    description: 'Maintained a full week of daily preparation.',
    criteria: 'Reach a 7-day learning streak.',
    target: 7,
    getCurrent: (m) => m.longestStreak,
  },
  {
    code: 'streak-30',
    group: 'consistency',
    title: '30-Day Streak',
    description: 'Built consistent monthly preparation habits.',
    criteria: 'Reach a 30-day learning streak.',
    target: 30,
    getCurrent: (m) => m.longestStreak,
  },

  // Problem Solving
  {
    code: 'first-problem',
    group: 'problems',
    title: 'First Problem Solved',
    description: 'Marked your first complete DSA problem as solved.',
    criteria: 'Solve 1 complete problem.',
    target: 1,
    getCurrent: (m) => m.solvedProblems,
  },
  {
    code: 'solved-5',
    group: 'problems',
    title: '5 Problems Solved',
    description: 'Built early momentum across core problem patterns.',
    criteria: 'Solve 5 complete problems.',
    target: 5,
    getCurrent: (m) => m.solvedProblems,
  },
  {
    code: 'solved-10',
    group: 'problems',
    title: '10 Problems Solved',
    description: 'Consistent progress across multiple DSA topics.',
    criteria: 'Solve 10 complete problems.',
    target: 10,
    getCurrent: (m) => m.solvedProblems,
  },
  {
    code: 'solved-25',
    group: 'problems',
    title: '25 Problems Solved',
    description: 'Strong foundation across published coding problems.',
    criteria: 'Solve 25 complete problems.',
    target: 25,
    getCurrent: (m) => m.solvedProblems,
  },
  {
    code: 'solved-50',
    group: 'problems',
    title: '50 Problems Solved',
    description: 'Sustained coding practice milestone.',
    criteria: 'Solve 50 complete problems.',
    target: 50,
    getCurrent: (m) => m.solvedProblems,
  },

  // Learning & Courses
  {
    code: 'first-lesson',
    group: 'learning',
    title: 'First Lesson Completed',
    description: 'Finished your first Learning Library lesson.',
    criteria: 'Complete 1 published lesson.',
    target: 1,
    getCurrent: (m) => m.completedLessons,
  },
  {
    code: 'lessons-10',
    group: 'learning',
    title: '10 Lessons Completed',
    description: 'Worked through 10 structured study lessons.',
    criteria: 'Complete 10 published lessons.',
    target: 10,
    getCurrent: (m) => m.completedLessons,
  },
  {
    code: 'first-course',
    group: 'learning',
    title: 'First Course Completed',
    description: 'Finished every published lesson in a subject.',
    criteria: 'Complete all published lessons in 1 subject.',
    target: 1,
    getCurrent: (m) => m.completedCourses,
  },

  // Assessments
  {
    code: 'first-assessment',
    group: 'assessments',
    title: 'First Assessment Submitted',
    description: 'Completed and submitted an online assessment.',
    criteria: 'Submit 1 assigned assessment.',
    target: 1,
    getCurrent: (m) => m.submittedAssessments,
  },
  {
    code: 'assessment-passed',
    group: 'assessments',
    title: 'Assessment Passed',
    description: 'Cleared the passing threshold on a published result.',
    criteria: 'Pass 1 published assessment result.',
    target: 1,
    getCurrent: (m) => m.passedAssessments,
  },
  {
    code: 'assessment-80-pct',
    group: 'assessments',
    title: '80% Accuracy Milestone',
    description: 'Scored at least 80% accuracy on a published assessment.',
    criteria: 'Achieve 80% accuracy on a published result.',
    target: 80,
    getCurrent: (m) => m.bestAccuracy,
  },
];

export async function evaluateUserAchievements(userId: string) {
  // Pooler-safe sequential/paired queries (concurrency <= 2)
  const [profile, activeDays] = await Promise.all([
    prisma.profile.findUnique({
      where: { userId },
      select: { currentStreak: true, longestStreak: true, lastActiveDate: true },
    }),
    prisma.userLearningActivity.count({ where: { userId, count: { gt: 0 } } }),
  ]);

  const [solvedProblems, completedLessons] = await Promise.all([
    prisma.userProblemProgress.count({ where: { userId, solved: true } }),
    prisma.userLessonProgress.count({ where: { userId, completed: true } }),
  ]);

  const [submittedAttempts, existingRows] = await Promise.all([
    prisma.testAttempt.findMany({
      where: { userId, status: 'SUBMITTED' },
      select: {
        result: { select: { accuracy: true, passed: true } },
        template: { select: { resultsPublished: true } },
      },
    }),
    prisma.userAchievement.findMany({ where: { userId } }),
  ]);

  // Compute completed courses accurately from published lessons per subject
  const [publishedSubjects, userLessonRows] = await Promise.all([
    prisma.subject.findMany({
      where: { status: 'PUBLISHED' },
      select: {
        id: true,
        modules: {
          select: {
            lessons: {
              where: { status: 'PUBLISHED' },
              select: { id: true },
            },
          },
        },
      },
    }),
    prisma.userLessonProgress.findMany({
      where: { userId, completed: true },
      select: { lessonId: true },
    }),
  ]);

  const doneSet = new Set(userLessonRows.map((r) => r.lessonId));
  let completedCourses = 0;
  for (const subj of publishedSubjects) {
    const lessonIds = subj.modules.flatMap((m) => m.lessons.map((l) => l.id));
    if (lessonIds.length > 0 && lessonIds.every((id) => doneSet.has(id))) {
      completedCourses += 1;
    }
  }

  const publishedResults = submittedAttempts
    .filter((a) => a.template.resultsPublished && a.result)
    .map((a) => a.result!);

  const metrics: UserMetrics = {
    longestStreak: Math.max(profile?.longestStreak || 0, profile?.currentStreak || 0),
    activeDays,
    solvedProblems,
    completedLessons,
    completedCourses,
    submittedAssessments: submittedAttempts.length,
    passedAssessments: publishedResults.filter((r) => r.passed).length,
    bestAccuracy:
      publishedResults.length > 0
        ? Math.round(Math.max(...publishedResults.map((r) => r.accuracy)))
        : 0,
  };

  const existingByCode = new Map(existingRows.map((r) => [r.code, r]));
  const newlyEarned: Array<{ id: string; userId: string; code: string; title: string; description: string }> = [];

  for (const def of MILESTONES) {
    const current = def.getCurrent(metrics);
    if (current >= def.target && !existingByCode.has(def.code)) {
      newlyEarned.push({
        id: `ach-${crypto.randomUUID().slice(0, 12)}`,
        userId,
        code: def.code,
        title: def.title,
        description: def.description,
      });
    }
  }

  if (newlyEarned.length > 0) {
    await prisma.userAchievement.createMany({
      data: newlyEarned,
      skipDuplicates: true,
    });
    const refreshed = await prisma.userAchievement.findMany({ where: { userId } });
    existingByCode.clear();
    for (const r of refreshed) existingByCode.set(r.code, r);
  }

  const achievements: EvaluatedAchievement[] = MILESTONES.map((def) => {
    const rawCurrent = def.getCurrent(metrics);
    const saved = existingByCode.get(def.code);
    const earned = Boolean(saved) || rawCurrent >= def.target;
    const state: AchievementState = earned
      ? 'EARNED'
      : rawCurrent > 0
      ? 'IN_PROGRESS'
      : 'LOCKED';
    return {
      code: def.code,
      group: def.group,
      title: def.title,
      description: def.description,
      criteria: def.criteria,
      current: Math.min(rawCurrent, def.target),
      target: def.target,
      state,
      unlockedAt: saved ? saved.unlockedAt.toISOString() : null,
    };
  });

  return {
    timezone: 'Asia/Kolkata',
    summary: {
      earned: achievements.filter((a) => a.state === 'EARNED').length,
      inProgress: achievements.filter((a) => a.state === 'IN_PROGRESS').length,
      locked: achievements.filter((a) => a.state === 'LOCKED').length,
      total: achievements.length,
      currentStreak: profile?.currentStreak || 0,
      longestStreak: profile?.longestStreak || 0,
      lastActiveDate: profile?.lastActiveDate ?? null,
      solvedProblems,
      completedLessons,
      completedCourses,
      activeDays,
    },
    achievements,
  };
}
