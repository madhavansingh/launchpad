import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Code2,
  Flame,
  Pin,
  PinOff,
  Plus,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import { buildPersonalizedPlan, dsaLevelLabel } from '../../data/onboardingOptions.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  IconButton,
  Modal,
  PageContainer,
  PageHeader,
  ProgressBar,
  SectionHeader,
  Skeleton,
} from '../ui/index.ts';
import type { AuthSessionUser, DashboardStats, DashboardSubjectSummary } from '../../types/launchpad.ts';
import { StartHereSection } from './StartHereSection.tsx';

function getGreeting(name: string): string {
  const hour = new Date().getHours();
  const salutation = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = name.trim().split(/\s+/)[0] || 'there';
  return `${salutation}, ${firstName}.`;
}

function formatTodayDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

function TeacherOverviewSection() {
  const { navigate } = useApp();
  const [data, setData] = useState<{
    totalBatches: number;
    totalStudents: number;
    pendingSubmissions: number;
    attendanceRate: number;
    batches: Array<{ id: string; name: string; semester: number; _count: { enrollments: number } }>;
  } | null>(null);
  const [testsCount, setTestsCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void apiFetch<NonNullable<typeof data>>('/api/academic/teacher/dashboard')
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load faculty overview.');
      });
    void apiFetch<{ tests: Array<{ id: string }> }>('/api/assessments/teacher')
      .then((res) => {
        if (active) setTestsCount(res.tests.length);
      })
      .catch(() => {
        // non-blocking secondary metric
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <ErrorState title="Faculty overview unavailable" message={error} />;
  }
  if (!data) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Faculty Overview"
        description="Live summary of your assigned batches, grading queue, and assessments."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Users className="w-3.5 h-3.5" />}
            onClick={() => navigate('teacher')}
          >
            Open Teacher Portal
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--lp-divider)] border border-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] overflow-hidden">
        {[
          { label: 'Assigned Batches', value: String(data.totalBatches) },
          { label: 'Enrolled Students', value: String(data.totalStudents) },
          { label: 'Pending Grading', value: String(data.pendingSubmissions) },
          { label: 'Attendance Rate', value: `${data.attendanceRate}%` },
        ].map((item) => (
          <div key={item.label} className="p-4 bg-[var(--lp-surface-1)] space-y-1">
            <div className="lp-type-meta">{item.label}</div>
            <div className="font-display text-2xl font-bold tabular-nums text-[var(--lp-text)]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lp-text-secondary)]">
        {testsCount !== null && <Badge tone="neutral">{testsCount} assessments created</Badge>}
        {data.batches.slice(0, 4).map((b) => (
          <Badge key={b.id} tone="accent">
            {b.name} · {b._count.enrollments} students
          </Badge>
        ))}
      </div>
    </div>
  );
}

function AdminOverviewSection() {
  const { navigate } = useApp();
  const [analytics, setAnalytics] = useState<{
    totalUsers: number;
    totalProblems: number;
    totalSheets: number;
    totalRoadmaps: number;
    totalSolves: number;
  } | null>(null);
  const [reviewCount, setReviewCount] = useState<number | null>(null);
  const [subjectCount, setSubjectCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void apiFetch<NonNullable<typeof analytics>>('/api/admin/analytics')
      .then((res) => {
        if (active) setAnalytics(res);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load admin overview.');
      });
    void apiFetch<{ subjects: Array<{ status: string; modules: Array<{ lessons: Array<{ status: string }> }> }> }>(
      '/api/admin/curriculum'
    )
      .then((res) => {
        if (!active) return;
        setSubjectCount(res.subjects.length);
        const pending = res.subjects
          .flatMap((s) => s.modules)
          .flatMap((m) => m.lessons)
          .filter((l) => l.status === 'IN_REVIEW').length;
        setReviewCount(pending);
      })
      .catch(() => {
        // non-blocking secondary metric
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <ErrorState title="Admin overview unavailable" message={error} />;
  }
  if (!analytics) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Platform Administration"
        description="Real-time counts from Supabase PostgreSQL across accounts, curriculum, and practice."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}
            onClick={() => navigate('admin')}
          >
            Open Admin Console
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--lp-divider)] border border-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] overflow-hidden">
        {[
          { label: 'Total Users', value: String(analytics.totalUsers) },
          { label: 'Courses / Subjects', value: subjectCount !== null ? String(subjectCount) : '—' },
          { label: 'Lessons In Review', value: reviewCount !== null ? String(reviewCount) : '—' },
          { label: 'Practice Problems', value: String(analytics.totalProblems) },
        ].map((item) => (
          <div key={item.label} className="p-4 bg-[var(--lp-surface-1)] space-y-1">
            <div className="lp-type-meta">{item.label}</div>
            <div className="font-display text-2xl font-bold tabular-nums text-[var(--lp-text)]">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardView() {
  const { session, setSessionDirect, navigate, userRoadmapProgress, startProductTour, showToast } = useApp();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingChecklist, setUpdatingChecklist] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [savingPins, setSavingPins] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<DashboardStats>('/api/dashboard');
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (session) {
      void loadDashboard();
    }
  }, [session?.user.id, loadDashboard]);

  const toggleChecklistDismiss = async (dismissed: boolean) => {
    setUpdatingChecklist(true);
    try {
      const res = await apiFetch<{ session: AuthSessionUser }>('/api/profile/checklist-dismiss', {
        method: 'POST',
        body: JSON.stringify({ dismissed }),
      });
      setSessionDirect(res.session);
    } catch {
      showToast('Unable to update checklist visibility.', 'error');
    } finally {
      setUpdatingChecklist(false);
    }
  };

  const updatePinnedSubjects = async (nextIds: string[]) => {
    setSavingPins(true);
    try {
      const res = await apiFetch<{ pinnedSubjects: string[]; session: AuthSessionUser }>(
        '/api/profile/pins',
        {
          method: 'PUT',
          body: JSON.stringify({ pinnedSubjects: nextIds }),
        }
      );
      setSessionDirect(res.session);
      setStats((prev) => (prev ? { ...prev, pinnedSubjects: res.pinnedSubjects } : prev));
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to update pinned subjects.', 'error');
    } finally {
      setSavingPins(false);
    }
  };

  const openSubjectInLibrary = (subjectId: string, lessonId?: string) => {
    try {
      window.sessionStorage.setItem('launchpad_learn_course', subjectId);
      if (lessonId) window.sessionStorage.setItem('launchpad_learn_lesson', lessonId);
      else window.sessionStorage.removeItem('launchpad_learn_lesson');
    } catch {
      // ignore storage errors
    }
    navigate('learn');
  };

  if (!session) return null;

  const isStaff = session.user.role === 'teacher' || session.user.role === 'admin';
  const profile = session.profile;

  return (
    <PageContainer className="lp-animate-fade-in">
      <PageHeader
        eyebrow={formatTodayDate()}
        title={getGreeting(session.user.name)}
        description={
          isStaff
            ? session.user.role === 'admin'
              ? 'Manage platform content, user access, and academic operations.'
              : 'Track assigned batches, pending submissions, and scheduled assessments.'
            : profile.careerPath || profile.dsaLevel
            ? `${profile.careerPath || 'Placement preparation'}${
                profile.dsaLevel ? ` · ${dsaLevelLabel(profile.dsaLevel)}` : ''
              }${profile.dailyStudyTime ? ` · ${profile.dailyStudyTime}/day target` : ''}`
            : 'Your daily learning focus, real progress, and next recommended steps.'
        }
        actions={
          <>
            {!isStaff && profile.checklistDismissedAt && (
              <Button
                variant="secondary"
                size="sm"
                loading={updatingChecklist}
                onClick={() => void toggleChecklistDismiss(false)}
              >
                Show Checklist
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={() => navigate(isStaff ? (session.user.role === 'admin' ? 'admin' : 'teacher') : 'sheets')}
            >
              {isStaff
                ? session.user.role === 'admin'
                  ? 'Admin Console'
                  : 'Teacher Portal'
                : 'Open DSA Sheets'}
            </Button>
          </>
        }
      />

      {/* Role-specific Staff Overview */}
      {session.user.role === 'admin' && <AdminOverviewSection />}
      {session.user.role === 'teacher' && <TeacherOverviewSection />}

      {/* Student Dashboard Body */}
      {!isStaff && (
        <>
          {loading && !stats ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-20" />
                ))}
              </div>
              <div className="grid lg:grid-cols-12 gap-5">
                <Skeleton className="lg:col-span-7 h-56" />
                <Skeleton className="lg:col-span-5 h-56" />
              </div>
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={() => void loadDashboard()} />
          ) : stats ? (
            <StudentDashboardContent
              stats={stats}
              profile={profile}
              completedRoadmapModules={Object.values(userRoadmapProgress).reduce(
                (acc, arr) => acc + arr.length,
                0
              )}
              updatingChecklist={updatingChecklist}
              savingPins={savingPins}
              onToggleChecklist={toggleChecklistDismiss}
              onStartTour={startProductTour}
              onOpenSubject={openSubjectInLibrary}
              onOpenPinModal={() => setPinModalOpen(true)}
              onUnpin={(id) =>
                void updatePinnedSubjects((stats.pinnedSubjects || []).filter((x) => x !== id))
              }
            />
          ) : null}
        </>
      )}

      {/* Pinned Subjects Management Modal */}
      {stats && (
        <Modal
          open={pinModalOpen}
          onClose={() => setPinModalOpen(false)}
          title="Pin subjects"
          description="Keep up to 6 active Launchpad courses pinned on your dashboard."
          size="md"
          footer={
            <Button variant="secondary" size="sm" onClick={() => setPinModalOpen(false)}>
              Done
            </Button>
          }
        >
          <div className="space-y-2">
            {(stats.subjectsSummary || []).map((subj) => {
              const pinned = (stats.pinnedSubjects || []).includes(subj.id);
              const atLimit = !pinned && (stats.pinnedSubjects || []).length >= 6;
              return (
                <div
                  key={subj.id}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/60"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[var(--lp-text)] truncate">
                      {subj.title}
                    </div>
                    <div className="text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
                      {subj.category} · {subj.lessonCount} lessons
                    </div>
                  </div>
                  <Button
                    variant={pinned ? 'accent-outline' : 'secondary'}
                    size="sm"
                    disabled={savingPins || atLimit}
                    leftIcon={pinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                    onClick={() => {
                      const current = stats.pinnedSubjects || [];
                      const next = pinned
                        ? current.filter((x) => x !== subj.id)
                        : [...current, subj.id];
                      void updatePinnedSubjects(next);
                    }}
                  >
                    {pinned ? 'Pinned' : 'Pin'}
                  </Button>
                </div>
              );
            })}
          </div>
        </Modal>
      )}
    </PageContainer>
  );
}

