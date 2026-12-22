export type PathLessonType = 'LESSON' | 'PRACTICE' | 'REVISION' | 'ASSESSMENT' | 'PROJECT';

export interface PathExample {
  title: string;
  body: string;
  code?: string;
  language?: string;
  explanation?: string;
}

export type PathResourceType =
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

export interface PathResourceLink {
  type: PathResourceType;
  label: string;
  refId?: string;
  note?: string;
}

export interface PathLessonSeed {
  id: string;
  orderIndex: number;
  dayNumber: number;
  title: string;
  lessonType: PathLessonType;
  estimatedMinutes: number;
  objective: string;
  explanation: string;
  keyConcepts: string[];
  examples: PathExample[];
  practiceTask: string;
  commonMistakes: string[];
  quickRevision: string[];
  completionTask: string;
  sandboxNote?: string;
  resources?: PathResourceLink[];
  refLessonId?: string;
}

export interface PathModuleSeed {
  id: string;
  orderIndex: number;
  title: string;
  dayRange: string;
  summary: string;
  estimatedMinutes: number;
  assessmentNote: string;
  lessons: PathLessonSeed[];
}

export interface LearningPathSeed {
  id: string;
  slug: string;
  seriesNumber: number;
  title: string;
  shortTitle: string;
  category: string;
  badge?: string;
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
  targetRoles: string[];
  targetGoals: string[];
  recommendedOrder: number;
  featured: boolean;
  modules: PathModuleSeed[];
}
