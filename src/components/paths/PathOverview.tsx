import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Layers,
  Target,
} from 'lucide-react';
import { Badge, Button, ProgressBar, SimpleMarkdown } from '../ui/index.ts';
import type { PathDetailResponse } from './types.ts';

export interface PathOverviewProps {
  data: PathDetailResponse;
  enrolling: boolean;
  syncingPlanner: boolean;
  isAuthenticated: boolean;
  onBack: () => void;
  onEnroll: () => Promise<void>;
  onOpenLesson: (lessonId: string) => void;
  onSyncPlanner: () => Promise<void>;
}

const LESSON_TYPE_LABEL: Record<string, string> = {
  LESSON: 'Lesson',
  PRACTICE: 'Practice',
  REVISION: 'Revision',
  ASSESSMENT: 'Assessment',
  PROJECT: 'Project',
};

export function PathOverview({
  data,
  enrolling,
  syncingPlanner,
  isAuthenticated,
  onBack,
  onEnroll,
  onOpenLesson,
  onSyncPlanner,
}: PathOverviewProps) {
  const { path, enrollment, progress } = data;
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    // Expand first module (and module containing next lesson) by default
    path.modules.forEach((m, idx) => {
      const hasNext = m.lessons.some((l) => l.id === progress.nextLessonId);
      init[m.id] = idx === 0 || hasNext;
    });
    return init;
  });

  const targetLessonId =
    (enrollment?.lastLessonId &&
      path.modules.some((m) => m.lessons.some((l) => l.id === enrollment.lastLessonId && !l.completed))
      ? enrollment.lastLessonId
      : progress.nextLessonId) ||
    path.modules[0]?.lessons[0]?.id ||
    null;

  const isCompleted = progress.total > 0 && progress.completed >= progress.total;

  return (
    <div className="space-y-6 lp-animate-fade-in">
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          size="sm"
          leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
          onClick={onBack}
        >
          Back to Guided Learning Paths
        </Button>
        {path.badge && <Badge tone="accent">{path.badge}</Badge>}
      </div>

      {/* Hero Course Overview Card */}
      <section className="rounded-[var(--lp-radius-xl)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-6 sm:p-8 space-y-6">
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Badge tone="neutral">{`Series ${String(path.seriesNumber).padStart(2, '0')}`}</Badge>
              <Badge tone="neutral">{path.category}</Badge>
              <Badge tone="neutral">{path.level}</Badge>
              <span className="inline-flex items-center gap-1 font-mono text-[var(--lp-text-subtle)] tabular-nums">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {path.durationDays} days · ~{path.estimatedHours}h
              </span>
              <span className="font-mono text-[var(--lp-text-subtle)]">{path.language}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--lp-text)] tracking-tight">
              {path.title}
            </h1>
            <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed max-w-3xl">
              {path.description}
            </p>
            <div className="pt-1 text-sm text-[var(--lp-text-secondary)] leading-relaxed max-w-3xl">
              <SimpleMarkdown content={path.overview} />
            </div>
          </div>

          {/* Action & Progress Sidebar */}
          <div className="lg:col-span-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] p-5 space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-1)] border border-[var(--lp-divider)] py-2.5 px-2">
                <div className="font-display text-lg font-bold tabular-nums text-[var(--lp-text)]">
                  {path.modules.length}
                </div>
                <div className="text-[11px] text-[var(--lp-text-subtle)]">Modules</div>
              </div>
              <div className="rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-1)] border border-[var(--lp-divider)] py-2.5 px-2">
                <div className="font-display text-lg font-bold tabular-nums text-[var(--lp-text)]">
                  {progress.total}
                </div>
                <div className="text-[11px] text-[var(--lp-text-subtle)]">Lessons</div>
              </div>
              <div className="rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-1)] border border-[var(--lp-divider)] py-2.5 px-2">
                <div className="font-display text-lg font-bold tabular-nums text-[var(--lp-text)]">
                  {path.durationDays}d
                </div>
                <div className="text-[11px] text-[var(--lp-text-subtle)]">Plan</div>
              </div>
            </div>

            {enrollment && (
              <ProgressBar
                value={progress.completed}
                max={progress.total || 1}
                label={`${progress.completed} of ${progress.total} completed`}
                showValue
                tone={isCompleted ? 'success' : 'accent'}
              />
            )}

            <div className="space-y-2">
              {enrollment ? (
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => targetLessonId && onOpenLesson(targetLessonId)}
                >
                  {isCompleted ? 'Review Course' : progress.completed > 0 ? 'Continue Learning' : 'Start Day 1'}
                </Button>
              ) : (
                <>
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full"
                    loading={enrolling}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                    onClick={() => void onEnroll()}
                  >
                    {isAuthenticated ? 'Enroll & Start Learning' : 'Sign In to Enroll'}
                  </Button>
                  {targetLessonId && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      leftIcon={<BookOpen className="w-3.5 h-3.5" />}
                      onClick={() => onOpenLesson(targetLessonId)}
                    >
                      Preview Day 1 Lesson
                    </Button>
                  )}
                </>
              )}

              {isAuthenticated && !isCompleted && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  loading={syncingPlanner}
                  leftIcon={<CalendarPlus className="w-3.5 h-3.5" />}
                  onClick={() => void onSyncPlanner()}
                >
                  Add Next Lesson to Planner
                </Button>
              )}
            </div>

            <div className="pt-2 border-t border-[var(--lp-divider)] space-y-1.5 text-[11px] text-[var(--lp-text-subtle)]">
              <div className="font-medium text-[var(--lp-text-secondary)]">Progress Rule</div>
              <p>
                Progress advances strictly when you explicitly mark lessons complete. You can revisit any previous lesson or preview ahead anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What you will learn / Prerequisites / Outcomes / Criteria */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-2.5">
          <div className="lp-type-eyebrow inline-flex items-center gap-1.5 text-[var(--lp-accent)]">
            <Target className="w-3.5 h-3.5" aria-hidden="true" /> Learning Objectives
          </div>
          <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)] leading-relaxed">
            {path.learningObjectives.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--lp-accent)] shrink-0 mt-1.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-2.5">
          <div className="lp-type-eyebrow inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" /> Prerequisites
          </div>
          <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)] leading-relaxed">
            {path.prerequisites.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--lp-border-strong)] shrink-0 mt-1.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-2.5">
          <div className="lp-type-eyebrow">Expected Outcomes</div>
          <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)] leading-relaxed">
            {path.expectedOutcomes.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--lp-success)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-2.5">
          <div className="lp-type-eyebrow">Completion Criteria</div>
          <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)] leading-relaxed">
            {path.completionCriteria.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-mono text-[var(--lp-accent)] shrink-0">{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Full Structured Curriculum */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--lp-text)]">Course Curriculum</h2>
            <p className="text-xs text-[var(--lp-text-secondary)]">
              {path.modules.length} modules · {progress.total} complete lessons across {path.durationDays} days
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const all: Record<string, boolean> = {};
                path.modules.forEach((m) => {
                  all[m.id] = true;
                });
                setExpanded(all);
              }}
            >
              Expand all
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded({})}
            >
              Collapse all
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {path.modules.map((mod) => {
            const isOpen = Boolean(expanded[mod.id]);
            const modDone = mod.totalCount > 0 && mod.completedCount >= mod.totalCount;
            return (
              <div
                key={mod.id}
                className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded((prev) => ({ ...prev, [mod.id]: !isOpen }))}
                  className="w-full p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 text-left hover:bg-[var(--lp-surface-2)]/60 transition-colors"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                      <span className="text-[var(--lp-accent)]">
                        Module {String(mod.orderIndex).padStart(2, '0')}
                      </span>
                      {mod.dayRange && <span>· {mod.dayRange}</span>}
                      <span>· {mod.totalCount} lessons</span>
                      <span>· ~{Math.round(mod.estimatedMinutes / 60 * 10) / 10}h</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[var(--lp-text)]">
                      {mod.title}
                    </h3>
                    {mod.summary && (
                      <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                        {mod.summary}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge tone={modDone ? 'success' : mod.completedCount > 0 ? 'accent' : 'neutral'}>
                      {mod.completedCount}/{mod.totalCount}
                    </Badge>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--lp-text-muted)] transition-transform ${
                        isOpen ? '' : '-rotate-90'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-[var(--lp-divider)] divide-y divide-[var(--lp-divider)]">
                    {mod.lessons.map((lesson) => {
                      const isNext = lesson.id === targetLessonId && !lesson.completed;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => onOpenLesson(lesson.id)}
                          className={`w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left transition-colors ${
                            isNext
                              ? 'bg-[var(--lp-accent-subtle)] hover:bg-[var(--lp-accent-subtle)]'
                              : 'hover:bg-[var(--lp-surface-2)]/50'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            {lesson.completed ? (
                              <CheckCircle2
                                className="w-4 h-4 text-[var(--lp-success)] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isNext ? 'text-[var(--lp-accent)]' : 'text-[var(--lp-text-muted)]'
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                {lesson.dayNumber && (
                                  <span className="text-[11px] font-mono text-[var(--lp-accent)] tabular-nums">
                                    Day {String(lesson.dayNumber).padStart(2, '0')}
                                  </span>
                                )}
                                <span className="text-sm font-medium text-[var(--lp-text)] truncate">
                                  {lesson.title}
                                </span>
                                {isNext && <Badge tone="accent">Up next</Badge>}
                              </div>
                              <p className="text-xs text-[var(--lp-text-subtle)] line-clamp-1 mt-0.5">
                                {lesson.objective}
                              </p>
                            </div>
                          </div>
                          <div className="hidden sm:flex items-center gap-2 shrink-0 text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                            <Badge tone="neutral">
                              {LESSON_TYPE_LABEL[lesson.lessonType] || lesson.lessonType}
                            </Badge>
                            <span>{lesson.estimatedMinutes}m</span>
                          </div>
                        </button>
                      );
                    })}
                    {mod.assessmentNote && (
                      <div className="px-4 sm:px-5 py-3 bg-[var(--lp-surface-2)]/40 text-xs text-[var(--lp-text-secondary)]">
                        <span className="font-semibold text-[var(--lp-accent)]">Module Checkpoint: </span>
                        {mod.assessmentNote}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
