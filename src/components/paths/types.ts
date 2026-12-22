export interface PathCardItem {
  id: string;
  slug: string;
  seriesNumber: number;
  title: string;
  shortTitle: string;
  category: string;
  badge: string | null;
  description: string;
  durationDays: number;
  estimatedHours: number;
  level: string;
  language: string;
  isDayByDay: boolean;
  prerequisites: string[];
  expectedOutcomes: string[];
  featured: boolean;
  status: string;
  moduleCount: number;
  lessonCount: number;
  completedLessons: number;
  progressPct: number;
  enrolled: boolean;
  enrollmentStatus: string | null;
  lastAccessedAt: string | null;
  lastLessonId: string | null;
  nextLesson: {
    id: string;
    dayNumber: number | null;
    title: string;
    moduleTitle: string;
    estimatedMinutes: number;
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

export interface PathRecommendationsResponse {
  headline: string;
  summary: string;
  dailyBudgetMinutes: number;
  recommendedPlan: RecommendedPathItem[];
  todayFocus: TodayStudyRecommendation | null;
  enrolledCount?: number;
  completedCount?: number;
  enrolledPaths?: PathCardItem[];
}

export interface PathLessonSummary {
  id: string;
  orderIndex: number;
  dayNumber: number | null;
  title: string;
  lessonType: string;
  estimatedMinutes: number;
  objective: string;
  status: string;
  refLessonId: string | null;
  completed: boolean;
}

export interface PathModuleDetail {
  id: string;
  orderIndex: number;
  title: string;
  dayRange: string;
  summary: string;
  estimatedMinutes: number;
  assessmentNote: string;
  completedCount: number;
  totalCount: number;
  lessons: PathLessonSummary[];
}

export interface PathDetailResponse {
  path: {
    id: string;
    slug: string;
    seriesNumber: number;
    title: string;
    shortTitle: string;
    category: string;
    badge: string | null;
    description: string;
    overview: string;
    durationDays: number;
    estimatedHours: number;
    level: string;
    language: string;
    isDayByDay: boolean;
    prerequisites: string[];
    learningObjectives: string[];
    expectedOutcomes: string[];
    completionCriteria: string[];
    status: string;
    featured: boolean;
    modules: PathModuleDetail[];
  };
  enrollment: {
    status: string;
    enrolledAt: string;
    lastAccessedAt: string;
    lastLessonId: string | null;
    completedAt: string | null;
  } | null;
  completedLessonIds: string[];
  progress: {
    completed: number;
    total: number;
    pct: number;
    nextLessonId: string | null;
  };
}

export interface PathResourceLink {
  type:
    | 'lesson'
    | 'problem'
    | 'sql'
    | 'aptitude'
    | 'solutions'
    | 'sheet'
    | 'roadmap'
    | 'placement'
    | 'assessments'
    | 'blogs';
  label: string;
  refId?: string;
  note?: string;
}

export interface PathExample {
  title: string;
  body: string;
  code?: string;
  language?: string;
  explanation?: string;
}

export interface PathLessonDetail {
  id: string;
  moduleId: string;
  moduleTitle: string;
  moduleDayRange: string;
  moduleAssessmentNote: string;
  pathId: string;
  pathSlug: string;
  pathTitle: string;
  pathDurationDays: number;
  orderIndex: number;
  dayNumber: number | null;
  title: string;
  lessonType: string;
  estimatedMinutes: number;
  objective: string;
  explanation: string;
  keyConcepts: string[];
  examples: PathExample[];
  practiceTask: string;
  commonMistakes: string[];
  quickRevision: string[];
  completionTask: string;
  sandboxNote: string | null;
  resources: PathResourceLink[];
  refLessonId: string | null;
  referencedLesson: { id: string; title: string; subjectId: string; summary: string } | null;
  status: string;
  completed: boolean;
}
