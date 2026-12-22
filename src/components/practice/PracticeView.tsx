import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  Clock,
  Code2,
  Database,
  Flame,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import type { Difficulty } from '../../types/launchpad.ts';
import {
  Badge,
  Button,
  EmptyState,
  FilterBar,
  PageContainer,
  PageHeader,
  SearchInput,
  SectionHeader,
  Select,
  Tabs,
} from '../ui/index.ts';

type PracticeTab = 'all' | 'attempted' | 'bookmarked';
type StatusFilter = 'All' | 'Solved' | 'Unsolved';
type SortOption = 'default' | 'title_asc' | 'diff_asc' | 'diff_desc' | 'unsolved_first';

const PAGE_SIZE = 10;
const DIFFICULTY_RANK: Record<Difficulty, number> = { Easy: 1, Medium: 2, Hard: 3 };

function openLearnMode(
  mode: 'aptitude' | 'solutions' | 'courses',
  navigate: ReturnType<typeof useApp>['navigate']
) {
  try {
    window.sessionStorage.setItem('launchpad_learn_mode', mode);
    window.sessionStorage.removeItem('launchpad_learn_course');
    window.sessionStorage.removeItem('launchpad_learn_lesson');
  } catch {
    // ignore storage failures
  }
  navigate('learn');
}

function difficultyTone(d: Difficulty): 'success' | 'warning' | 'danger' {
  if (d === 'Easy') return 'success';
  if (d === 'Medium') return 'warning';
  return 'danger';
}

