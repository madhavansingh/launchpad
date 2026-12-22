import { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock, Compass, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import {
  Badge,
  Button,
  EmptyState,
  PageContainer,
  PageHeader,
  ProgressBar,
  SegmentedControl,
  SplitPane,
} from '../ui/index.ts';

const CATEGORIES = ['All', 'DSA', 'Language', 'Development', 'Specialized', 'Interview'] as const;

export function RoadmapsView() {
  const { roadmaps, activeRoadmapId, navigate, userRoadmapProgress, toggleRoadmapModule } = useApp();
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [busyModId, setBusyModId] = useState<string | null>(null);

  const filteredRoadmaps = useMemo(
    () =>
      categoryFilter === 'All'
        ? roadmaps
        : roadmaps.filter((r) => r.category === categoryFilter),
    [categoryFilter, roadmaps]
  );

  const selectedRoadmap = useMemo(
    () => roadmaps.find((r) => r.id === activeRoadmapId) || filteredRoadmaps[0] || roadmaps[0],
    [activeRoadmapId, filteredRoadmaps, roadmaps]
  );

  const completedIds = selectedRoadmap ? userRoadmapProgress[selectedRoadmap.id] || [] : [];
  const sortedModules = selectedRoadmap
    ? selectedRoadmap.modules.slice().sort((a, b) => a.orderIndex - b.orderIndex)
    : [];
  const totalModules = sortedModules.length;
  const pct = totalModules > 0 ? Math.round((completedIds.length / totalModules) * 100) : 0;
  const nextModule = sortedModules.find((m) => !completedIds.includes(m.id)) || null;

  return (
    <PageContainer className="lp-animate-fade-in">
      <PageHeader
        eyebrow="Structured Journeys"
        title="Learning Roadmaps"
        description="Step-by-step career and algorithmic paths with real module completion saved to your account."
        actions={
          <SegmentedControl
            ariaLabel="Filter roadmaps by category"
            value={categoryFilter}
            onChange={setCategoryFilter}
            items={CATEGORIES.map((c) => ({ id: c, label: c }))}
          />
        }
      />

      {filteredRoadmaps.length === 0 ? (
        <EmptyState
          title="No roadmaps in this category"
          description="Select All categories to inspect every available path."
          icon={<Compass className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <SplitPane
          ratio="sidebar-left"
          left={
            <div className="space-y-2">
              {filteredRoadmaps.map((rm) => {
                const done = (userRoadmapProgress[rm.id] || []).length;
                const total = rm.modules.length;
                const rmPct = total > 0 ? Math.round((done / total) * 100) : 0;
                const active = selectedRoadmap?.id === rm.id;
                const topicCount = rm.modules.reduce((acc, m) => acc + m.topics.length, 0);

                return (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => navigate('roadmaps', { roadmapId: rm.id })}
                    className={`w-full text-left p-4 rounded-[var(--lp-radius-lg)] border transition-colors space-y-2.5 ${
                      active
                        ? 'bg-[var(--lp-surface-1)] border-[var(--lp-accent)]'
                        : 'bg-[var(--lp-surface-1)] border-[var(--lp-border)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                      <span>
                        {rm.category} · {rm.level}
                      </span>
                      <span className={active ? 'text-[var(--lp-accent)]' : ''}>{rmPct}%</span>
                    </div>
                    <div className="font-display text-sm font-semibold text-[var(--lp-text)]">
                      {rm.title}
                    </div>
                    <div className="text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
                      {total} modules · {topicCount} topics · ~{rm.estimatedWeeks}w
                    </div>
                    <ProgressBar value={done} max={total || 1} size="sm" tone={rmPct === 100 ? 'success' : 'accent'} />
                  </button>
                );
              })}
            </div>
          }
          right={
            selectedRoadmap && (
              <div className="space-y-5">
                {/* Active Roadmap Overview */}
                <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="accent">{selectedRoadmap.category}</Badge>
                        <Badge tone="neutral">{selectedRoadmap.level}</Badge>
                        <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
                          Est. {selectedRoadmap.estimatedWeeks} weeks
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[var(--lp-text)]">
                        {selectedRoadmap.title}
                      </h2>
                      <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                        {selectedRoadmap.description}
                      </p>
                    </div>
                    <div className="text-left sm:text-right shrink-0 tabular-nums">
                      <div className="font-display text-2xl font-bold text-[var(--lp-accent)]">
                        {pct}%
                      </div>
                      <div className="text-xs text-[var(--lp-text-subtle)]">
                        {completedIds.length} / {totalModules} modules
                      </div>
                    </div>
                  </div>

                  <ProgressBar
                    value={completedIds.length}
                    max={totalModules || 1}
                    size="md"
                    tone={pct === 100 ? 'success' : 'accent'}
                  />

                  {nextModule && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--lp-divider)] text-xs">
                      <span className="text-[var(--lp-text-secondary)]">
                        Next recommended:{' '}
                        <strong className="text-[var(--lp-text)]">{nextModule.title}</strong>
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        onClick={() => navigate('paths')}
                      >
                        Open Guided Paths
                      </Button>
                    </div>
                  )}
                </section>

                {/* Connected Progression Timeline */}
                <div className="relative pl-7 space-y-4">
                  <div
                    aria-hidden="true"
                    className="absolute left-[11px] top-5 bottom-5 w-px bg-[var(--lp-divider)]"
                  />
                  {sortedModules.map((mod) => {
                    const isDone = completedIds.includes(mod.id);
                    const isCurrent = nextModule?.id === mod.id;
                    return (
                      <div key={mod.id} className="relative">
                        <button
                          type="button"
                          disabled={busyModId === mod.id}
                          onClick={async () => {
                            setBusyModId(mod.id);
                            try {
                              await toggleRoadmapModule(selectedRoadmap.id, mod.id, !isDone);
                            } finally {
                              setBusyModId(null);
                            }
                          }}
                          aria-label={isDone ? `Unmark ${mod.title}` : `Mark ${mod.title} complete`}
                          className={`absolute -left-7 top-5 w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                            isDone
                              ? 'bg-[var(--lp-success)] border-[var(--lp-success)] text-[#090909]'
                              : isCurrent
                              ? 'bg-[var(--lp-surface-1)] border-[var(--lp-accent)] text-[var(--lp-accent)]'
                              : 'bg-[var(--lp-surface-1)] border-[var(--lp-border-strong)] text-transparent hover:border-[var(--lp-accent)]'
                          }`}
                        >
                          {isDone ? (
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                          ) : isCurrent ? (
                            <span className="w-2 h-2 rounded-full bg-[var(--lp-accent)]" aria-hidden="true" />
                          ) : null}
                        </button>

                        <article
                          className={`rounded-[var(--lp-radius-lg)] border bg-[var(--lp-surface-1)] p-5 space-y-3 ${
                            isCurrent ? 'border-[var(--lp-border-strong)]' : 'border-[var(--lp-border)]'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lp-text-subtle)] tabular-nums">
                              <span className="font-mono text-[var(--lp-accent)]">
                                0{mod.orderIndex}
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono">
                                <Clock className="w-3 h-3" aria-hidden="true" /> {mod.estimatedHours}h
                              </span>
                              {isCurrent && <Badge tone="accent">Up Next</Badge>}
                            </div>
                            <Button
                              variant={isDone ? 'accent-outline' : 'secondary'}
                              size="sm"
                              loading={busyModId === mod.id}
                              onClick={async () => {
                                setBusyModId(mod.id);
                                try {
                                  await toggleRoadmapModule(selectedRoadmap.id, mod.id, !isDone);
                                } finally {
                                  setBusyModId(null);
                                }
                              }}
                            >
                              {isDone ? 'Completed' : 'Mark Complete'}
                            </Button>
                          </div>

                          <h3 className="font-display text-base font-semibold text-[var(--lp-text)]">
                            {mod.title}
                          </h3>
                          <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                            {mod.summary}
                          </p>

                          <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-[var(--lp-divider)] text-xs">
                            <div className="space-y-1">
                              <div className="lp-type-eyebrow inline-flex items-center gap-1">
                                <Layers className="w-3 h-3" aria-hidden="true" /> Topics
                              </div>
                              <div className="text-[var(--lp-text-secondary)] leading-relaxed">
                                {mod.topics.join(' · ')}
                              </div>
                            </div>
                            {mod.prerequisites.length > 0 && (
                              <div className="space-y-1">
                                <div className="lp-type-eyebrow">Prerequisites</div>
                                <div className="flex flex-wrap gap-1">
                                  {mod.prerequisites.map((pre) => (
                                    <Badge key={pre} tone="neutral">
                                      {pre}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {mod.resources.length > 0 && (
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                              {mod.resources.map((res) => (
                                <button
                                  key={res.label}
                                  type="button"
                                  onClick={() => navigate('learn')}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--lp-accent)] hover:underline"
                                >
                                  <span>{res.label}</span>
                                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                </button>
                              ))}
                            </div>
                          )}
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          }
        />
      )}
    </PageContainer>
  );
}
