import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  Button,
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  PageContainer,
  PageHeader,
  Skeleton,
} from '../ui/index.ts';

interface AvailableTest {
  id: string;
  title: string;
  description: string;
  instructions: string;
  durationMinutes: number;
  passingMarks: number;
  negativeMarking: number;
  maxAttempts: number;
  resultsPublished: boolean;
  questionCount: number;
  attempts: Array<{
    id: string;
    status: string;
    result: { score: number; maxScore: number; accuracy: number; passed: boolean } | null;
  }>;
}

interface ExamQuestion {
  questionId: string;
  sectionTitle: string;
  marks: number;
  topic: string;
  prompt: string;
  options: Array<{ id: string; text: string }>;
}

interface SubmittedResult {
  score: number;
  maxScore: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  passed: boolean;
  durationSec?: number;
}

export function AssessmentsView() {
  const { session, showToast } = useApp();
  const [tests, setTests] = useState<AvailableTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [preparing, setPreparing] = useState<AvailableTest | null>(null);
  const [starting, setStarting] = useState(false);

  const [activeAttempt, setActiveAttempt] = useState<{
    id: string;
    title: string;
    negativeMarking: number;
    remainingSec: number;
  } | null>(null);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | null>>({});
  const [reviewFlags, setReviewFlags] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [saveLabel, setSaveLabel] = useState<'idle' | 'saving' | 'saved' | 'error'>('saved');
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [submittedState, setSubmittedState] = useState<{
    published: boolean;
    result: SubmittedResult | null;
  } | null>(null);

  const loadAvailable = async () => {
    if (!session) return;
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch<{ tests: AvailableTest[] }>('/api/assessments/available');
      setTests(res.tests);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load assessments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session) void loadAvailable();
  }, [session?.user.id]);

  // Display-only countdown tick (server enforces authoritative expiresAt)
  useEffect(() => {
    if (!activeAttempt) return;
    const t = setInterval(() => setRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [activeAttempt]);

  // Non-invasive visibility event logging (never auto-disqualifies)
  useEffect(() => {
    if (!activeAttempt) return;
    const onVis = () => {
      if (document.hidden) {
        void apiFetch(`/api/assessments/attempts/${activeAttempt.id}/proctor-event`, {
          method: 'POST',
          body: JSON.stringify({
            eventType: 'TAB_HIDDEN',
            context: 'Document became hidden during exam.',
          }),
        }).catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [activeAttempt]);

  if (!session) return null;

  const startTest = async (testId: string) => {
    if (starting) return;
    setStarting(true);
    try {
      const res = await apiFetch<{
        attempt: { id: string; title: string; negativeMarking: number; remainingSec: number };
        questions: ExamQuestion[];
        savedAnswers: Array<{ questionId: string; selectedOption: string | null; markedForReview: boolean }>;
      }>(`/api/assessments/${testId}/start`, { method: 'POST' });

      const ans: Record<string, string | null> = {};
      const rev: Record<string, boolean> = {};
      for (const sa of res.savedAnswers) {
        ans[sa.questionId] = sa.selectedOption;
        rev[sa.questionId] = sa.markedForReview;
      }
      setActiveAttempt(res.attempt);
      setQuestions(res.questions);
      setAnswers(ans);
      setReviewFlags(rev);
      setRemaining(res.attempt.remainingSec);
      setCurrentIdx(0);
      setPreparing(null);
      setSubmittedState(null);
      setSaveLabel('saved');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to start assessment.', 'error');
    } finally {
      setStarting(false);
    }
  };

  const autosave = async (
    questionId: string,
    selectedOption?: string | null,
    markedForReview?: boolean
  ) => {
    if (!activeAttempt) return;
    setSaveLabel('saving');
    try {
      await apiFetch(`/api/assessments/attempts/${activeAttempt.id}/answers/${questionId}`, {
        method: 'PUT',
        body: JSON.stringify({ selectedOption, markedForReview }),
      });
      setSaveLabel('saved');
    } catch (err) {
      setSaveLabel('error');
      showToast(err instanceof Error ? err.message : 'Autosave error.', 'error');
    }
  };

  const handleSubmit = async () => {
    if (!activeAttempt || submitting) return;
    setSubmitting(true);
    setConfirmSubmitOpen(false);
    try {
      const res = await apiFetch<{
        resultsPublished: boolean;
        result: SubmittedResult | null;
      }>(`/api/assessments/attempts/${activeAttempt.id}/submit`, { method: 'POST' });
      setSubmittedState({ published: res.resultsPublished, result: res.result });
      setActiveAttempt(null);
      await loadAvailable();
      showToast('Assessment submitted securely.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Submission failed.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // Post-submission result summary
  if (submittedState) {
    return (
      <PageContainer width="narrow">
        <div className="p-6 sm:p-8 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-5">
          <div className="flex items-center gap-2 text-[var(--lp-success)]">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <h1 className="lp-type-page-title">Assessment Submitted</h1>
          </div>

          {submittedState.published && submittedState.result ? (
            <div className="grid sm:grid-cols-2 gap-3 tabular-nums">
              <div className="p-4 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
                <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Score</div>
                <div className="font-display text-xl font-bold mt-1">
                  {submittedState.result.score} / {submittedState.result.maxScore}
                </div>
              </div>
              <div className="p-4 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
                <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Accuracy</div>
                <div className="font-display text-xl font-bold mt-1">
                  {submittedState.result.accuracy}%
                </div>
              </div>
              <div className="p-4 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
                <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Breakdown</div>
                <div className="text-sm font-mono mt-1">
                  {submittedState.result.correctCount} correct · {submittedState.result.incorrectCount}{' '}
                  wrong · {submittedState.result.unattemptedCount} skipped
                </div>
              </div>
              <div className="p-4 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
                <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Result</div>
                <div className="mt-1.5">
                  <Badge tone={submittedState.result.passed ? 'success' : 'warning'}>
                    {submittedState.result.passed ? 'Passed' : 'Needs Review'}
                  </Badge>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--lp-text-secondary)]">
              Your responses are recorded securely. Results for this examination will be visible once released by your faculty.
            </p>
          )}

          <Button
            variant="primary"
            size="sm"
            onClick={() => setSubmittedState(null)}
          >
            Back to Assessments
          </Button>
        </div>
      </PageContainer>
    );
  }

  // Active Exam Taking Interface
  if (activeAttempt && questions[currentIdx]) {
    const q = questions[currentIdx];
    const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
    const ss = String(remaining % 60).padStart(2, '0');
    const answeredCount = questions.filter((item) => Boolean(answers[item.questionId])).length;
    const isLowTime = remaining <= 60;

    return (
      <PageContainer width="full" className="space-y-4">
        <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h1 className="text-base font-display font-bold truncate">{activeAttempt.title}</h1>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--lp-text-subtle)]">
              <ShieldAlert className="w-3.5 h-3.5 text-[var(--lp-warning)] shrink-0" />
              <span>Tab switches are logged for fair faculty review (never auto-disqualified).</span>
              <span>·</span>
              <span
                className={
                  saveLabel === 'error'
                    ? 'text-[var(--lp-danger)]'
                    : saveLabel === 'saved'
                    ? 'text-[var(--lp-success)]'
                    : 'text-[var(--lp-text-subtle)]'
                }
              >
                {saveLabel === 'saving'
                  ? 'Saving...'
                  : saveLabel === 'error'
                  ? 'Save failed'
                  : 'Saved to server'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--lp-radius-md)] border font-mono text-sm font-semibold tabular-nums ${
                isLowTime
                  ? 'border-[var(--lp-danger)]/50 bg-[var(--lp-danger)]/10 text-[var(--lp-danger)]'
                  : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-accent)]'
              }`}
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              {mm}:{ss}
            </span>
            <Button
              variant="primary"
              size="sm"
              loading={submitting}
              onClick={() => setConfirmSubmitOpen(true)}
            >
              Submit Exam
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-9 p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--lp-text-subtle)]">
              <span className="font-mono">
                Question {currentIdx + 1} of {questions.length} · {q.topic}
              </span>
              <Badge tone="neutral">
                {q.marks} mark{q.marks === 1 ? '' : 's'}
                {activeAttempt.negativeMarking > 0 ? ` · -${activeAttempt.negativeMarking} wrong` : ''}
              </Badge>
            </div>

            <p className="text-sm sm:text-base font-medium text-[var(--lp-text)] leading-relaxed whitespace-pre-wrap">
              {q.prompt}
            </p>

            <div className="space-y-2.5">
              {q.options.map((opt) => {
                const picked = answers[q.questionId] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setAnswers((p) => ({ ...p, [q.questionId]: opt.id }));
                      void autosave(q.questionId, opt.id, reviewFlags[q.questionId] || false);
                    }}
                    className={`w-full p-3.5 rounded-[var(--lp-radius-md)] border text-left text-sm transition-colors ${
                      picked
                        ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-text)] font-medium'
                        : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--lp-divider)]">
              <Button
                variant={reviewFlags[q.questionId] ? 'accent-outline' : 'secondary'}
                size="sm"
                leftIcon={<Flag className="w-3.5 h-3.5" />}
                onClick={() => {
                  const next = !reviewFlags[q.questionId];
                  setReviewFlags((p) => ({ ...p, [q.questionId]: next }));
                  void autosave(q.questionId, answers[q.questionId] ?? null, next);
                }}
              >
                {reviewFlags[q.questionId] ? 'Marked for Review' : 'Mark for Review'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setAnswers((p) => ({ ...p, [q.questionId]: null }));
                  void autosave(q.questionId, null, reviewFlags[q.questionId] || false);
                }}
              >
                Clear
              </Button>
              <div className="ml-auto flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => i - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={currentIdx >= questions.length - 1}
                  onClick={() => setCurrentIdx((i) => i + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--lp-text)]">Question Palette</span>
              <span className="font-mono text-[var(--lp-text-subtle)] tabular-nums">
                {answeredCount}/{questions.length}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((item, idx) => {
                const answered = Boolean(answers[item.questionId]);
                const flagged = Boolean(reviewFlags[item.questionId]);
                let cls =
                  'bg-[var(--lp-surface-2)] border-[var(--lp-border)] text-[var(--lp-text-secondary)]';
                if (flagged) {
                  cls =
                    'bg-[var(--lp-warning)]/15 border-[var(--lp-warning)] text-[var(--lp-warning)]';
                } else if (answered) {
                  cls =
                    'bg-[var(--lp-success)]/15 border-[var(--lp-success)] text-[var(--lp-success)]';
                }
                return (
                  <button
                    key={item.questionId}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Question ${idx + 1}`}
                    className={`h-8 rounded-[var(--lp-radius-sm)] border text-xs font-mono font-semibold transition-colors ${cls} ${
                      idx === currentIdx ? 'ring-2 ring-[var(--lp-accent)] ring-offset-1 ring-offset-[var(--lp-surface-1)]' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-[var(--lp-divider)] space-y-1 text-[11px] text-[var(--lp-text-subtle)]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--lp-success)]/30 border border-[var(--lp-success)]" />
                Answered
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--lp-warning)]/30 border border-[var(--lp-warning)]" />
                Marked for Review
              </div>
            </div>
          </div>
        </div>

        <ConfirmationDialog
          open={confirmSubmitOpen}
          title="Submit examination now?"
          description={`You have answered ${answeredCount} of ${questions.length} questions. Once submitted, this attempt is locked and graded by the server.`}
          confirmLabel="Submit Exam"
          cancelLabel="Continue Exam"
          loading={submitting}
          onClose={() => setConfirmSubmitOpen(false)}
          onConfirm={() => void handleSubmit()}
        />
      </PageContainer>
    );
  }

  // Intentional Preparation & Instructions Screen
  if (preparing) {
    const hasInProgress = preparing.attempts.some((a) => a.status === 'IN_PROGRESS');
    return (
      <PageContainer width="narrow">
        <button
          type="button"
          onClick={() => setPreparing(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lp-text-subtle)] hover:text-[var(--lp-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Assessments</span>
        </button>

        <div className="p-6 sm:p-8 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-5">
          <div className="space-y-1.5">
            <Badge tone="accent">Preparation &amp; Instructions</Badge>
            <h1 className="lp-type-page-title">{preparing.title}</h1>
            {preparing.description && (
              <p className="text-sm text-[var(--lp-text-secondary)]">{preparing.description}</p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
            <div className="p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
              <div className="text-[var(--lp-text-subtle)]">Duration</div>
              <div className="font-mono font-semibold text-[var(--lp-text)] mt-1">
                {preparing.durationMinutes} min
              </div>
            </div>
            <div className="p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
              <div className="text-[var(--lp-text-subtle)]">Questions</div>
              <div className="font-mono font-semibold text-[var(--lp-text)] mt-1">
                {preparing.questionCount}
              </div>
            </div>
            <div className="p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
              <div className="text-[var(--lp-text-subtle)]">Negative Marking</div>
              <div className="font-mono font-semibold text-[var(--lp-text)] mt-1">
                {preparing.negativeMarking > 0 ? `-${preparing.negativeMarking}` : 'None'}
              </div>
            </div>
            <div className="p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
              <div className="text-[var(--lp-text-subtle)]">Attempts Used</div>
              <div className="font-mono font-semibold text-[var(--lp-text)] mt-1">
                {preparing.attempts.length} / {preparing.maxAttempts}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text-secondary)] leading-relaxed space-y-1.5">
            <div className="font-semibold text-[var(--lp-text)]">Instructions</div>
            <p>{preparing.instructions}</p>
            <p className="text-[var(--lp-text-subtle)]">
              Passing marks: {preparing.passingMarks} · Results policy:{' '}
              {preparing.resultsPublished
                ? 'Published after submission'
                : 'Released later by faculty'}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Button
              variant="primary"
              size="sm"
              loading={starting}
              leftIcon={<Play className="w-3.5 h-3.5" />}
              onClick={() => void startTest(preparing.id)}
            >
              {hasInProgress ? 'Resume Assessment' : 'Start Assessment'}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setPreparing(null)}>
              Cancel
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Assessments"
        title="My Assessments"
        description="Server-timed online examinations with continuous PostgreSQL autosave, negative marking support, and privacy-conscious review logging."
      />

      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-44" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => void loadAvailable()} />
      ) : tests.length === 0 ? (
        <EmptyState
          title="No published assessments assigned"
          description="Examinations assigned to your batch or college appear here once published."
          icon={<ClipboardCheck className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {tests.map((t) => {
            const latest = t.attempts[0];
            const exhausted =
              !t.attempts.some((a) => a.status === 'IN_PROGRESS') &&
              t.attempts.length >= t.maxAttempts;
            return (
              <div
                key={t.id}
                className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
                    <span>
                      {t.questionCount} Qs · {t.durationMinutes} min
                    </span>
                    <Badge tone={t.negativeMarking > 0 ? 'warning' : 'neutral'}>
                      {t.negativeMarking > 0 ? `-${t.negativeMarking} neg` : 'No neg marking'}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <h2 className="lp-type-section-title">{t.title}</h2>
                    {t.description && (
                      <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                        {t.description}
                      </p>
                    )}
                  </div>
                  {latest?.result && (
                    <div className="p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-success)]/30 bg-[var(--lp-success)]/10 text-xs text-[var(--lp-success)] tabular-nums">
                      Latest Result: {latest.result.score} / {latest.result.maxScore} (
                      {latest.result.accuracy}%) · {latest.result.passed ? 'Passed' : 'Review'}
                    </div>
                  )}
                  {latest && !latest.result && latest.status === 'SUBMITTED' && (
                    <div className="text-xs text-[var(--lp-text-subtle)]">
                      Submitted — awaiting faculty result release.
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--lp-divider)]">
                  <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                    Attempts: {t.attempts.length}/{t.maxAttempts}
                  </span>
                  <Button
                    variant={exhausted ? 'secondary' : 'primary'}
                    size="sm"
                    disabled={exhausted}
                    onClick={() => setPreparing(t)}
                  >
                    {latest?.status === 'IN_PROGRESS'
                      ? 'Resume Examination'
                      : exhausted
                      ? 'Attempts Completed'
                      : 'View Instructions'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </PageContainer>
  );
}
