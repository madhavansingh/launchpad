import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronRight, Clock, Code2, Copy, ExternalLink, FileText, HelpCircle, Search, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import { SimpleMarkdown } from '../ui/SimpleMarkdown.tsx';
import type { Subject, UserQuizAttempt } from '../../types/launchpad.ts';

interface CurriculumResponse {
  subjects: Subject[];
  completedLessons: string[];
  quizAttempts: UserQuizAttempt[];
}

interface AptBankItem {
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

interface AptBankResponse {
  items: AptBankItem[];
  total: number;
  page: number;
  totalPages: number;
  categories: string[];
  attribution: string;
}

interface GuideItem {
  content_id: string;
  subject_id: string;
  title: string;
  summary: string;
  content: string;
  source_name: string;
  license: string;
  attribution: string;
}

interface PracticeQuestion {
  content_id: string;
  subject_id: string;
  topic: string;
  difficulty: string;
  question: string;
  options: string[];
  origin: string;
}

interface SolutionSummary {
  canonicalKey: string;
  title: string;
  topic: string;
  languages: string[];
  sourceCount: number;
  primaryRepo: string;
}

interface SolutionDetail {
  canonicalKey: string;
  title: string;
  topic: string;
  solutions: Record<string, string>;
  sources: Array<{ repo: string; owner: string; filePath: string; commitSha: string; language: string }>;
  permissionStatus: string;
}

const SOL_PROGRAMIZ: Record<string, string> = {
  cpp: 'https://www.programiz.com/cpp-programming/online-compiler/',
  java: 'https://www.programiz.com/java-programming/online-compiler/',
  python: 'https://www.programiz.com/python-programming/online-compiler/',
};

export function LearnView() {
  const { session, navigate, showToast } = useApp();
  const [mode, setMode] = useState<'courses' | 'guides' | 'practice' | 'aptitude' | 'solutions'>('courses');
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<
    Record<string, { selectedIndex: number; correct: boolean; correctIndex: number; explanation: string }>
  >({});
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // Guides state
  const [guides, setGuides] = useState<GuideItem[]>([]);
  const [guidesTotal, setGuidesTotal] = useState(254);
  const [guidesSubject, setGuidesSubject] = useState('All');
  const [guidesSubjects, setGuidesSubjects] = useState<string[]>([]);
  const [guidesQuery, setGuidesQuery] = useState('');
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);

  // Practice Bank state (Phase 2D)
  const [pqItems, setPqItems] = useState<PracticeQuestion[]>([]);
  const [pqSubjects, setPqSubjects] = useState<string[]>([]);
  const [pqSubject, setPqSubject] = useState('All');
  const [pqDiff, setPqDiff] = useState('All');
  const [pqTotal, setPqTotal] = useState(67);
  const [pqFeedback, setPqFeedback] = useState<
    Record<string, { selectedIndex: number; correct: boolean; correctIndex: number; explanation: string }>
  >({});

  // Aptitude Question Bank state
  const [aptData, setAptData] = useState<AptBankResponse | null>(null);
  const [aptCat, setAptCat] = useState('All');
  const [aptDiff, setAptDiff] = useState('All');
  const [aptQuery, setAptQuery] = useState('');
  const [aptPage, setAptPage] = useState(1);
  const [openAptIds, setOpenAptIds] = useState<Record<string, boolean>>({});

  // Solution Library state (2,478 canonical multi-language DSA reference solutions)
  const [solTotal, setSolTotal] = useState(0);
  const [solMultiTotal, setSolMultiTotal] = useState(0);
  const [solItems, setSolItems] = useState<SolutionSummary[]>([]);
  const [solTopics, setSolTopics] = useState<string[]>([]);
  const [solTopic, setSolTopic] = useState('All');
  const [solLang, setSolLang] = useState('All');
  const [solQuery, setSolQuery] = useState('');
  const [solMultiOnly, setSolMultiOnly] = useState(false);
  const [solPage, setSolPage] = useState(1);
  const [solTotalPages, setSolTotalPages] = useState(1);
  const [activeSolKey, setActiveSolKey] = useState<string | null>(null);
  const [activeSol, setActiveSol] = useState<SolutionDetail | null>(null);
  const [activeSolLang, setActiveSolLang] = useState<string>('cpp');

