import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Code2, Compass, FileText, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { PLACEMENT_TOPICS } from '../../data/placementData.ts';

export function GlobalSearchModal() {
  const { session, searchOpen, setSearchOpen, problems, sheets, roadmaps, navigate } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!searchOpen || !session) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, session, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedProblems = problems
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.topicTags.some((t) => t.toLowerCase().includes(q)) ||
          p.companies.some((c) => c.toLowerCase().includes(q))
      )
      .slice(0, 6);

    const matchedSheets = sheets
      .filter((s) => !q || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
      .slice(0, 3);

    const matchedRoadmaps = roadmaps
      .filter((r) => !q || r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q))
      .slice(0, 3);

    const matchedPlacement = PLACEMENT_TOPICS.filter(
      (t) => !q || t.title.toLowerCase().includes(q) || t.section.toLowerCase().includes(q)
    ).slice(0, 3);

    return { matchedProblems, matchedSheets, matchedRoadmaps, matchedPlacement };
  }, [problems, query, roadmaps, sheets]);

  if (!searchOpen || !session) return null;

  const close = () => {
    setSearchOpen(false);
    setQuery('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[var(--lp-overlay)] backdrop-blur-[2px]"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div
        className="w-full max-w-2xl rounded-[var(--lp-radius-xl)] bg-[var(--lp-surface-1)] border border-[var(--lp-border)] [box-shadow:var(--lp-shadow-overlay)] overflow-hidden lp-animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--lp-divider)]">
          <Search className="w-4 h-4 text-[var(--lp-text-muted)] shrink-0" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problems, topics, companies, sheets, or roadmaps..."
            className="w-full bg-transparent text-sm text-[var(--lp-text)] placeholder:text-[var(--lp-text-muted)] focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-[var(--lp-text-subtle)] bg-[var(--lp-surface-2)] border border-[var(--lp-border)] rounded-[var(--lp-radius-sm)] shrink-0">
            ESC
          </kbd>
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="p-1 rounded-[var(--lp-radius-sm)] text-[var(--lp-text-muted)] hover:text-[var(--lp-text)] hover:bg-[var(--lp-surface-2)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto divide-y divide-[var(--lp-divider)]">
          {results.matchedProblems.length > 0 && (
            <div className="p-3">
              <div className="px-2 pb-1.5 lp-type-eyebrow">Problems</div>
              {results.matchedProblems.map((prob) => (
                <button
                  key={prob.id}
                  type="button"
                  onClick={() => {
                    navigate('problem', { problemSlug: prob.slug });
                    close();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-[var(--lp-radius-md)] text-left hover:bg-[var(--lp-surface-2)] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Code2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-[var(--lp-text)] truncate">
                      {prob.title}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--lp-text-subtle)] whitespace-nowrap shrink-0">
                    {prob.difficulty} · {prob.topicTags[0]}
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.matchedSheets.length > 0 && (
            <div className="p-3">
              <div className="px-2 pb-1.5 lp-type-eyebrow">DSA Sheets</div>
              {results.matchedSheets.map((sheet) => (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => {
                    navigate('sheets', { sheetId: sheet.id });
                    close();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-[var(--lp-radius-md)] text-left hover:bg-[var(--lp-surface-2)] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-[var(--lp-text)] truncate">
                      {sheet.title}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--lp-text-subtle)] whitespace-nowrap shrink-0">
                    {sheet.category}
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.matchedRoadmaps.length > 0 && (
            <div className="p-3">
              <div className="px-2 pb-1.5 lp-type-eyebrow">Roadmaps</div>
              {results.matchedRoadmaps.map((rm) => (
                <button
                  key={rm.id}
                  type="button"
                  onClick={() => {
                    navigate('roadmaps', { roadmapId: rm.id });
                    close();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-[var(--lp-radius-md)] text-left hover:bg-[var(--lp-surface-2)] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Compass className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-[var(--lp-text)] truncate">
                      {rm.title}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--lp-text-subtle)] whitespace-nowrap shrink-0 tabular-nums">
                    {rm.estimatedWeeks} weeks
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.matchedPlacement.length > 0 && (
            <div className="p-3">
              <div className="px-2 pb-1.5 lp-type-eyebrow">Placement Preparation</div>
              {results.matchedPlacement.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    navigate('placement');
                    close();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-[var(--lp-radius-md)] text-left hover:bg-[var(--lp-surface-2)] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-[var(--lp-text)] truncate">
                      {topic.title}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--lp-text-subtle)] whitespace-nowrap shrink-0">
                    {topic.section}
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.matchedProblems.length === 0 &&
            results.matchedSheets.length === 0 &&
            results.matchedRoadmaps.length === 0 &&
            results.matchedPlacement.length === 0 && (
              <div className="p-8 text-center text-sm text-[var(--lp-text-secondary)]">
                No matching problems, sheets, or roadmaps found for &ldquo;{query}&rdquo;.
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