export function PracticeView() {
  const {
    problems,
    dailyChallenge,
    userProgress,
    userBookmarks,
    navigate,
    toggleProblemSolved,
    toggleBookmark,
    showToast,
  } = useApp();

  const [tab, setTab] = useState<PracticeTab>('all');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [page, setPage] = useState(1);

  const [sandboxConfigured, setSandboxConfigured] = useState<boolean>(false);
  const [overviewCounts, setOverviewCounts] = useState<{
    aptitude: number;
    solutions: number;
  }>({ aptitude: 1717, solutions: 2478 });

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 200);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    void apiFetch<{ sandboxConfigured: boolean }>('/api/execution/languages')
      .then((res) => setSandboxConfigured(Boolean(res.sandboxConfigured)))
      .catch(() => setSandboxConfigured(false));

    void apiFetch<{ aptitudeCount: number; solutionsCount: number }>('/api/public/overview')
      .then((ov) =>
        setOverviewCounts({
          aptitude: ov.aptitudeCount,
          solutions: ov.solutionsCount,
        })
      )
      .catch(() => {
        // non-blocking metadata enrichment
      });
  }, []);

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    for (const p of problems) {
      for (const t of p.topicTags) set.add(t);
    }
    return ['All', ...Array.from(set).sort()];
  }, [problems]);

  const solvedCount = useMemo(
    () => problems.filter((p) => Boolean(userProgress[p.id]?.solved)).length,
    [problems, userProgress]
  );
  const unsolvedCount = Math.max(0, problems.length - solvedCount);
  const attemptedCount = useMemo(
    () => problems.filter((p) => Boolean(userProgress[p.id])).length,
    [problems, userProgress]
  );

  const dailyProblem = useMemo(
    () => problems.find((p) => p.id === dailyChallenge?.problemId) || problems[0],
    [dailyChallenge, problems]
  );

  const filteredAndSorted = useMemo(() => {
    const list = problems.filter((p) => {
      const isSolved = Boolean(userProgress[p.id]?.solved);
      if (tab === 'attempted' && !userProgress[p.id]) return false;
      if (tab === 'bookmarked' && !userBookmarks.includes(p.id)) return false;
      if (topicFilter !== 'All' && !p.topicTags.includes(topicFilter)) return false;
      if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
      if (statusFilter === 'Solved' && !isSolved) return false;
      if (statusFilter === 'Unsolved' && isSolved) return false;
      if (debouncedQuery.trim()) {
        const q = debouncedQuery.trim().toLowerCase();
        const hit =
          p.title.toLowerCase().includes(q) ||
          p.topicTags.some((t) => t.toLowerCase().includes(q)) ||
          p.slug.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'title_asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'diff_asc':
        sorted.sort(
          (a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] || a.title.localeCompare(b.title)
        );
        break;
      case 'diff_desc':
        sorted.sort(
          (a, b) => DIFFICULTY_RANK[b.difficulty] - DIFFICULTY_RANK[a.difficulty] || a.title.localeCompare(b.title)
        );
        break;
      case 'unsolved_first':
        sorted.sort((a, b) => {
          const sa = userProgress[a.id]?.solved ? 1 : 0;
          const sb = userProgress[b.id]?.solved ? 1 : 0;
          return sa - sb || DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
        });
        break;
      default:
        break;
    }
    return sorted;
  }, [
    debouncedQuery,
    difficultyFilter,
    problems,
    sortBy,
    statusFilter,
    tab,
    topicFilter,
    userBookmarks,
    userProgress,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredAndSorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const hasFilters =
    tab !== 'all' ||
    topicFilter !== 'All' ||
    difficultyFilter !== 'All' ||
    statusFilter !== 'All' ||
    sortBy !== 'default' ||
    query.trim() !== '';

  const resetFilters = () => {
    setTab('all');
    setTopicFilter('All');
    setDifficultyFilter('All');
    setStatusFilter('All');
    setSortBy('default');
    setQuery('');
    setDebouncedQuery('');
    setPage(1);
    showToast('Filters reset.', 'info');
  };

  const handleRandomPick = () => {
    const pool = filteredAndSorted.length > 0 ? filteredAndSorted : problems;
    if (pool.length === 0) return;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    navigate('problem', { problemSlug: picked.slug });
  };

  const discoveryItems = [
    {
      id: 'dsa',
      label: 'DSA Problems',
      meta: `${problems.length} complete`,
      icon: Code2,
      active: tab === 'all' && !hasFilters,
      onClick: () => {
        setTab('all');
        setPage(1);
        document.getElementById('lp-practice-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    },
    {
      id: 'sql',
      label: 'SQL Sandbox',
      meta: '6 WASM exercises',
      icon: Database,
      active: false,
      onClick: () => navigate('sql'),
    },
    {
      id: 'aptitude',
      label: 'Aptitude Bank',
      meta: `${overviewCounts.aptitude.toLocaleString()} Q&As`,
      icon: Calculator,
      active: false,
      onClick: () => openLearnMode('aptitude', navigate),
    },
    {
      id: 'saved',
      label: 'Saved Problems',
      meta: `${userBookmarks.length} bookmarked`,
      icon: Bookmark,
      active: tab === 'bookmarked',
      onClick: () => {
        setTab('bookmarked');
        setPage(1);
      },
    },
    {
      id: 'recent',
      label: 'Recent Practice',
      meta: `${attemptedCount} tracked`,
      icon: Clock,
      active: tab === 'attempted',
      onClick: () => {
        setTab('attempted');
        setPage(1);
      },
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Practice Arena"
        title="Practice with purpose."
        description={`${problems.length} complete coding problems with statements, examples, constraints, hints, and editorials. Run C++, Java, or Python externally via Programiz, or grade SQL directly in the isolated WASM sandbox.`}
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Shuffle className="w-3.5 h-3.5" />}
            onClick={handleRandomPick}
          >
            Random Problem
          </Button>
        }
      />

      {/* Practice Areas Discovery Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {discoveryItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`group text-left p-3.5 rounded-[var(--lp-radius-lg)] border transition-colors ${
                item.active
                  ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-tint)]'
                  : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <Icon
                  className={`w-4 h-4 ${
                    item.active ? 'text-[var(--lp-accent)]' : 'text-[var(--lp-text-secondary)]'
                  }`}
                  aria-hidden="true"
                />
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--lp-text-muted)] group-hover:text-[var(--lp-text)] transition-colors" />
              </div>
              <div className="text-sm font-semibold text-[var(--lp-text)] leading-tight">
                {item.label}
              </div>
              <div className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums mt-0.5">
                {item.meta}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Stats Strip + Separate Reference Solution Library Note */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
          <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Complete Problems</div>
          <div className="text-2xl font-display font-semibold tabular-nums mt-1">
            {problems.length}
          </div>
          <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5">Full statement + editorial</div>
        </div>
        <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
          <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">
            {sandboxConfigured ? 'Solved' : 'Solved (Manual)'}
          </div>
          <div className="text-2xl font-display font-semibold text-[var(--lp-success)] tabular-nums mt-1">
            {solvedCount}
          </div>
          <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5">
            {sandboxConfigured ? 'Auto-verified & tracked' : 'Self-tracked progress'}
          </div>
        </div>
        <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
          <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Unsolved</div>
          <div className="text-2xl font-display font-semibold tabular-nums mt-1">
            {unsolvedCount}
          </div>
          <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5">Ready in Problem Studio</div>
        </div>
        <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
          <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Bookmarked</div>
          <div className="text-2xl font-display font-semibold text-[var(--lp-accent)] tabular-nums mt-1">
            {userBookmarks.length}
          </div>
          <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5">Saved for revision</div>
        </div>
      </div>

      {/* Daily Challenge + Reference Solution Library Separation Callout */}
      <div className="grid lg:grid-cols-12 gap-4">
        {dailyProblem && (
          <div className="lg:col-span-7 p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--lp-accent)]">
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Daily Challenge · {dailyChallenge?.date}</span>
              </div>
              <h2 className="lp-type-section-title truncate">{dailyProblem.title}</h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lp-text-subtle)]">
                <Badge tone={difficultyTone(dailyProblem.difficulty)}>{dailyProblem.difficulty}</Badge>
                <span>{dailyProblem.topicTags.join(' · ')}</span>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={() => navigate('problem', { problemSlug: dailyProblem.slug })}
              className="shrink-0 self-start sm:self-center"
            >
              Open Studio
            </Button>
          </div>
        )}

        <div
          className={`${
            dailyProblem ? 'lg:col-span-5' : 'lg:col-span-12'
          } p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] flex flex-col justify-between gap-3`}
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--lp-text-subtle)]">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Separate Archive</span>
            </div>
            <div className="text-sm font-semibold text-[var(--lp-text)]">
              Reference Solution Library ({overviewCounts.solutions.toLocaleString()})
            </div>
            <p className="text-xs text-[var(--lp-text-subtle)] leading-relaxed">
              Browse code-only reference implementations separately in Learning Library — not counted among the {problems.length} complete problem statements below.
            </p>
          </div>
          <div>
            <Button
              variant="ghost"
              size="sm"
              rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              onClick={() => openLearnMode('solutions', navigate)}
              className="-ml-2 text-[var(--lp-accent)] hover:text-[var(--lp-accent-hover)]"
            >
              Browse Solution Library
            </Button>
          </div>
        </div>
      </div>

      {/* Problem Bank Table */}
      <section id="lp-practice-table" className="space-y-4 scroll-mt-20">
        <SectionHeader
          title="Complete DSA Problems"
          description={
            sandboxConfigured
              ? 'Open any problem to write code and submit against test cases.'
              : 'Open any problem to read, draft code locally, launch Programiz, and mark completion manually.'
          }
          actions={
            !sandboxConfigured ? (
              <Badge tone="neutral">External compiler · Programiz</Badge>
            ) : undefined
          }
        />

        <Tabs
          items={[
            { id: 'all', label: 'All', count: problems.length },
            { id: 'attempted', label: 'Attempted', count: attemptedCount },
            { id: 'bookmarked', label: 'Bookmarked', count: userBookmarks.length },
          ]}
          value={tab}
          onChange={(next) => {
            setTab(next as PracticeTab);
            setPage(1);
          }}
        />

        <FilterBar
          actions={
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
                {filteredAndSorted.length} shown
              </span>
              {hasFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  onClick={resetFilters}
                >
                  Reset
                </Button>
              )}
            </div>
          }
        >
          <SearchInput
            value={query}
            onValueChange={setQuery}
            placeholder="Search problem title or topic..."
            className="sm:w-64"
          />
          <div className="w-44">
            <Select
              aria-label="Filter by topic"
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value);
                setPage(1);
              }}
              options={allTopics.map((t) => ({
                value: t,
                label: t === 'All' ? 'All Topics' : t,
              }))}
            />
          </div>
          <div className="w-36">
            <Select
              aria-label="Filter by difficulty"
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value as 'All' | Difficulty);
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
          <div className="w-36">
            <Select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as StatusFilter);
                setPage(1);
              }}
              options={[
                { value: 'All', label: 'All Status' },
                { value: 'Solved', label: 'Solved' },
                { value: 'Unsolved', label: 'Unsolved' },
              ]}
            />
          </div>
          <div className="w-44">
            <Select
              aria-label="Sort problems"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setPage(1);
              }}
              options={[
                { value: 'default', label: 'Sort: Curated' },
                { value: 'unsolved_first', label: 'Sort: Unsolved First' },
                { value: 'diff_asc', label: 'Sort: Easy → Hard' },
                { value: 'diff_desc', label: 'Sort: Hard → Easy' },
                { value: 'title_asc', label: 'Sort: Title A–Z' },
              ]}
            />
          </div>
        </FilterBar>

        <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
          {pageItems.length === 0 ? (
            <EmptyState
              title="No problems match your filters"
              description="Try clearing a topic, difficulty, or status filter to see all complete problems."
              icon={<Code2 className="w-5 h-5" aria-hidden="true" />}
              action={
                hasFilters ? (
                  <Button variant="secondary" size="sm" onClick={resetFilters}>
                    Reset Filters
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[11px] font-mono uppercase tracking-wider text-[var(--lp-text-subtle)]">
                    <th className="py-2.5 px-4 w-12">Done</th>
                    <th className="py-2.5 px-4">Problem</th>
                    <th className="py-2.5 px-4 w-28">Difficulty</th>
                    <th className="py-2.5 px-4 hidden md:table-cell">Topics</th>
                    <th className="py-2.5 px-4 text-right w-40">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lp-divider)] text-sm">
                  {pageItems.map((p) => {
                    const isSolved = Boolean(userProgress[p.id]?.solved);
                    const isBookmarked = userBookmarks.includes(p.id);
                    return (
                      <tr
                        key={p.id}
                        className="hover:bg-[var(--lp-surface-2)]/70 transition-colors"
                      >
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => void toggleProblemSolved(p.id, !isSolved)}
                            aria-label={
                              isSolved
                                ? `Unmark ${p.title} as solved`
                                : `Mark ${p.title} as solved (manual)`
                            }
                            title={
                              sandboxConfigured
                                ? 'Toggle solved status'
                                : 'Toggle manual solved status (not auto-verified)'
                            }
                            className={`w-5 h-5 rounded-[var(--lp-radius-sm)] flex items-center justify-center border transition-colors ${
                              isSolved
                                ? 'bg-[var(--lp-success)] border-[var(--lp-success)] text-[#090909]'
                                : 'border-[var(--lp-border-strong)] hover:border-[var(--lp-accent)]'
                            }`}
                          >
                            {isSolved && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </button>
                        </td>
                        <td className="py-3 px-4 min-w-[200px]">
                          <button
                            type="button"
                            onClick={() => navigate('problem', { problemSlug: p.slug })}
                            className="font-medium text-[var(--lp-text)] hover:text-[var(--lp-accent)] transition-colors text-left"
                          >
                            {p.title}
                          </button>
                          <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5 md:hidden">
                            {p.topicTags.slice(0, 3).join(' · ')}
                          </div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <Badge tone={difficultyTone(p.difficulty)}>{p.difficulty}</Badge>
                        </td>
                        <td className="py-3 px-4 text-xs text-[var(--lp-text-subtle)] hidden md:table-cell">
                          {p.topicTags.join(' · ')}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void toggleBookmark(p.id)}
                              aria-label={isBookmarked ? `Remove bookmark for ${p.title}` : `Bookmark ${p.title}`}
                              className={`p-1.5 rounded-[var(--lp-radius-sm)] border border-transparent hover:bg-[var(--lp-surface-3)] transition-colors ${
                                isBookmarked
                                  ? 'text-[var(--lp-accent)]'
                                  : 'text-[var(--lp-text-subtle)] hover:text-[var(--lp-text)]'
                              }`}
                            >
                              <Bookmark
                                className="w-4 h-4"
                                fill={isBookmarked ? 'currentColor' : 'none'}
                              />
                            </button>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => navigate('problem', { problemSlug: p.slug })}
                            >
                              Open Studio
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
              Page {safePage} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={safePage <= 1}
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={safePage >= totalPages}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </section>
    </PageContainer>
  );
}
