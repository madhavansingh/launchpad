import { useEffect, useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import type { PracticeQuestion, QuizFeedback } from './types.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  FilterBar,
  ProgressBar,
  Select,
  Skeleton,
} from '../ui/index.ts';

export function MCQPractice({ onTotalChange }: { onTotalChange?: (total: number) => void }) {
  const { showToast } = useApp();
  const [items, setItems] = useState<PracticeQuestion[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [subjectId, setSubjectId] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<Record<string, QuizFeedback>>({});
  const [checkingId, setCheckingId] = useState<string | null>(null);

  const load = (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({ subjectId, difficulty });
    void apiFetch<{ items: PracticeQuestion[]; allTotal: number; subjects: string[] }>(
      `/api/library/questions?${params.toString()}`,
      { signal }
    )
      .then((res) => {
        if (signal?.aborted) return;
        setItems(res.items);
        setSubjects(res.subjects);
        onTotalChange?.(res.allTotal);
      })
      .catch((err) => {
        if (signal?.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to load practice questions.');
      })
      .finally(() => {
        if (!signal?.aborted) setLoading(false);
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [subjectId, difficulty]);

  const answeredCount = items.filter((i) => Boolean(feedback[i.content_id])).length;
  const correctCount = items.filter((i) => feedback[i.content_id]?.correct).length;

  const submitAnswer = async (q: PracticeQuestion) => {
    const idx = selected[q.content_id];
    if (idx === undefined) return;
    setCheckingId(q.content_id);
    try {
      const res = await apiFetch<{ correct: boolean; correctIndex: number; explanation: string }>(
        '/api/library/questions/check',
        {
          method: 'POST',
          body: JSON.stringify({ contentId: q.content_id, selectedIndex: idx }),
        }
      );
      setFeedback((prev) => ({
        ...prev,
        [q.content_id]: {
          selectedIndex: idx,
          correct: res.correct,
          correctIndex: res.correctIndex,
          explanation: res.explanation,
        },
      }));
    } catch {
      showToast('Failed to grade answer.', 'error');
    } finally {
      setCheckingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <FilterBar
        actions={
          <div className="flex items-center gap-3 text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums px-1">
            <span>{items.length} questions</span>
            <span>·</span>
            <span className="text-[var(--lp-success)]">{correctCount}/{answeredCount} right</span>
          </div>
        }
      >
        <div className="w-44">
          <Select
            aria-label="Filter MCQs by subject"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            options={[
              { value: 'All', label: 'All Subjects' },
              ...subjects.map((s) => ({ value: s, label: s })),
            ]}
          />
        </div>
        <div className="w-36">
          <Select
            aria-label="Filter MCQs by difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            options={[
              { value: 'All', label: 'All Levels' },
              { value: 'Easy', label: 'Easy' },
              { value: 'Medium', label: 'Medium' },
              { value: 'Hard', label: 'Hard' },
            ]}
          />
        </div>
      </FilterBar>

      {items.length > 0 && answeredCount > 0 && (
        <ProgressBar
          value={answeredCount}
          max={items.length}
          label={`Session progress (${answeredCount} of ${items.length} submitted)`}
          showValue
        />
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-36" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No MCQs match these filters"
          description="Try switching subject or difficulty to All."
          icon={<HelpCircle className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <div className="space-y-3">
          {items.map((item, qIdx) => {
            const fb = feedback[item.content_id];
            const picked = selected[item.content_id];
            return (
              <div
                key={item.content_id}
                className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
                      Q{qIdx + 1}
                    </span>
                    <Badge tone="neutral">{item.topic}</Badge>
                    <Badge
                      tone={
                        item.difficulty === 'Easy'
                          ? 'success'
                          : item.difficulty === 'Medium'
                          ? 'warning'
                          : 'danger'
                      }
                    >
                      {item.difficulty}
                    </Badge>
                  </div>
                  {fb && (
                    <Badge tone={fb.correct ? 'success' : 'danger'}>
                      {fb.correct ? 'Correct' : 'Incorrect'}
                    </Badge>
                  )}
                </div>

                <p className="text-sm font-medium text-[var(--lp-text)]">{item.question}</p>

                <div className="grid sm:grid-cols-2 gap-2">
                  {item.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isRight = fb && fb.correctIndex === idx;
                    const isWrong = fb && fb.selectedIndex === idx && !fb.correct;
                    return (
                      <button
                        key={`${item.content_id}-${idx}`}
                        type="button"
                        onClick={() => setSelected((prev) => ({ ...prev, [item.content_id]: idx }))}
                        className={`px-3 py-2.5 rounded-[var(--lp-radius-md)] border text-left text-xs font-medium transition-colors ${
                          isRight
                            ? 'border-[var(--lp-success)] bg-[var(--lp-success-subtle)] text-[var(--lp-success)]'
                            : isWrong
                            ? 'border-[var(--lp-danger)] bg-[var(--lp-danger-subtle)] text-[var(--lp-danger)]'
                            : isPicked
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
                    variant={fb ? 'secondary' : 'primary'}
                    size="sm"
                    disabled={picked === undefined || checkingId === item.content_id}
                    loading={checkingId === item.content_id}
                    onClick={() => void submitAnswer(item)}
                  >
                    {fb ? 'Check Again' : 'Submit Answer'}
                  </Button>
                  <span className="text-[11px] text-[var(--lp-text-subtle)]">{item.subject_id}</span>
                </div>

                {fb && (
                  <p className="text-xs text-[var(--lp-text-secondary)] pt-2 border-t border-[var(--lp-divider)] leading-relaxed">
                    <strong className={fb.correct ? 'text-[var(--lp-success)]' : 'text-[var(--lp-danger)]'}>
                      {fb.correct ? 'Correct: ' : 'Explanation: '}
                    </strong>
                    {fb.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
