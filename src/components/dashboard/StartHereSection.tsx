import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CalendarDays, Compass, RefreshCw, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import { Badge, Button, ProgressBar, Skeleton } from '../ui/index.ts';
import type { PathRecommendationsResponse } from '../paths/types.ts';

export function StartHereSection() {
  const { session, navigate } = useApp();
  const [data, setData] = useState<PathRecommendationsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) return;
    let active = true;
    setLoading(true);
    void apiFetch<PathRecommendationsResponse>('/api/paths/recommendations')
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        if (active) setData(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [session?.user.id]);

  if (loading) {
    return (
      <div className="grid lg:grid-cols-12 gap-4">
        <Skeleton className="lg:col-span-7 h-44" />
        <Skeleton className="lg:col-span-5 h-44" />
      </div>
    );
  }

  if (!data || (!data.todayFocus && data.recommendedPlan.length === 0)) {
    return null;
  }

  const focus = data.todayFocus;

  return (
    <section className="grid lg:grid-cols-12 gap-5 items-stretch">
      {/* Today's Recommended Study Focus */}
      {focus && (
        <div className="lg:col-span-7 rounded-[var(--lp-radius-xl)] border border-[var(--lp-accent-border)] bg-[var(--lp-surface-1)] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="lp-type-eyebrow inline-flex items-center gap-1.5 text-[var(--lp-accent)]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {focus.enrolled ? "Today's Study Focus" : 'Start Here — Day 01'}
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                {focus.dayNumber && (
                  <Badge tone="accent">
                    Day {String(focus.dayNumber).padStart(2, '0')} of {focus.totalDays}
                  </Badge>
                )}
                <span>~{focus.estimatedMinutes} min</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-medium text-[var(--lp-text-secondary)]">
                {focus.courseTitle} · {focus.moduleTitle}
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--lp-text)]">
                {focus.lessonTitle}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/70 p-3 space-y-1">
                <div className="font-semibold text-[var(--lp-text)] inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[var(--lp-accent)]" aria-hidden="true" />
                  Today&apos;s Practice
                </div>
                <p className="text-[var(--lp-text-secondary)] line-clamp-2 leading-relaxed">
                  {focus.practiceTask}
                </p>
              </div>
              <div className="rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/70 p-3 space-y-1">
                <div className="font-semibold text-[var(--lp-text)] inline-flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-[var(--lp-accent)]" aria-hidden="true" />
                  Revision Task
                </div>
                <p className="text-[var(--lp-text-secondary)] line-clamp-2 leading-relaxed">
                  {focus.revisionTask}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[var(--lp-divider)]">
            <ProgressBar
              value={focus.completedLessons}
              max={focus.totalLessons || 1}
              label={`${focus.completedLessons} / ${focus.totalLessons} lessons completed`}
              showValue
              size="sm"
            />
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() =>
                  navigate('paths', { pathSlug: focus.slug, pathLessonId: focus.lessonId })
                }
              >
                {focus.enrolled ? 'Continue Learning' : 'Start Day 1'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<CalendarDays className="w-3.5 h-3.5" />}
                onClick={() => navigate('planner')}
              >
                Open Planner
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('paths')}
              >
                Browse All Paths
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Recommended Learning Plan */}
      <div className="lg:col-span-5 rounded-[var(--lp-radius-xl)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="lp-type-eyebrow inline-flex items-center gap-1.5 text-[var(--lp-text-subtle)]">
              <Compass className="w-3.5 h-3.5 text-[var(--lp-accent)]" aria-hidden="true" />
              Recommended Plan
            </div>
            <h3 className="font-display text-base font-bold text-[var(--lp-text)]">
              {data.headline}
            </h3>
            <p className="text-xs text-[var(--lp-text-secondary)]">{data.summary}</p>
          </div>

          <div className="space-y-2">
            {data.recommendedPlan.slice(0, 4).map((item, idx) => (
              <button
                key={item.pathId}
                type="button"
                onClick={() => navigate('paths', { pathSlug: item.slug })}
                className="w-full text-left rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/50 hover:border-[var(--lp-accent)] px-3 py-2.5 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--lp-text)] truncate">
                    <span className="font-mono text-[10px] text-[var(--lp-accent)] shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="truncate">{item.shortTitle}</span>
                  </div>
                  <div className="text-[11px] text-[var(--lp-text-subtle)] truncate pl-4">
                    {item.roleLabel} · {item.durationDays}d
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums shrink-0">
                  {item.enrolled ? `${item.progressPct}%` : 'Start →'}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[var(--lp-text-subtle)] pt-2 border-t border-[var(--lp-divider)]">
          <span className="tabular-nums">
            {data.enrolledCount || 0} enrolled · {data.completedCount || 0} completed
          </span>
          <button
            type="button"
            onClick={() => navigate('paths')}
            className="text-[var(--lp-accent)] font-medium hover:underline"
          >
            View all courses
          </button>
        </div>
      </div>
    </section>
  );
}
