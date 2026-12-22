export interface RecommendationProfile {
  dsaLevel: string;
  careerPath: string;
  onboardingGoals: string[];
  dailyStudyTime: string;
  preferredLanguage: string;
  dailyGoal: number;
}

export interface PathSummaryForRec {
  id: string;
  slug: string;
  seriesNumber: number;
  title: string;
  shortTitle: string;
  category: string;
  level: string;
  durationDays: number;
  estimatedHours: number;
  targetRoles: string[];
  targetGoals: string[];
  recommendedOrder: number;
  totalLessons: number;
  completedLessons: number;
  enrolled: boolean;
  nextLesson: {
    id: string;
    dayNumber: number | null;
    title: string;
    estimatedMinutes: number;
    lessonType: string;
    practiceTask: string;
    moduleTitle: string;
  } | null;
}

export interface RecommendedPathItem {
  pathId: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  durationDays: number;
  roleLabel: string;
  reason: string;
  progressPct: number;
  enrolled: boolean;
  nextLessonId: string | null;
  nextLessonTitle: string | null;
  nextDayNumber: number | null;
}

export interface TodayStudyRecommendation {
  pathId: string;
  slug: string;
  courseTitle: string;
  lessonId: string;
  dayNumber: number | null;
  totalDays: number;
  lessonTitle: string;
  moduleTitle: string;
  estimatedMinutes: number;
  practiceTask: string;
  revisionTask: string;
  enrolled: boolean;
  progressPct: number;
  completedLessons: number;
  totalLessons: number;
}

function parseMinutes(label: string): number {
  if (label === '30 minutes') return 30;
  if (label === '1 hour') return 60;
  if (label === '2 hours') return 120;
  if (label === '3 hours') return 180;
  if (label === '4+ hours') return 240;
  return 60;
}

