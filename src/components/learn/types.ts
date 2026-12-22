import type { Subject, UserQuizAttempt } from '../../types/launchpad.ts';

export type LearnMode = 'courses' | 'guides' | 'practice' | 'aptitude' | 'solutions';

export interface CurriculumResponse {
  subjects: Subject[];
  completedLessons: string[];
  quizAttempts: UserQuizAttempt[];
}

export interface QuizFeedback {
  selectedIndex: number;
  correct: boolean;
  correctIndex: number;
  explanation: string;
}

export interface GuideItem {
  content_id: string;
  subject_id: string;
  title: string;
  summary: string;
  content: string;
  source_name: string;
  license: string;
  attribution: string;
}

export interface PracticeQuestion {
  content_id: string;
  subject_id: string;
  topic: string;
  difficulty: string;
  question: string;
  options: string[];
  origin: string;
}

export interface AptBankItem {
  content_id: string;
  category: string;
  topic: string;
  difficulty: string;
  question: string;
  solution: string;
  answer: string;
  license: string;
  attribution: string;
}

export interface AptBankResponse {
  items: AptBankItem[];
  total: number;
  page: number;
  totalPages: number;
  categories: string[];
  attribution: string;
}

export interface SolutionSummary {
  canonicalKey: string;
  title: string;
  topic: string;
  languages: string[];
  sourceCount: number;
  primaryRepo: string;
}

export interface SolutionDetail {
  canonicalKey: string;
  title: string;
  topic: string;
  solutions: Record<string, string>;
  sources: Array<{ repo: string; owner: string; filePath: string; commitSha: string; language: string }>;
  permissionStatus: string;
}
