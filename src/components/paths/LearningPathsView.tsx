import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Compass,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  FilterBar,
  PageContainer,
  PageHeader,
  ProgressBar,
  SearchInput,
  Skeleton,
} from '../ui/index.ts';
import { PathOverview } from './PathOverview.tsx';
import { PathWorkspace } from './PathWorkspace.tsx';
import type {
  PathCardItem,
  PathDetailResponse,
  PathLessonDetail,
  PathRecommendationsResponse,
  PathResourceLink,
} from './types.ts';

export function LearningPathsView() {
  const { session, activePathSlug, activePathLessonId, navigate, showToast } = useApp();

  const [paths, setPaths] = useState<PathCardItem[]>([]);
  const [recs, setRecs] = useState<PathRecommendationsResponse | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');

  const [detail, setDetail] = useState<PathDetailResponse | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const [lesson, setLesson] = useState<PathLessonDetail | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);
  const [syncingPlanner, setSyncingPlanner] = useState(false);

  const loadList = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const res = await apiFetch<{ paths: PathCardItem[]; recommendations: PathRecommendationsResponse }>(
        '/api/paths'
      );
      setPaths(res.paths || []);
      setRecs(res.recommendations || null);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Unable to load guided learning paths.');
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    void loadList();
  }, [session?.user.id, loadList]);

  const loadDetail = useCallback(async (slug: string) => {
    setLoadingDetail(true);
    setDetailError(null);
    try {
      const res = await apiFetch<PathDetailResponse>(`/api/paths/${encodeURIComponent(slug)}`);
      setDetail(res);
    } catch (err) {
      setDetailError(err instanceof Error ? err.message : 'Unable to load course overview.');
      setDetail(null);
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  useEffect(() => {
    if (!activePathSlug) {
      setDetail(null);
      setLesson(null);
      return;
    }
    if (detail?.path.slug !== activePathSlug) {
      void loadDetail(activePathSlug);
    }
  }, [activePathSlug, detail?.path.slug, loadDetail]);

  const loadLesson = useCallback(async (slug: string, lessonId: string) => {
    setLoadingLesson(true);
    try {
      const res = await apiFetch<{ lesson: PathLessonDetail }>(
        `/api/paths/${encodeURIComponent(slug)}/lessons/${encodeURIComponent(lessonId)}`
      );
      setLesson(res.lesson);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load lesson.', 'error');
      setLesson(null);
    } finally {
      setLoadingLesson(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (activePathSlug && activePathLessonId) {
      void loadLesson(activePathSlug, activePathLessonId);
    } else {
      setLesson(null);
    }
  }, [activePathSlug, activePathLessonId, loadLesson]);

  const handleEnroll = async () => {
    if (!detail) return;
    if (!session) {
      navigate('auth', { authMode: 'login' });
      showToast('Sign in to enroll and track progress.', 'info');
      return;
    }
    setEnrolling(true);
    try {
      const res = await apiFetch<{ ok: boolean; enrollment: { lastLessonId: string | null } }>(
        `/api/paths/${encodeURIComponent(detail.path.slug)}/enroll`,
        { method: 'POST' }
      );
      showToast(`Enrolled in ${detail.path.shortTitle || detail.path.title}.`, 'success');
      await loadDetail(detail.path.slug);
      void loadList();
      const target = res.enrollment.lastLessonId || detail.progress.nextLessonId;
      if (target) {
        navigate('paths', { pathSlug: detail.path.slug, pathLessonId: target });
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to enroll.', 'error');
    } finally {
      setEnrolling(false);
    }
  };

  const handleToggleComplete = async (lessonId: string, nextCompleted: boolean) => {
    if (!detail) return;
    if (!session) {
      navigate('auth', { authMode: 'login' });
      showToast('Sign in to save lesson progress.', 'info');
      return;
    }
    setSavingProgress(true);
    try {
      const res = await apiFetch<{
        ok: boolean;
        completedLessonIds: string[];
        progress: { completed: number; total: number; pct: number };
        enrollmentStatus: string;
      }>(
        `/api/paths/${encodeURIComponent(detail.path.slug)}/lessons/${encodeURIComponent(lessonId)}/progress`,
        {
          method: 'POST',
          body: JSON.stringify({ completed: nextCompleted }),
        }
      );

      const doneSet = new Set(res.completedLessonIds);
      setDetail((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          completedLessonIds: res.completedLessonIds,
          enrollment: prev.enrollment
            ? { ...prev.enrollment, status: res.enrollmentStatus, lastLessonId: lessonId }
            : {
                status: res.enrollmentStatus,
                enrolledAt: new Date().toISOString(),
                lastAccessedAt: new Date().toISOString(),
                lastLessonId: lessonId,
                completedAt: res.enrollmentStatus === 'COMPLETED' ? new Date().toISOString() : null,
              },
          progress: {
            ...prev.progress,
            completed: res.progress.completed,
            total: res.progress.total,
            pct: res.progress.pct,
          },
          path: {
            ...prev.path,
            modules: prev.path.modules.map((m) => ({
              ...m,
              completedCount: m.lessons.filter((l) => doneSet.has(l.id)).length,
              lessons: m.lessons.map((l) => ({ ...l, completed: doneSet.has(l.id) })),
            })),
          },
        };
      });
      setLesson((prev) => (prev && prev.id === lessonId ? { ...prev, completed: nextCompleted } : prev));
      void loadList();
      showToast(nextCompleted ? 'Lesson completed! Progress saved.' : 'Lesson marked incomplete.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save progress.', 'error');
    } finally {
      setSavingProgress(false);
    }
  };

  const handleSyncPlanner = async () => {
    if (!detail) return;
    if (!session) {
      navigate('auth', { authMode: 'login' });
      return;
    }
    setSyncingPlanner(true);
    try {
      const res = await apiFetch<{ ok: boolean; alreadyCompleted?: boolean; message?: string }>(
        `/api/paths/${encodeURIComponent(detail.path.slug)}/sync-planner`,
        { method: 'POST' }
      );
      showToast(
        res.alreadyCompleted
          ? res.message || 'Course already completed!'
          : 'Next lesson added to your Personal Planner.',
        'success'
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to sync planner.', 'error');
    } finally {
      setSyncingPlanner(false);
    }
  };

  const handleOpenResource = (res: PathResourceLink) => {
    try {
      if (res.type === 'problem' && res.refId) {
        navigate('problem', { problemSlug: res.refId });
        return;
      }
      if (res.type === 'sheet' && res.refId) {
        navigate('sheets', { sheetId: res.refId });
        return;
      }
      if (res.type === 'sql') {
        if (res.refId) window.sessionStorage.setItem('launchpad_sql_problem', res.refId);
        navigate('sql');
        return;
      }
      if (res.type === 'aptitude') {
        window.sessionStorage.setItem('launchpad_learn_mode', 'aptitude');
        if (res.refId) window.sessionStorage.setItem('launchpad_apt_topic', res.refId);
        navigate('learn');
        return;
      }
      if (res.type === 'solutions') {
        window.sessionStorage.setItem('launchpad_learn_mode', 'solutions');
        if (res.refId) window.sessionStorage.setItem('launchpad_sol_topic', res.refId);
        navigate('learn');
        return;
      }
      if (res.type === 'lesson') {
        window.sessionStorage.setItem('launchpad_learn_mode', 'guides');
        navigate('learn');
        return;
      }
      if (res.type === 'roadmap') {
        navigate('roadmaps', res.refId ? { roadmapId: res.refId } : undefined);
        return;
      }
      if (res.type === 'placement') {
        navigate('placement');
        return;
      }
      if (res.type === 'assessments') {
        navigate('assessments');
        return;
      }
      if (res.type === 'blogs') {
        navigate('blogs');
        return;
      }
    } catch {
      navigate('learn');
    }
  };

  const enrolledPaths = useMemo(() => paths.filter((p) => p.enrolled && p.enrollmentStatus !== 'COMPLETED'), [paths]);
  const completedPaths = useMemo(() => paths.filter((p) => p.enrolled && p.enrollmentStatus === 'COMPLETED'), [paths]);
  const popularPaths = useMemo(() => paths.filter((p) => p.featured).slice(0, 6), [paths]);

  const availableCategories = useMemo(
    () => ['All', ...Array.from(new Set(paths.map((p) => p.category)))],
    [paths]
  );

  const filteredPaths = useMemo(() => {
    const q = search.trim().toLowerCase();
    return paths.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (q) {
        return (
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.language.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [paths, category, search]);

  // View 3: Focused Course Learning Workspace
  if (activePathSlug && activePathLessonId && detail) {
    return (
      <PageContainer width="full">
        <PathWorkspace
          pathData={detail}
          lesson={lesson}
          loadingLesson={loadingLesson}
          savingProgress={savingProgress}
          onSelectLesson={(lessonId) => navigate('paths', { pathSlug: activePathSlug, pathLessonId: lessonId })}
          onToggleComplete={handleToggleComplete}
          onBackToOverview={() => navigate('paths', { pathSlug: activePathSlug })}
          onOpenResource={handleOpenResource}
        />
      </PageContainer>
    );
  }

  // View 2: Course Overview
  if (activePathSlug) {
    if (loadingDetail || (!detail && !detailError)) {
      return (
        <PageContainer>
          <div className="space-y-4 py-4">
            <Skeleton className="h-8 w-44" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        </PageContainer>
      );
    }
    if (detailError || !detail) {
      return (
        <PageContainer>
          <ErrorState
            title="Course unavailable"
            message={detailError || 'Learning path not found.'}
            onRetry={() => void loadDetail(activePathSlug)}
          />
          <div className="mt-4">
            <Button variant="secondary" size="sm" onClick={() => navigate('paths')}>
              Back to Guided Learning Paths
            </Button>
          </div>
        </PageContainer>
      );
    }
    return (
      <PageContainer>
        <PathOverview
          data={detail}
          enrolling={enrolling}
          syncingPlanner={syncingPlanner}
          isAuthenticated={Boolean(session)}
          onBack={() => navigate('paths')}
          onEnroll={handleEnroll}
          onOpenLesson={(lessonId) => navigate('paths', { pathSlug: detail.path.slug, pathLessonId: lessonId })}
          onSyncPlanner={handleSyncPlanner}
        />
      </PageContainer>
    );
  }

  // View 1: Guided Learning Paths Home
  const renderCard = (p: PathCardItem) => {
    const isDone = p.enrollmentStatus === 'COMPLETED';
    return (
      <article
        key={p.id}
        className="min-w-0 overflow-hidden rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] transition-colors p-5 flex flex-col justify-between gap-4"
      >
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge tone={isDone ? 'success' : p.enrolled ? 'accent' : 'neutral'}>
                {p.category}
              </Badge>
              {p.badge && <Badge tone="accent">{p.badge}</Badge>}
            </div>
            <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
              {p.durationDays}d · {p.lessonCount} lessons
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
              Series {String(p.seriesNumber).padStart(2, '0')} · {p.level}
            </div>
            <h3 className="font-display text-base font-semibold text-[var(--lp-text)] leading-snug">
              {p.title}
            </h3>
            <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed line-clamp-2">
              {p.description}
            </p>
          </div>

          {p.expectedOutcomes.length > 0 && (
            <ul className="min-w-0 space-y-1 text-[11px] text-[var(--lp-text-subtle)]">
              {p.expectedOutcomes.slice(0, 2).map((o, i) => (
                <li key={i} className="truncate">
                  • {o}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3 pt-3 border-t border-[var(--lp-divider)]">
          <div className="flex items-center justify-between text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Layers className="w-3 h-3" aria-hidden="true" /> {p.moduleCount} modules
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" /> ~{p.estimatedHours}h
            </span>
          </div>

          {p.enrolled && (
            <ProgressBar
              value={p.completedLessons}
              max={p.lessonCount || 1}
              label={`${p.completedLessons}/${p.lessonCount} completed`}
              showValue
              size="sm"
              tone={isDone ? 'success' : 'accent'}
            />
          )}

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] truncate">
              {p.language}
            </span>
            <Button
              variant={p.enrolled && !isDone ? 'primary' : 'secondary'}
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={() => navigate('paths', { pathSlug: p.slug })}
            >
              {isDone ? 'Review' : p.enrolled ? 'Continue Learning' : 'Start Course'}
            </Button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <PageContainer className="lp-animate-fade-in">
      <PageHeader
        eyebrow="Guided Learning Paths"
        title="Find your path. Follow your plan. Build your future."
        description="Structured learning series designed to take you from fundamentals to practical skills and placement readiness."
        actions={
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Compass className="w-3.5 h-3.5" />}
            onClick={() => navigate('roadmaps')}
          >
            Career Roadmaps
          </Button>
        }
      />

      {loadingList ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-56" />
          ))}
        </div>
      ) : listError ? (
        <ErrorState message={listError} onRetry={() => void loadList()} />
      ) : (
        <div className="min-w-0 space-y-8">
          {/* Continue Learning Highlight */}
          {recs?.todayFocus && enrolledPaths.length > 0 && (
            <section className="rounded-[var(--lp-radius-xl)] border border-[var(--lp-accent-border)] bg-[var(--lp-accent-subtle)] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 min-w-0 flex-1">
                <div className="lp-type-eyebrow text-[var(--lp-accent)]">Continue Learning</div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--lp-text)]">
                  {recs.todayFocus.courseTitle}
                  {recs.todayFocus.dayNumber && (
                    <span className="text-[var(--lp-accent)] font-mono text-sm ml-2">
                      Day {String(recs.todayFocus.dayNumber).padStart(2, '0')} of {recs.todayFocus.totalDays}
                    </span>
                  )}
                </h2>
                <p className="text-sm text-[var(--lp-text-secondary)]">
                  {recs.todayFocus.lessonTitle} · ~{recs.todayFocus.estimatedMinutes} min
                </p>
                <div className="max-w-md pt-1">
                  <ProgressBar
                    value={recs.todayFocus.completedLessons}
                    max={recs.todayFocus.totalLessons || 1}
                    label={`${recs.todayFocus.completedLessons} of ${recs.todayFocus.totalLessons} lessons completed`}
                    showValue
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() =>
                    navigate('paths', {
                      pathSlug: recs.todayFocus!.slug,
                      pathLessonId: recs.todayFocus!.lessonId,
                    })
                  }
                >
                  Resume Lesson
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => navigate('paths', { pathSlug: recs.todayFocus!.slug })}
                >
                  View Syllabus
                </Button>
              </div>
            </section>
          )}

          {/* Recommended for You (Start Here) */}
          {recs && recs.recommendedPlan.length > 0 && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="lp-type-eyebrow inline-flex items-center gap-1.5 text-[var(--lp-accent)]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Recommended for You
                  </div>
                  <h2 className="font-display text-lg font-bold text-[var(--lp-text)]">
                    {recs.headline}
                  </h2>
                  <p className="text-xs text-[var(--lp-text-secondary)]">{recs.summary}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {recs.recommendedPlan.slice(0, 6).map((item, idx) => (
                  <button
                    key={item.pathId}
                    type="button"
                    onClick={() =>
                      navigate('paths', {
                        pathSlug: item.slug,
                      })
                    }
                    className="text-left rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-accent)] transition-colors p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-[var(--lp-accent)]">
                        {idx + 1}. {item.roleLabel}
                      </span>
                      <span className="text-[var(--lp-text-subtle)] tabular-nums">
                        {item.durationDays}d
                      </span>
                    </div>
                    <div className="font-display text-sm font-semibold text-[var(--lp-text)]">
                      {item.title}
                    </div>
                    <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed line-clamp-2">
                      {item.reason}
                    </p>
                    {item.enrolled && (
                      <ProgressBar value={item.progressPct} max={100} size="sm" />
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* My Enrolled Courses */}
          {enrolledPaths.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[var(--lp-text)]">
                My Enrolled Courses ({enrolledPaths.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {enrolledPaths.map(renderCard)}
              </div>
            </section>
          )}

          {/* Completed Courses */}
          {completedPaths.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[var(--lp-text)] inline-flex items-center gap-2">
                <Award className="w-5 h-5 text-[var(--lp-success)]" aria-hidden="true" />
                Completed Courses ({completedPaths.length})
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedPaths.map(renderCard)}
              </div>
            </section>
          )}

          {/* Popular Learning Paths (shown when no search/filter active) */}
          {category === 'All' && !search.trim() && popularPaths.length > 0 && enrolledPaths.length === 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[var(--lp-text)]">
                Popular Learning Paths
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {popularPaths.slice(0, 3).map(renderCard)}
              </div>
            </section>
          )}

          {/* Explore All Courses */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[var(--lp-text)]">
                Explore All Courses
              </h2>
              <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
                {filteredPaths.length} series
              </span>
            </div>

            <FilterBar>
              <SearchInput
                value={search}
                onValueChange={setSearch}
                placeholder="Search series, language, or topic..."
                className="sm:w-72"
              />
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1">
                {availableCategories.map((c) => {
                  const active = category === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={`px-3 py-1.5 rounded-[var(--lp-radius-md)] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                          : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:border-[var(--lp-border-strong)]'
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </FilterBar>

            {filteredPaths.length === 0 ? (
              <EmptyState
                title="No learning paths match your filter"
                description="Try clearing your search or selecting All categories."
                icon={<BookOpen className="w-5 h-5" aria-hidden="true" />}
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setSearch('');
                      setCategory('All');
                    }}
                  >
                    Reset filters
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPaths.map(renderCard)}
              </div>
            )}
          </section>
        </div>
      )}
    </PageContainer>
  );
}
