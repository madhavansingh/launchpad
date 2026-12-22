import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  List,
  X,
} from 'lucide-react';
import type { Subject } from '../../types/launchpad.ts';
import type { QuizFeedback } from './types.ts';
import {
  Badge,
  Button,
  CodeBlock,
  IconButton,
  ProgressBar,
  SimpleMarkdown,
} from '../ui/index.ts';

export interface LearningWorkspaceProps {
  subject: Subject;
  activeLessonId: string | null;
  completedLessons: string[];
  quizFeedback: Record<string, QuizFeedback>;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (subjectId: string, lessonId: string, nextCompleted: boolean) => Promise<void>;
  onAnswerQuiz: (subjectId: string, quizId: string, selectedIndex: number) => Promise<void>;
  onBackToLibrary: () => void;
}

export function LearningWorkspace({
  subject,
  activeLessonId,
  completedLessons,
  quizFeedback,
  onSelectLesson,
  onToggleComplete,
  onAnswerQuiz,
  onBackToLibrary,
}: LearningWorkspaceProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});
  const [savingProgress, setSavingProgress] = useState(false);
  const [pendingQuizOpt, setPendingQuizOpt] = useState<Record<string, number>>({});
  const [checkingQuizId, setCheckingQuizId] = useState<string | null>(null);

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);

  const ordered = useMemo(
    () =>
      subject.modules
        .slice()
        .sort((a, b) => a.orderIndex - b.orderIndex)
        .flatMap((mod) =>
          mod.lessons
            .slice()
            .sort((a, b) => a.orderIndex - b.orderIndex)
            .map((lesson) => ({ module: mod, lesson }))
        ),
    [subject]
  );

  const activeIdx = useMemo(() => {
    const found = ordered.findIndex((entry) => entry.lesson.id === activeLessonId);
    return found >= 0 ? found : 0;
  }, [ordered, activeLessonId]);

  const currentEntry = ordered[activeIdx] || null;
  const prevEntry = activeIdx > 0 ? ordered[activeIdx - 1] : null;
  const nextEntry = activeIdx >= 0 && activeIdx < ordered.length - 1 ? ordered[activeIdx + 1] : null;

  const totalCount = ordered.length;
  const doneCount = ordered.filter((e) => completedSet.has(e.lesson.id)).length;
  const isCurrentDone = currentEntry ? completedSet.has(currentEntry.lesson.id) : false;

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileDrawerOpen]);

  const renderSidebarContent = (onPick?: () => void) => (
    <div className="space-y-3">
      <div className="px-2 space-y-2 pb-3 border-b border-[var(--lp-divider)]">
        <div className="text-xs font-semibold text-[var(--lp-text)]">{subject.title}</div>
        <ProgressBar
          value={doneCount}
          max={totalCount || 1}
          label={`${doneCount} / ${totalCount} lessons`}
          showValue
        />
      </div>

      <div className="space-y-2">
        {subject.modules
          .slice()
          .sort((a, b) => a.orderIndex - b.orderIndex)
          .map((mod) => {
            const expanded = openModules[mod.id] !== false;
            return (
              <div key={mod.id} className="space-y-0.5">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() =>
                    setOpenModules((prev) => ({ ...prev, [mod.id]: !expanded }))
                  }
                  className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-[var(--lp-radius-sm)] text-left hover:bg-[var(--lp-surface-2)] transition-colors"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[var(--lp-text-subtle)] truncate">
                    {mod.title}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[var(--lp-text-muted)] shrink-0 transition-transform ${
                      expanded ? '' : '-rotate-90'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div className="space-y-0.5 pl-1">
                    {mod.lessons
                      .slice()
                      .sort((a, b) => a.orderIndex - b.orderIndex)
                      .map((lesson) => {
                        const isActive = currentEntry?.lesson.id === lesson.id;
                        const done = completedSet.has(lesson.id);
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            aria-current={isActive ? 'true' : undefined}
                            onClick={() => {
                              onSelectLesson(lesson.id);
                              onPick?.();
                            }}
                            className={`w-full flex items-start gap-2 px-2.5 py-2 rounded-[var(--lp-radius-md)] text-left text-xs transition-colors ${
                              isActive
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
                                  isActive ? 'text-[var(--lp-accent)]' : 'text-[var(--lp-text-muted)]'
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <span className="leading-snug flex-1">{lesson.title}</span>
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
      <div className="sticky top-14 z-10 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3 bg-[var(--lp-bg)]/95 backdrop-blur-sm border-b border-[var(--lp-divider)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            onClick={onBackToLibrary}
          >
            <span className="hidden sm:inline">Back to Learning Library</span>
            <span className="sm:hidden">Library</span>
          </Button>
          <div className="h-4 w-px bg-[var(--lp-divider)] hidden sm:block" aria-hidden="true" />
          <div className="min-w-0 hidden sm:block">
            <div className="text-xs font-semibold text-[var(--lp-text)] truncate">{subject.title}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-2.5 w-48">
            <ProgressBar value={doneCount} max={totalCount || 1} size="sm" />
            <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] whitespace-nowrap tabular-nums">
              {doneCount} / {totalCount}
            </span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="lg:hidden"
            leftIcon={<List className="w-3.5 h-3.5" />}
            onClick={() => setMobileDrawerOpen(true)}
          >
            Lessons
          </Button>
        </div>
      </div>

      {/* Mobile Curriculum Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Course curriculum"
        >
          <div className="relative z-10 w-72 max-w-[85vw] h-full bg-[var(--lp-sidebar)] border-r border-[var(--lp-border)] p-4 overflow-y-auto lp-animate-drawer-in">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-[var(--lp-divider)]">
              <span className="lp-type-eyebrow">Curriculum</span>
              <IconButton
                label="Close lessons menu"
                size="sm"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <X className="w-4 h-4" />
              </IconButton>
            </div>
            {renderSidebarContent(() => setMobileDrawerOpen(false))}
          </div>
          <button
            type="button"
            aria-label="Dismiss lessons drawer"
            className="flex-1 h-full bg-[var(--lp-overlay)] cursor-default"
            onClick={() => setMobileDrawerOpen(false)}
          />
        </div>
      )}

      {/* Focused Two-Column Workspace */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <aside className="hidden lg:block w-[272px] shrink-0 sticky top-[120px] max-h-[calc(100vh-140px)] overflow-y-auto rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-3.5">
          {renderSidebarContent()}
        </aside>

        <article className="flex-1 min-w-0 w-full max-w-[860px] mx-auto space-y-6">
          {currentEntry ? (
            <>
              {/* Lesson Header */}
              <header className="space-y-3 pb-5 border-b border-[var(--lp-divider)]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lp-text-subtle)]">
                  <span>{subject.title}</span>
                  <span>/</span>
                  <span>{currentEntry.module.title}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--lp-text)]">
                  {currentEntry.lesson.title}
                </h1>
                <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                  {currentEntry.lesson.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="neutral">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {currentEntry.lesson.estimatedMinutes} min read
                    </Badge>
                    {currentEntry.lesson.complexity?.time && (
                      <Badge tone="neutral">Time: {currentEntry.lesson.complexity.time}</Badge>
                    )}
                    {currentEntry.lesson.complexity?.space && (
                      <Badge tone="neutral">Space: {currentEntry.lesson.complexity.space}</Badge>
                    )}
                  </div>
                  <Button
                    variant={isCurrentDone ? 'accent-outline' : 'primary'}
                    size="sm"
                    loading={savingProgress}
                    leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                    onClick={async () => {
                      setSavingProgress(true);
                      try {
                        await onToggleComplete(subject.id, currentEntry.lesson.id, !isCurrentDone);
                      } finally {
                        setSavingProgress(false);
                      }
                    }}
                  >
                    {isCurrentDone ? 'Completed' : 'Mark Complete'}
                  </Button>
                </div>
              </header>

              {/* Main Reading Content */}
              <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 sm:p-7">
                <SimpleMarkdown content={currentEntry.lesson.content} />
              </div>

              {/* Worked Examples */}
              {currentEntry.lesson.examples.length > 0 && (
                <section className="space-y-3">
                  <h2 className="lp-type-section-title">Worked Examples</h2>
                  <div className="space-y-3">
                    {currentEntry.lesson.examples.map((ex, idx) => (
                      <CodeBlock
                        key={`${ex.label}-${idx}`}
                        title={ex.label}
                        language={ex.language}
                        code={ex.code}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Key Takeaways */}
              {currentEntry.lesson.keyTakeaways.length > 0 && (
                <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3">
                  <h2 className="lp-type-section-title">Key Takeaways</h2>
                  <ul className="space-y-2">
                    {currentEntry.lesson.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[var(--lp-text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Module Check Questions — intentional submit before revealing feedback */}
              {currentEntry.module.quizzes.length > 0 && (
                <section className="space-y-3">
                  <h2 className="lp-type-section-title">Check Your Understanding</h2>
                  <div className="space-y-3">
                    {currentEntry.module.quizzes.map((q) => {
                      const fb = quizFeedback[q.id];
                      const picked = pendingQuizOpt[q.id];
                      return (
                        <div
                          key={q.id}
                          className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <Badge tone="neutral">{q.difficulty}</Badge>
                            {fb && (
                              <Badge tone={fb.correct ? 'success' : 'danger'}>
                                {fb.correct ? 'Correct' : 'Incorrect'}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm font-medium text-[var(--lp-text)]">{q.question}</p>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {q.options.map((opt, idx) => {
                              const isSelected = (fb ? fb.selectedIndex : picked) === idx;
                              const isCorrectOpt = fb && fb.correctIndex === idx;
                              const isWrongPick = fb && fb.selectedIndex === idx && !fb.correct;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() =>
                                    setPendingQuizOpt((prev) => ({ ...prev, [q.id]: idx }))
                                  }
                                  className={`px-3 py-2.5 rounded-[var(--lp-radius-md)] border text-left text-xs font-medium transition-colors ${
                                    isCorrectOpt
                                      ? 'border-[var(--lp-success)] bg-[var(--lp-success-subtle)] text-[var(--lp-success)]'
                                      : isWrongPick
                                      ? 'border-[var(--lp-danger)] bg-[var(--lp-danger-subtle)] text-[var(--lp-danger)]'
                                      : isSelected
                                      ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-text)]'
                                      : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)]/60 text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-1">
                            <Button
                              variant="secondary"
                              size="sm"
                              disabled={picked === undefined || checkingQuizId === q.id}
                              loading={checkingQuizId === q.id}
                              onClick={async () => {
                                if (picked === undefined) return;
                                setCheckingQuizId(q.id);
                                try {
                                  await onAnswerQuiz(subject.id, q.id, picked);
                                } finally {
                                  setCheckingQuizId(null);
                                }
                              }}
                            >
                              {fb ? 'Re-submit Answer' : 'Submit Answer'}
                            </Button>
                          </div>
                          {fb && (
                            <p className="text-xs text-[var(--lp-text-secondary)] pt-2 border-t border-[var(--lp-divider)] leading-relaxed">
                              {fb.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Previous / Next Footer */}
              <nav
                aria-label="Lesson pagination"
                className="flex items-center justify-between gap-3 pt-5 border-t border-[var(--lp-divider)]"
              >
                {prevEntry ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                    onClick={() => onSelectLesson(prevEntry.lesson.id)}
                  >
                    <span className="hidden sm:inline max-w-[200px] truncate">{prevEntry.lesson.title}</span>
                    <span className="sm:hidden">Previous</span>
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
                    <span className="hidden sm:inline max-w-[200px] truncate">{nextEntry.lesson.title}</span>
                    <span className="sm:hidden">Next</span>
                  </Button>
                ) : (
                  <Button variant="accent-outline" size="sm" onClick={onBackToLibrary}>
                    Finish Course
                  </Button>
                )}
              </nav>
            </>
          ) : (
            <div className="p-8 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-sm text-[var(--lp-text-secondary)]">
              No lessons available in this course yet.
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
