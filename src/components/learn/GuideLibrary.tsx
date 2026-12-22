import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import { apiFetch } from '../../lib/api.ts';
import type { GuideItem } from './types.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  FilterBar,
  SearchInput,
  Select,
  SimpleMarkdown,
  Skeleton,
} from '../ui/index.ts';

export function GuideLibrary({ onTotalChange }: { onTotalChange?: (total: number) => void }) {
  const [guides, setGuides] = useState<GuideItem[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [subjectId, setSubjectId] = useState('All');
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 240);
    return () => clearTimeout(t);
  }, [query]);

  const load = (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({ q: debouncedQuery, subjectId, limit: '120' });
    void apiFetch<{ items: GuideItem[]; total: number; allTotal?: number; subjects?: string[] }>(
      `/api/library/guides?${params.toString()}`,
      { signal }
    )
      .then((res) => {
        if (signal?.aborted) return;
        setGuides(res.items);
        if (typeof res.allTotal === 'number') onTotalChange?.(res.allTotal);
        if (res.subjects) setSubjects(res.subjects);
        if (res.items.length > 0 && !res.items.some((i) => i.content_id === activeId)) {
          setActiveId(res.items[0].content_id);
        } else if (res.items.length === 0) {
          setActiveId(null);
        }
      })
      .catch((err) => {
        if (signal?.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to load guides.');
      })
      .finally(() => {
        if (!signal?.aborted) setLoading(false);
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [debouncedQuery, subjectId]);

  const activeIdx = guides.findIndex((g) => g.content_id === activeId);
  const active = activeIdx >= 0 ? guides[activeIdx] : guides[0] || null;
  const prev = activeIdx > 0 ? guides[activeIdx - 1] : null;
  const next = activeIdx >= 0 && activeIdx < guides.length - 1 ? guides[activeIdx + 1] : null;

  return (
    <div className="space-y-4">
      <FilterBar
        actions={
          <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums px-1">
            {guides.length} shown
          </span>
        }
      >
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search guides & notes..."
          className="sm:w-64"
        />
        <div className="w-44">
          <Select
            aria-label="Filter guides by subject"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            options={[
              { value: 'All', label: 'All Subjects' },
              ...subjects.map((s) => ({ value: s, label: s })),
            ]}
          />
        </div>
      </FilterBar>

      {loading ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <Skeleton className="lg:col-span-4 h-72" />
          <Skeleton className="lg:col-span-8 h-72" />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : guides.length === 0 ? (
        <EmptyState
          title="No guides match your search"
          description="Try a different keyword or select All Subjects."
          icon={<FileText className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <aside className="lg:col-span-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] divide-y divide-[var(--lp-divider)] max-h-[70vh] overflow-y-auto">
            {guides.map((g) => {
              const isSelected = active?.content_id === g.content_id;
              return (
                <button
                  key={g.content_id}
                  type="button"
                  onClick={() => setActiveId(g.content_id)}
                  className={`w-full text-left px-3.5 py-3 transition-colors space-y-1 ${
                    isSelected
                      ? 'bg-[var(--lp-accent-subtle)] border-l-2 border-l-[var(--lp-accent)]'
                      : 'hover:bg-[var(--lp-surface-2)]'
                  }`}
                >
                  <div className="text-[10px] font-mono text-[var(--lp-text-subtle)] uppercase">
                    {g.subject_id}
                  </div>
                  <div className="text-xs font-semibold text-[var(--lp-text)] line-clamp-2">
                    {g.title}
                  </div>
                </button>
              );
            })}
          </aside>

          {active && (
            <article className="lg:col-span-8 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 sm:p-6 space-y-4">
              <div className="space-y-2 pb-4 border-b border-[var(--lp-divider)]">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="accent">{active.subject_id}</Badge>
                  <Badge tone="neutral">{active.license}</Badge>
                </div>
                <h2 className="font-display text-xl font-bold text-[var(--lp-text)]">
                  {active.title}
                </h2>
                {active.summary && (
                  <p className="text-xs text-[var(--lp-text-secondary)]">{active.summary}</p>
                )}
              </div>

              <SimpleMarkdown content={active.content} />

              <div className="pt-4 border-t border-[var(--lp-divider)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] text-[var(--lp-text-subtle)] truncate">
                  Source: {active.source_name}
                  {active.attribution ? ` · ${active.attribution}` : ''}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!prev}
                    leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                    onClick={() => prev && setActiveId(prev.content_id)}
                  >
                    Prev
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!next}
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    onClick={() => next && setActiveId(next.content_id)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
