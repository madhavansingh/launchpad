import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  ExternalLink,
  Info,
  List,
  RefreshCw,
  Target,
  X,
} from 'lucide-react';
import {
  Badge,
  Button,
  CodeBlock,
  IconButton,
  ProgressBar,
  SimpleMarkdown,
  Skeleton,
} from '../ui/index.ts';
import type { PathDetailResponse, PathLessonDetail, PathResourceLink } from './types.ts';

export interface PathWorkspaceProps {
  pathData: PathDetailResponse;
  lesson: PathLessonDetail | null;
  loadingLesson: boolean;
  savingProgress: boolean;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string, nextCompleted: boolean) => Promise<void>;
  onBackToOverview: () => void;
  onOpenResource: (res: PathResourceLink) => void;
}

export function PathWorkspace({
  pathData,
  lesson,
  loadingLesson,
  savingProgress,
  onSelectLesson,
  onToggleComplete,
  onBackToOverview,
  onOpenResource,
}: PathWorkspaceProps) {
  const { path, progress, completedLessonIds } = pathData;
  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const ordered = useMemo(
    () =>
      path.modules.flatMap((m) => m.lessons.map((l) => ({ module: m, lesson: l }))),
    [path.modules]
  );

  const activeIdx = lesson ? ordered.findIndex((e) => e.lesson.id === lesson.id) : -1;
  const prevEntry = activeIdx > 0 ? ordered[activeIdx - 1] : null;
  const nextEntry = activeIdx >= 0 && activeIdx < ordered.length - 1 ? ordered[activeIdx + 1] : null;

  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (!lesson) return;
    setOpenModules((prev) => ({ ...prev, [lesson.moduleId]: true }));
  }, [lesson?.moduleId]);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileDrawerOpen]);

  const isDone = lesson ? completedSet.has(lesson.id) : false;

  const renderSidebar = (onPick?: () => void) => (
    <div className="space-y-3">
      <div className="px-2 pb-3 border-b border-[var(--lp-divider)] space-y-2">
        <div className="font-display text-xs font-semibold text-[var(--lp-text)]">{path.title}</div>
        <ProgressBar
          value={progress.completed}
          max={progress.total || 1}
          label={`${progress.completed} / ${progress.total} completed`}
          showValue
          tone={progress.pct === 100 ? 'success' : 'accent'}
        />
      </div>

      <div className="space-y-1.5">
        {path.modules.map((mod) => {
          const isOpen = openModules[mod.id] ?? mod.lessons.some((l) => l.id === lesson?.id);
          return (
            <div key={mod.id} className="space-y-0.5">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenModules((prev) => ({ ...prev, [mod.id]: !isOpen }))}
                className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-[var(--lp-radius-sm)] text-left hover:bg-[var(--lp-surface-2)] transition-colors"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--lp-text-subtle)] truncate">
                  {String(mod.orderIndex).padStart(2, '0')}. {mod.title}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[var(--lp-text-muted)] shrink-0 transition-transform ${
                    isOpen ? '' : '-rotate-90'
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="space-y-0.5 pl-1">
                  {mod.lessons.map((l) => {
                    const active = lesson?.id === l.id;
                    const done = completedSet.has(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        aria-current={active ? 'true' : undefined}
                        onClick={() => {
                          onSelectLesson(l.id);
                          onPick?.();
                        }}
                        className={`w-full flex items-start gap-2 px-2.5 py-2 rounded-[var(--lp-radius-md)] text-left text-xs transition-colors ${
                          active
                            ? 'bg-[var(--lp-accent-subtle)] text-[var(--lp-text)] border border-[var(--lp-accent-border)]'
                            : 'text-[var(--lp-text-secondary)] border border-transparent hover:bg-[var(--lp-surface-2)] hover:text-[var(--lp-text)]'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[var(--lp-success)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              active ? 'text-[var(--lp-accent)]' : 'text-[var(--lp-text-muted)]'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                        <span className="leading-snug flex-1 min-w-0">
                          {l.dayNumber && (
                            <span className="font-mono text-[10px] text-[var(--lp-accent)] mr-1">
                              D{String(l.dayNumber).padStart(2, '0')}
                            </span>
                          )}
                          {l.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-5 lp-animate-fade-in">
      {/* Sticky Workspace Header */}
      <div className="sticky top-14 z-10 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3 bg-[var(--lp-bg)]/95 backdrop-blur-sm border-b border-[var(--lp-divider)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            onClick={onBackToOverview}
          >
            <span className="hidden sm:inline">Course Overview</span>
            <span className="sm:hidden">Overview</span>
          </Button>
          <div className="h-4 w-px bg-[var(--lp-divider)] hidden sm:block" aria-hidden="true" />
          <div className="min-w-0 hidden sm:block text-xs font-semibold text-[var(--lp-text)] truncate">
            {path.title}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-2.5 w-44">
            <ProgressBar value={progress.completed} max={progress.total || 1} size="sm" />
            <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] whitespace-nowrap tabular-nums">
              {progress.pct}%
            </span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="lg:hidden"
            leftIcon={<List className="w-3.5 h-3.5" />}
            onClick={() => setMobileDrawerOpen(true)}
          >
            Curriculum
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Course curriculum"
        >
          <div className="relative z-10 w-80 max-w-[85vw] h-full bg-[var(--lp-sidebar)] border-r border-[var(--lp-border)] p-4 overflow-y-auto lp-animate-drawer-in">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-[var(--lp-divider)]">
              <span className="lp-type-eyebrow">Curriculum</span>
              <IconButton label="Close curriculum" size="sm" onClick={() => setMobileDrawerOpen(false)}>
                <X className="w-4 h-4" />
              </IconButton>
            </div>
            {renderSidebar(() => setMobileDrawerOpen(false))}
          </div>
          <button
            type="button"
            aria-label="Dismiss curriculum drawer"
            className="flex-1 h-full bg-[var(--lp-overlay)] cursor-default"
            onClick={() => setMobileDrawerOpen(false)}
          />
        </div>
      )}

      {/* Two-column Workspace */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <aside className="hidden lg:block w-[290px] shrink-0 sticky top-[120px] max-h-[calc(100vh-140px)] overflow-y-auto rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-3.5">
          {renderSidebar()}
        </aside>

        <article className="flex-1 min-w-0 w-full max-w-[860px] mx-auto space-y-6 pb-10">
          {loadingLesson || !lesson ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          ) : (
            <>
              {/* Lesson Header */}
              <header className="space-y-3 border-b border-[var(--lp-divider)] pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {lesson.dayNumber && (
                    <Badge tone="accent">
                      Day {String(lesson.dayNumber).padStart(2, '0')} of {path.durationDays}
                    </Badge>
                  )}
                  <Badge tone="neutral">{lesson.moduleTitle}</Badge>
                  <Badge tone="neutral">{lesson.lessonType}</Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-[var(--lp-text-subtle)] tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    ~{lesson.estimatedMinutes} min
                  </span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--lp-text)] tracking-tight leading-snug">
                  {lesson.title}
                </h1>
              </header>

              {/* 1. Learning Objective */}
              <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-accent-border)] bg-[var(--lp-accent-subtle)] p-4 sm:p-5 space-y-1.5">
                <div className="lp-type-eyebrow inline-flex items-center gap-1.5 text-[var(--lp-accent)]">
                  <Target className="w-3.5 h-3.5" aria-hidden="true" /> Learning Objective
                </div>
                <p className="text-sm text-[var(--lp-text)] leading-relaxed">{lesson.objective}</p>
              </section>

              {/* Optional SQL Sandbox / Environment Note */}
              {lesson.sandboxNote && (
                <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border-strong)] bg-[var(--lp-surface-2)] p-4 flex items-start gap-3">
                  <Info className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                    <span className="font-semibold text-[var(--lp-text)]">Environment Note: </span>
                    {lesson.sandboxNote}
                  </div>
                </section>
              )}

              {/* 2. Explanation */}
              <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 sm:p-6 space-y-3">
                <h2 className="font-display text-lg font-semibold text-[var(--lp-text)]">
                  Concept Explanation
                </h2>
                <div className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                  <SimpleMarkdown content={lesson.explanation} />
                </div>
              </section>

              {/* 3. Key Concepts */}
              {lesson.keyConcepts.length > 0 && (
                <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 sm:p-6 space-y-3">
                  <h2 className="font-display text-lg font-semibold text-[var(--lp-text)]">
                    Key Concepts
                  </h2>
                  <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[var(--lp-text-secondary)]">
                    {lesson.keyConcepts.map((kc, i) => (
                      <li
                        key={i}
                        className="rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/60 p-3 flex items-start gap-2.5"
                      >
                        <span className="font-mono text-xs text-[var(--lp-accent)] shrink-0 mt-0.5">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-relaxed">{kc}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 4. Worked Examples */}
              {lesson.examples.length > 0 && (
                <section className="space-y-3">
                  <h2 className="font-display text-lg font-semibold text-[var(--lp-text)]">
                    Worked Examples
                  </h2>
                  {lesson.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3"
                    >
                      <div className="font-display text-sm font-semibold text-[var(--lp-text)]">
                        {ex.title}
                      </div>
                      {ex.body && (
                        <div className="text-xs sm:text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                          <SimpleMarkdown content={ex.body} />
                        </div>
                      )}
                      {ex.code && (
                        <CodeBlock code={ex.code} language={ex.language || 'text'} />
                      )}
                      {ex.explanation && (
                        <div className="text-xs text-[var(--lp-text-secondary)] bg-[var(--lp-surface-2)]/60 border border-[var(--lp-divider)] rounded-[var(--lp-radius-md)] p-3 leading-relaxed">
                          <span className="font-semibold text-[var(--lp-text)]">Walkthrough: </span>
                          {ex.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              )}

              {/* 5. Practice Task */}
              <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 sm:p-6 space-y-3">
                <h2 className="font-display text-lg font-semibold text-[var(--lp-text)]">
                  Practice Exercise
                </h2>
                <div className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                  <SimpleMarkdown content={lesson.practiceTask} />
                </div>

                {/* Linked Launchpad Ecosystem Resources */}
                {(lesson.resources.length > 0 || lesson.referencedLesson) && (
                  <div className="pt-3 border-t border-[var(--lp-divider)] space-y-2">
                    <div className="lp-type-eyebrow">Connected Launchpad Resources</div>
                    <div className="flex flex-wrap gap-2">
                      {lesson.referencedLesson && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenResource({
                              type: 'lesson',
                              label: lesson.referencedLesson!.title,
                              refId: lesson.referencedLesson!.id,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-accent)] text-xs text-[var(--lp-text)] transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[var(--lp-accent)]" aria-hidden="true" />
                          <span>Reference Note: {lesson.referencedLesson.title}</span>
                          <ExternalLink className="w-3 h-3 text-[var(--lp-text-muted)]" aria-hidden="true" />
                        </button>
                      )}
                      {lesson.resources.map((res, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onOpenResource(res)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-accent)] text-xs text-[var(--lp-text)] transition-colors"
                        >
                          <span className="text-[10px] font-mono uppercase text-[var(--lp-accent)]">
                            {res.type === 'solutions' ? 'Ref' : res.type}
                          </span>
                          <span>{res.label}</span>
                          <ExternalLink className="w-3 h-3 text-[var(--lp-text-muted)]" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* 6 & 7. Common Mistakes & Quick Revision */}
              <div className="grid md:grid-cols-2 gap-4">
                {lesson.commonMistakes.length > 0 && (
                  <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-2.5">
                    <div className="lp-type-eyebrow inline-flex items-center gap-1.5 text-[var(--lp-warning)]">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" /> Common Mistakes
                    </div>
                    <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                      {lesson.commonMistakes.map((m, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[var(--lp-warning)] shrink-0">•</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {lesson.quickRevision.length > 0 && (
                  <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-2.5">
                    <div className="lp-type-eyebrow inline-flex items-center gap-1.5 text-[var(--lp-accent)]">
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" /> Quick Revision
                    </div>
                    <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                      {lesson.quickRevision.map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-[var(--lp-accent)] shrink-0">{i + 1}.</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

              {/* 8. Completion Checkpoint */}
              <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border-strong)] bg-[var(--lp-surface-2)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="lp-type-eyebrow text-[var(--lp-accent)]">Completion Checkpoint</div>
                  <p className="text-sm text-[var(--lp-text)] leading-relaxed">
                    {lesson.completionTask}
                  </p>
                </div>
                <Button
                  variant={isDone ? 'accent-outline' : 'primary'}
                  size="md"
                  loading={savingProgress}
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  onClick={() => void onToggleComplete(lesson.id, !isDone)}
                  className="shrink-0"
                >
                  {isDone ? 'Completed' : 'Mark Complete'}
                </Button>
              </section>

              {/* Prev / Next Navigation */}
              <nav className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--lp-divider)]">
                {prevEntry ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                    onClick={() => onSelectLesson(prevEntry.lesson.id)}
                  >
                    {prevEntry.lesson.dayNumber ? `Day ${prevEntry.lesson.dayNumber}: ` : ''}
                    {prevEntry.lesson.title.length > 28
                      ? prevEntry.lesson.title.slice(0, 28) + '…'
                      : prevEntry.lesson.title}
                  </Button>
                ) : (
                  <span />
                )}

                {nextEntry ? (
                  <Button
                    variant="primary"
                    size="sm"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    onClick={() => onSelectLesson(nextEntry.lesson.id)}
                  >
                    {nextEntry.lesson.dayNumber ? `Day ${nextEntry.lesson.dayNumber}: ` : ''}
                    {nextEntry.lesson.title.length > 28
                      ? nextEntry.lesson.title.slice(0, 28) + '…'
                      : nextEntry.lesson.title}
                  </Button>
                ) : (
                  <Button
                    variant="accent-outline"
                    size="sm"
                    onClick={onBackToOverview}
                  >
                    Back to Course Overview
                  </Button>
                )}
              </nav>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