export function buildPathRecommendations(
  profile: RecommendationProfile | null,
  paths: PathSummaryForRec[]
): {
  headline: string;
  summary: string;
  dailyBudgetMinutes: number;
  recommendedPlan: RecommendedPathItem[];
  todayFocus: TodayStudyRecommendation | null;
} {
  const career = (profile?.careerPath || '').toLowerCase();
  const goals = (profile?.onboardingGoals || []).map((g) => g.toLowerCase());
  const dsaLevel = (profile?.dsaLevel || '').toLowerCase();
  const dailyBudgetMinutes = parseMinutes(profile?.dailyStudyTime || '1 hour');

  const isAiMl = career.includes('ai/ml') || career.includes('ml');
  const isData = career.includes('data analyst') || career.includes('data scientist');
  const isFullStack = career.includes('full stack');
  const isBeginner = dsaLevel === 'complete_beginner' || dsaLevel === 'beginner' || !dsaLevel;

  // Determine exact role-prioritized slug ordering
  let prioritizedSlugs: Array<{ slug: string; roleLabel: string; reason: string }>;

  if (isAiMl) {
    prioritizedSlugs = [
      { slug: 'python-for-placements', roleLabel: 'Primary foundation', reason: 'Builds Python syntax, data structures, and problem-solving speed before ML libraries.' },
      { slug: 'ai-ml-foundations-to-projects', roleLabel: 'Primary career track', reason: 'Matches your AI/ML Engineer goal from NumPy and stats through applied projects.' },
      { slug: 'dsa-in-90-days', roleLabel: 'Supporting track', reason: 'Covers core interview problem-solving patterns used in technical rounds.' },
      { slug: 'sql-in-90-days', roleLabel: 'Supporting track', reason: 'Prepares you for data querying, analytics, and DBMS interview rounds.' },
      { slug: 'core-cs-fundamentals', roleLabel: 'Supporting track', reason: 'Covers OS, DBMS, Networking, and OOP concepts asked in campus drives.' },
      { slug: 'project-building-developer-portfolio', roleLabel: 'Portfolio capstone', reason: 'Turns your ML and coding skills into deployed, interview-ready projects.' },
    ];
  } else if (isData) {
    prioritizedSlugs = [
      { slug: 'sql-in-90-days', roleLabel: 'Primary career track', reason: 'Data Analyst and Data Scientist roles test SQL joins, CTEs, and window functions first.' },
      { slug: 'python-for-placements', roleLabel: 'Primary foundation', reason: 'Equips you with Python scripting, collections, and interview-style exercises.' },
      { slug: 'ai-ml-foundations-to-projects', roleLabel: 'Supporting track', reason: 'Adds Pandas, exploratory analysis, statistics, and predictive modeling.' },
      { slug: 'aptitude-logical-reasoning', roleLabel: 'Supporting track', reason: 'Sharpens quantitative speed and data interpretation for online tests.' },
      { slug: 'dsa-in-90-days', roleLabel: 'Supporting track', reason: 'Builds algorithmic confidence for product and analytics engineering screens.' },
    ];
  } else if (isFullStack) {
    prioritizedSlugs = [
      { slug: 'full-stack-web-development', roleLabel: 'Primary career track', reason: 'Matches your Full Stack Developer target from HTML/CSS through deployed Node + React apps.' },
      { slug: 'dsa-in-90-days', roleLabel: 'Primary interview track', reason: 'Builds core problem-solving fluency for online assessments and coding rounds.' },
      { slug: 'sql-in-90-days', roleLabel: 'Supporting track', reason: 'Strengthens relational modeling, joins, and query optimization for backend systems.' },
      { slug: 'project-building-developer-portfolio', roleLabel: 'Portfolio capstone', reason: 'Structures architecture, Git, README, deployment, and project walkthroughs.' },
      { slug: 'core-cs-fundamentals', roleLabel: 'Supporting track', reason: 'Covers HTTP, DBMS, OS, and OOP fundamentals behind modern web apps.' },
    ];
  } else {
    // Default SDE / Campus Placements / Not decided yet
    prioritizedSlugs = [
      { slug: 'dsa-in-90-days', roleLabel: 'Primary course', reason: isBeginner ? 'Starts cleanly from complexity and arrays before advancing to graphs and DP.' : 'Structured 90-day pattern progression with revision and mock checkpoints.' },
      { slug: 'sql-in-90-days', roleLabel: 'Supporting course', reason: 'Covers practical SQL queries, joins, CTEs, and window functions in our isolated sandbox.' },
      { slug: 'aptitude-logical-reasoning', roleLabel: 'Supporting course', reason: 'Targets quantitative, logical, and verbal screening tests with verified questions.' },
      { slug: 'core-cs-fundamentals', roleLabel: 'Supporting course', reason: 'Prepares OS, DBMS, Computer Networks, OOP, and architecture interview topics.' },
      { slug: 'complete-placement-preparation', roleLabel: 'Integrated roadmap', reason: 'Coordinates DSA, SQL, aptitude, CS fundamentals, resume, and mock interviews across 90 days.' },
    ];
    if (goals.some((g) => g.includes('interview'))) {
      prioritizedSlugs.push({
        slug: 'technical-hr-interview-mastery',
        roleLabel: 'Interview booster',
        reason: 'Practices STAR behavioral frameworks, project defense, and mock HR/technical rounds.',
      });
    }
    if (profile?.preferredLanguage?.toLowerCase() === 'python') {
      prioritizedSlugs.splice(1, 0, {
        slug: 'python-for-placements',
        roleLabel: 'Language foundation',
        reason: 'Matches your preferred language (Python) with practical interview-ready lessons.',
      });
    }
  }

  const bySlug = new Map(paths.map((p) => [p.slug, p]));
  const recommendedPlan: RecommendedPathItem[] = [];
  const used = new Set<string>();

  for (const item of prioritizedSlugs) {
    const path = bySlug.get(item.slug);
    if (!path || used.has(path.slug)) continue;
    used.add(path.slug);
    const pct = path.totalLessons > 0 ? Math.round((path.completedLessons / path.totalLessons) * 100) : 0;
    recommendedPlan.push({
      pathId: path.id,
      slug: path.slug,
      title: path.title,
      shortTitle: path.shortTitle || path.title,
      category: path.category,
      durationDays: path.durationDays,
      roleLabel: pct === 100 ? 'Completed' : item.roleLabel,
      reason: item.reason,
      progressPct: pct,
      enrolled: path.enrolled,
      nextLessonId: path.nextLesson?.id || null,
      nextLessonTitle: path.nextLesson?.title || null,
      nextDayNumber: path.nextLesson?.dayNumber ?? null,
    });
  }

  // Fallback if DB has custom paths not in the hardcoded priority list
  if (recommendedPlan.length < 4) {
    for (const path of paths.sort((a, b) => a.recommendedOrder - b.recommendedOrder)) {
      if (used.has(path.slug)) continue;
      const pct = path.totalLessons > 0 ? Math.round((path.completedLessons / path.totalLessons) * 100) : 0;
      recommendedPlan.push({
        pathId: path.id,
        slug: path.slug,
        title: path.title,
        shortTitle: path.shortTitle || path.title,
        category: path.category,
        durationDays: path.durationDays,
        roleLabel: pct === 100 ? 'Completed' : 'Recommended',
        reason: 'Structured learning series aligned with placement readiness.',
        progressPct: pct,
        enrolled: path.enrolled,
        nextLessonId: path.nextLesson?.id || null,
        nextLessonTitle: path.nextLesson?.title || null,
        nextDayNumber: path.nextLesson?.dayNumber ?? null,
      });
      if (recommendedPlan.length >= 5) break;
    }
  }

  // Pick Today's Study Focus:
  // 1. Prefer the highest-priority ENROLLED path that still has an incomplete lesson.
  // 2. Otherwise pick the top recommended incomplete path.
  const enrolledIncomplete = paths
    .filter((p) => p.enrolled && p.nextLesson && p.completedLessons < p.totalLessons)
    .sort((a, b) => a.recommendedOrder - b.recommendedOrder);

  let focusSource: PathSummaryForRec | null = enrolledIncomplete[0] || null;
  if (!focusSource) {
    for (const rec of recommendedPlan) {
      const candidate = bySlug.get(rec.slug);
      if (candidate && candidate.nextLesson && candidate.completedLessons < candidate.totalLessons) {
        focusSource = candidate;
        break;
      }
    }
  }

  const todayFocus: TodayStudyRecommendation | null =
    focusSource && focusSource.nextLesson
      ? {
          pathId: focusSource.id,
          slug: focusSource.slug,
          courseTitle: focusSource.title,
          lessonId: focusSource.nextLesson.id,
          dayNumber: focusSource.nextLesson.dayNumber,
          totalDays: focusSource.durationDays,
          lessonTitle: focusSource.nextLesson.title,
          moduleTitle: focusSource.nextLesson.moduleTitle,
          estimatedMinutes: focusSource.nextLesson.estimatedMinutes,
          practiceTask: focusSource.nextLesson.practiceTask,
          revisionTask:
            focusSource.completedLessons > 0
              ? `Briefly review your key notes from lesson ${focusSource.completedLessons} before starting today's practice.`
              : `Recall the key objective at the end of today's lesson and check off the completion task.`,
          enrolled: focusSource.enrolled,
          progressPct:
            focusSource.totalLessons > 0
              ? Math.round((focusSource.completedLessons / focusSource.totalLessons) * 100)
              : 0,
          completedLessons: focusSource.completedLessons,
          totalLessons: focusSource.totalLessons,
        }
      : null;

  const headline = isAiMl
    ? 'Your AI & ML Learning Plan'
    : isData
    ? 'Your Data & Analytics Learning Plan'
    : isFullStack
    ? 'Your Full-Stack Development Plan'
    : 'Your Recommended Placement Plan';

  const summary = profile?.careerPath
    ? `Personalized for ${profile.careerPath}${profile.dsaLevel ? ` · ${profile.dsaLevel.replace(/_/g, ' ')}` : ''}${profile.dailyStudyTime ? ` · ${profile.dailyStudyTime}/day` : ''}.`
    : 'A structured default path taking you from fundamentals to interview readiness.';

  return { headline, summary, dailyBudgetMinutes, recommendedPlan, todayFocus };
}