  const loadCurriculum = async () => {
    setLoading(true);
    try {
      const data = await apiFetch<CurriculumResponse>('/api/curriculum');
      setSubjects(data.subjects);
      setCompletedLessons(data.completedLessons || []);
      if (data.subjects.length > 0 && !activeSubjectId) {
        setActiveSubjectId(data.subjects[0].id);
        const firstLesson = data.subjects[0].modules[0]?.lessons[0];
        if (firstLesson) setActiveLessonId(firstLesson.id);
      }
      const fb: typeof quizFeedback = {};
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
      showToast(err instanceof Error ? err.message : 'Unable to load learning library.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCurriculum();
  }, [session?.user.id]);

  useEffect(() => {
    if (mode !== 'guides') return;
    const params = new URLSearchParams({
      q: guidesQuery,
      subjectId: guidesSubject,
      limit: '120',
    });
    void apiFetch<{ items: GuideItem[]; total: number; allTotal?: number; subjects?: string[] }>(
      `/api/library/guides?${params.toString()}`
    )
      .then((res) => {
        setGuides(res.items);
        if (typeof res.allTotal === 'number') setGuidesTotal(res.allTotal);
        if (res.subjects) setGuidesSubjects(res.subjects);
        if (res.items.length > 0 && !res.items.some((i) => i.content_id === activeGuideId)) {
          setActiveGuideId(res.items[0].content_id);
        }
      })
      .catch(() => showToast('Unable to load reference guides.', 'error'));
  }, [mode, guidesQuery, guidesSubject]);

  useEffect(() => {
    if (mode !== 'practice') return;
    const params = new URLSearchParams({ subjectId: pqSubject, difficulty: pqDiff });
    void apiFetch<{ items: PracticeQuestion[]; allTotal: number; subjects: string[] }>(
      `/api/library/questions?${params.toString()}`
    )
      .then((res) => {
        setPqItems(res.items);
        setPqTotal(res.allTotal);
        setPqSubjects(res.subjects);
      })
      .catch(() => showToast('Unable to load practice bank.', 'error'));
  }, [mode, pqSubject, pqDiff]);

  useEffect(() => {
    if (mode !== 'aptitude') return;
    const params = new URLSearchParams({
      category: aptCat,
      difficulty: aptDiff,
      q: aptQuery,
      page: String(aptPage),
      limit: '10',
    });
    void apiFetch<AptBankResponse>(`/api/library/aptitude?${params.toString()}`)
      .then(setAptData)
      .catch(() => showToast('Unable to load aptitude question bank.', 'error'));
  }, [mode, aptCat, aptDiff, aptQuery, aptPage]);

  useEffect(() => {
    if (mode !== 'solutions') return;
    const params = new URLSearchParams({
      q: solQuery,
      topic: solTopic,
      language: solLang,
      multiOnly: String(solMultiOnly),
      page: String(solPage),
      limit: '20',
    });
    void apiFetch<{
      allTotal: number;
      multiLanguageTotal: number;
      total: number;
      page: number;
      totalPages: number;
      topics: string[];
      items: SolutionSummary[];
    }>(`/api/library/solutions?${params.toString()}`)
      .then((res) => {
        setSolTotal(res.allTotal);
        setSolMultiTotal(res.multiLanguageTotal);
        setSolItems(res.items);
        setSolTopics(res.topics);
        setSolTotalPages(res.totalPages);
        if (res.items.length > 0 && !res.items.some((i) => i.canonicalKey === activeSolKey)) {
          setActiveSolKey(res.items[0].canonicalKey);
        } else if (res.items.length === 0) {
          setActiveSolKey(null);
          setActiveSol(null);
        }
      })
      .catch(() => showToast('Unable to load Solution Library.', 'error'));
  }, [mode, solQuery, solTopic, solLang, solMultiOnly, solPage]);

  useEffect(() => {
    if (mode !== 'solutions' || !activeSolKey) return;
    void apiFetch<SolutionDetail>(`/api/library/solutions/${encodeURIComponent(activeSolKey)}`)
      .then((detail) => {
        setActiveSol(detail);
        const langs = Object.keys(detail.solutions);
        if (langs.length > 0 && !langs.includes(activeSolLang)) {
          setActiveSolLang(langs[0]);
        }
      })
      .catch(() => setActiveSol(null));
  }, [mode, activeSolKey]);

  const categories = ['All', 'DSA', 'Languages', 'Core CS', 'SQL', 'Aptitude', 'Placement'];

  const filteredSubjects = useMemo(
    () =>
      categoryFilter === 'All'
        ? subjects
        : subjects.filter((s) => s.category === categoryFilter),
    [categoryFilter, subjects]
  );

  const activeSubject = useMemo(
    () => filteredSubjects.find((s) => s.id === activeSubjectId) || filteredSubjects[0] || null,
    [activeSubjectId, filteredSubjects]
  );

  // Keep activeSubjectId and activeLessonId strictly synchronized when category changes
  useEffect(() => {
    if (!activeSubject) {
      setActiveSubjectId(null);
      setActiveLessonId(null);
      return;
    }
    if (activeSubject.id !== activeSubjectId) {
      setActiveSubjectId(activeSubject.id);
      const firstLesson = activeSubject.modules[0]?.lessons[0];
      setActiveLessonId(firstLesson?.id || null);
      return;
    }
    const allLessons = activeSubject.modules.flatMap((m) => m.lessons);
    if (allLessons.length > 0 && !allLessons.some((l) => l.id === activeLessonId)) {
      setActiveLessonId(allLessons[0].id);
    }
  }, [activeSubject, activeSubjectId, activeLessonId]);

  const orderedLessons = useMemo(() => {
    if (!activeSubject) return [];
    return activeSubject.modules.flatMap((m) =>
      m.lessons.map((lesson) => ({ lesson, module: m }))
    );
  }, [activeSubject]);

  const activeLessonIndex = useMemo(() => {
    if (!activeLessonId) return 0;
    const idx = orderedLessons.findIndex((x) => x.lesson.id === activeLessonId);
    return idx >= 0 ? idx : 0;
  }, [activeLessonId, orderedLessons]);

  const activeLesson = orderedLessons[activeLessonIndex] || null;
  const prevLesson = activeLessonIndex > 0 ? orderedLessons[activeLessonIndex - 1] : null;
  const nextLesson =
    activeLessonIndex >= 0 && activeLessonIndex < orderedLessons.length - 1
      ? orderedLessons[activeLessonIndex + 1]
      : null;

  const handleToggleLesson = async (subjectId: string, lessonId: string) => {
    if (!session) {
      navigate('auth', { authMode: 'login' });
      return;
    }
    const isDone = completedLessons.includes(lessonId);
    try {
      const res = await apiFetch<{ ok: boolean; completedLessons: string[] }>(
        '/api/curriculum/lesson-progress',
        {
          method: 'POST',
          body: JSON.stringify({ subjectId, lessonId, completed: !isDone }),
        }
      );
      setCompletedLessons(res.completedLessons);
      showToast(!isDone ? 'Lesson marked complete.' : 'Lesson marked incomplete.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update lesson progress.', 'error');
    }
  };

  const handleAnswerQuiz = async (subjectId: string, quizId: string, selectedIndex: number) => {
    if (!session) {
      navigate('auth', { authMode: 'login' });
      return;
    }
    try {
      const res = await apiFetch<{
        correct: boolean;
        correctIndex: number;
        explanation: string;
      }>('/api/curriculum/quiz-attempt', {
        method: 'POST',
        body: JSON.stringify({ subjectId, quizId, selectedIndex }),
      });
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
      showToast(err instanceof Error ? err.message : 'Failed to submit quiz answer.', 'error');
    }
  };

  if (loading && subjects.length === 0) {
    return (
      <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-sm text-[#64748B]">
        Loading Launchpad Learning Library...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Learning Library</h1>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">
            Self-contained Launchpad courses, MIT-licensed DSA reference guides, and a 1,742-question aptitude bank—no external redirects.
          </p>
        </div>
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] self-start sm:self-auto">
          {[
            { id: 'courses', label: `Courses (${subjects.length})` },
            { id: 'guides', label: `Guides & Notes (${guidesTotal})` },
            { id: 'practice', label: `Practice MCQs (${pqTotal})` },
            { id: 'aptitude', label: 'Aptitude Bank (1,742)' },
            { id: 'solutions', label: solTotal > 0 ? `Solution Library (${solTotal.toLocaleString()})` : 'Solution Library' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as 'courses' | 'guides' | 'practice' | 'aptitude' | 'solutions')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === t.id
                  ? 'bg-[#635BFF] text-white'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-[#F8FAFC]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'courses' && (
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategoryFilter(cat);
                const nextList = cat === 'All' ? subjects : subjects.filter((s) => s.category === cat);
                const firstSubj = nextList[0] || null;
                setActiveSubjectId(firstSubj?.id || null);
                setActiveLessonId(firstSubj?.modules[0]?.lessons[0]?.id || null);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-[#635BFF] text-white'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-[#F8FAFC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {mode === 'solutions' && (
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#475569] dark:text-[#CBD5E1]">
            <strong>Reference Solution Library:</strong> Solution-only code contributed with direct owner permission ({solMultiTotal} multi-language groups). These are reference solutions, not auto-graded problems.
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
              <input
                value={solQuery}
                onChange={(e) => { setSolQuery(e.target.value); setSolPage(1); }}
                placeholder="Search solutions by title or topic..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
              />
            </div>
            <select
              value={solTopic}
              onChange={(e) => { setSolTopic(e.target.value); setSolPage(1); }}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
            >
              <option value="All">All Topics</option>
              {solTopics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <select
              value={solLang}
              onChange={(e) => { setSolLang(e.target.value); setSolPage(1); }}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
            >
              <option value="All">All Languages</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="python">Python</option>
            </select>
            <button
              type="button"
              onClick={() => { setSolMultiOnly((v) => !v); setSolPage(1); }}
              className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                solMultiOnly
                  ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF]'
                  : 'border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827]'
              }`}
            >
              Multi-language only ({solMultiTotal})
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-4 space-y-2">
              {solItems.length === 0 ? (
                <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
                  No reference solutions match your filters.
                </div>
              ) : (
                solItems.map((item) => (
                  <button
                    key={item.canonicalKey}
                    type="button"
                    onClick={() => setActiveSolKey(item.canonicalKey)}
                    className={`w-full text-left p-3 rounded-lg border text-xs transition-colors ${
                      activeSolKey === item.canonicalKey
                        ? 'bg-white dark:bg-[#111827] border-[#635BFF]'
                        : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/60'
                    }`}
                  >
                    <div className="font-semibold truncate">{item.title}</div>
                    <div className="flex items-center justify-between gap-2 mt-1 text-[11px] text-[#64748B]">
                      <span>{item.topic}</span>
                      <span className="font-mono uppercase">{item.languages.join(' · ')}</span>
                    </div>
                  </button>
                ))
              )}
              {solTotalPages > 1 && (
                <div className="flex items-center justify-between pt-2 text-xs">
                  <button
                    type="button"
                    disabled={solPage <= 1}
                    onClick={() => setSolPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1 rounded border border-[#E2E8F0] dark:border-[#1E293B] disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <span className="text-[#64748B]">Page {solPage}/{solTotalPages}</span>
                  <button
                    type="button"
                    disabled={solPage >= solTotalPages}
                    onClick={() => setSolPage((p) => Math.min(solTotalPages, p + 1))}
                    className="px-3 py-1 rounded border border-[#E2E8F0] dark:border-[#1E293B] disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-8">
              {activeSol ? (
                <div className="rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden">
                  <div className="p-4 border-b border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold text-[#635BFF]">{activeSol.topic}</div>
                      <h2 className="font-display text-lg font-bold">{activeSol.title}</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          const code = activeSol.solutions[activeSolLang] || '';
                          try {
                            await navigator.clipboard?.writeText(code);
                            showToast('Solution code copied.', 'success');
                          } catch {
                            showToast('Unable to copy automatically.', 'info');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold hover:border-[#635BFF]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </button>
                      {SOL_PROGRAMIZ[activeSolLang] && (
                        <button
                          type="button"
                          onClick={() => window.open(SOL_PROGRAMIZ[activeSolLang], '_blank', 'noopener,noreferrer')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#635BFF] text-white text-xs font-semibold hover:bg-[#5249F5]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Run on Programiz</span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1 px-4 pt-3 pb-2 bg-[#F8FAFC] dark:bg-[#0B0F19] border-b border-[#E2E8F0] dark:border-[#1E293B]">
                    {Object.keys(activeSol.solutions).map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setActiveSolLang(l)}
                        className={`px-3 py-1 rounded-md text-xs font-semibold uppercase ${
                          activeSolLang === l
                            ? 'bg-[#635BFF] text-white'
                            : 'text-[#64748B] hover:text-[#111827] dark:hover:text-[#F8FAFC]'
                        }`}
                      >
                        {l === 'cpp' ? 'C++' : l}
                      </button>
                    ))}
                  </div>
                  <pre className="p-4 bg-[#0F172A] text-slate-100 text-xs font-mono overflow-x-auto max-h-[520px] leading-relaxed">
                    <code>{activeSol.solutions[activeSolLang] || ''}</code>
                  </pre>
                  <div className="p-4 border-t border-[#E2E8F0] dark:border-[#1E293B] text-[11px] text-[#64748B] space-y-1">
                    <div className="font-semibold text-[#334155] dark:text-[#CBD5E1]">
                      Source Attribution (Direct Owner Permission)
                    </div>
                    {activeSol.sources.map((s, idx) => (
                      <div key={idx}>
                        {s.repo} · <span className="font-mono">{s.filePath}</span> ({s.language.toUpperCase()}, commit <span className="font-mono">{s.commitSha.slice(0, 7)}</span>)
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
                  Select a solution from the list to view code and source attribution.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {mode === 'guides' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
              <input
                value={guidesQuery}
                onChange={(e) => setGuidesQuery(e.target.value)}
                placeholder={`Search ${guidesTotal} guides & notes...`}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
              />
            </div>
            <select
              value={guidesSubject}
              onChange={(e) => setGuidesSubject(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
            >
              <option value="All">All Subjects ({guidesTotal})</option>
              {guidesSubjects.map((sid) => (
                <option key={sid} value={sid}>
                  {sid.replace(/^subj-/, '').toUpperCase()}
                </option>
              ))}
            </select>
            <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
              {guides.map((g) => (
                <button
                  key={g.content_id}
                  type="button"
                  onClick={() => setActiveGuideId(g.content_id)}
                  className={`w-full text-left p-3 rounded-lg border text-xs transition-colors ${
                    activeGuideId === g.content_id
                      ? 'bg-white dark:bg-[#111827] border-[#635BFF] text-[#635BFF] font-semibold'
                      : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/60'
                  }`}
                >
                  <div className="truncate">{g.title}</div>
                  <div className="text-[11px] font-normal text-[#64748B] mt-0.5">{g.source_name} · {g.license}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8">
            {(() => {
              const g = guides.find((x) => x.content_id === activeGuideId) || guides[0];
              if (!g) return <div className="p-6 text-xs text-[#64748B]">No guides match your search.</div>;
              return (
                <div className="rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] p-6 space-y-4">
                  <div className="pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{g.license} License · Internal Reader</span>
                    </div>
                    <h2 className="font-display text-xl font-bold mt-1">{g.title}</h2>
                    <div className="text-[11px] text-[#64748B] mt-1">Attribution: {g.attribution}</div>
                  </div>
                  <div className="max-h-[560px] overflow-y-auto pr-1">
                    <SimpleMarkdown content={g.content} />
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {mode === 'practice' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 items-center">
            <select
              value={pqSubject}
              onChange={(e) => setPqSubject(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
            >
              <option value="All">All Subjects ({pqTotal})</option>
              {pqSubjects.map((sid) => (
                <option key={sid} value={sid}>
                  {sid.replace(/^subj-/, '').toUpperCase()}
                </option>
              ))}
            </select>
            <select
              value={pqDiff}
              onChange={(e) => setPqDiff(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <span className="text-xs text-[#64748B] ml-auto">
              Showing {pqItems.length} server-graded questions
            </span>
          </div>

          <div className="space-y-3">
            {pqItems.map((item) => {
              const fb = pqFeedback[item.content_id];
              return (
                <div
                  key={item.content_id}
                  className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#635BFF]">
                      {item.subject_id.replace(/^subj-/, '').toUpperCase()} · {item.topic}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                      {item.difficulty}
                    </span>
                  </div>
                  <p className="text-sm font-medium">{item.question}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {item.options.map((opt, idx) => {
                      const picked = fb?.selectedIndex === idx;
                      const isRight = fb?.correctIndex === idx;
                      let cls = 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]';
                      if (fb) {
                        if (isRight) cls = 'border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]';
                        else if (picked) cls = 'border-rose-500 bg-rose-500/10 text-rose-600';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={async () => {
                            try {
                              const res = await apiFetch<{
                                correct: boolean;
                                correctIndex: number;
                                explanation: string;
                              }>('/api/library/questions/check', {
                                method: 'POST',
                                body: JSON.stringify({ contentId: item.content_id, selectedIndex: idx }),
                              });
                              setPqFeedback((prev) => ({
                                ...prev,
                                [item.content_id]: {
                                  selectedIndex: idx,
                                  correct: res.correct,
                                  correctIndex: res.correctIndex,
                                  explanation: res.explanation,
                                },
                              }));
                            } catch {
                              showToast('Failed to check answer.', 'error');
                            }
                          }}
                          className={`p-2.5 rounded-lg border text-left text-xs font-medium transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {fb && (
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1] pt-1">
                      <span className={`font-semibold ${fb.correct ? 'text-[#16A34A]' : 'text-rose-600'}`}>
                        {fb.correct ? 'Correct: ' : 'Incorrect: '}
                      </span>
                      {fb.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {mode === 'aptitude' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 items-center">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
              <input
                value={aptQuery}
                onChange={(e) => {
                  setAptQuery(e.target.value);
                  setAptPage(1);
                }}
                placeholder="Search aptitude questions or topics..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
              />
            </div>
            <select
              value={aptCat}
              onChange={(e) => {
                setAptCat(e.target.value);
                setAptPage(1);
              }}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
            >
              <option value="All">All Categories</option>
              {(aptData?.categories || []).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={aptDiff}
              onChange={(e) => {
                setAptDiff(e.target.value);
                setAptPage(1);
              }}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            {aptData && (
              <span className="text-xs text-[#64748B] ml-auto">
                {aptData.total} questions · Page {aptData.page} of {aptData.totalPages}
              </span>
            )}
          </div>

          <div className="space-y-3">
            {(aptData?.items || []).map((item) => {
              const isOpen = Boolean(openAptIds[item.content_id]);
              return (
                <div
                  key={item.content_id}
                  className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#635BFF]">{item.category} · {item.topic}</span>
                    <span className="px-2 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                      {item.difficulty}
                    </span>
                  </div>
                  <p className="text-sm font-medium">{item.question}</p>
                  <button
                    type="button"
                    onClick={() => setOpenAptIds((prev) => ({ ...prev, [item.content_id]: !isOpen }))}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF] hover:underline"
                  >
                    {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    <span>{isOpen ? 'Hide Solution' : 'Reveal Answer & Solution'}</span>
                  </button>
                  {isOpen && (
                    <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] text-xs space-y-1">
                      <div className="font-semibold text-[#16A34A]">Answer: {item.answer}</div>
                      <div className="text-[#475569] dark:text-[#CBD5E1] leading-relaxed">{item.solution}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {aptData && (
            <div className="flex items-center justify-between pt-2 text-xs">
              <div className="text-[#64748B]">Source: {aptData.attribution}</div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={aptData.page <= 1}
                  onClick={() => setAptPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={aptData.page >= aptData.totalPages}
                  onClick={() => setAptPage((p) => p + 1)}
                  className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'courses' && (
      <>
      {/* Subject Picker */}
      {filteredSubjects.length === 0 ? (
        <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-center space-y-2">
          <div className="text-sm font-semibold">No courses in {categoryFilter}</div>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Try selecting another category or explore Guides &amp; Notes, Practice MCQs, or the Aptitude Bank.
          </p>
        </div>
      ) : (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSubjects.map((subj) => {
          const totalLessons = subj.modules.reduce((acc, m) => acc + m.lessons.length, 0);
          const doneCount = subj.modules
            .flatMap((m) => m.lessons)
            .filter((l) => completedLessons.includes(l.id)).length;
          const pct = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;
          const selected = activeSubject?.id === subj.id;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => {
                setActiveSubjectId(subj.id);
                const first = subj.modules[0]?.lessons[0];
                if (first) setActiveLessonId(first.id);
              }}
              className={`p-4 rounded-xl border text-left transition-colors ${
                selected
                  ? 'bg-white dark:bg-[#111827] border-[#635BFF]'
                  : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
                <span className="font-semibold text-[#635BFF]">{subj.category}</span>
                <span>
                  {doneCount}/{totalLessons} lessons ({pct}%)
                </span>
              </div>
              <div className="font-display font-bold text-sm mt-1">{subj.title}</div>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 line-clamp-2">
                {subj.description}
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
                <div className="h-full bg-[#635BFF]" style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>
      )}

      {/* Lesson Reader + Module Sidebar */}
      {activeSubject && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-4">
            {activeSubject.modules.map((mod) => (
              <div
                key={mod.id}
                className="rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] p-4 space-y-2.5"
              >
                <div className="text-xs font-semibold text-[#635BFF]">{mod.title}</div>
                <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{mod.description}</p>
                <div className="space-y-1 pt-1">
                  {mod.lessons.map((les) => {
                    const done = completedLessons.includes(les.id);
                    const isActive = activeLesson?.lesson.id === les.id;
                    return (
                      <button
                        key={les.id}
                        type="button"
                        onClick={() => setActiveLessonId(les.id)}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                          isActive
                            ? 'bg-[#635BFF]/10 text-[#635BFF] font-semibold'
                            : 'hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/60'
                        }`}
                      >
                        <span className="truncate">{les.title}</span>
                        {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 space-y-5">
            {activeLesson && (
              <div className="rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs text-[#635BFF] font-semibold">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{activeLesson.module.title}</span>
                      <span className="text-[#64748B]">· v{activeLesson.lesson.version}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold mt-1">
                      {activeLesson.lesson.title}
                    </h2>
                    <div className="flex items-center gap-3 text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {activeLesson.lesson.estimatedMinutes} min read
                      </span>
                      {activeLesson.lesson.complexity?.time && (
                        <span>Time: {activeLesson.lesson.complexity.time}</span>
                      )}
                      {activeLesson.lesson.complexity?.space && (
                        <span>Space: {activeLesson.lesson.complexity.space}</span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleToggleLesson(activeSubject.id, activeLesson.lesson.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
                      completedLessons.includes(activeLesson.lesson.id)
                        ? 'border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]'
                        : 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {completedLessons.includes(activeLesson.lesson.id)
                        ? 'Completed'
                        : 'Mark Complete'}
                    </span>
                  </button>
                </div>

                <p className="text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                  {activeLesson.lesson.summary}
                </p>

                <div className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line">
                  {activeLesson.lesson.content}
                </div>

                {activeLesson.lesson.keyTakeaways.length > 0 && (
                  <div className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Key Takeaways</span>
                    </div>
                    <ul className="list-disc pl-5 text-xs text-[#334155] dark:text-[#CBD5E1] space-y-1">
                      {activeLesson.lesson.keyTakeaways.map((kt, idx) => (
                        <li key={idx}>{kt}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeLesson.lesson.examples.map((ex, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                      <Code2 className="w-3.5 h-3.5" />
                      <span>{ex.label}</span>
                    </div>
                    <pre className="p-4 rounded-lg bg-[#0F172A] text-[#E2E8F0] text-xs font-mono overflow-x-auto leading-relaxed">
                      <code>{ex.code}</code>
                    </pre>
                  </div>
                ))}

                {/* Module Quick Quiz */}
                {activeLesson.module.quizzes.length > 0 && (
                  <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Topic Check (Server-Graded MCQ)</span>
                    </div>
                    {activeLesson.module.quizzes.map((quiz) => {
                      const fb = quizFeedback[quiz.id];
                      return (
                        <div
                          key={quiz.id}
                          className="p-4 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] space-y-3"
                        >
                          <div className="text-sm font-medium">{quiz.question}</div>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {quiz.options.map((opt, optIdx) => {
                              const picked = fb?.selectedIndex === optIdx;
                              const isRight = fb && fb.correctIndex === optIdx;
                              let cls =
                                'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]';
                              if (fb) {
                                if (isRight || (picked && fb.correct)) {
                                  cls = 'border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]';
                                } else if (picked && !fb.correct) {
                                  cls = 'border-rose-500 bg-rose-500/10 text-rose-600';
                                }
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => void handleAnswerQuiz(activeSubject.id, quiz.id, optIdx)}
                                  className={`p-2.5 rounded-lg border text-left text-xs font-medium transition-colors ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {fb && (
                            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                              <span
                                className={`font-semibold ${
                                  fb.correct ? 'text-[#16A34A]' : 'text-rose-600'
                                }`}
                              >
                                {fb.correct ? 'Correct: ' : 'Incorrect: '}
                              </span>
                              {fb.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                {/* Previous / Next Lesson Navigation */}
                {(prevLesson || nextLesson) && (
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                    <button
                      type="button"
                      disabled={!prevLesson}
                      onClick={() => prevLesson && setActiveLessonId(prevLesson.lesson.id)}
                      className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold disabled:opacity-40 hover:border-[#635BFF] transition-colors truncate max-w-[48%]"
                    >
                      ← {prevLesson ? prevLesson.lesson.title : 'Start of course'}
                    </button>
                    <button
                      type="button"
                      disabled={!nextLesson}
                      onClick={() => nextLesson && setActiveLessonId(nextLesson.lesson.id)}
                      className="px-3.5 py-2 rounded-lg bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold disabled:opacity-40 transition-colors truncate max-w-[48%]"
                    >
                      {nextLesson ? nextLesson.lesson.title : 'Course complete'} →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
}
