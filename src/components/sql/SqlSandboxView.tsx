import { useEffect, useState } from 'react';
import { CheckCircle2, Database, Play, Send, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';

interface SqlProblemPub {
  id: string;
  title: string;
  topic: string;
  difficulty: string;
  prompt: string;
  sampleSchemaText: string;
}

interface SqlResult {
  ok: boolean;
  columns: string[];
  rows: Array<Array<string | number | null>>;
  error?: string;
}

export function SqlSandboxView() {
  const { showToast } = useApp();
  const [problems, setProblems] = useState<SqlProblemPub[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [query, setQuery] = useState('SELECT * FROM students;');
  const [result, setResult] = useState<SqlResult | null>(null);
  const [verdict, setVerdict] = useState<'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR' | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void apiFetch<{ problems: SqlProblemPub[] }>('/api/sql/problems')
      .then((res) => {
        setProblems(res.problems);
        if (res.problems[0]) setActiveId(res.problems[0].id);
      })
      .catch(() => showToast('Unable to load SQL exercises.', 'error'));
  }, []);

  const active = problems.find((p) => p.id === activeId) || problems[0];

  const handleRun = async () => {
    if (!active) return;
    setBusy(true);
    setVerdict(null);
    try {
      const res = await apiFetch<SqlResult>('/api/sql/execute', {
        method: 'POST',
        body: JSON.stringify({ problemId: active.id, query }),
      });
      setResult(res);
    } catch (err) {
      setResult({ ok: false, columns: [], rows: [], error: err instanceof Error ? err.message : 'Execution error' });
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async () => {
    if (!active) return;
    setBusy(true);
    try {
      const res = await apiFetch<{ verdict: 'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR'; actual: SqlResult }>(
        '/api/sql/submit',
        { method: 'POST', body: JSON.stringify({ problemId: active.id, query }) }
      );
      setResult(res.actual);
      setVerdict(res.verdict);
      showToast(res.verdict === 'ACCEPTED' ? 'SQL solution ACCEPTED!' : `Verdict: ${res.verdict}`, res.verdict === 'ACCEPTED' ? 'success' : 'error');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Submission error', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">SQL Practice Sandbox</h1>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">
          Execute real SQL queries (JOINs, GROUP BY, CTEs, Window Functions) inside an isolated, ephemeral WebAssembly sandbox—never touching production Supabase.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2">
          {problems.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActiveId(p.id);
                setResult(null);
                setVerdict(null);
              }}
              className={`w-full text-left p-3.5 rounded-xl border text-xs transition-colors ${
                active?.id === p.id
                  ? 'bg-white dark:bg-[#111827] border-[#635BFF]'
                  : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/60'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-[#635BFF] font-semibold">
                <span>{p.topic}</span>
                <span>{p.difficulty}</span>
              </div>
              <div className="font-display font-bold text-sm mt-1">{p.title}</div>
            </button>
          ))}
        </div>

        {active && (
          <div className="lg:col-span-8 space-y-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                <Database className="w-3.5 h-3.5" />
                <span>{active.topic} · Isolated Ephemeral WASM DB</span>
              </div>
              <h2 className="font-display text-lg font-bold">{active.title}</h2>
              <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">{active.prompt}</p>
              <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] font-mono text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                Schema: {active.sampleSchemaText}
              </div>
              <textarea
                rows={6}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                spellCheck={false}
                className="w-full p-3.5 rounded-lg bg-[#0F172A] text-[#E2E8F0] font-mono text-xs leading-relaxed border border-[#1E293B]"
              />
              <div className="flex items-center gap-2">
                <button type="button" disabled={busy} onClick={() => void handleRun()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold">
                  <Play className="w-3.5 h-3.5" /> Run Query
                </button>
                <button type="button" disabled={busy} onClick={() => void handleSubmit()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold">
                  <Send className="w-3.5 h-3.5" /> Submit & Grade
                </button>
                {verdict && (
                  <span className={`ml-auto inline-flex items-center gap-1 text-xs font-bold ${verdict === 'ACCEPTED' ? 'text-[#16A34A]' : 'text-rose-500'}`}>
                    {verdict === 'ACCEPTED' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {verdict}
                  </span>
                )}
              </div>
            </div>

            {result && (
              <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] overflow-x-auto">
                {result.error ? (
                  <div className="text-xs font-mono text-rose-500">{result.error}</div>
                ) : result.columns.length === 0 ? (
                  <div className="text-xs text-[#64748B]">Query executed (0 rows returned).</div>
                ) : (
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#F8FAFC] dark:bg-[#0B0F19]">
                      <tr>
                        {result.columns.map((c) => (
                          <th key={c} className="px-3 py-2 font-semibold border-b border-[#E2E8F0] dark:border-[#1E293B]">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.rows.map((row, ri) => (
                        <tr key={ri} className="border-b last:border-b-0 border-[#E2E8F0] dark:border-[#1E293B]">
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-3 py-2 font-mono">{String(cell ?? 'NULL')}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
