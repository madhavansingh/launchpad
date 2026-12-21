import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Flag, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';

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

export function AssessmentsView() {
  const { session, showToast } = useApp();
  const [tests, setTests] = useState<AvailableTest[]>([]);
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
  const [saveLabel, setSaveLabel] = useState('All answers saved');
  const [submittedResult, setSubmittedResult] = useState<{
    score: number;
    maxScore: number;
    accuracy: number;
    correctCount: number;
    incorrectCount: number;
    unattemptedCount: number;
    passed: boolean;
  } | null>(null);

  const loadAvailable = async () => {
    if (!session) return;
    const res = await apiFetch<{ tests: AvailableTest[] }>('/api/assessments/available');
    setTests(res.tests);
  };

  useEffect(() => {
    void loadAvailable().catch(() => showToast('Unable to load assessments.', 'error'));
  }, [session?.user.id]);

  // Countdown tick (display only; server enforces real expiresAt!)
  useEffect(() => {
    if (!activeAttempt) return;
    const t = setInterval(() => setRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [activeAttempt]);

  // Privacy-conscious proctoring event detection (logged for teacher review, never auto-disqualifies)
  useEffect(() => {
    if (!activeAttempt) return;
    const onVis = () => {
      if (document.hidden) {
        void apiFetch(`/api/assessments/attempts/${activeAttempt.id}/proctor-event`, {
          method: 'POST',
          body: JSON.stringify({ eventType: 'TAB_HIDDEN', context: 'Document became hidden during exam.' }),
        }).catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [activeAttempt]);

  if (!session) {
    return (
      <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-sm text-[#64748B]">
        Sign in to access your assigned online examinations and mock tests.
      </div>
    );
  }

  const startTest = async (testId: string) => {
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
      setSubmittedResult(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to start examination.', 'error');
    }
  };

  const autosave = async (questionId: string, selectedOption?: string | null, markedForReview?: boolean) => {
    if (!activeAttempt) return;
    setSaveLabel('Saving...');
    try {
      await apiFetch(`/api/assessments/attempts/${activeAttempt.id}/answers/${questionId}`, {
        method: 'PUT',
        body: JSON.stringify({ selectedOption, markedForReview }),
      });
      setSaveLabel('Saved to PostgreSQL');
    } catch (err) {
      setSaveLabel('Save failed');
      showToast(err instanceof Error ? err.message : 'Autosave error.', 'error');
    }
  };

  const handleSubmit = async () => {
    if (!activeAttempt) return;
    try {
      const res = await apiFetch<{
        resultsPublished: boolean;
        result: typeof submittedResult;
      }>(`/api/assessments/attempts/${activeAttempt.id}/submit`, { method: 'POST' });
      setSubmittedResult(res.result);
      setActiveAttempt(null);
      await loadAvailable();
      showToast('Examination submitted and graded.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Submission failed.', 'error');
    }
  };

  if (submittedResult) {
    return (
      <div className="max-w-xl mx-auto p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-4">
        <div className="inline-flex items-center gap-2 text-[#16A34A] font-display text-xl font-bold">
          <CheckCircle2 className="w-5 h-5" />
          <span>Examination Graded</span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19]">Score: <strong>{submittedResult.score} / {submittedResult.maxScore}</strong></div>
          <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19]">Accuracy: <strong>{submittedResult.accuracy}%</strong></div>
          <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19]">Correct / Wrong: <strong>{submittedResult.correctCount} / {submittedResult.incorrectCount}</strong></div>
          <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19]">Status: <strong>{submittedResult.passed ? 'PASSED' : 'REVIEW'}</strong></div>
        </div>
        <button type="button" onClick={() => setSubmittedResult(null)} className="px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold">
          Back to Assessments
        </button>
      </div>
    );
  }

  if (activeAttempt && questions[currentIdx]) {
    const q = questions[currentIdx];
    const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
    const ss = String(remaining % 60).padStart(2, '0');
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-display font-bold text-base">{activeAttempt.title}</div>
            <div className="text-[11px] text-[#64748B] inline-flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              <span>Tab switches are logged for fair teacher review (never auto-disqualified). · {saveLabel}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] font-mono text-sm font-bold">
              <Clock className="w-4 h-4 text-[#635BFF]" />
              {mm}:{ss}
            </span>
            <button type="button" onClick={() => void handleSubmit()} className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
              Submit Exam
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-9 p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-4">
            <div className="flex items-center justify-between text-xs text-[#64748B]">
              <span>Question {currentIdx + 1} of {questions.length} · {q.topic}</span>
              <span>{q.marks} mark(s){activeAttempt.negativeMarking > 0 ? ` · -${activeAttempt.negativeMarking} wrong` : ''}</span>
            </div>
            <p className="text-sm font-medium">{q.prompt}</p>
            <div className="space-y-2">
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
                    className={`w-full p-3 rounded-lg border text-left text-xs font-medium transition-colors ${
                      picked ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF]' : 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/60'
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <button
                type="button"
                onClick={() => {
                  const next = !reviewFlags[q.questionId];
                  setReviewFlags((p) => ({ ...p, [q.questionId]: next }));
                  void autosave(q.questionId, answers[q.questionId] ?? null, next);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500 text-amber-600 text-xs font-medium"
              >
                <Flag className="w-3.5 h-3.5" />
                {reviewFlags[q.questionId] ? 'Unmark Review' : 'Mark for Review'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnswers((p) => ({ ...p, [q.questionId]: null }));
                  void autosave(q.questionId, null, reviewFlags[q.questionId] || false);
                }}
                className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs"
              >
                Clear
              </button>
              <div className="ml-auto flex gap-2">
                <button type="button" disabled={currentIdx === 0} onClick={() => setCurrentIdx((i) => i - 1)} className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs disabled:opacity-40">Previous</button>
                <button type="button" disabled={currentIdx >= questions.length - 1} onClick={() => setCurrentIdx((i) => i + 1)} className="px-3 py-1.5 rounded-lg bg-[#635BFF] text-white text-xs disabled:opacity-40">Next</button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
            <div className="text-xs font-semibold">Question Palette</div>
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((item, idx) => {
                const answered = Boolean(answers[item.questionId]);
                const flagged = Boolean(reviewFlags[item.questionId]);
                let cls = 'bg-[#F8FAFC] dark:bg-[#0B0F19] border-[#E2E8F0] dark:border-[#1E293B]';
                if (flagged) cls = 'bg-amber-500/20 border-amber-500 text-amber-700';
                else if (answered) cls = 'bg-[#16A34A]/20 border-[#16A34A] text-[#16A34A]';
                return (
                  <button
                    key={item.questionId}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded border text-xs font-semibold ${cls} ${idx === currentIdx ? 'ring-2 ring-[#635BFF]' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">My Assessments</h1>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">
          Server-timed online examinations with continuous PostgreSQL autosave and automated scoring.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {tests.map((t) => {
          const latest = t.attempts[0];
          return (
            <div key={t.id} className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>{t.questionCount} questions · {t.durationMinutes} min</span>
                <span>{t.negativeMarking > 0 ? `-${t.negativeMarking} neg marking` : 'No neg marking'}</span>
              </div>
              <div className="font-display font-bold text-base">{t.title}</div>
              {t.description && <p className="text-xs text-[#64748B]">{t.description}</p>}
              {latest?.result && (
                <div className="p-2.5 rounded-lg bg-[#16A34A]/10 text-xs text-[#16A34A]">
                  Latest Score: {latest.result.score} / {latest.result.maxScore} ({latest.result.accuracy}%)
                </div>
              )}
              <button
                type="button"
                onClick={() => void startTest(t.id)}
                className="px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold"
              >
                {latest?.status === 'IN_PROGRESS' ? 'Resume Examination' : 'Start Examination'}
              </button>
            </div>
          );
        })}
        {tests.length === 0 && (
          <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
            No published examinations assigned yet.
          </div>
        )}
      </div>
    </div>
  );
}