interface StudentDashboardContentProps {
  stats: DashboardStats;
  profile: NonNullable<ReturnType<typeof useApp>['session']>['profile'];
  completedRoadmapModules: number;
  updatingChecklist: boolean;
  savingPins: boolean;
  onToggleChecklist: (dismissed: boolean) => Promise<void>;
  onStartTour: () => void;
  onOpenSubject: (subjectId: string, lessonId?: string) => void;
  onOpenPinModal: () => void;
  onUnpin: (subjectId: string) => void;
}

function StudentDashboardContent({
  stats,
  profile,
  completedRoadmapModules,
  updatingChecklist,
  savingPins,
  onToggleChecklist,
  onStartTour,
  onOpenSubject,
  onOpenPinModal,
  onUnpin,
}: StudentDashboardContentProps) {
  const { navigate } = useApp();

  const { difficultyBreakdown } = stats;
  const subjectsSummary: DashboardSubjectSummary[] = stats.subjectsSummary || [];
  const pinnedIds = stats.pinnedSubjects || [];
  const pinnedSubjects = subjectsSummary.filter((s) => pinnedIds.includes(s.id));
  const popularPaths = subjectsSummary.slice(0, 6);

  const goals = profile.onboardingGoals || [];
  const wantsSql =
    goals.some((g) => g.toLowerCase().includes('sql') || g.toLowerCase().includes('database')) ||
    (profile.careerPath || '').toLowerCase().includes('data');
  const isBeginner = profile.dsaLevel === 'complete_beginner' || profile.dsaLevel === 'beginner';

  const dailyPlan = buildPersonalizedPlan({
    dsaLevel: profile.dsaLevel,
    onboardingGoals: goals,
    careerPath: profile.careerPath,
    dailyStudyTime: profile.dailyStudyTime,
    preferredLanguage: profile.preferredLanguage,
    dailyGoal: profile.dailyGoal,
    solvedCount: stats.solvedCount,
    easySolved: difficultyBreakdown.Easy.solved,
  });

  const totalLessons = stats.totalPublishedLessons ?? 0;
  const completedLessons = stats.completedLessonsCount ?? 0;
  const studyDaysThisWeek = stats.studyDaysThisWeek ?? 0;
  const todayActions = stats.todayActionsCount ?? 0;
  const dailyTarget = Math.max(1, profile.dailyGoal || 2);
  const dailyCompletionPct = Math.min(100, Math.round((todayActions / dailyTarget) * 100));
  const hasWeeklyActivity = stats.weeklyChart.some((w) => w.solved > 0);
  const recommended = stats.recommendedProblem;

  const checklistItems = [
    {
      id: 'profile',
      label: 'Complete your profile & goals',
      done: Boolean(profile.onboardingCompletedAt && (profile.college || profile.learningGoals)),
      action: () => navigate('profile'),
    },
    {
      id: 'roadmap',
      label: 'Start a structured roadmap',
      done: completedRoadmapModules > 0,
      action: () => navigate('roadmaps'),
    },
    {
      id: 'learn',
      label: 'Complete your first lesson',
      done: completedLessons > 0,
      action: () => navigate('learn'),
    },
    {
      id: 'problem',
      label: 'Solve your first DSA problem',
      done: stats.solvedCount > 0,
      action: () => navigate('sheets'),
    },
    ...(wantsSql
      ? [
          {
            id: 'sql',
            label: 'Try the SQL Sandbox',
            done: stats.recentActivity.some((a) => a.type === 'sql'),
            action: () => navigate('sql'),
          },
        ]
      : []),
  ];
  const checklistDone = checklistItems.filter((i) => i.done).length;
  const showChecklist = !profile.checklistDismissedAt && checklistDone < checklistItems.length;

  return (
    <div className="space-y-8">
      {/* Guided Learning Paths — Start Here & Today's Study Focus */}
      <StartHereSection />

      {/* Compact Progress Summary Strip (no oversized cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--lp-divider)] border border-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] overflow-hidden">
        <div className="p-4 bg-[var(--lp-surface-1)] space-y-1">
          <div className="lp-type-meta">Problems Solved</div>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="font-display text-2xl font-bold text-[var(--lp-text)]">
              {stats.solvedCount}
            </span>
            <span className="text-xs text-[var(--lp-text-subtle)]">/ {stats.totalProblems}</span>
          </div>
          <div className="text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
            E {difficultyBreakdown.Easy.solved} · M {difficultyBreakdown.Medium.solved} · H{' '}
            {difficultyBreakdown.Hard.solved}
          </div>
        </div>

        <div className="p-4 bg-[var(--lp-surface-1)] space-y-1">
          <div className="lp-type-meta">Current Streak</div>
          <div className="flex items-center gap-1.5 tabular-nums">
            <Flame className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
            <span className="font-display text-2xl font-bold text-[var(--lp-text)]">
              {stats.currentStreak}
            </span>
            <span className="text-xs text-[var(--lp-text-subtle)]">
              {stats.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
          <div className="text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
            Best: {stats.longestStreak} {stats.longestStreak === 1 ? 'day' : 'days'}
          </div>
        </div>

        <div className="p-4 bg-[var(--lp-surface-1)] space-y-1.5">
          <div className="lp-type-meta">Lessons Completed</div>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="font-display text-2xl font-bold text-[var(--lp-text)]">
              {completedLessons}
            </span>
            <span className="text-xs text-[var(--lp-text-subtle)]">/ {totalLessons}</span>
          </div>
          <ProgressBar value={completedLessons} max={totalLessons || 1} size="sm" />
        </div>

        <div className="p-4 bg-[var(--lp-surface-1)] space-y-1.5">
          <div className="lp-type-meta">Today&apos;s Activity</div>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="font-display text-2xl font-bold text-[var(--lp-text)]">
              {todayActions}
            </span>
            <span className="text-xs text-[var(--lp-text-subtle)]">/ {dailyTarget} target</span>
          </div>
          <ProgressBar value={dailyCompletionPct} size="sm" tone={dailyCompletionPct >= 100 ? 'success' : 'accent'} />
        </div>
      </div>

      {/* Primary Focus Row: Today's Focus + Continue Learning */}
      <div className="grid lg:grid-cols-12 gap-5 items-stretch">
        {/* Today's Focus */}
        <section className="lg:col-span-7 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-0.5">
              <div className="lp-type-eyebrow text-[var(--lp-accent)]">Today&apos;s Focus</div>
              <h2 className="lp-type-section-title">{dailyPlan.headline}</h2>
              <p className="lp-type-meta">{dailyPlan.summary}</p>
            </div>
            <Badge tone="neutral">{dailyPlan.totalMinutes} min</Badge>
          </div>

          <div className="divide-y divide-[var(--lp-divider)] border-t border-[var(--lp-divider)]">
            {dailyPlan.blocks.map((block) => (
              <div
                key={block.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[var(--lp-text)]">{block.title}</span>
                    <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                      ~{block.minutes}m
                    </span>
                  </div>
                  <p className="text-xs text-[var(--lp-text-secondary)] mt-0.5">{block.subtitle}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  onClick={() => navigate(block.targetView)}
                >
                  {block.cta}
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Continue Learning + Recommended Practice */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Continue Learning */}
          <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3 flex-1">
            <div className="lp-type-eyebrow text-[var(--lp-accent)]">Continue Learning</div>
            {stats.continueLesson ? (
              <>
                <div>
                  <div className="text-xs text-[var(--lp-text-subtle)]">
                    {stats.continueLesson.subjectTitle}
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--lp-text)] mt-0.5">
                    {stats.continueLesson.lessonTitle}
                  </h3>
                </div>
                <ProgressBar
                  value={stats.continueLesson.completedCount}
                  max={stats.continueLesson.totalCount || 1}
                  label={`${stats.continueLesson.completedCount} of ${stats.continueLesson.totalCount} lessons`}
                  showValue
                />
                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  onClick={() =>
                    onOpenSubject(stats.continueLesson!.subjectId, stats.continueLesson!.lessonId)
                  }
                >
                  Continue lesson
                </Button>
              </>
            ) : (
              <>
                <h3 className="font-display text-base font-semibold text-[var(--lp-text)]">
                  {isBeginner ? 'Start with fundamentals' : 'Pick your first course'}
                </h3>
                <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                  You haven&apos;t completed a lesson yet. Open the Learning Library to start tracking
                  course progress.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<BookOpen className="w-3.5 h-3.5" />}
                  onClick={() => navigate('learn')}
                >
                  Browse Learning Library
                </Button>
              </>
            )}
          </section>

          {/* Recommended Practice for Today */}
          {recommended && (
            <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="lp-type-eyebrow">Recommended practice for today</div>
                <Badge
                  tone={
                    recommended.difficulty === 'Easy'
                      ? 'success'
                      : recommended.difficulty === 'Medium'
                      ? 'warning'
                      : 'danger'
                  }
                >
                  {recommended.difficulty}
                </Badge>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[var(--lp-text)]">
                  {recommended.title}
                </h3>
                <p className="text-xs text-[var(--lp-text-subtle)] mt-0.5">{recommended.reason}</p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-[var(--lp-text-secondary)] truncate">
                  {recommended.topicTags.slice(0, 2).join(' · ')}
                </span>
                <Button
                  variant="accent-outline"
                  size="sm"
                  onClick={() => navigate('problem', { problemSlug: recommended.slug })}
                >
                  Open Studio
                </Button>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Getting Started Checklist (honest, dismissible) */}
      {showChecklist && (
        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <h2 className="lp-type-section-title">Getting Started</h2>
                <span className="text-xs font-mono text-[var(--lp-accent)] tabular-nums">
                  {checklistDone}/{checklistItems.length}
                </span>
              </div>
              <p className="lp-type-meta">Progress updates automatically from your real activity.</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="ghost" size="sm" onClick={onStartTour}>
                Take Tour
              </Button>
              <IconButton
                label="Dismiss getting started checklist"
                size="sm"
                disabled={updatingChecklist}
                onClick={() => void onToggleChecklist(true)}
              >
                <X className="w-4 h-4" />
              </IconButton>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {checklistItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className={`px-3 py-2.5 rounded-[var(--lp-radius-md)] border text-left flex items-center gap-2.5 text-xs transition-colors ${
                  item.done
                    ? 'border-[var(--lp-success-border)] bg-[var(--lp-success-subtle)] text-[var(--lp-success)]'
                    : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)]/50 text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                }`}
              >
                {item.done ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Circle className="w-4 h-4 text-[var(--lp-text-muted)] shrink-0" aria-hidden="true" />
                )}
                <span className={item.done ? 'line-through opacity-85' : 'font-medium'}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Pinned Subjects */}
      <section className="space-y-4">
        <SectionHeader
          title="Pinned Subjects"
          description="Keep the courses you are actively studying one click away."
          actions={
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={onOpenPinModal}
            >
              {pinnedSubjects.length > 0 ? 'Manage Pins' : 'Pin Subjects'}
            </Button>
          }
        />

        {pinnedSubjects.length === 0 ? (
          <EmptyState
            title="No subjects pinned yet"
            description="Pin courses like DSA, SQL, DBMS, or Python to keep them right here."
            icon={<Pin className="w-4 h-4" aria-hidden="true" />}
            action={
              <Button variant="secondary" size="sm" onClick={onOpenPinModal}>
                Choose subjects
              </Button>
            }
            className="py-8"
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pinnedSubjects.map((subj) => (
              <div
                key={subj.id}
                className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-4 space-y-3 hover:border-[var(--lp-border-strong)] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenSubject(subj.id)}
                    className="text-left min-w-0 flex-1"
                  >
                    <div className="text-[11px] font-mono text-[var(--lp-accent)]">
                      {subj.category}
                    </div>
                    <div className="text-sm font-semibold text-[var(--lp-text)] truncate mt-0.5">
                      {subj.title}
                    </div>
                  </button>
                  <IconButton
                    label={`Unpin ${subj.title}`}
                    size="sm"
                    disabled={savingPins}
                    onClick={() => onUnpin(subj.id)}
                  >
                    <PinOff className="w-3.5 h-3.5" />
                  </IconButton>
                </div>
                <ProgressBar
                  value={subj.completedCount}
                  max={subj.lessonCount || 1}
                  label={`${subj.completedCount}/${subj.lessonCount} lessons`}
                  showValue
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Popular Learning Paths (Real Published Subjects) */}
      {popularPaths.length > 0 && (
        <section className="space-y-4">
          <SectionHeader
            title="Learning Paths"
            description="Jump directly into published Launchpad tracks."
            actions={
              <Button variant="ghost" size="sm" onClick={() => navigate('learn')}>
                View all
              </Button>
            }
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {popularPaths.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => onOpenSubject(subj.id)}
                className="text-left p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:bg-[var(--lp-surface-2)] hover:border-[var(--lp-border-strong)] transition-colors space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="neutral">{subj.category}</Badge>
                  <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                    {subj.completedCount}/{subj.lessonCount}
                  </span>
                </div>
                <div className="text-sm font-semibold text-[var(--lp-text)] truncate">
                  {subj.title}
                </div>
                <ProgressBar value={subj.completedCount} max={subj.lessonCount || 1} size="sm" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Weekly Activity + Recent Activity */}
      <div className="grid lg:grid-cols-12 gap-5 items-stretch">
        <section className="lg:col-span-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="lp-type-section-title">Weekly Activity</h2>
              <p className="lp-type-meta tabular-nums">
                {studyDaysThisWeek} active study day{studyDaysThisWeek === 1 ? '' : 's'} in the past 7 days
              </p>
            </div>
            <Badge tone="neutral">{completedLessons} lessons total</Badge>
          </div>

          {hasWeeklyActivity ? (
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.weeklyChart}>
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: '#8A8A8A' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: '#8A8A8A' }}
                    axisLine={false}
                    tickLine={false}
                    width={24}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(214, 173, 112, 0.08)' }}
                    contentStyle={{
                      backgroundColor: 'var(--lp-surface-3)',
                      borderRadius: '6px',
                      border: '1px solid var(--lp-border-strong)',
                      color: 'var(--lp-text)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="solved" name="Actions" fill="#D6AD70" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="py-10 text-center space-y-1.5 border border-dashed border-[var(--lp-border)] rounded-[var(--lp-radius-md)]">
              <div className="text-xs font-medium text-[var(--lp-text-secondary)]">
                No activity recorded this week yet
              </div>
              <p className="text-[11px] text-[var(--lp-text-subtle)]">
                Complete a lesson or solve a problem to start charting real progress.
              </p>
            </div>
          )}
        </section>

        <section className="lg:col-span-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="lp-type-section-title">Recent Activity</h2>
            {stats.achievements.length > 0 && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[var(--lp-accent)] tabular-nums">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                {stats.achievements.length} badge{stats.achievements.length === 1 ? '' : 's'}
              </span>
            )}
          </div>

          {stats.recentActivity.length === 0 ? (
            <div className="py-10 text-center space-y-1.5 border border-dashed border-[var(--lp-border)] rounded-[var(--lp-radius-md)]">
              <div className="text-xs font-medium text-[var(--lp-text-secondary)]">
                No recent history yet
              </div>
              <p className="text-[11px] text-[var(--lp-text-subtle)]">
                Your solved problems, completed lessons, and assessments appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--lp-divider)]">
              {stats.recentActivity.map((act, idx) => (
                <li
                  key={`${act.timestamp}-${idx}`}
                  className="py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {act.type === 'solved' ? (
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[var(--lp-success)] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Code2
                        className="w-3.5 h-3.5 text-[var(--lp-accent)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-[var(--lp-text)] truncate">{act.label}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--lp-text-subtle)] whitespace-nowrap shrink-0 tabular-nums">
                    {new Date(act.timestamp).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Topic Completion Breakdown */}
      {stats.topicCompletion.length > 0 && (
        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-4">
          <SectionHeader
            title="DSA Topic Progress"
            description="Completion percentage computed from your actual solved records."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.topicCompletion.map((item) => (
              <ProgressBar
                key={item.topic}
                value={item.solved}
                max={item.total || 1}
                label={`${item.topic} (${item.solved}/${item.total})`}
                showValue
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
