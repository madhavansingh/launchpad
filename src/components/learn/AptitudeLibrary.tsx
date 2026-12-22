import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import { apiFetch } from '../../lib/api.ts';
import type { AptBankResponse } from './types.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  FilterBar,
  SearchInput,
  SegmentedControl,
  Select,
  Skeleton,
} from '../ui/index.ts';

type PracticeMode = 'study' | 'drill';
type SelfCheckStatus = 'got_it' | 'review';

export function AptitudeLibrary({ onTotalChange }: { onTotalChange?: (total: number) => void }) {
  const [data, setData] = useState<AptBankResponse | null>(null);
  const [allCategories, setAllCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [page, setPage] = useState(1);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [mode, setMode] = useState<PracticeMode>('study');
  const [selfChecks, setSelfChecks] = useState<Record<string, SelfCheckStatus>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 260);
    return () => clearTimeout(t);
  }, [query]);

  const load = (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({
      category,
      difficulty,
      q: debouncedQuery,
      page: String(page),
      limit: '10',
    });
    void apiFetch<AptBankResponse>(`/api/library/aptitude?${params.toString()}`, { signal })
      .then((res) => {
        if (signal?.aborted) return;
        setData(res);
        if (res.categories?.length > 0) {
          setAllCategories((prev) => (prev.length >= res.categories.length ? prev : res.categories));
        }
        if (!debouncedQuery && category === 'All' && difficulty === 'All') {
          onTotalChange?.(res.total);
        }
      })
      .catch((err) => {
        if (signal?.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to load aptitude bank.');
      })
      .finally(() => {
        if (!signal?.aborted) setLoading(false);
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [category, difficulty, debouncedQuery, page]);

  const quickCategories = useMemo(() => {
    const source = allCategories.length > 0 ? allCategories : data?.categories || [];
    return ['All', ...source.slice(0, 8)];
  }, [allCategories, data?.categories]);

  const checkStats = useMemo(() => {
    const vals = Object.values(selfChecks);
    return {
      total: vals.length,
      gotIt: vals.filter((v) => v === 'got_it').length,
      review: vals.filter((v) => v === 'review').length,
    };
  }, [selfChecks]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SegmentedControl
          value={mode}
          onChange={(v) => setMode(v as PracticeMode)}
          ariaLabel="Aptitude practice mode"
          items={[
            { id: 'study', label: 'Study Mode' },
            { id: 'drill', label: 'Drill Self-Check' },
          ]}
        />
        {mode === 'drill' && (
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-[var(--lp-text-subtle)]">
            <span>Session: {checkStats.total} checked</span>
            <span className="text-[var(--lp-success)]">{checkStats.gotIt} got it</span>
            <span className="text-[var(--lp-warning)]">{checkStats.review} review</span>
            {checkStats.total > 0 && (
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<RotateCcw className="w-3 h-3" />}
                onClick={() => setSelfChecks({})}
              >
                Reset
              </Button>
            )}
          </div>
        )}
      </div>

      {quickCategories.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {quickCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-[var(--lp-radius-md)] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-tint)] text-[var(--lp-accent)]'
                    : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:border-[var(--lp-border-strong)]'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            );
          })}
        </div>
      )}

      <FilterBar
        actions={
          data ? (
            <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums px-1">
              {data.total.toLocaleString()} results
            </span>
          ) : null
        }
      >
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search aptitude questions..."
          className="sm:w-64"
        />
        <div className="w-48">
          <Select
            aria-label="Filter aptitude by topic"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            options={[
              { value: 'All', label: 'All Topics' },
              ...(allCategories.length > 0 ? allCategories : data?.categories || []).map((c) => ({
                value: c,
                label: c,
              })),
            ]}
          />
        </div>
        <div className="w-36">
          <Select
            aria-label="Filter aptitude by difficulty"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value);
              setPage(1);
            }}
            options={[
              { value: 'All', label: 'All Levels' },
              { value: 'Easy', label: 'Easy' },
              { value: 'Medium', label: 'Medium' },
              { value: 'Hard', label: 'Hard' },
            ]}
          />
        </div>
      </FilterBar>

      {mode === 'drill' && (
        <p className="text-[11px] text-[var(--lp-text-subtle)]">
          Solve each problem on paper first, reveal the answer, then mark Got it or Review again. Session self-check counts stay in this tab and are not timed exams.
        </p>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No aptitude questions found"
          description="Adjust your topic, difficulty, or search query."
          icon={<Calculator className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <>
          <div className="space-y-3">
            {data.items.map((item) => {
              const revealed = Boolean(openIds[item.content_id]);
              const status = selfChecks[item.content_id];
              return (
                <div
                  key={item.content_id}
                  className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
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
                    {status && (
                      <Badge tone={status === 'got_it' ? 'success' : 'warning'}>
                        {status === 'got_it' ? 'Got it' : 'Needs Review'}
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm text-[var(--lp-text)] leading-relaxed whitespace-pre-wrap">
                    {item.question}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      rightIcon={
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            revealed ? 'rotate-180' : ''
                          }`}
                        />
                      }
                      onClick={() =>
                        setOpenIds((prev) => ({ ...prev, [item.content_id]: !revealed }))
                      }
                    >
                      {revealed ? 'Hide Answer & Solution' : 'Reveal Answer & Solution'}
                    </Button>

                    {mode === 'drill' && revealed && (
                      <>
                        <Button
                          variant={status === 'got_it' ? 'primary' : 'secondary'}
                          size="sm"
                          leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                          onClick={() =>
                            setSelfChecks((prev) => ({ ...prev, [item.content_id]: 'got_it' }))
                          }
                        >
                          Got it
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setSelfChecks((prev) => ({ ...prev, [item.content_id]: 'review' }))
                          }
                        >
                          Review again
                        </Button>
                      </>
                    )}
                  </div>

                  {revealed && (
                    <div className="p-4 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] space-y-1.5 text-xs lp-animate-accordion">
                      {item.answer && (
                        <div className="font-semibold text-[var(--lp-success)]">
                          Answer: {item.answer}
                        </div>
                      )}
                      {item.solution ? (
                        <p className="text-[var(--lp-text-secondary)] leading-relaxed whitespace-pre-wrap">
                          {item.solution}
                        </p>
                      ) : (
                        <p className="text-[var(--lp-text-subtle)]">
                          No detailed step-by-step explanation provided in the source record.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
              Page {data.page} of {data.totalPages}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={page <= 1}
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={page >= data.totalPages}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
