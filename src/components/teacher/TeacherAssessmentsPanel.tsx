import { useEffect, useMemo, useState } from 'react';
import { BarChart3, CheckCircle2, Eye, Plus, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  Button,
  EmptyState,
  Input,
  Select,
  Skeleton,
} from '../ui/index.ts';

interface BatchOption {
  id: string;
  name: string;
  semester: number;
  _count: { enrollments: number };
}

interface TeacherTest {
  id: string;
  title: string;
  description: string;
  batchId: string | null;
  durationMinutes: number;
  passingMarks: number;
  negativeMarking: number;
  maxAttempts: number;
  resultsPublished: boolean;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  createdAt: string;
  sections: Array<{ _count: { questions: number } }>;
  _count: { attempts: number };
}

interface BankQuestion {
  content_id: string;
  subject_id: string;
  topic: string;
  difficulty: string;
  question: string;
}

interface AttemptResultRow {
  id: string;
  status: string;
  startedAt: string;
  submittedAt: string | null;
  user: { name: string; email: string };
  result: {
    score: number;
    maxScore: number;
    accuracy: number;
    correctCount: number;
    incorrectCount: number;
    unattemptedCount: number;
    passed: boolean;
    durationSec: number;
  } | null;
  proctorEvents: Array<{ id: string; eventType: string; createdAt: string }>;
}

