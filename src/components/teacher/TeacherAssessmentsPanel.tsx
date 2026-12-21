import { useEffect, useMemo, useState } from 'react';
import { BarChart3, CheckCircle2, Eye, Plus, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';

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

  const toggleQ = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCreate = async (status: 'DRAFT' | 'PUBLISHED') => {
    if (!title.trim() || selectedIds.length === 0) {
      showToast('Enter a title and select at least one question.', 'error');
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
      showToast(status === 'PUBLISHED' ? 'Examination published.' : 'Examination saved as DRAFT.', 'success');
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
      {/* Live PostgreSQL Dashboard Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          ['Total Exams', stats.total],
          ['Drafts', stats.draft],
          ['Published', stats.published],
          ['Archived', stats.archived],
          ['Total Attempts', stats.attempts],
        ].map(([label, val]) => (
          <div key={String(label)} className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B]">
            <div className="text-[11px] text-[#64748B]">{label}</div>
            <div className="font-display text-xl font-bold mt-1 tabular-nums">{val}</div>
          </div>
        ))}
      </div>

      {/* Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('list')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              mode === 'list' ? 'bg-[#635BFF] text-white border-[#635BFF]' : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#1E293B]'
            }`}
          >
            All Examinations
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('create');
              setStep(1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#635BFF] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Examination
          </button>
        </div>
      </div>

      {/* LIST VIEW */}
      {mode === 'list' && (
        <div className="space-y-3">
          {loading && <div className="text-xs text-[#64748B]">Loading examinations from PostgreSQL...</div>}
          {!loading && tests.length === 0 && (
            <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
              No examinations created yet. Click <strong>Create Examination</strong> to launch the test builder.
            </div>
          )}
          {tests.map((t) => {
            const qCount = t.sections.reduce((a, s) => a + s._count.questions, 0);
            return (
              <div key={t.id} className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-[#635BFF]/10 text-[#635BFF] font-semibold">{t.status}</span>
                    <span className="text-[#64748B]">{qCount} Qs · {t.durationMinutes}m · {t._count.attempts} attempts</span>
                    {!t.resultsPublished && <span className="text-amber-600 font-medium">Results Hidden</span>}
                  </div>
                  <div className="font-display font-bold text-sm">{t.title}</div>
                  {t.description && <div className="text-xs text-[#64748B]">{t.description}</div>}
                </div>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <button type="button" onClick={() => void openResults(t)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]">
                    <BarChart3 className="w-3.5 h-3.5" /> Results
                  </button>
                  {t.status === 'DRAFT' && (
                    <button type="button" onClick={() => void updateStatus(t.id, 'PUBLISHED')} className="px-2.5 py-1.5 rounded-lg bg-[#16A34A] text-white font-medium">
                      Publish
                    </button>
                  )}
                  {t.status === 'PUBLISHED' && (
                    <button type="button" onClick={() => void updateStatus(t.id, 'ARCHIVED')} className="px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B]">
                      Archive
                    </button>
                  )}
                  {!t.resultsPublished && (
                    <button type="button" onClick={() => void publishResults(t.id)} className="px-2.5 py-1.5 rounded-lg bg-[#635BFF] text-white font-medium">
                      Release Results
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 5-STEP EXAMINATION CREATION WIZARD */}
      {mode === 'create' && (
        <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-5">
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              [1, '1. Basic Info'],
              [2, '2. Questions'],
              [3, '3. Config'],
              [4, '4. Assign Batch'],
              [5, '5. Preview & Publish'],
            ].map(([n, label]) => (
              <button
                key={n}
                type="button"
                onClick={() => setStep(n as 1 | 2 | 3 | 4 | 5)}
                className={`px-3 py-1 rounded-md font-semibold ${
                  step === n ? 'bg-[#635BFF] text-white' : 'bg-[#F8FAFC] dark:bg-[#0B0F19] text-[#64748B]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-3 max-w-xl">
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Examination title" className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
              <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
              <textarea rows={3} value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Instructions shown before starting" className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 items-center text-xs">
                <select value={qSubject} onChange={(e) => setQSubject(e.target.value)} className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]">
                  <option value="All">All Subjects</option>
                  {qSubjects.map((s) => (
                    <option key={s} value={s}>{s.replace(/^subj-/, '').toUpperCase()}</option>
                  ))}
                </select>
                <select value={qDiff} onChange={(e) => setQDiff(e.target.value)} className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]">
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <span className="ml-auto font-semibold text-[#635BFF]">Selected: {selectedIds.length} question(s)</span>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
                {bankQuestions.map((q) => {
                  const checked = selectedIds.includes(q.content_id);
                  return (
                    <label
                      key={q.content_id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer ${
                        checked ? 'border-[#635BFF] bg-[#635BFF]/5' : 'border-[#E2E8F0] dark:border-[#1E293B]'
                      }`}
                    >
                      <input type="checkbox" checked={checked} onChange={() => toggleQ(q.content_id)} className="mt-0.5" />
                      <div>
                        <div className="font-medium">{q.question}</div>
                        <div className="text-[11px] text-[#64748B]">{q.subject_id.replace(/^subj-/, '').toUpperCase()} · {q.topic} · {q.difficulty}</div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-2xl text-xs">
              <label className="space-y-1">
                <span className="text-[#64748B]">Duration (minutes)</span>
                <input type="number" min={1} max={360} value={durationMin} onChange={(e) => setDurationMin(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]" />
              </label>
              <label className="space-y-1">
                <span className="text-[#64748B]">Marks per question</span>
                <input type="number" step="0.5" min={0.5} value={marksPerQ} onChange={(e) => setMarksPerQ(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]" />
              </label>
              <label className="space-y-1">
                <span className="text-[#64748B]">Negative marking</span>
                <input type="number" step="0.25" min={0} value={negMarking} onChange={(e) => setNegMarking(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]" />
              </label>
              <label className="space-y-1">
                <span className="text-[#64748B]">Passing marks</span>
                <input type="number" min={0} value={passingMarks} onChange={(e) => setPassingMarks(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]" />
              </label>
              <label className="space-y-1">
                <span className="text-[#64748B]">Max attempts</span>
                <input type="number" min={1} max={10} value={maxAttempts} onChange={(e) => setMaxAttempts(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]" />
              </label>
              <label className="flex items-center gap-2 pt-5">
                <input type="checkbox" checked={resultsPublished} onChange={(e) => setResultsPublished(e.target.checked)} />
                <span>Release results immediately</span>
              </label>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3 max-w-md text-xs">
              <label className="block space-y-1">
                <span className="text-[#64748B]">Target Batch</span>
                <select value={batchId} onChange={(e) => setBatchId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]">
                  <option value="">All Students (College-wide)</option>
                  {batches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} (Sem {b.semester} · {b._count.enrollments} students)
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[#635BFF]">
                  <Eye className="w-3.5 h-3.5" /> Examination Preview
                </div>
                <div className="text-sm font-bold">{title || '(Untitled Examination)'}</div>
                <p className="text-[#64748B]">{instructions}</p>
                <div className="pt-1 font-medium">
                  {selectedIds.length} questions · {maxTotalMarks} total marks · {durationMin} min · -{negMarking} negative · Pass: {passingMarks}
                </div>
              </div>
              <div className="flex gap-2">
                <button type="button" disabled={submitting} onClick={() => void handleCreate('DRAFT')} className="px-4 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] font-semibold">
                  Save as Draft
                </button>
                <button type="button" disabled={submitting} onClick={() => void handleCreate('PUBLISHED')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#16A34A] text-white font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Publish Examination
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] text-xs">
            <button type="button" disabled={step === 1} onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5)} className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] disabled:opacity-40">
              Back
            </button>
            {step < 5 && (
              <button type="button" onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5)} className="px-3 py-1.5 rounded-lg bg-[#635BFF] text-white font-semibold">
                Next Step
              </button>
            )}
          </div>
        </div>
      )}

      {/* RESULTS & PROCTOR EVENTS VIEW */}
      {mode === 'results' && selectedTest && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Results — {selectedTest.title}</h3>
            <button type="button" onClick={() => setMode('list')} className="text-xs text-[#635BFF] hover:underline">
              Back to Examinations
            </button>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#F8FAFC] dark:bg-[#0B0F19] border-b border-[#E2E8F0] dark:border-[#1E293B]">
                <tr>
                  <th className="px-4 py-2.5">Student</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5">Score</th>
                  <th className="px-4 py-2.5">Accuracy</th>
                  <th className="px-4 py-2.5">C / W / U</th>
                  <th className="px-4 py-2.5">Duration</th>
                  <th className="px-4 py-2.5">Proctor Flags</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id} className="border-b last:border-b-0 border-[#E2E8F0] dark:border-[#1E293B]">
                    <td className="px-4 py-2.5 font-medium">{a.user.name}<div className="text-[11px] text-[#64748B] font-normal">{a.user.email}</div></td>
                    <td className="px-4 py-2.5">{a.status}{a.result ? ` (${a.result.passed ? 'PASS' : 'FAIL'})` : ''}</td>
                    <td className="px-4 py-2.5 tabular-nums">{a.result ? `${a.result.score} / ${a.result.maxScore}` : '—'}</td>
                    <td className="px-4 py-2.5 tabular-nums">{a.result ? `${a.result.accuracy}%` : '—'}</td>
                    <td className="px-4 py-2.5 tabular-nums">{a.result ? `${a.result.correctCount} / ${a.result.incorrectCount} / ${a.result.unattemptedCount}` : '—'}</td>
                    <td className="px-4 py-2.5 tabular-nums">{a.result ? `${a.result.durationSec}s` : '—'}</td>
                    <td className="px-4 py-2.5">
                      {a.proctorEvents.length > 0 ? (
                        <span className="inline-flex items-center gap-1 text-amber-600 font-medium">
                          <ShieldAlert className="w-3.5 h-3.5" /> {a.proctorEvents.length}
                        </span>
                      ) : '0'}
                    </td>
                  </tr>
                ))}
                {attempts.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-[#64748B]">No student attempts yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
