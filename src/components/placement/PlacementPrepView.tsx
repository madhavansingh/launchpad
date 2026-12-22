import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Database,
  Info,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { APTITUDE_QUIZ, COMPANY_GUIDES, PLACEMENT_TOPICS } from '../../data/placementData.ts';
import {
  Badge,
  Button,
  EmptyState,
  PageContainer,
  PageHeader,
  ProgressBar,
  SearchInput,
  Tabs,
} from '../ui/index.ts';

function openLearnMode(
  mode: 'courses' | 'aptitude' | 'guides' | 'solutions',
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

export function PlacementPrepView() {
  const { session, togglePlacementTopic, navigate } = useApp();
  const [activeTab, setActiveTab] = useState<'guides' | 'selfcheck' | 'tracks'>('guides');
  const [sectionFilter, setSectionFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const completedSet = new Set(session?.completedPlacementTopics || []);
  const availableSections = useMemo(
    () => ['All', ...Array.from(new Set(PLACEMENT_TOPICS.map((t) => t.section)))],
    []
  );

  const reviewedCount = useMemo(
    () => PLACEMENT_TOPICS.filter((t) => completedSet.has(t.id)).length,
    [session?.completedPlacementTopics]
  );

  const visibleTopics = useMemo(() => {
    return PLACEMENT_TOPICS.filter((t) => {
      if (sectionFilter !== 'All' && t.section !== sectionFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hit =
          t.title.toLowerCase().includes(q) ||
          t.section.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          t.keyPoints.some((p) => p.toLowerCase().includes(q)) ||
          t.interviewQuestions.some((qa) => qa.q.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [search, sectionFilter]);

  const toggleQa = (key: string) => {
    setOpenQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const correctCount = APTITUDE_QUIZ.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
  const answeredCount = Object.keys(quizAnswers).length;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Placement Prep"
        title="Prepare beyond DSA."
        description="Review Core CS fundamentals, SQL concepts, behavioral structure, and general campus interview checklists — linked directly into Launchpad's live libraries."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Calculator className="w-3.5 h-3.5" />}
              onClick={() => openLearnMode('aptitude', navigate)}
            >
              Aptitude Bank
            </Button>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Database className="w-3.5 h-3.5" />}
              onClick={() => navigate('sql')}
            >
              SQL Sandbox
            </Button>
          </div>
        }
      />

      {/* Quick Cross-Links Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => openLearnMode('courses', navigate)}
          className="text-left p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)] transition-colors space-y-1"
        >
          <div className="flex items-center justify-between">
            <BookOpen className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--lp-text-muted)]" />
          </div>
          <div className="text-sm font-semibold text-[var(--lp-text)]">Core CS Courses</div>
          <div className="text-[11px] text-[var(--lp-text-subtle)]">OS, DBMS, CN, OOP &amp; more</div>
        </button>
        <button
          type="button"
          onClick={() => openLearnMode('aptitude', navigate)}
          className="text-left p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)] transition-colors space-y-1"
        >
          <div className="flex items-center justify-between">
            <Calculator className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--lp-text-muted)]" />
          </div>
          <div className="text-sm font-semibold text-[var(--lp-text)]">Aptitude Bank</div>
          <div className="text-[11px] text-[var(--lp-text-subtle)]">1,742 searchable Q&amp;As</div>
        </button>
        <button
          type="button"
          onClick={() => navigate('sql')}
          className="text-left p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)] transition-colors space-y-1"
        >
          <div className="flex items-center justify-between">
            <Database className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--lp-text-muted)]" />
          </div>
          <div className="text-sm font-semibold text-[var(--lp-text)]">SQL Sandbox</div>
          <div className="text-[11px] text-[var(--lp-text-subtle)]">6 graded WASM exercises</div>
        </button>
        <button
          type="button"
          onClick={() => navigate('practice')}
          className="text-left p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)] transition-colors space-y-1"
        >
          <div className="flex items-center justify-between">
            <Code2 className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--lp-text-muted)]" />
          </div>
          <div className="text-sm font-semibold text-[var(--lp-text)]">Practice Arena</div>
          <div className="text-[11px] text-[var(--lp-text-subtle)]">15 complete coding problems</div>
        </button>
      </div>

      {/* Reviewed Progress Bar */}
      <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[var(--lp-text)]">Placement guides reviewed</span>
          <span className="font-mono text-[var(--lp-text-subtle)] tabular-nums">
            {reviewedCount} / {PLACEMENT_TOPICS.length} topics
          </span>
        </div>
        <ProgressBar value={reviewedCount} max={Math.max(1, PLACEMENT_TOPICS.length)} />
      </div>

      {/* Primary Tabs */}
      <Tabs
        items={[
          { id: 'guides', label: 'Core CS & Interview Guides', count: PLACEMENT_TOPICS.length },
          { id: 'selfcheck', label: 'Quick Self-Check', count: APTITUDE_QUIZ.length },
          { id: 'tracks', label: 'Role Preparation Tracks', count: COMPANY_GUIDES.length },
        ]}
        value={activeTab}
        onChange={(v) => setActiveTab(v as 'guides' | 'selfcheck' | 'tracks')}
      />

      {activeTab === 'guides' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {availableSections.map((sec) => {
                const active = sectionFilter === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setSectionFilter(sec)}
                    className={`px-3 py-1.5 rounded-[var(--lp-radius-md)] text-xs font-medium border transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-tint)] text-[var(--lp-accent)]'
                        : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:border-[var(--lp-border-strong)]'
                    }`}
                  >
                    {sec}
                  </button>
                );
              })}
            </div>
            <SearchInput
              value={search}
              onValueChange={setSearch}
              placeholder="Search guides or questions..."
              className="sm:w-64"
            />
          </div>

          {visibleTopics.length === 0 ? (
            <EmptyState
              title="No matching placement guides"
              description="Try clearing your search or selecting a different topic filter."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSectionFilter('All');
                    setSearch('');
                  }}
                >
                  Reset Filters
                </Button>
              }
            />
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {visibleTopics.map((topic) => {
                const reviewed = completedSet.has(topic.id);
                return (
                  <div
                    key={topic.id}
                    className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone="accent">{topic.section}</Badge>
                        <button
                          type="button"
                          onClick={() => void togglePlacementTopic(topic.id, !reviewed)}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-[var(--lp-radius-md)] border transition-colors ${
                            reviewed
                              ? 'border-[var(--lp-success)]/40 bg-[var(--lp-success)]/10 text-[var(--lp-success)]'
                              : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:border-[var(--lp-border-strong)]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{reviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
                        </button>
                      </div>

                      <div className="space-y-1">
                        <h2 className="lp-type-section-title">{topic.title}</h2>
                        <p className="text-xs text-[var(--lp-text-subtle)] leading-relaxed">
                          {topic.summary}
                        </p>
                      </div>

                      <ul className="space-y-1.5 text-xs text-[var(--lp-text-secondary)] list-disc pl-4">
                        {topic.keyPoints.map((pt, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[var(--lp-divider)] space-y-2">
                      <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">
                        Interview Q&amp;A (Reveal to check)
                      </div>
                      {topic.interviewQuestions.map((qa, qIdx) => {
                        const k = `${topic.id}-${qIdx}`;
                        const isOpen = Boolean(openQuestions[k]);
                        return (
                          <div
                            key={k}
                            className="rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)]/60 overflow-hidden"
                          >
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleQa(k)}
                              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-medium text-[var(--lp-text)] hover:bg-[var(--lp-surface-2)] transition-colors"
                            >
                              <span>{qa.q}</span>
                              {isOpen ? (
                                <ChevronDown className="w-3.5 h-3.5 text-[var(--lp-text-subtle)] shrink-0" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 text-[var(--lp-text-subtle)] shrink-0" />
                              )}
                            </button>
                            {isOpen && (
                              <div className="px-3.5 pb-3 pt-1 text-xs text-[var(--lp-text-secondary)] leading-relaxed lp-animate-accordion">
                                {qa.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'selfcheck' && (
        <div className="space-y-4 max-w-3xl">
          <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[var(--lp-text)]">
                4-question warm-up self-check · {answeredCount}/{APTITUDE_QUIZ.length} answered
                {answeredCount > 0 ? ` · ${correctCount} correct` : ''}
              </div>
              <p className="text-xs text-[var(--lp-text-subtle)]">
                Client-side practice only. For full practice, use the 1,742-question Aptitude Bank.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {answeredCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  onClick={() => setQuizAnswers({})}
                >
                  Reset
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                onClick={() => openLearnMode('aptitude', navigate)}
              >
                Full Aptitude Bank
              </Button>
            </div>
          </div>

          {APTITUDE_QUIZ.map((q, idx) => {
            const picked = quizAnswers[q.id];
            const answered = picked !== undefined;
            const correct = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="accent">
                    Q{idx + 1} · {q.category}
                  </Badge>
                  {answered && (
                    <Badge tone={correct ? 'success' : 'danger'}>
                      {correct ? 'Correct' : 'Review'}
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-medium text-[var(--lp-text)]">{q.question}</p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = picked === optIdx;
                    const isRight = q.correctIndex === optIdx;
                    let cls =
                      'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text)] hover:border-[var(--lp-accent)]';
                    if (answered) {
                      if (isRight) {
                        cls =
                          'border-[var(--lp-success)] bg-[var(--lp-success)]/10 text-[var(--lp-success)]';
                      } else if (isPicked) {
                        cls =
                          'border-[var(--lp-danger)] bg-[var(--lp-danger)]/10 text-[var(--lp-danger)]';
                      } else {
                        cls =
                          'border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/50 text-[var(--lp-text-subtle)]';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`p-3 rounded-[var(--lp-radius-md)] border text-left text-xs font-medium transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className="text-xs text-[var(--lp-text-secondary)] pt-3 border-t border-[var(--lp-divider)] leading-relaxed">
                    <span
                      className={`font-semibold ${
                        correct ? 'text-[var(--lp-success)]' : 'text-[var(--lp-danger)]'
                      }`}
                    >
                      {correct ? 'Correct: ' : 'Explanation: '}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'tracks' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] flex items-start gap-2.5 text-xs text-[var(--lp-text-subtle)]">
            <Info className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              General preparation checklists for common software engineering interviews. Launchpad does not publish unverified company-specific hiring patterns, question frequencies, or selection probabilities.
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {COMPANY_GUIDES.map((guide) => (
              <div
                key={guide.company}
                className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Briefcase className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                      <h2 className="lp-type-section-title leading-snug">{guide.company}</h2>
                    </div>
                    <Badge tone="neutral" className="shrink-0">
                      General Track
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">
                      Typical Preparation Stages
                    </div>
                    <div className="text-xs text-[var(--lp-text)] leading-relaxed">
                      {guide.rounds.join(' → ')}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">
                      Core Focus Areas
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {guide.focusAreas.map((area) => (
                        <Badge key={area} tone="neutral">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <p className="p-3 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                    {guide.preparationTip}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--lp-divider)] flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate('practice')}
                  >
                    Practice Arena
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('sheets')}
                  >
                    DSA Sheets
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openLearnMode('aptitude', navigate)}
                  >
                    Aptitude
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
