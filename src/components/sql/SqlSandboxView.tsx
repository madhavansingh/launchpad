import React, { useEffect, useState } from 'react';
import { CheckCircle2, Database, Play, RotateCcw, Send, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';

interface SqlProblemPub {
  id: string;
  title: string;
  topic: string;
  difficulty: string;
  prompt: string;
  schemaSql?: string;
  seedSql?: string;
  sampleSchemaText?: string;
}

interface SqlResult {
  ok: boolean;
  columns: string[];
  rows: Array<Array<string | number | null>>;
  error?: string;
}

const DEFAULT_QUERY = 'SELECT * FROM students LIMIT 10;';

export function SqlSandboxView() {
  const { showToast } = useApp();
  const [problems, setProblems] = useState<SqlProblemPub[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [activeId, setActiveId] = useState<string>('');
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [result, setResult] = useState<SqlResult | null>(null);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const [verdict, setVerdict] = useState<'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR' | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setLoadingList(true);
    void apiFetch<{ problems: SqlProblemPub[] }>('/api/sql/problems')
      .then((res) => {
        setProblems(res.problems);
        if (res.problems[0]) setActiveId(res.problems[0].id);
      })
      .catch(() => showToast('Unable to load SQL exercises.', 'error'))
      .finally(() => setLoadingList(false));
  }, []);

  const active = problems.find((p) => p.id === activeId) || problems[0];

  const handleRun = async () => {
    if (!active || busy) return;
    setBusy(true);
    setVerdict(null);
    const t0 = performance.now();
    try {
      const res = await apiFetch<SqlResult>(
        '/api/sql/execute',
        { method: 'POST', body: JSON.stringify({ problemId: active.id, query }) },
        15_000
      );
      setElapsedMs(Math.round(performance.now() - t0));
      setResult(res);
    } catch (err) {
      setElapsedMs(Math.round(performance.now() - t0));
      setResult({
        ok: false,
        columns: [],
        rows: [],
        error: err instanceof Error ? err.message : 'SQL execution failed.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async () => {
    if (!active || busy) return;
    setBusy(true);
    const t0 = performance.now();
    try {
      const res = await apiFetch<{
        verdict: 'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR';
        actual: SqlResult;
      }>(
        '/api/sql/submit',
        { method: 'POST', body: JSON.stringify({ problemId: active.id, query }) },
        15_000
      );
      setElapsedMs(Math.round(performance.now() - t0));
      setResult(res.actual);
      setVerdict(res.verdict);
      showToast(
        res.verdict === 'ACCEPTED' ? 'SQL solution ACCEPTED!' : `Verdict: ${res.verdict.replace(/_/g, ' ')}`,
        res.verdict === 'ACCEPTED' ? 'success' : 'error'
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Submission error.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) void handleSubmit();
      else void handleRun();
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">SQL Sandbox</h1>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">
          Practice read-only SELECT, JOIN, GROUP BY, CTE, and Window queries inside an isolated ephemeral WebAssembly SQLite database. Never touches production Supabase.
        </p>
      </div>

      {loadingList ? (
        <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
          Loading SQL exercises...
        </div>
      ) : problems.length === 0 ? (
        <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
          No SQL exercises are available right now.
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Exercise List */}
          <div className="lg:col-span-4 space-y-2">
            {problems.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActiveId(p.id);
                  setResult(null);
                  setVerdict(null);
                  setElapsedMs(null);
                }}
                className={`w-full text-left p-3.5 rounded-xl border text-xs transition-colors ${
                  active?.id === p.id
                    ? 'bg-white dark:bg-[#111827] border-[#635BFF]'
                    : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/60'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-[#635BFF]">{p.topic}</span>
                  <span
                    className={
                      p.difficulty === 'Easy'
                        ? 'text-[#16A34A]'
                        : p.difficulty === 'Medium'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }
                  >
                    {p.difficulty}
                  </span>
                </div>
                <div className="font-display font-bold text-sm mt-1">{p.title}</div>
              </button>
            ))}
          </div>

          {/* Active Exercise & Editor */}
          {active && (
            <div className="lg:col-span-8 space-y-4">
              <div className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                  <Database className="w-3.5 h-3.5" />
                  <span>{active.topic} · Isolated Ephemeral WASM DB</span>
                </div>
                <h2 className="font-display text-lg font-bold">{active.title}</h2>
                <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">{active.prompt}</p>
                <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] font-mono text-[11px] text-[#475569] dark:text-[#CBD5E1] whitespace-pre-wrap">
                  {active.schemaSql || active.sampleSchemaText}
                </div>

                <textarea
                  rows={6}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleEditorKeyDown}
                  spellCheck={false}
                  aria-label="SQL query editor"
                  className="w-full p-3.5 rounded-lg bg-[#0F172A] text-[#E2E8F0] font-mono text-xs leading-relaxed border border-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#635BFF]/40"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleRun()}
                    title="Run Query (Cmd/Ctrl + Enter)"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF] disabled:opacity-60 text-xs font-semibold"
                  >
                    <Play className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>{busy ? 'Running...' : 'Run Query'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleSubmit()}
                    title="Submit & Grade (Cmd/Ctrl + Shift + Enter)"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#635BFF] hover:bg-[#5249F5] disabled:opacity-60 text-white text-xs font-semibold"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit &amp; Grade</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      setQuery(DEFAULT_QUERY);
                      setResult(null);
                      setVerdict(null);
                      setElapsedMs(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B] hover:text-[#111827] dark:hover:text-[#F8FAFC]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>

                  {verdict && (
                    <span
                      className={`ml-auto inline-flex items-center gap-1 text-xs font-bold ${
                        verdict === 'ACCEPTED' ? 'text-[#16A34A]' : 'text-rose-500'
                      }`}
                    >
                      {verdict === 'ACCEPTED' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      {verdict.replace(/_/g, ' ')}
                    </span>
                  )}
                </div>
              </div>

              {result && (
                <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2.5 overflow-x-auto">
                  <div className="flex items-center justify-between text-[11px] text-[#64748B] tabular-nums">
                    <span className={result.error ? 'text-rose-600 font-semibold' : 'text-[#16A34A] font-semibold'}>
                      {result.error ? 'Query Error' : `Success · ${result.rows.length} row${result.rows.length === 1 ? '' : 's'}`}
                    </span>
                    {elapsedMs !== null && <span className="font-mono">{elapsedMs} ms</span>}
                  </div>
                  {result.error ? (
                    <div className="text-xs font-mono text-rose-600 dark:text-rose-400">
                      {result.error}
                    </div>
                  ) : result.columns.length === 0 ? (
                    <div className="text-xs text-[#64748B]">Query executed (0 rows returned).</div>
                  ) : (
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#F8FAFC] dark:bg-[#0B0F19]">
                        <tr>
                          {result.columns.map((c) => (
                            <th
                              key={c}
                              className="px-3 py-2 font-semibold border-b border-[#E2E8F0] dark:border-[#1E293B]"
                            >
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.rows.map((row, ri) => (
                          <tr
                            key={ri}
                            className="border-b last:border-b-0 border-[#E2E8F0] dark:border-[#1E293B]"
                          >
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2 font-mono">
                                {String(cell ?? 'NULL')}
                              </td>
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
      )}
    </div>
  );
}
