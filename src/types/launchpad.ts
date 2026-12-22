export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Platform = 'LeetCode' | 'GeeksforGeeks' | 'CodeStudio' | 'Launchpad';
export type ProgrammingLanguage = 'javascript' | 'python' | 'cpp' | 'java';
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
  hasPassword?: boolean;
  authProviders?: string[];
}

export interface UserProfile {
  userId: string;
  avatarUrl: string;
  college: string;
  degree: string;
  graduationYear: number;
  preferredLanguage: ProgrammingLanguage;
  dsaLevel: string;
  learningGoals: string;
  onboardingGoals: string[];
  careerPath: string;
  jobType: string;
  dailyStudyTime: string;
  targetCompanies: string[];
  dailyGoal: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  onboardingCompletedAt: string | null;
  tourCompletedAt: string | null;
  checklistDismissedAt: string | null;
  pinnedSubjects?: string[];
}

export interface DSASheet {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: 'Official' | 'Custom';
  ownerId: string | null;
  estimatedHours: number;
  featured: boolean;
  createdAt: string;
  sourceAttribution?: {
    repo: string;
    url: string;
    license: string;
    importedAt: string;
  };
}

export interface Topic {
  id: string;
  sheetId: string;
  title: string;
  orderIndex: number;
  description?: string;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface ProblemResource {
  id: string;
  problemId: string;
  problemUrl: string;
  isVerifiedProblemUrl: boolean;
  videoUrl: string;
  isVerifiedVideoUrl: boolean;
  editorialUrl: string;
  isVerifiedEditorialUrl: boolean;
  editorialMarkdown: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  platform: Platform;
  topicTags: string[];
  companies: string[];
  statement: string;
  examples: ProblemExample[];
  constraints: string[];
  hints: string[];
  starterCode: Record<ProgrammingLanguage, string>;
  defaultStdin: string;
  relatedProblemSlugs: string[];
  sheetMappings: Array<{
    sheetId: string;
    topicId: string;
    orderIndex: number;
  }>;
  resources: ProblemResource;
}

export interface UserProblemProgress {
  userId: string;
  problemId: string;
  solved: boolean;
  attempts: number;
  lastLanguage: ProgrammingLanguage;
  lastCode?: string;
  solvedAt: string | null;
  updatedAt: string;
}

export interface UserBookmark {
  userId: string;
  problemId: string;
  createdAt: string;
}

export interface UserNotes {
  userId: string;
  problemId: string;
  content: string;
  updatedAt: string;
}

export interface RoadmapModule {
  id: string;
  roadmapId: string;
  title: string;
  orderIndex: number;
  summary: string;
  topics: string[];
  prerequisites: string[];
  estimatedHours: number;
  resources: Array<{
    label: string;
    url: string;
    type: 'Docs' | 'Guide' | 'Practice';
  }>;
}

export interface Roadmap {
  id: string;
  slug: string;
  title: string;
  category: 'DSA' | 'Language' | 'Development' | 'Specialized' | 'Interview';
  description: string;
  estimatedWeeks: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  modules: RoadmapModule[];
}

export interface UserRoadmapProgress {
  userId: string;
  roadmapId: string;
  completedModuleIds: string[];
  updatedAt: string;
}

export interface DailyChallenge {
  id: string;
  date: string;
  problemId: string;
  bonusPoints: number;
}

export interface UserActivity {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  count: number;
  actions: Array<{
    type: 'solved' | 'attempted' | 'roadmap' | 'placement';
    label: string;
    timestamp: string;
  }>;
}

export interface Achievement {
  id: string;
  userId: string;
  code: string;
  title: string;
  description: string;
  unlockedAt: string;
}

export interface AuthSessionUser {
  user: User;
  profile: UserProfile;
  achievements: Achievement[];
  completedPlacementTopics: string[];
}

export interface CatalogPayload {
  sheets: DSASheet[];
  topics: Topic[];
  problems: Problem[];
  roadmaps: Roadmap[];
  dailyChallenge: DailyChallenge;
  userProgress: Record<string, UserProblemProgress>;
  userBookmarks: string[];
  userNotes: Record<string, UserNotes>;
  userRoadmapProgress: Record<string, string[]>;
}

export interface DashboardSubjectSummary {
  id: string;
  slug: string;
  title: string;
  category: SubjectCategory;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  lessonCount: number;
  completedCount: number;
}

export interface DashboardContinueLesson {
  subjectId: string;
  subjectTitle: string;
  lessonId: string;
  lessonTitle: string;
  completedCount: number;
  totalCount: number;
}

export interface PublicOverviewPayload {
  publishedSubjects: number;
  publishedLessons: number;
  guidesCount: number;
  practiceQuestionsCount: number;
  aptitudeCount: number;
  solutionsCount: number;
  multiLangSolutionsCount: number;
  problemsCount: number;
  sheetsCount: number;
  roadmapsCount: number;
  subjects: Array<{
    id: string;
    slug: string;
    title: string;
    category: SubjectCategory;
    level: string;
    estimatedHours: number;
    lessonCount: number;
  }>;
  sampleProblems: Array<{
    slug: string;
    title: string;
    difficulty: Difficulty;
    topicTags: string[];
  }>;
}

export interface DashboardStats {
  totalProblems: number;
  solvedCount: number;
  completionPercentage: number;
  difficultyBreakdown: {
    Easy: { solved: number; total: number };
    Medium: { solved: number; total: number };
    Hard: { solved: number; total: number };
  };
  currentStreak: number;
  longestStreak: number;
  heatmap: Array<{ date: string; count: number }>;
  weeklyChart: Array<{ day: string; date: string; solved: number }>;
  topicCompletion: Array<{ topic: string; solved: number; total: number; percentage: number }>;
  recentActivity: Array<{ type: string; label: string; timestamp: string }>;
  continueRoadmap: {
    roadmap: Roadmap;
    completedCount: number;
    totalCount: number;
  } | null;
  recentProblems: Problem[];
  dailyChallengeProblem: Problem | null;
  achievements: Achievement[];
  completedLessonsCount?: number;
  totalPublishedLessons?: number;
  studyDaysThisWeek?: number;
  todayActionsCount?: number;
  pinnedSubjects?: string[];
  subjectsSummary?: DashboardSubjectSummary[];
  continueLesson?: DashboardContinueLesson | null;
  recommendedProblem?: {
    id: string;
    slug: string;
    title: string;
    difficulty: Difficulty;
    topicTags: string[];
    reason: string;
  } | null;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  compileOutput: string;
  statusDescription: string;
  time: string | null;
  memory: number | null;
}

// --- Launchpad Independent Educational Content Library ---
export type ContentStatus = 'DRAFT' | 'IN_REVIEW' | 'PUBLISHED' | 'ARCHIVED';
export type ContentOrigin = 'ORIGINAL_LAUNCHPAD' | 'OPEN_LICENSED' | 'AI_DRAFT';
export type SubjectCategory = 'DSA' | 'Languages' | 'Core CS' | 'SQL' | 'Aptitude' | 'Placement';

export interface CodeExample {
  language: ProgrammingLanguage | 'sql' | 'text';
  label: string;
  code: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  orderIndex: number;
  estimatedMinutes: number;
  summary: string;
  content: string;
  keyTakeaways: string[];
  examples: CodeExample[];
  complexity?: {
    time?: string;
    space?: string;
  };
  status: ContentStatus;
  origin?: ContentOrigin;
  version: number;
  updatedAt: string;
}

export interface MCQQuestion {
  id: string;
  moduleId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: Difficulty;
  status: ContentStatus;
}

export interface SubjectModule {
  id: string;
  subjectId: string;
  title: string;
  orderIndex: number;
  description: string;
  lessons: Lesson[];
  quizzes: MCQQuestion[];
}

export interface Subject {
  id: string;
  slug: string;
  title: string;
  category: SubjectCategory;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  status: ContentStatus;
  version: number;
  updatedAt: string;
  modules: SubjectModule[];
}

export interface UserLessonProgress {
  userId: string;
  subjectId: string;
  lessonId: string;
  completed: boolean;
  completedAt: string | null;
}

export interface UserQuizAttempt {
  userId: string;
  subjectId: string;
  quizId: string;
  selectedIndex: number;
  correct: boolean;
  attemptedAt: string;
}
