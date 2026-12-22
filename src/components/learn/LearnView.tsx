import { useEffect, useState } from 'react';
import { BookOpen, Calculator, Code2, FileText, HelpCircle, Route } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import type { Subject } from '../../types/launchpad.ts';
import { Button, ErrorState, PageContainer, PageHeader, Skeleton, Tabs } from '../ui/index.ts';
import { AptitudeLibrary } from './AptitudeLibrary.tsx';
import { CourseBrowser } from './CourseBrowser.tsx';
import { GuideLibrary } from './GuideLibrary.tsx';
import { LearningWorkspace } from './LearningWorkspace.tsx';
import { MCQPractice } from './MCQPractice.tsx';
import { SolutionLibrary } from './SolutionLibrary.tsx';
import type { CurriculumResponse, LearnMode, QuizFeedback } from './types.ts';

export function LearnView() {
  const { session, navigate, showToast } = useApp();

  const [mode, setMode] = useState<LearnMode>(() => {
    try {
      const saved = window.sessionStorage.getItem('launchpad_learn_mode') as LearnMode | null;
      if (saved && ['courses', 'guides', 'practice', 'aptitude', 'solutions'].includes(saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'courses';
  });

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<Record<string, QuizFeedback>>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Real counts updated by each tab (initially seeded from /api/public/overview — single tiny cached call!)
  const [counts, setCounts] = useState({
    courses: 12,
    guides: 254,
    practice: 67,
    aptitude: 1717,
    solutions: 2478,
  });

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [courseSearch, setCourseSearch] = useState('');

  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(() => {
    try {
      return window.sessionStorage.getItem('launchpad_learn_course');
    } catch {
      return null;
    }
  });
  const [activeLessonId, setActiveLessonId] = useState<string | null>(() => {
    try {
      return window.sessionStorage.getItem('launchpad_learn_lesson');
    } catch {
      return null;
    }
  });

  const loadCurriculum = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await apiFetch<CurriculumResponse>('/api/curriculum');
      setSubjects(data.subjects);
      setCompletedLessons(data.completedLessons || []);
      setCounts((prev) => ({ ...prev, courses: data.subjects.length }));
      const fb: Record<string, QuizFeedback> = {};
      for (const qa of data.quizAttempts || []) {
        fb[qa.quizId] = {
          selectedIndex: qa.selectedIndex,
          correct: qa.correct,
          correctIndex: qa.correct ? qa.selectedIndex : -1,
          explanation: qa.correct ? 'Recorded as correct.' : 'Try again to verify your understanding.',
        };
      }
      setQuizFeedback((prev) => ({ ...fb, ...prev }));
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load learning library.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCurriculum();
    void apiFetch<{
      publishedSubjects: number;
      guidesCount: number;
      practiceQuestionsCount: number;
      aptitudeCount: number;
      solutionsCount: number;
    }>('/api/public/overview')
      .then((ov) =>
        setCounts({
          courses: ov.publishedSubjects,
          guides: ov.guidesCount,
          practice: ov.practiceQuestionsCount,
          aptitude: ov.aptitudeCount,
          solutions: ov.solutionsCount,
        })
      )
      .catch(() => {
        // Non-blocking: tabs will still display exact live totals once activated
      });
  }, [session?.user.id]);

  // Persist non-sensitive UI view selection for seamless refresh
  useEffect(() => {
    try {
      window.sessionStorage.setItem('launchpad_learn_mode', mode);
      if (activeSubjectId) window.sessionStorage.setItem('launchpad_learn_course', activeSubjectId);
      else window.sessionStorage.removeItem('launchpad_learn_course');
      if (activeLessonId) window.sessionStorage.setItem('launchpad_learn_lesson', activeLessonId);
      else window.sessionStorage.removeItem('launchpad_learn_lesson');
    } catch {
      // ignore
    }
  }, [mode, activeSubjectId, activeLessonId]);

  const activeSubject = activeSubjectId
    ? subjects.find((s) => s.id === activeSubjectId) || null
    : null;

  const handleToggleComplete = async (subjectId: string, lessonId: string, nextCompleted: boolean) => {
    if (!session) {
      navigate('auth', { authMode: 'login' });
      showToast('Sign in to track lesson completion.', 'info');
      return;
    }
    try {
      const res = await apiFetch<{ ok: boolean; completedLessons: string[] }>(
        '/api/curriculum/lesson-progress',
        {
          method: 'POST',
          body: JSON.stringify({ subjectId, lessonId, completed: nextCompleted }),
        }
      );
      setCompletedLessons(res.completedLessons);
      showToast(nextCompleted ? 'Lesson marked complete.' : 'Lesson unmarked.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save lesson progress.', 'error');
    }
  };

  const handleAnswerQuiz = async (subjectId: string, quizId: string, selectedIndex: number) => {
    if (!session) {
      navigate('auth', { authMode: 'login' });
      showToast('Sign in to save quiz attempts.', 'info');
      return;
    }
    try {
      const res = await apiFetch<{ correct: boolean; correctIndex: number; explanation: string }>(
        '/api/curriculum/quiz-attempt',
        {
          method: 'POST',
          body: JSON.stringify({ subjectId, quizId, selectedIndex }),
        }
      );
      setQuizFeedback((prev) => ({
        ...prev,
        [quizId]: {
          selectedIndex,
          correct: res.correct,
          correctIndex: res.correctIndex,
          explanation: res.explanation,
        },
      }));
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to check answer.', 'error');
    }
  };

  // Dedicated Learning Workspace view — catalogue is hidden completely
  if (mode === 'courses' && activeSubject) {
    return (
      <PageContainer width="full">
        <LearningWorkspace
          subject={activeSubject}
          activeLessonId={activeLessonId}
          completedLessons={completedLessons}
          quizFeedback={quizFeedback}
          onSelectLesson={setActiveLessonId}
          onToggleComplete={handleToggleComplete}
          onAnswerQuiz={handleAnswerQuiz}
          onBackToLibrary={() => {
            setActiveSubjectId(null);
            setActiveLessonId(null);
          }}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="lp-animate-fade-in">
      <PageHeader
        eyebrow="Learning Library"
        title="Learning Library"
        description="Explore structured courses, technical guides, practice MCQs, aptitude drills and reference solutions."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Route className="w-3.5 h-3.5" />}
            onClick={() => navigate('paths')}
          >
            Guided Learning Paths
          </Button>
        }
      />

      {/* Tab Navigation — lazy-mounts ONLY the active content tab (zero unnecessary DB bursts) */}
      <Tabs<LearnMode>
        ariaLabel="Learning Library sections"
        value={mode}
        onChange={(next) => {
          setMode(next);
          if (next !== 'courses') {
            setActiveSubjectId(null);
            setActiveLessonId(null);
          }
        }}
        items={[
          { id: 'courses', label: 'Courses', count: counts.courses, icon: <BookOpen className="w-4 h-4" /> },
          { id: 'guides', label: 'Guides & Notes', count: counts.guides, icon: <FileText className="w-4 h-4" /> },
          { id: 'practice', label: 'Practice MCQs', count: counts.practice, icon: <HelpCircle className="w-4 h-4" /> },
          { id: 'aptitude', label: 'Aptitude Bank', count: counts.aptitude, icon: <Calculator className="w-4 h-4" /> },
          { id: 'solutions', label: 'Solution Library', count: counts.solutions, icon: <Code2 className="w-4 h-4" /> },
        ]}
      />

      {mode === 'courses' && (
        loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-44" />
            ))}
          </div>
        ) : loadError ? (
          <ErrorState message={loadError} onRetry={() => void loadCurriculum()} />
        ) : (
          <CourseBrowser
            subjects={subjects}
            completedLessons={completedLessons}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            courseSearch={courseSearch}
            onSearchChange={setCourseSearch}
            onOpenCourse={(subjId, lessonId) => {
              setActiveSubjectId(subjId);
              setActiveLessonId(lessonId || null);
            }}
          />
        )
      )}

      {mode === 'guides' && (
        <GuideLibrary onTotalChange={(t) => setCounts((prev) => ({ ...prev, guides: t }))} />
      )}
      {mode === 'practice' && (
        <MCQPractice onTotalChange={(t) => setCounts((prev) => ({ ...prev, practice: t }))} />
      )}
      {mode === 'aptitude' && (
        <AptitudeLibrary onTotalChange={(t) => setCounts((prev) => ({ ...prev, aptitude: t }))} />
      )}
      {mode === 'solutions' && (
        <SolutionLibrary onTotalChange={(t) => setCounts((prev) => ({ ...prev, solutions: t }))} />
      )}
    </PageContainer>
  );
}
