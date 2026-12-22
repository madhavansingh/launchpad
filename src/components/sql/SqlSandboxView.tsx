import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Database,
  Lightbulb,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Table2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  Button,
  CodeBlock,
  CodeEditor,
  CollapsibleSection,
  EmptyState,
  ErrorState,
  PageContainer,
  PageHeader,
  SearchInput,
  SegmentedControl,
  Select,
  Skeleton,
} from '../ui/index.ts';

interface SqlSampleTable {
  name: string;
  columns: string[];
  rows: Array<Array<string | number | null>>;
}

interface SqlProblemPub {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prompt: string;
  schemaSql?: string;
  sampleSchemaText?: string;
  starterQuery?: string;
  hint?: string;
  sampleTables?: SqlSampleTable[];
}

interface SqlResult {
  ok: boolean;
  columns: string[];
  rows: Array<Array<string | number | null>>;
  error?: string;
  truncated?: boolean;
}

type SqlVerdict = 'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR' | null;

function difficultyTone(d: string): 'success' | 'warning' | 'danger' {
  if (d === 'Easy') return 'success';
  if (d === 'Medium') return 'warning';
  return 'danger';
}

export function SqlSandboxView() {
  const { showToast } = useApp();
  const [problems, setProblems] = useState<SqlProblemPub[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [activeId, setActiveId] = useState<string>('');
  const [mobilePane, setMobilePane] = useState<'list' | 'workspace'>('list');

  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const [queries, setQueries] = useState<Record<string, string>>({});
  const [solvedIds, setSolvedIds] = useState<Record<string, boolean>>({});

  const [result, setResult] = useState<SqlResult | null>(null);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const [verdict, setVerdict] = useState<SqlVerdict>(null);
  const [busyMode, setBusyMode] = useState<'run' | 'submit' | null>(null);
  const [hintOpen, setHintOpen] = useState(false);

  const activeReqRef = useRef(0);

  const loadProblems = () => {
    setLoadingList(true);
    setListError(null);
    void apiFetch<{ problems: SqlProblemPub[] }>('/api/sql/problems')
      .then((res) => {
        setProblems(res.problems);
        const initialQueries: Record<string, string> = {};
        for (const p of res.problems) {
          initialQueries[p.id] = p.starterQuery || 'SELECT 1;';
        }
        setQueries((prev) => ({ ...initialQueries, ...prev }));
        if (res.problems[0]) {
          let handoff: string | null = null;
          try {
            handoff = window.sessionStorage.getItem('launchpad_sql_problem');
            if (handoff) window.sessionStorage.removeItem('launchpad_sql_problem');
          } catch {
            // ignore
          }
          const matched = handoff ? res.problems.find((p) => p.id === handoff) : null;
          setActiveId((prev) => matched?.id || prev || res.problems[0].id);
          if (matched) setMobilePane('workspace');
        }
      })
      .catch((err) => {
        setListError(err instanceof Error ? err.message : 'Unable to load SQL exercises.');
      })
      .finally(() => setLoadingList(false));
  };

  useEffect(() => {
    loadProblems();
  }, []);

  const topics = useMemo(
    () => ['All', ...Array.from(new Set(problems.map((p) => p.topic)))],
    [problems]
  );

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      if (topicFilter !== 'All' && p.topic !== topicFilter) return false;
      if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.topic.toLowerCase().includes(q) &&
          !p.prompt.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [difficultyFilter, problems, search, topicFilter]);

  const active = problems.find((p) => p.id === activeId) || problems[0];
  const currentQuery = active ? queries[active.id] ?? active.starterQuery ?? '' : '';

  const selectExercise = (p: SqlProblemPub) => {
    activeReqRef.current += 1;
    setBusyMode(null);
    setActiveId(p.id);
    setResult(null);
    setVerdict(null);
    setElapsedMs(null);
    setHintOpen(false);
    setMobilePane('workspace');
  };

  const handleRun = async () => {
    if (!active || busyMode) return;
    const reqId = ++activeReqRef.current;
    setBusyMode('run');
    setVerdict(null);
    const t0 = performance.now();
    try {
      const res = await apiFetch<SqlResult>(
        '/api/sql/execute',
        { method: 'POST', body: JSON.stringify({ problemId: active.id, query: currentQuery }) },
        15_000
      );
      if (reqId !== activeReqRef.current) return;
      setElapsedMs(Math.round(performance.now() - t0));
      setResult(res);
    } catch (err) {
      if (reqId !== activeReqRef.current) return;
      setElapsedMs(Math.round(performance.now() - t0));
      setResult({
        ok: false,
        columns: [],
        rows: [],
        error: err instanceof Error ? err.message : 'SQL execution failed.',
      });
    } finally {
      if (reqId === activeReqRef.current) setBusyMode(null);
    }
  };

  const handleSubmit = async () => {
    if (!active || busyMode) return;
    const reqId = ++activeReqRef.current;
    setBusyMode('submit');
    const t0 = performance.now();
    try {
      const res = await apiFetch<{
        verdict: 'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR';
        actual: SqlResult;
      }>(
        '/api/sql/submit',
        { method: 'POST', body: JSON.stringify({ problemId: active.id, query: currentQuery }) },
        15_000
      );
      if (reqId !== activeReqRef.current) return;
      setElapsedMs(Math.round(performance.now() - t0));
      setResult(res.actual);
      setVerdict(res.verdict);
      if (res.verdict === 'ACCEPTED') {
        setSolvedIds((prev) => ({ ...prev, [active.id]: true }));
        showToast('SQL query ACCEPTED!', 'success');
      } else {
        showToast(`Verdict: ${res.verdict.replace(/_/g, ' ')}`, 'error');
      }
    } catch (err) {
      if (reqId !== activeReqRef.current) return;
      setElapsedMs(Math.round(performance.now() - t0));
      setResult({
        ok: false,
        columns: [],
        rows: [],
        error: err instanceof Error ? err.message : 'SQL submission error.',
      });
      setVerdict('RUNTIME_ERROR');
      showToast(err instanceof Error ? err.message : 'Submission error.', 'error');
    } finally {
      if (reqId === activeReqRef.current) setBusyMode(null);
    }
  };

  const handleCopyQuery = async () => {
    try {
      await navigator.clipboard?.writeText(currentQuery);
      showToast('Query copied to clipboard.', 'success');
    } catch {
      showToast('Clipboard unavailable. Select and copy manually.', 'error');
    }
  };

  const handleReset = () => {
    if (!active) return;
    setQueries((prev) => ({ ...prev, [active.id]: active.starterQuery || 'SELECT 1;' }));
    setResult(null);
    setVerdict(null);
    setElapsedMs(null);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) void handleSubmit();
      else void handleRun();
    }
  };

  const renderExerciseList = () => (
    <div className="space-y-3">
      <SearchInput
        value={search}
        onValueChange={setSearch}
        placeholder="Search SQL exercises..."
      />
      <div className="grid grid-cols-2 gap-2">
        <Select
          aria-label="Filter SQL by topic"
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          options={topics.map((t) => ({ value: t, label: t === 'All' ? 'All Topics' : t }))}
        />
        <Select
          aria-label="Filter SQL by difficulty"
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          options={[
            { value: 'All', label: 'All Levels' },
            { value: 'Easy', label: 'Easy' },
            { value: 'Medium', label: 'Medium' },
            { value: 'Hard', label: 'Hard' },
          ]}
        />
      </div>

      <div className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums px-0.5">
        {filtered.length} of {problems.length} exercises
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching exercises"
          description="Clear search or filter options."
          icon={<Database className="w-4 h-4" aria-hidden="true" />}
        />
      ) : (
        <div className="space-y-2">
          {filtered.map((p) => {
            const isSelected = active?.id === p.id;
            const isSolved = Boolean(solvedIds[p.id]);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectExercise(p)}
                className={`w-full text-left p-3.5 rounded-[var(--lp-radius-lg)] border transition-colors ${
                  isSelected
                    ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-tint)]'
                    : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[var(--lp-accent)] truncate">
                    {p.topic}
                  </span>
                  <Badge tone={difficultyTone(p.difficulty)}>{p.difficulty}</Badge>
                </div>
                <div className="flex items-start justify-between gap-2 mt-1.5">
                  <span className="text-sm font-semibold text-[var(--lp-text)] leading-snug">
                    {p.title}
                  </span>
                  {isSolved && (
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--lp-success)] shrink-0 mt-0.5"
                      aria-label="Accepted this session"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderWorkspace = () => {
    if (!active) return null;

    const statusBadge = busyMode ? (
      <Badge tone="accent">{busyMode === 'submit' ? 'Grading...' : 'Running...'}</Badge>
    ) : verdict === 'ACCEPTED' ? (
      <Badge tone="success">
        <CheckCircle2 className="w-3 h-3" /> Accepted
      </Badge>
    ) : verdict === 'WRONG_ANSWER' ? (
      <Badge tone="warning">
        <XCircle className="w-3 h-3" /> Wrong Answer
      </Badge>
    ) : result && !result.ok ? (
      <Badge tone="danger">
        <XCircle className="w-3 h-3" /> Error
      </Badge>
    ) : result && result.rows.length === 0 ? (
      <Badge tone="neutral">Empty Result</Badge>
    ) : result ? (
      <Badge tone="success">Completed</Badge>
    ) : null;

    return (
      <div className="space-y-4 min-w-0">
        {/* Prompt & Schema Card */}
        <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{active.topic}</Badge>
              <Badge tone={difficultyTone(active.difficulty)}>{active.difficulty}</Badge>
            </div>
            <Badge tone="neutral">
              <ShieldCheck className="w-3 h-3 text-[var(--lp-success)]" aria-hidden="true" />
              Isolated SQL.js WASM
            </Badge>
          </div>

          <div className="space-y-1.5">
            <h2 className="lp-type-section-title">{active.title}</h2>
            <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
              {active.prompt}
            </p>
          </div>

          <CollapsibleSection
            title={<span className="text-xs font-semibold text-[var(--lp-text)]">Schema &amp; Sample Data</span>}
            defaultOpen
            meta={
              active.sampleTables && active.sampleTables.length > 0 ? (
                <Badge tone="neutral">
                  {active.sampleTables.length} table{active.sampleTables.length === 1 ? '' : 's'}
                </Badge>
              ) : undefined
            }
          >
            <div className="space-y-3 pt-1">
              <CodeBlock
                code={active.schemaSql || active.sampleSchemaText || ''}
                language="SQL Schema"
              />
              {active.sampleTables && active.sampleTables.length > 0 && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {active.sampleTables.map((tbl) => (
                    <div
                      key={tbl.name}
                      className="rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] overflow-hidden"
                    >
                      <div className="px-3 py-1.5 border-b border-[var(--lp-divider)] flex items-center gap-1.5 text-[11px] font-mono text-[var(--lp-text)]">
                        <Table2 className="w-3 h-3 text-[var(--lp-accent)]" aria-hidden="true" />
                        <span>{tbl.name}</span>
                        <span className="ml-auto text-[var(--lp-text-muted)] tabular-nums">
                          {tbl.rows.length} rows
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-[11px] font-mono border-collapse">
                          <thead>
                            <tr className="border-b border-[var(--lp-divider)] text-[var(--lp-text-subtle)]">
                              {tbl.columns.map((c) => (
                                <th key={c} className="px-2.5 py-1.5 font-semibold whitespace-nowrap">
                                  {c}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--lp-divider)] text-[var(--lp-text-secondary)]">
                            {tbl.rows.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className="px-2.5 py-1 whitespace-nowrap">
                                    {cell === null ? 'NULL' : String(cell)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CollapsibleSection>

          {active.hint && (
            <div className="pt-1">
              <button
                type="button"
                aria-expanded={hintOpen}
                onClick={() => setHintOpen((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lp-text-subtle)] hover:text-[var(--lp-accent)] transition-colors"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[var(--lp-accent)]" aria-hidden="true" />
                <span>{hintOpen ? 'Hide Hint' : 'Reveal Hint'}</span>
              </button>
              {hintOpen && (
                <div className="mt-2 p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text-secondary)] leading-relaxed lp-animate-accordion">
                  {active.hint}
                </div>
              )}
            </div>
          )}
        </div>

        {/* SQL Editor Card */}
        <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
          <div className="px-3.5 py-2.5 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)] flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-[var(--lp-text-subtle)]">
              Read-only SELECT / WITH · Max 100 rows / 64 KB
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Copy className="w-3.5 h-3.5" />}
                onClick={() => void handleCopyQuery()}
              >
                Copy
              </Button>
              <Button
                variant="ghost"
                size="sm"
                disabled={Boolean(busyMode)}
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>
          </div>

          <CodeEditor
            value={currentQuery}
            onChange={(next) => setQueries((prev) => ({ ...prev, [active.id]: next }))}
            onKeyDown={handleEditorKeyDown}
            language="SQL"
            ariaLabel="SQL query editor"
            minHeight={180}
            className="border-0 rounded-none"
            statusRight="⌘/Ctrl+Enter Run · ⌘/Ctrl+Shift+Enter Submit"
          />

          <div className="px-3.5 py-2.5 border-t border-[var(--lp-divider)] bg-[var(--lp-surface-2)] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                loading={busyMode === 'run'}
                disabled={Boolean(busyMode)}
                leftIcon={busyMode !== 'run' ? <Play className="w-3.5 h-3.5 text-[var(--lp-success)]" /> : undefined}
                onClick={() => void handleRun()}
              >
                Run Query
              </Button>
              <Button
                variant="primary"
                size="sm"
                loading={busyMode === 'submit'}
                disabled={Boolean(busyMode)}
                leftIcon={busyMode !== 'submit' ? <Send className="w-3.5 h-3.5" /> : undefined}
                onClick={() => void handleSubmit()}
              >
                Submit &amp; Grade
              </Button>
            </div>
            <div className="flex items-center gap-2">
              {statusBadge}
              {elapsedMs !== null && (
                <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                  {elapsedMs} ms
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Results Panel */}
        {result && (
          <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="font-semibold text-[var(--lp-text)]">Output</span>
                {result.ok && (
                  <span className="text-[var(--lp-text-subtle)] tabular-nums">
                    {result.rows.length} row{result.rows.length === 1 ? '' : 's'}
                  </span>
                )}
              </div>
              {result.truncated && (
                <Badge tone="warning">
                  <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                  Truncated (limit reached)
                </Badge>
              )}
            </div>

            {!result.ok || result.error ? (
              <div
                role="alert"
                className="p-4 text-xs font-mono text-[var(--lp-danger)] bg-[var(--lp-danger)]/5 whitespace-pre-wrap"
              >
                {result.error || 'SQL execution failed.'}
              </div>
            ) : result.columns.length === 0 || result.rows.length === 0 ? (
              <div className="p-5 text-xs text-[var(--lp-text-subtle)]">
                Query executed cleanly and returned 0 rows.
              </div>
            ) : (
              <div className="max-h-72 overflow-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="sticky top-0 bg-[var(--lp-surface-2)] border-b border-[var(--lp-border)]">
                    <tr>
                      {result.columns.map((c) => (
                        <th
                          key={c}
                          className="px-3.5 py-2 font-mono font-semibold text-[var(--lp-text)] whitespace-nowrap"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--lp-divider)]">
                    {result.rows.map((row, ri) => (
                      <tr key={ri} className="hover:bg-[var(--lp-surface-2)]/50">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-3.5 py-2 font-mono whitespace-nowrap ${
                              cell === null ? 'text-[var(--lp-text-muted)] italic' : 'text-[var(--lp-text-secondary)]'
                            }`}
                          >
                            {cell === null ? 'NULL' : String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {verdict === 'WRONG_ANSWER' && (
              <div className="px-4 py-2.5 border-t border-[var(--lp-divider)] bg-[var(--lp-warning)]/5 text-xs text-[var(--lp-warning)]">
                Result rows or column order did not match the expected output. Check your WHERE filter, grouping, column projection, and ORDER BY clause.
              </div>
            )}
            {verdict === 'ACCEPTED' && (
              <div className="px-4 py-2.5 border-t border-[var(--lp-divider)] bg-[var(--lp-success)]/5 text-xs text-[var(--lp-success)]">
                Exact output match verified inside the isolated WebAssembly SQLite sandbox.
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <PageContainer width="full">
      <PageHeader
        eyebrow="SQL Sandbox"
        title="Write and grade SQL safely."
        description="Practice read-only SELECT, JOIN, GROUP BY, CTE, and Window queries against ephemeral WebAssembly SQLite databases. Zero production Supabase access."
        actions={
          <Badge tone="success">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Read-only Ephemeral WASM
          </Badge>
        }
      />

      {loadingList ? (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2.5">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
          <div className="lg:col-span-8 space-y-4">
            <Skeleton className="h-56" />
            <Skeleton className="h-64" />
          </div>
        </div>
      ) : listError ? (
        <ErrorState message={listError} onRetry={loadProblems} />
      ) : problems.length === 0 ? (
        <EmptyState
          title="No SQL exercises available"
          description="Check back shortly or retry loading the sandbox catalogue."
          icon={<Database className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <>
          <div className="lg:hidden">
            <SegmentedControl
              value={mobilePane}
              onChange={(v) => setMobilePane(v as 'list' | 'workspace')}
              ariaLabel="SQL sandbox pane"
              items={[
                { id: 'list', label: `Exercises (${problems.length})` },
                { id: 'workspace', label: 'Workspace' },
              ]}
              className="w-full"
            />
          </div>

          <div className="lg:hidden">
            {mobilePane === 'list' ? renderExerciseList() : renderWorkspace()}
          </div>

          <div className="hidden lg:grid lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-4 min-w-0">{renderExerciseList()}</div>
            <div className="lg:col-span-8 min-w-0">{renderWorkspace()}</div>
          </div>
        </>
      )}
    </PageContainer>
  );
}
