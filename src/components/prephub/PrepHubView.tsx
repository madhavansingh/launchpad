import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Flame,
  ListChecks,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import { dsaLevelLabel } from '../../data/onboardingOptions.ts';
import {
  Badge,
  Button,
  ErrorState,
  PageContainer,
  PageHeader,
  ProgressBar,
  SectionHeader,
  Skeleton,
} from '../ui/index.ts';
import type { DashboardStats, DashboardSubjectSummary, PublicOverviewPayload } from '../../types/launchpad.ts';

function openLearnSubject(subjectId: string | undefined, tab: 'courses' | 'guides' | 'practice' | 'aptitude' | 'solutions', lessonId?: string) {
  try {
    window.sessionStorage.setItem('launchpad_learn_mode', tab);
    if (subjectId) window.sessionStorage.setItem('launchpad_learn_course', subjectId);
    else window.sessionStorage.removeItem('launchpad_learn_course');
    if (lessonId) window.sessionStorage.setItem('launchpad_learn_lesson', lessonId);
    else window.sessionStorage.removeItem('launchpad_learn_lesson');
  } catch {
    // ignore storage errors
  }
}

export function PrepHubView() {
  const { session, navigate, problems, userProgress, sheets } = useApp();
  const [overview, setOverview] = useState<PublicOverviewPayload | null>(null);
  const [dash, setDash] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHub = async () => {
    setLoading(true);
    setError(null);
    try {
      const ov = await apiFetch<PublicOverviewPayload>('/api/public/overview');
      setOverview(ov);
      if (session) {
        try {
          const d = await apiFetch<DashboardStats>('/api/dashboard');
          setDash(d);
        } catch {
          // Graceful fallback: hub still renders public overview without failing
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load PrepHub.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadHub();
  }, [session?.user.id]);

  const subjects: DashboardSubjectSummary[] = dash?.subjectsSummary || (overview?.subjects || []).map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
    category: s.category,
    level: s.level as 'Beginner' | 'Intermediate' | 'Advanced',
    estimatedHours: s.estimatedHours,
    lessonCount: s.lessonCount,
    completedCount: 0,
  }));

  const byCategory = (cat: string) => subjects.filter((s) => s.category === cat);
  const langSubjects = byCategory('Languages');
  const dsaSubjects = byCategory('DSA');
  const coreCsSubjects = byCategory('Core CS');
  const sqlSubjects = byCategory('SQL');
  const aptSubjects = byCategory('Aptitude');
  const placementSubjects = byCategory('Placement');

  const solvedCount = dash?.solvedCount ?? Object.values(userProgress).filter((p) => p.solved).length;
  const totalProblems = dash?.totalProblems ?? problems.length;
  const completedLessons = dash?.completedLessonsCount ?? 0;
  const totalLessons = dash?.totalPublishedLessons ?? overview?.publishedLessons ?? 0;
  const streak = dash?.currentStreak ?? session?.profile.currentStreak ?? 0;

  const profile = session?.profile;
  const dsaLevel = profile?.dsaLevel || '';
  const career = (profile?.careerPath || '').toLowerCase();
  const isBeginner = dsaLevel === 'complete_beginner' || dsaLevel === 'beginner';
  const wantsAiMl = career.includes('ai/ml') || career.includes('data');

  const stages = [
    {
      num: '01',
      id: 'foundations',
      title: 'Programming Foundations',
      subtitle: 'Build syntax fluency, problem decomposition, and OOP basics in your chosen language.',
      icon: Code2,
      done: langSubjects.reduce((a, s) => a + s.completedCount, 0),
      total: langSubjects.reduce((a, s) => a + s.lessonCount, 0),
      unit: 'lessons',
      links: langSubjects.slice(0, 3).map((s) => ({
        label: s.title,
        meta: `${s.completedCount}/${s.lessonCount} lessons`,
        onClick: () => {
          openLearnSubject(s.id, 'courses');
          navigate('learn');
        },
      })),
      primaryAction: {
        label: 'Open Language Courses',
        onClick: () => {
          const target = langSubjects.find((s) =>
            profile?.preferredLanguage
              ? s.title.toLowerCase().includes(profile.preferredLanguage === 'cpp' ? 'c++' : profile.preferredLanguage)
              : false
          ) || langSubjects[0];
          openLearnSubject(target?.id, 'courses');
          navigate('learn');
        },
      },
    },
    {
      num: '02',
      id: 'dsa',
      title: 'Data Structures & Algorithms',
      subtitle: 'Structured sheets, complexity analysis, complete practice problems, and separate reference solutions.',
      icon: ListChecks,
      done: solvedCount + dsaSubjects.reduce((a, s) => a + s.completedCount, 0),
      total: totalProblems + dsaSubjects.reduce((a, s) => a + s.lessonCount, 0),
      unit: 'items',
      links: [
        {
          label: sheets[0]?.title || 'Core DSA Track',
          meta: `${solvedCount}/${totalProblems} problems solved`,
          onClick: () => navigate('sheets', { sheetId: sheets[0]?.id }),
        },
        ...(dsaSubjects[0]
          ? [
              {
                label: dsaSubjects[0].title,
                meta: `${dsaSubjects[0].completedCount}/${dsaSubjects[0].lessonCount} lessons`,
                onClick: () => {
                  openLearnSubject(dsaSubjects[0].id, 'courses');
                  navigate('learn');
                },
              },
            ]
          : []),
        {
          label: 'Reference Solution Library',
          meta: overview ? `${overview.solutionsCount.toLocaleString()} solutions (reference-only)` : 'Browse solutions',
          onClick: () => {
            openLearnSubject(undefined, 'solutions');
            navigate('learn');
          },
        },
      ],
      primaryAction: {
        label: 'Open DSA Sheets',
        onClick: () => navigate('sheets'),
      },
    },
    {
      num: '03',
      id: 'core-cs',
      title: 'Core Computer Science & SQL',
      subtitle: 'DBMS, Operating Systems, Computer Networks, OOP guides, and hands-on SQL.js practice.',
      icon: Cpu,
      done: coreCsSubjects.reduce((a, s) => a + s.completedCount, 0) + sqlSubjects.reduce((a, s) => a + s.completedCount, 0),
      total: coreCsSubjects.reduce((a, s) => a + s.lessonCount, 0) + sqlSubjects.reduce((a, s) => a + s.lessonCount, 0),
      unit: 'lessons',
      links: [
        ...coreCsSubjects.slice(0, 3).map((s) => ({
          label: s.title,
          meta: `${s.completedCount}/${s.lessonCount} lessons`,
          onClick: () => {
            openLearnSubject(s.id, 'courses');
            navigate('learn');
          },
        })),
        {
          label: 'Interactive SQL Sandbox',
          meta: 'SQL.js WebAssembly',
          onClick: () => navigate('sql'),
        },
      ],
      primaryAction: {
        label: 'Open SQL Sandbox',
        onClick: () => navigate('sql'),
      },
    },
    {
      num: '04',
      id: 'aptitude',
      title: 'Aptitude & Reasoning',
      subtitle: 'Quantitative aptitude, logical reasoning, verbal ability, and server-graded practice MCQs.',
      icon: Calculator,
      done: aptSubjects.reduce((a, s) => a + s.completedCount, 0),
      total: aptSubjects.reduce((a, s) => a + s.lessonCount, 0),
      unit: 'lessons',
      links: [
        {
          label: 'Aptitude Question Bank',
          meta: overview ? `${overview.aptitudeCount.toLocaleString()} verified Q&As` : 'Browse bank',
          onClick: () => {
            openLearnSubject(undefined, 'aptitude');
            navigate('learn');
          },
        },
        {
          label: 'Practice MCQs',
          meta: overview ? `${overview.practiceQuestionsCount.toLocaleString()} server-graded` : 'Start quiz',
          onClick: () => {
            openLearnSubject(undefined, 'practice');
            navigate('learn');
          },
        },
        {
          label: 'Timed Mock Assessments',
          meta: 'My Assessments',
          onClick: () => navigate('assessments'),
        },
      ],
      primaryAction: {
        label: 'Open Aptitude Bank',
        onClick: () => {
          openLearnSubject(undefined, 'aptitude');
          navigate('learn');
        },
      },
    },
    {
      num: '05',
      id: 'placement',
      title: 'Placement Preparation',
      subtitle: 'Interview Q&A guides, core CS checklists, and campus preparation workflows.',
      icon: Briefcase,
      done: placementSubjects.reduce((a, s) => a + s.completedCount, 0),
      total: placementSubjects.reduce((a, s) => a + s.lessonCount, 0),
      unit: 'lessons',
      links: [
        ...placementSubjects.slice(0, 2).map((s) => ({
          label: s.title,
          meta: `${s.completedCount}/${s.lessonCount} lessons`,
          onClick: () => {
            openLearnSubject(s.id, 'courses');
            navigate('learn');
          },
        })),
        {
          label: 'Interview & Core CS Guides',
          meta: 'Placement Prep',
          onClick: () => navigate('placement'),
        },
        {
          label: 'Guides & Notes Library',
          meta: overview ? `${overview.guidesCount.toLocaleString()} guides` : 'Browse guides',
          onClick: () => {
            openLearnSubject(undefined, 'guides');
            navigate('learn');
          },
        },
      ],
      primaryAction: {
        label: 'Open Placement Prep',
        onClick: () => navigate('placement'),
      },
    },
  ];

  const completedStagesCount = stages.filter((s) => s.total > 0 && s.done >= s.total).length;
  const activeStage = stages.find((s) => s.total === 0 || s.done < s.total) || stages[0];

  const recommendedStart = wantsAiMl
    ? {
        stage: 'Stage 01 · Python & Foundations',
        reason: `Tailored for your ${profile?.careerPath || 'AI/ML'} goal — begin with Python fundamentals, then progress to DSA and SQL.`,
        cta: 'Start Python Track',
        onClick: () => {
          const py = langSubjects.find((s) => s.title.toLowerCase().includes('python')) || langSubjects[0];
          openLearnSubject(py?.id, 'courses');
          navigate('learn');
        },
      }
    : isBeginner
    ? {
        stage: 'Stage 01 · Programming Foundations',
        reason: `Recommended for ${dsaLevelLabel(dsaLevel)} — build solid syntax and complexity intuition before advancing to harder sheets.`,
        cta: 'Open Programming Courses',
        onClick: () => {
          openLearnSubject(langSubjects[0]?.id || dsaSubjects[0]?.id, 'courses');
          navigate('learn');
        },
      }
    : {
        stage: 'Stage 02 · Data Structures & Algorithms',
        reason: session
          ? `Ready for topic-wise problem solving, core CS revision, and aptitude practice aligned with your daily routine.`
          : 'Sign in or jump straight into topic-wise DSA sheets and published courses.',
        cta: 'Continue DSA Sheets',
        onClick: () => navigate('sheets'),
      };

  return (
    <PageContainer className="lp-animate-fade-in">
      <PageHeader
        eyebrow="PrepHub"
        title="Your preparation, organized."
        description="A structured path through programming, problem solving, core computer science and placement preparation."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => navigate('planner')}>
              Personal Planner
            </Button>
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={
                dash?.continueLesson
                  ? () => {
                      openLearnSubject(dash.continueLesson!.subjectId, 'courses', dash.continueLesson!.lessonId);
                      navigate('learn');
                    }
                  : recommendedStart.onClick
              }
            >
              {dash?.continueLesson ? 'Continue Learning' : 'Continue Preparation'}
            </Button>
          </>
        }
      />

      {loading ? (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => void loadHub()} />
      ) : (
        <>
          {/* Real PrepHub Progress Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--lp-divider)] border border-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] overflow-hidden">
            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1">
              <div className="lp-type-meta">Current Stage</div>
              <div className="font-display text-sm font-semibold text-[var(--lp-text)] truncate">
                {activeStage.num} · {activeStage.title}
              </div>
              <div className="text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
                {completedStagesCount} of {stages.length} stages complete
              </div>
            </div>

            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1.5">
              <div className="lp-type-meta">Lessons Completed</div>
              <div className="flex items-baseline gap-1.5 tabular-nums">
                <span className="font-display text-2xl font-bold">{completedLessons}</span>
                <span className="text-xs text-[var(--lp-text-subtle)]">/ {totalLessons}</span>
              </div>
              <ProgressBar value={completedLessons} max={totalLessons || 1} size="sm" />
            </div>

            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1.5">
              <div className="lp-type-meta">Problems Solved</div>
              <div className="flex items-baseline gap-1.5 tabular-nums">
                <span className="font-display text-2xl font-bold">{solvedCount}</span>
                <span className="text-xs text-[var(--lp-text-subtle)]">/ {totalProblems}</span>
              </div>
              <ProgressBar value={solvedCount} max={totalProblems || 1} size="sm" />
            </div>

            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1">
              <div className="lp-type-meta">Learning Streak</div>
              <div className="flex items-center gap-1.5 tabular-nums">
                <Flame className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                <span className="font-display text-2xl font-bold">{streak}</span>
                <span className="text-xs text-[var(--lp-text-subtle)]">days</span>
              </div>
              <div className="text-[11px] text-[var(--lp-text-subtle)]">
                {session ? 'Synced with your account' : 'Sign in to save progress'}
              </div>
            </div>
          </div>

          {/* Recommended Starting Point + Continue Learning */}
          <div className="grid lg:grid-cols-12 gap-5">
            <section className="lg:col-span-7 rounded-[var(--lp-radius-lg)] border border-[var(--lp-accent-border)] bg-[var(--lp-accent-subtle)] p-5 space-y-3">
              <div className="lp-type-eyebrow text-[var(--lp-accent)]">Recommended Starting Point</div>
              <h2 className="font-display text-lg font-semibold text-[var(--lp-text)]">
                {recommendedStart.stage}
              </h2>
              <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                {recommendedStart.reason}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  onClick={recommendedStart.onClick}
                >
                  {recommendedStart.cta}
                </Button>
                <Button variant="secondary" size="sm" onClick={() => navigate('roadmaps')}>
                  View Roadmaps
                </Button>
              </div>
            </section>

            <section className="lg:col-span-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3">
              <div className="lp-type-eyebrow">Continue Learning</div>
              {dash?.continueLesson ? (
                <>
                  <div>
                    <div className="text-xs text-[var(--lp-text-subtle)]">{dash.continueLesson.subjectTitle}</div>
                    <h3 className="font-display text-base font-semibold mt-0.5">{dash.continueLesson.lessonTitle}</h3>
                  </div>
                  <ProgressBar
                    value={dash.continueLesson.completedCount}
                    max={dash.continueLesson.totalCount || 1}
                    label={`${dash.continueLesson.completedCount}/${dash.continueLesson.totalCount} lessons`}
                    showValue
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<BookOpen className="w-3.5 h-3.5" />}
                    onClick={() => {
                      openLearnSubject(dash.continueLesson!.subjectId, 'courses', dash.continueLesson!.lessonId);
                      navigate('learn');
                    }}
                  >
                    Resume lesson
                  </Button>
                </>
              ) : (
                <>
                  <h3 className="font-display text-base font-semibold">Start your first active lesson</h3>
                  <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                    Every completed lesson, solved problem, and guide stays tracked inside Launchpad.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<Database className="w-3.5 h-3.5" />}
                    onClick={() => {
                      openLearnSubject(undefined, 'courses');
                      navigate('learn');
                    }}
                  >
                    Browse {overview?.publishedSubjects ?? 12} Courses
                  </Button>
                </>
              )}
            </section>
          </div>

          {/* 5-Stage Structured Preparation Journey */}
          <div className="space-y-4">
            <SectionHeader
              title="Preparation Stages"
              description="Follow each stage in sequence or jump directly to the area you need most."
            />

            <div className="space-y-3">
              {stages.map((stage) => {
                const Icon = stage.icon;
                const pct = stage.total > 0 ? Math.round((stage.done / stage.total) * 100) : 0;
                const isDone = stage.total > 0 && stage.done >= stage.total;
                const isActive = activeStage.id === stage.id;
                return (
                  <section
                    key={stage.id}
                    className={`rounded-[var(--lp-radius-lg)] border bg-[var(--lp-surface-1)] p-5 space-y-4 ${
                      isActive ? 'border-[var(--lp-border-strong)]' : 'border-[var(--lp-border)]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-border)] text-[var(--lp-accent)] flex items-center justify-center shrink-0">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-[var(--lp-success)]" aria-hidden="true" />
                          ) : (
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          )}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] text-[var(--lp-accent)]">
                              Stage {stage.num}
                            </span>
                            <h3 className="font-display text-base font-semibold text-[var(--lp-text)]">
                              {stage.title}
                            </h3>
                            {isDone ? (
                              <Badge tone="success">Completed</Badge>
                            ) : isActive ? (
                              <Badge tone="accent">Current Focus</Badge>
                            ) : null}
                          </div>
                          <p className="text-xs text-[var(--lp-text-secondary)] max-w-2xl leading-relaxed">
                            {stage.subtitle}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant={isActive ? 'primary' : 'secondary'}
                        size="sm"
                        rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        onClick={stage.primaryAction.onClick}
                      >
                        {stage.primaryAction.label}
                      </Button>
                    </div>

                    {stage.total > 0 && (
                      <ProgressBar
                        value={stage.done}
                        max={stage.total}
                        label={`${stage.done} of ${stage.total} ${stage.unit} completed`}
                        showValue
                        tone={isDone ? 'success' : 'accent'}
                      />
                    )}

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                      {stage.links.map((link) => (
                        <button
                          key={link.label}
                          type="button"
                          onClick={link.onClick}
                          className="text-left px-3 py-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/60 hover:bg-[var(--lp-surface-2)] hover:border-[var(--lp-border-strong)] transition-colors flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-[var(--lp-text)] truncate">
                              {link.label}
                            </div>
                            <div className="text-[11px] text-[var(--lp-text-subtle)] truncate tabular-nums">
                              {link.meta}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--lp-text-muted)] shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </>
      )}
    </PageContainer>
  );
}
