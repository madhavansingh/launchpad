import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Code2, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import type { SolutionDetail, SolutionSummary } from './types.ts';
import {
  Badge,
  Button,
  CodeBlock,
  EmptyState,
  ErrorState,
  FilterBar,
  SearchInput,
  SegmentedControl,
  Select,
  Skeleton,
} from '../ui/index.ts';

const SOL_PROGRAMIZ: Record<string, string> = {
  cpp: 'https://www.programiz.com/cpp-programming/online-compiler/',
  java: 'https://www.programiz.com/java-programming/online-compiler/',
  python: 'https://www.programiz.com/python-programming/online-compiler/',
};

export function SolutionLibrary({
  onTotalChange,
}: {
  onTotalChange?: (total: number) => void;
}) {
  const { showToast } = useApp();
  const [items, setItems] = useState<SolutionSummary[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [multiTotal, setMultiTotal] = useState(410);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [topic, setTopic] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem('launchpad_sol_topic');
      if (saved) {
        window.sessionStorage.removeItem('launchpad_sol_topic');
        return saved;
      }
    } catch {
      // ignore
    }
    return 'All';
  });
  const [lang, setLang] = useState('All');
  const [multiOnly, setMultiOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [detail, setDetail] = useState<SolutionDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [activeLang, setActiveLang] = useState('cpp');

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 260);
    return () => clearTimeout(t);
  }, [query]);

  const loadList = (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({
      q: debouncedQuery,
      topic,
      language: lang,
      multiOnly: String(multiOnly),
      page: String(page),
      limit: '20',
    });
    void apiFetch<{
      allTotal: number;
      multiLanguageTotal: number;
      total: number;
      page: number;
      totalPages: number;
      topics: string[];
      items: SolutionSummary[];
    }>(`/api/library/solutions?${params.toString()}`, { signal })
      .then((res) => {
        if (signal?.aborted) return;
        setItems(res.items);
        setTopics(res.topics);
        setMultiTotal(res.multiLanguageTotal);
        setTotal(res.total);
        setTotalPages(res.totalPages);
        onTotalChange?.(res.allTotal);
        if (res.items.length > 0 && !res.items.some((i) => i.canonicalKey === activeKey)) {
          setActiveKey(res.items[0].canonicalKey);
        } else if (res.items.length === 0) {
          setActiveKey(null);
          setDetail(null);
        }
      })
      .catch((err) => {
        if (signal?.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to load Solution Library.');
      })
      .finally(() => {
        if (!signal?.aborted) setLoading(false);
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    loadList(controller.signal);
    return () => controller.abort();
  }, [debouncedQuery, topic, lang, multiOnly, page]);

  useEffect(() => {
    if (!activeKey) return;
    const controller = new AbortController();
    setDetailLoading(true);
    void apiFetch<SolutionDetail>(
      `/api/library/solutions/${encodeURIComponent(activeKey)}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (controller.signal.aborted) return;
        setDetail(res);
        const langs = Object.keys(res.solutions);
        if (langs.length > 0 && !langs.includes(activeLang)) {
          setActiveLang(langs[0]);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setDetail(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setDetailLoading(false);
      });
    return () => controller.abort();
  }, [activeKey]);

  const availableLangs = detail ? Object.keys(detail.solutions) : [];
  const activeCode = detail?.solutions[activeLang] || '';

  return (
    <div className="space-y-4">
      <div className="px-4 py-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-1)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--lp-text-secondary)]">
        <span>
          Reference-only community solutions with verified source attribution. These are not auto-graded practice problems.
        </span>
        <Badge tone="neutral">{multiTotal.toLocaleString()} multi-language groups</Badge>
      </div>

      <FilterBar
        actions={
          <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums px-1">
            {total.toLocaleString()} entries
          </span>
        }
      >
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search solution title..."
          className="sm:w-56"
        />
        <div className="w-44">
          <Select
            aria-label="Filter solutions by topic"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setPage(1);
            }}
            options={[
              { value: 'All', label: 'All Topics' },
              ...topics.map((t) => ({ value: t, label: t })),
            ]}
          />
        </div>
        <div className="w-44">
          <Select
            aria-label="Filter solutions by language"
            value={lang}
            onChange={(e) => {
              setLang(e.target.value);
              setPage(1);
            }}
            options={[
              { value: 'All', label: 'All Languages' },
              { value: 'cpp', label: 'C++' },
              { value: 'java', label: 'Java' },
              { value: 'python', label: 'Python' },
            ]}
          />
        </div>
        <Button
          variant={multiOnly ? 'accent-outline' : 'secondary'}
          size="sm"
          aria-pressed={multiOnly}
          onClick={() => {
            setMultiOnly((v) => !v);
            setPage(1);
          }}
        >
          Multi-language only
        </Button>
      </FilterBar>

      {loading ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <Skeleton className="lg:col-span-4 h-80" />
          <Skeleton className="lg:col-span-8 h-80" />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => loadList()} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No reference solutions match your filters"
          description="Try broadening your search, topic, or language filter."
          icon={<Code2 className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Solution List + Pagination */}
          <div className="lg:col-span-4 space-y-3">
            <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] divide-y divide-[var(--lp-divider)] max-h-[65vh] overflow-y-auto">
              {items.map((item) => {
                const selected = item.canonicalKey === activeKey;
                return (
                  <button
                    key={item.canonicalKey}
                    type="button"
                    onClick={() => setActiveKey(item.canonicalKey)}
                    className={`w-full text-left px-3.5 py-2.5 transition-colors space-y-1 ${
                      selected
                        ? 'bg-[var(--lp-accent-subtle)] border-l-2 border-l-[var(--lp-accent)]'
                        : 'hover:bg-[var(--lp-surface-2)]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[var(--lp-text)] line-clamp-1">
                      {item.title}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-[var(--lp-text-subtle)]">
                      <span>{item.topic}</span>
                      <span>·</span>
                      <span className="uppercase">{item.languages.join(', ')}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
                Page {page} / {totalPages}
              </span>
              <div className="flex items-center gap-1.5">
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
                  disabled={page >= totalPages}
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>

          {/* Code Viewer Detail Pane */}
          <div className="lg:col-span-8 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-4">
            {detailLoading ? (
              <Skeleton className="h-72" />
            ) : detail ? (
              <>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[var(--lp-divider)]">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="accent">{detail.topic}</Badge>
                      <Badge tone="neutral">Reference Only</Badge>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[var(--lp-text)]">
                      {detail.title}
                    </h2>
                  </div>

                  {SOL_PROGRAMIZ[activeLang] && (
                    <Button
                      variant="secondary"
                      size="sm"
                      rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
                      onClick={async () => {
                        try {
                          await navigator.clipboard?.writeText(activeCode);
                          showToast('Code copied. Paste it into the external compiler.', 'info');
                        } catch {
                          showToast('Opened external compiler.', 'info');
                        }
                        window.open(SOL_PROGRAMIZ[activeLang], '_blank', 'noopener,noreferrer');
                      }}
                    >
                      Run on Programiz
                    </Button>
                  )}
                </div>

                {availableLangs.length > 0 && (
                  <SegmentedControl
                    ariaLabel="Solution programming language"
                    value={activeLang}
                    onChange={setActiveLang}
                    items={availableLangs.map((l) => ({
                      id: l,
                      label: l === 'cpp' ? 'C++' : l === 'java' ? 'Java' : l === 'python' ? 'Python' : l.toUpperCase(),
                    }))}
                  />
                )}

                <CodeBlock
                  title={`${detail.title} · ${activeLang.toUpperCase()}`}
                  language={activeLang}
                  code={activeCode}
                />

                {detail.sources.length > 0 && (
                  <div className="pt-3 border-t border-[var(--lp-divider)] space-y-1.5">
                    <div className="lp-type-eyebrow">Source Attribution</div>
                    <div className="space-y-1 text-[11px] font-mono text-[var(--lp-text-subtle)]">
                      {detail.sources.slice(0, 3).map((src, i) => (
                        <div key={`${src.repo}-${src.filePath}-${i}`} className="truncate">
                          {src.owner}/{src.repo} · {src.filePath} ({src.commitSha.slice(0, 7)})
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="py-12 text-center text-xs text-[var(--lp-text-subtle)]">
                Select a reference solution to inspect its code and source attribution.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