export function TeacherAssessmentsPanel({ batches }: { batches: BatchOption[] }) {
  const { showToast } = useApp();
  const [tests, setTests] = useState<TeacherTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<'list' | 'create' | 'results'>('list');

  // Wizard state (Steps 1-5)
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState(
    'Read each question carefully. Answers autosave to the server and your timer is server-authoritative.'
  );
  const [bankQuestions, setBankQuestions] = useState<BankQuestion[]>([]);
  const [qSubject, setQSubject] = useState('All');
  const [qDiff, setQDiff] = useState('All');
  const [qSubjects, setQSubjects] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [marksPerQ, setMarksPerQ] = useState(2);
  const [negMarking, setNegMarking] = useState(0.5);
  const [durationMin, setDurationMin] = useState(30);
  const [passingMarks, setPassingMarks] = useState(2);
  const [maxAttempts, setMaxAttempts] = useState(1);
  const [resultsPublished, setResultsPublished] = useState(true);
  const [batchId, setBatchId] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  // Results state
  const [selectedTest, setSelectedTest] = useState<TeacherTest | null>(null);
  const [attempts, setAttempts] = useState<AttemptResultRow[]>([]);

  const loadTests = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ tests: TeacherTest[] }>('/api/assessments/teacher');
      setTests(res.tests);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load examinations.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTests();
  }, []);

  useEffect(() => {
    if (mode !== 'create') return;
    const params = new URLSearchParams({ subjectId: qSubject, difficulty: qDiff });
    void apiFetch<{ items: BankQuestion[]; subjects: string[] }>(`/api/library/questions?${params.toString()}`)
      .then((res) => {
        setBankQuestions(res.items);
        setQSubjects(res.subjects);
      })
      .catch(() => showToast('Unable to load question bank.', 'error'));
  }, [mode, qSubject, qDiff]);

  const stats = useMemo(() => {
    return {
      total: tests.length,
      draft: tests.filter((t) => t.status === 'DRAFT').length,
      published: tests.filter((t) => t.status === 'PUBLISHED').length,
      archived: tests.filter((t) => t.status === 'ARCHIVED').length,
      attempts: tests.reduce((a, t) => a + t._count.attempts, 0),
    };
  }, [tests]);

  const maxTotalMarks = selectedIds.length * marksPerQ;
  const validationErrors: string[] = [];
  if (title.trim().length < 2) validationErrors.push('Enter an examination title (min 2 characters).');
  if (selectedIds.length === 0) validationErrors.push('Select at least 1 question.');
  if (passingMarks > maxTotalMarks) validationErrors.push('Passing marks exceed total marks.');

  const toggleQ = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCreate = async (status: 'DRAFT' | 'PUBLISHED') => {
    if (validationErrors.length > 0) {
      showToast(validationErrors[0], 'error');
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch('/api/assessments/teacher', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          instructions: instructions.trim(),
          batchId: batchId || null,
          durationMinutes: durationMin,
          passingMarks,
          negativeMarking: negMarking,
          maxAttempts,
          resultsPublished,
          status,
          questionIds: selectedIds,
          marksPerQuestion: marksPerQ,
        }),
      });
      setTitle('');
      setDescription('');
      setSelectedIds([]);
      setStep(1);
      setMode('list');
      await loadTests();
      showToast(
        status === 'PUBLISHED' ? 'Examination published.' : 'Examination saved as DRAFT.',
        'success'
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to create examination.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const openResults = async (test: TeacherTest) => {
    try {
      const res = await apiFetch<{ attempts: AttemptResultRow[] }>(`/api/assessments/teacher/${test.id}/results`);
      setSelectedTest(test);
      setAttempts(res.attempts);
      setMode('results');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load results.', 'error');
    }
  };

  const updateStatus = async (testId: string, status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED') => {
    try {
      await apiFetch(`/api/assessments/teacher/${testId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      await loadTests();
      showToast(`Examination marked ${status}.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Status update failed.', 'error');
    }
  };

  const publishResults = async (testId: string) => {
    try {
      await apiFetch(`/api/assessments/teacher/${testId}/publish-results`, { method: 'POST' });
      await loadTests();
      showToast('Results released to students.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to release results.', 'error');
    }
  };

  return (
    <div className="space-y-5">
      {/* Live PostgreSQL Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          ['Total Exams', stats.total],
          ['Drafts', stats.draft],
          ['Published', stats.published],
          ['Archived', stats.archived],
          ['Total Attempts', stats.attempts],
        ].map(([label, val]) => (
          <div
            key={String(label)}
            className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]"
          >
            <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">{label}</div>
            <div className="font-display text-xl font-semibold mt-1 tabular-nums">{val}</div>
          </div>
        ))}
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={mode === 'list' ? 'secondary' : 'ghost'}
          size="sm"
          onClick={() => setMode('list')}
        >
          All Examinations
        </Button>
        <Button
          variant="primary"
          size="sm"
          leftIcon={<Plus className="w-3.5 h-3.5" />}
          onClick={() => {
            setMode('create');
            setStep(1);
          }}
        >
          Create Examination
        </Button>
      </div>

      {/* LIST VIEW */}
      {mode === 'list' && (
        <div className="space-y-3">
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
            </div>
          ) : tests.length === 0 ? (
            <EmptyState
              title="No examinations created yet"
              description="Click Create Examination to launch the 5-step builder."
            />
          ) : (
            tests.map((t) => {
              const qCount = t.sections.reduce((a, s) => a + s._count.questions, 0);
              return (
                <div
                  key={t.id}
                  className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <Badge
                        tone={
                          t.status === 'PUBLISHED'
                            ? 'success'
                            : t.status === 'DRAFT'
                            ? 'warning'
                            : 'neutral'
                        }
                      >
                        {t.status}
                      </Badge>
                      <span className="font-mono text-[var(--lp-text-subtle)] tabular-nums">
                        {qCount} Qs · {t.durationMinutes}m · {t._count.attempts} attempts
                      </span>
                      {!t.resultsPublished && <Badge tone="warning">Results Hidden</Badge>}
                    </div>
                    <div className="text-sm font-semibold text-[var(--lp-text)]">{t.title}</div>
                    {t.description && (
                      <div className="text-xs text-[var(--lp-text-subtle)]">{t.description}</div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<BarChart3 className="w-3.5 h-3.5" />}
                      onClick={() => void openResults(t)}
                    >
                      Results
                    </Button>
                    {t.status === 'DRAFT' && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => void updateStatus(t.id, 'PUBLISHED')}
                      >
                        Publish
                      </Button>
                    )}
                    {t.status === 'PUBLISHED' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => void updateStatus(t.id, 'ARCHIVED')}
                      >
                        Archive
                      </Button>
                    )}
                    {!t.resultsPublished && (
                      <Button
                        variant="accent-outline"
                        size="sm"
                        onClick={() => void publishResults(t.id)}
                      >
                        Release Results
                      </Button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 5-STEP CREATION WIZARD */}
      {mode === 'create' && (
        <div className="p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                [1, '1. Basic Info'],
                [2, '2. Questions'],
                [3, '3. Config'],
                [4, '4. Assign Batch'],
                [5, '5. Preview & Publish'],
              ] as const
            ).map(([n, label]) => (
              <button
                key={n}
                type="button"
                onClick={() => setStep(n)}
                className={`px-3 py-1.5 rounded-[var(--lp-radius-md)] border text-xs font-medium transition-colors ${
                  step === n
                    ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                    : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4 max-w-xl">
              <Input
                label="Examination Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. DSA Mid-Term Diagnostic"
              />
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                  Student Instructions
                </label>
                <textarea
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 items-center">
                <div className="w-48">
                  <Select
                    aria-label="Filter question bank by subject"
                    value={qSubject}
                    onChange={(e) => setQSubject(e.target.value)}
                    options={[
                      { value: 'All', label: 'All Subjects' },
                      ...qSubjects.map((s) => ({
                        value: s,
                        label: s.replace(/^subj-/, '').toUpperCase(),
                      })),
                    ]}
                  />
                </div>
                <div className="w-36">
                  <Select
                    aria-label="Filter question bank by difficulty"
                    value={qDiff}
                    onChange={(e) => setQDiff(e.target.value)}
                    options={[
                      { value: 'All', label: 'All Levels' },
                      { value: 'Easy', label: 'Easy' },
                      { value: 'Medium', label: 'Medium' },
                      { value: 'Hard', label: 'Hard' },
                    ]}
                  />
                </div>
                <Badge tone="accent" className="ml-auto">
                  Selected: {selectedIds.length}
                </Badge>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                {bankQuestions.map((q) => {
                  const checked = selectedIds.includes(q.content_id);
                  return (
                    <label
                      key={q.content_id}
                      className={`flex items-start gap-3 p-3 rounded-[var(--lp-radius-md)] border text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)]'
                          : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-border-strong)]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleQ(q.content_id)}
                        className="mt-0.5"
                      />
                      <div className="min-w-0">
                        <div className="font-medium text-[var(--lp-text)]">{q.question}</div>
                        <div className="text-[11px] font-mono text-[var(--lp-text-subtle)] mt-0.5">
                          {q.subject_id.replace(/^subj-/, '').toUpperCase()} · {q.topic} · {q.difficulty}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl">
              <Input
                label="Duration (minutes)"
                type="number"
                min={1}
                max={360}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
              />
              <Input
                label="Marks per question"
                type="number"
                step="0.5"
                min={0.5}
                value={marksPerQ}
                onChange={(e) => setMarksPerQ(Number(e.target.value))}
              />
              <Input
                label="Negative marking"
                type="number"
                step="0.25"
                min={0}
                value={negMarking}
                onChange={(e) => setNegMarking(Number(e.target.value))}
              />
              <Input
                label="Passing marks"
                type="number"
                min={0}
                value={passingMarks}
                onChange={(e) => setPassingMarks(Number(e.target.value))}
              />
              <Input
                label="Max attempts"
                type="number"
                min={1}
                max={10}
                value={maxAttempts}
                onChange={(e) => setMaxAttempts(Number(e.target.value))}
              />
              <label className="flex items-center gap-2 pt-6 text-xs text-[var(--lp-text-secondary)]">
                <input
                  type="checkbox"
                  checked={resultsPublished}
                  onChange={(e) => setResultsPublished(e.target.checked)}
                />
                Release results immediately
              </label>
            </div>
          )}

          {step === 4 && (
            <div className="max-w-md space-y-2">
              <Select
                label="Assign Target Batch"
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                options={[
                  { value: '', label: 'All Students (College-wide)' },
                  ...batches.map((b) => ({
                    value: b.id,
                    label: `${b.name} (Sem ${b.semester} · ${b._count.enrollments} students)`,
                  })),
                ]}
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              {validationErrors.length > 0 && (
                <div className="p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-danger)]/40 bg-[var(--lp-danger)]/10 text-xs text-[var(--lp-danger)] space-y-1">
                  {validationErrors.map((err, idx) => (
                    <div key={idx}>{err}</div>
                  ))}
                </div>
              )}
              <div className="p-5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] space-y-2 text-xs">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--lp-accent)]">
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Examination Preview
                </div>
                <div className="text-base font-display font-bold text-[var(--lp-text)]">
                  {title || '(Untitled Examination)'}
                </div>
                <p className="text-[var(--lp-text-secondary)]">{instructions}</p>
                <div className="pt-2 font-mono text-[var(--lp-text)] tabular-nums">
                  {selectedIds.length} questions · {maxTotalMarks} total marks · {durationMin} min ·{' '}
                  {negMarking > 0 ? `-${negMarking} negative` : 'No negative'} · Pass: {passingMarks}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={submitting || validationErrors.length > 0}
                  onClick={() => void handleCreate('DRAFT')}
                >
                  Save as Draft
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  loading={submitting}
                  disabled={validationErrors.length > 0}
                  leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  onClick={() => void handleCreate('PUBLISHED')}
                >
                  Publish Examination
                </Button>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-[var(--lp-divider)]">
            <Button
              variant="secondary"
              size="sm"
              disabled={step === 1}
              onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5)}
            >
              Back
            </Button>
            {step < 5 && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5)}
              >
                Next Step
              </Button>
            )}
          </div>
        </div>
      )}

      {/* RESULTS & PROCTOR EVENTS */}
      {mode === 'results' && selectedTest && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="lp-type-section-title">Results — {selectedTest.title}</h3>
            <Button variant="ghost" size="sm" onClick={() => setMode('list')}>
              Back to Examinations
            </Button>
          </div>
          <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-[var(--lp-surface-2)] border-b border-[var(--lp-border)] text-[var(--lp-text-subtle)] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Score</th>
                    <th className="px-4 py-3">Accuracy</th>
                    <th className="px-4 py-3">C / W / U</th>
                    <th className="px-4 py-3">Duration</th>
                    <th className="px-4 py-3 text-right">Proctor Flags</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lp-divider)]">
                  {attempts.map((a) => (
                    <tr key={a.id} className="hover:bg-[var(--lp-surface-2)]/50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-[var(--lp-text)]">{a.user.name}</div>
                        <div className="text-[11px] text-[var(--lp-text-subtle)]">{a.user.email}</div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={a.result ? (a.result.passed ? 'success' : 'warning') : 'neutral'}>
                          {a.status}
                          {a.result ? ` · ${a.result.passed ? 'PASS' : 'FAIL'}` : ''}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums">
                        {a.result ? `${a.result.score} / ${a.result.maxScore}` : '—'}
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums">
                        {a.result ? `${a.result.accuracy}%` : '—'}
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums">
                        {a.result
                          ? `${a.result.correctCount} / ${a.result.incorrectCount} / ${a.result.unattemptedCount}`
                          : '—'}
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums">
                        {a.result ? `${a.result.durationSec}s` : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {a.proctorEvents.length > 0 ? (
                          <Badge tone="warning">
                            <ShieldAlert className="w-3 h-3" />
                            {a.proctorEvents.length}
                          </Badge>
                        ) : (
                          <span className="font-mono text-[var(--lp-text-subtle)]">0</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {attempts.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-[var(--lp-text-subtle)]">
                        No student attempts recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
