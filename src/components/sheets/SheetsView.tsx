import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  Code2,
  Edit3,
  FolderPlus,
  ListChecks,
  MinusCircle,
  Plus,
  StickyNote,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import type { Difficulty, Problem } from '../../types/launchpad.ts';
import {
  Badge,
  Button,
  ConfirmationDialog,
  EmptyState,
  FilterBar,
  IconButton,
  Input,
  Modal,
  PageContainer,
  PageHeader,
  ProgressBar,
  SearchInput,
  Select,
} from '../ui/index.ts';

export function SheetsView() {
  const {
    sheets,
    topics,
    problems,
    activeSheetId,
    navigate,
    session,
    userProgress,
    userBookmarks,
    userNotes,
    toggleProblemSolved,
    toggleBookmark,
    saveNote,
    refreshAll,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Solved' | 'Unsolved' | 'Bookmarked'>('All');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});

  // Custom sheet create/edit/delete modals
  const [createOpen, setCreateOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [selectedProblemIds, setSelectedProblemIds] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);

  const [editOpen, setEditOpen] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Add to custom sheet modal
  const [addTargetProblem, setAddTargetProblem] = useState<Problem | null>(null);
  const [addingBusy, setAddingBusy] = useState(false);

  // Quick note modal
  const [noteProblem, setNoteProblem] = useState<Problem | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const currentSheet = useMemo(
    () => sheets.find((s) => s.id === activeSheetId) || sheets[0],
    [activeSheetId, sheets]
  );

  const customSheets = useMemo(
    () => sheets.filter((s) => s.category === 'Custom'),
    [sheets]
  );

  const isOwnedCustom = Boolean(
    currentSheet && currentSheet.category === 'Custom' && session && currentSheet.ownerId === session.user.id
  );

  const sheetTopics = useMemo(() => {
    if (!currentSheet) return [];
    return topics
      .filter((t) => t.sheetId === currentSheet.id)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }, [currentSheet, topics]);

  const sheetProblems = useMemo(() => {
    if (!currentSheet) return [];
    return problems.filter((p) => p.sheetMappings.some((m) => m.sheetId === currentSheet.id));
  }, [currentSheet, problems]);

  const stats = useMemo(() => {
    const total = sheetProblems.length;
    const solved = sheetProblems.filter((p) => userProgress[p.id]?.solved).length;
    const easy = sheetProblems.filter((p) => p.difficulty === 'Easy').length;
    const medium = sheetProblems.filter((p) => p.difficulty === 'Medium').length;
    const hard = sheetProblems.filter((p) => p.difficulty === 'Hard').length;
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
    return { total, solved, easy, medium, hard, pct };
  }, [sheetProblems, userProgress]);

  const filterProblem = (p: Problem) => {
    if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
    const isSolved = Boolean(userProgress[p.id]?.solved);
    const isBookmarked = userBookmarks.includes(p.id);
    if (statusFilter === 'Solved' && !isSolved) return false;
    if (statusFilter === 'Unsolved' && isSolved) return false;
    if (statusFilter === 'Bookmarked' && !isBookmarked) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const hit =
        p.title.toLowerCase().includes(q) ||
        p.topicTags.some((t) => t.toLowerCase().includes(q));
      if (!hit) return false;
    }
    return true;
  };

  const hasActiveFilter =
    Boolean(searchQuery.trim()) ||
    difficultyFilter !== 'All' ||
    statusFilter !== 'All' ||
    topicFilter !== 'All';

  const isTopicExpanded = (topicId: string, idx: number) => {
    if (hasActiveFilter) return true;
    if (expandedTopics[topicId] !== undefined) return expandedTopics[topicId];
    return idx < 3;
  };

  const toggleTopic = (topicId: string, currentlyExpanded: boolean) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [topicId]: !currentlyExpanded,
    }));
  };

  const visibleTopics = useMemo(() => {
    return sheetTopics
      .filter((t) => topicFilter === 'All' || t.id === topicFilter)
      .map((topic, idx) => {
        const topicProblems = sheetProblems
          .filter((p) =>
            p.sheetMappings.some((m) => m.sheetId === currentSheet?.id && m.topicId === topic.id)
          )
          .sort((a, b) => {
            const ao = a.sheetMappings.find((m) => m.sheetId === currentSheet?.id && m.topicId === topic.id)?.orderIndex || 0;
            const bo = b.sheetMappings.find((m) => m.sheetId === currentSheet?.id && m.topicId === topic.id)?.orderIndex || 0;
            return ao - bo;
          });
        const filtered = topicProblems.filter(filterProblem);
        const solvedInTopic = topicProblems.filter((p) => userProgress[p.id]?.solved).length;
        return { topic, idx, all: topicProblems, filtered, solvedInTopic };
      })
      .filter((entry) => (!hasActiveFilter ? true : entry.filtered.length > 0));
  }, [sheetTopics, topicFilter, sheetProblems, currentSheet?.id, difficultyFilter, statusFilter, searchQuery, userProgress, userBookmarks]);

  const handleCreateCustomSheet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) {
      navigate('auth', { authMode: 'login' });
      return;
    }
    if (customTitle.trim().length < 2) {
      showToast('Enter a sheet title (at least 2 characters).', 'error');
      return;
    }
    setCreating(true);
    try {
      const res = await apiFetch<{ sheet: { id: string } }>('/api/sheets/custom', {
        method: 'POST',
        body: JSON.stringify({
          title: customTitle.trim(),
          description: customDesc.trim(),
          problemIds: selectedProblemIds,
        }),
      });
      await refreshAll();
      navigate('sheets', { sheetId: res.sheet.id });
      setCreateOpen(false);
      setCustomTitle('');
      setCustomDesc('');
      setSelectedProblemIds([]);
      showToast('Custom DSA sheet created.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to create sheet.', 'error');
    } finally {
      setCreating(false);
    }
  };

  const handleEditCustomSheet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSheet || editTitle.trim().length < 2) return;
    setSavingEdit(true);
    try {
      await apiFetch(`/api/sheets/custom/${currentSheet.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ title: editTitle.trim(), description: editDesc.trim() }),
      });
      await refreshAll();
      setEditOpen(false);
      showToast('Custom sheet updated.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update sheet.', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;
    setDeleting(true);
    try {
      await apiFetch(`/api/sheets/custom/${deleteTargetId}`, { method: 'DELETE' });
      await refreshAll();
      setDeleteTargetId(null);
      const fallback = sheets.find((s) => s.category === 'Official')?.id || '';
      if (fallback) navigate('sheets', { sheetId: fallback });
      showToast('Custom sheet deleted.', 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete sheet.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleAddToCustomSheet = async (targetSheetId: string, problemId: string) => {
    setAddingBusy(true);
    try {
      await apiFetch(`/api/sheets/custom/${targetSheetId}`, {
        method: 'PATCH',
        body: JSON.stringify({ addProblemId: problemId }),
      });
      await refreshAll();
      setAddTargetProblem(null);
      showToast('Problem added to custom sheet.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to add problem.', 'error');
    } finally {
      setAddingBusy(false);
    }
  };

  const handleRemoveFromCustomSheet = async (problemId: string) => {
    if (!currentSheet) return;
    try {
      await apiFetch(`/api/sheets/custom/${currentSheet.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ removeProblemId: problemId }),
      });
      await refreshAll();
      showToast('Removed from custom sheet.', 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to remove problem.', 'error');
    }
  };

  const openQuickNote = (prob: Problem) => {
    if (!session) {
      navigate('auth', { authMode: 'login' });
      showToast('Sign in to write personal notes.', 'info');
      return;
    }
    setNoteProblem(prob);
    setNoteDraft(userNotes[prob.id]?.content || '');
  };

  const handleSaveQuickNote = async () => {
    if (!noteProblem) return;
    setSavingNote(true);
    try {
      await saveNote(noteProblem.id, noteDraft);
      setNoteProblem(null);
    } finally {
      setSavingNote(false);
    }
  };

  const openSolutionLibrary = () => {
    try {
      window.sessionStorage.setItem('launchpad_learn_mode', 'solutions');
      window.sessionStorage.removeItem('launchpad_learn_course');
      window.sessionStorage.removeItem('launchpad_learn_lesson');
    } catch {
      // ignore
    }
    navigate('learn');
  };

  return (
    <PageContainer className="lp-animate-fade-in">
      <PageHeader
        eyebrow="Practice Tracks"
        title="DSA Sheets"
        description="Structured practice problems organized by topic. Completion marked here is tracked as manual progress."
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Code2 className="w-3.5 h-3.5" />}
              onClick={openSolutionLibrary}
            >
              Solution Library
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => {
                if (!session) {
                  navigate('auth', { authMode: 'login' });
                  showToast('Sign in to create custom DSA sheets.', 'info');
                  return;
                }
                setCreateOpen(true);
              }}
            >
              Create Custom Sheet
            </Button>
          </>
        }
      />

      {/* Sheet Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {sheets.map((sheet) => {
          const active = currentSheet?.id === sheet.id;
          return (
            <button
              key={sheet.id}
              type="button"
              onClick={() => {
                navigate('sheets', { sheetId: sheet.id });
                setTopicFilter('All');
              }}
              className={`px-3.5 py-2 rounded-[var(--lp-radius-md)] text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-text)]'
                  : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:border-[var(--lp-border-strong)]'
              }`}
            >
              {sheet.title}
              {sheet.category === 'Custom' ? ' (Custom)' : ''}
            </button>
          );
        })}
      </div>

      {/* Sheet Summary */}
      {currentSheet && (
        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={currentSheet.category === 'Custom' ? 'accent' : 'neutral'}>
                  {currentSheet.category} Sheet
                </Badge>
                <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
                  {sheetTopics.length} topics · {stats.total} complete problems
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-[var(--lp-text)]">
                {currentSheet.title}
              </h2>
              <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                {currentSheet.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {isOwnedCustom && (
                <>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                    onClick={() => {
                      setEditTitle(currentSheet.title);
                      setEditDesc(currentSheet.description);
                      setEditOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                    onClick={() => setDeleteTargetId(currentSheet.id)}
                  >
                    Delete
                  </Button>
                </>
              )}
              <div className="text-right tabular-nums pl-2">
                <div className="font-display text-xl font-bold text-[var(--lp-text)]">
                  {stats.solved} / {stats.total}
                </div>
                <div className="text-[11px] font-mono text-[var(--lp-accent)]">{stats.pct}% solved</div>
              </div>
            </div>
          </div>

          <ProgressBar value={stats.solved} max={stats.total || 1} size="md" />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--lp-text-subtle)] tabular-nums">
            <div className="flex flex-wrap items-center gap-3">
              <span>Easy: <strong className="text-[var(--lp-success)] font-mono">{stats.easy}</strong></span>
              <span>Medium: <strong className="text-[var(--lp-warning)] font-mono">{stats.medium}</strong></span>
              <span>Hard: <strong className="text-[var(--lp-danger)] font-mono">{stats.hard}</strong></span>
            </div>
            <span>
              Reference-only community code lives separately in{' '}
              <button
                type="button"
                onClick={openSolutionLibrary}
                className="text-[var(--lp-accent)] hover:underline font-medium"
              >
                Solution Library
              </button>
              .
            </span>
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <FilterBar
        actions={
          hasActiveFilter ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery('');
                setDifficultyFilter('All');
                setStatusFilter('All');
                setTopicFilter('All');
              }}
            >
              Reset
            </Button>
          ) : null
        }
      >
        <SearchInput
          value={searchQuery}
          onValueChange={setSearchQuery}
          placeholder="Search problem or tag..."
          className="sm:w-56"
        />
        <div className="w-44">
          <Select
            aria-label="Filter by topic"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            options={[
              { value: 'All', label: `All Topics (${sheetTopics.length})` },
              ...sheetTopics.map((t) => ({ value: t.id, label: `${t.orderIndex}. ${t.title}` })),
            ]}
          />
        </div>
        <div className="w-32">
          <Select
            aria-label="Filter by difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'All' | Difficulty)}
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
            onChange={(e) =>
              setStatusFilter(e.target.value as 'All' | 'Solved' | 'Unsolved' | 'Bookmarked')
            }
            options={[
              { value: 'All', label: 'All Status' },
              { value: 'Solved', label: 'Solved' },
              { value: 'Unsolved', label: 'Unsolved' },
              { value: 'Bookmarked', label: 'Bookmarked' },
            ]}
          />
        </div>
      </FilterBar>

      {/* Single-Click Accessible Topic Accordions */}
      {visibleTopics.length === 0 ? (
        <EmptyState
          title="No matching problems found"
          description={
            sheetProblems.length === 0
              ? 'This sheet currently has no problems assigned.'
              : 'Adjust your search, topic, difficulty, or status filters.'
          }
          icon={<ListChecks className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <div className="space-y-2.5">
          {visibleTopics.map(({ topic, idx, all, filtered, solvedInTopic }) => {
            const expanded = isTopicExpanded(topic.id, idx);
            const panelId = `sheet-topic-panel-${topic.id}`;
            return (
              <section
                key={topic.id}
                className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => toggleTopic(topic.id, expanded)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-left hover:bg-[var(--lp-surface-2)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--lp-text-muted)] shrink-0 transition-transform duration-[var(--lp-duration-fast)] ${
                        expanded ? 'rotate-0 text-[var(--lp-accent)]' : '-rotate-90'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--lp-text)] truncate">
                        {topic.orderIndex}. {topic.title}
                      </div>
                      {topic.description && (
                        <div className="text-xs text-[var(--lp-text-subtle)] truncate mt-0.5">
                          {topic.description}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 tabular-nums">
                    <span className="text-xs font-mono text-[var(--lp-text-secondary)]">
                      {solvedInTopic} / {all.length}
                    </span>
                    <div className="hidden sm:block w-20">
                      <ProgressBar value={solvedInTopic} max={all.length || 1} size="sm" />
                    </div>
                  </div>
                </button>

                {expanded && (
                  <div id={panelId} className="border-t border-[var(--lp-divider)] overflow-x-auto lp-animate-accordion">
                    {filtered.length === 0 ? (
                      <div className="px-4 py-6 text-center text-xs text-[var(--lp-text-subtle)]">
                        No problems in this topic match your active filters.
                      </div>
                    ) : (
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[var(--lp-surface-2)] border-b border-[var(--lp-divider)]">
                            <th className="py-2 px-3.5 w-14 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)]">
                              Done
                            </th>
                            <th className="py-2 px-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)]">
                              Problem
                            </th>
                            <th className="py-2 px-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)] w-24">
                              Level
                            </th>
                            <th className="py-2 px-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)] hidden md:table-cell">
                              Pattern
                            </th>
                            <th className="py-2 px-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)] text-right">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--lp-divider)]">
                          {filtered.map((prob) => {
                            const solved = Boolean(userProgress[prob.id]?.solved);
                            const bookmarked = userBookmarks.includes(prob.id);
                            const hasNote = Boolean(userNotes[prob.id]?.content?.trim());

                            return (
                              <tr
                                key={prob.id}
                                className="hover:bg-[var(--lp-surface-2)]/60 transition-colors"
                              >
                                <td className="py-2.5 px-3.5">
                                  <button
                                    type="button"
                                    aria-label={solved ? `Mark ${prob.title} unsolved` : `Mark ${prob.title} solved manually`}
                                    title={solved ? 'Solved (Manual)' : 'Mark solved manually'}
                                    onClick={() => void toggleProblemSolved(prob.id, !solved)}
                                    className={`w-5 h-5 rounded-[var(--lp-radius-sm)] border flex items-center justify-center transition-colors ${
                                      solved
                                        ? 'bg-[var(--lp-success)] border-[var(--lp-success)] text-[#090909]'
                                        : 'border-[var(--lp-border-strong)] text-transparent hover:border-[var(--lp-accent)]'
                                    }`}
                                  >
                                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                                  </button>
                                </td>
                                <td className="py-2.5 px-3.5">
                                  <button
                                    type="button"
                                    onClick={() => navigate('problem', { problemSlug: prob.slug })}
                                    className="text-left text-sm font-medium text-[var(--lp-text)] hover:text-[var(--lp-accent)] transition-colors"
                                  >
                                    {prob.title}
                                  </button>
                                </td>
                                <td className="py-2.5 px-3.5">
                                  <Badge
                                    tone={
                                      prob.difficulty === 'Easy'
                                        ? 'success'
                                        : prob.difficulty === 'Medium'
                                        ? 'warning'
                                        : 'danger'
                                    }
                                  >
                                    {prob.difficulty}
                                  </Badge>
                                </td>
                                <td className="py-2.5 px-3.5 text-xs text-[var(--lp-text-secondary)] hidden md:table-cell">
                                  {prob.topicTags.slice(0, 2).join(' · ')}
                                </td>
                                <td className="py-2.5 px-3.5">
                                  <div className="flex items-center justify-end gap-1">
                                    <IconButton
                                      label={bookmarked ? `Remove bookmark for ${prob.title}` : `Bookmark ${prob.title}`}
                                      size="sm"
                                      onClick={() => void toggleBookmark(prob.id)}
                                      className={bookmarked ? 'text-[var(--lp-accent)]' : ''}
                                    >
                                      <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                                    </IconButton>
                                    <IconButton
                                      label={`Notes for ${prob.title}`}
                                      size="sm"
                                      onClick={() => openQuickNote(prob)}
                                      className={hasNote ? 'text-[var(--lp-accent)]' : ''}
                                    >
                                      <StickyNote className="w-3.5 h-3.5" />
                                    </IconButton>
                                    {customSheets.length > 0 && !isOwnedCustom && (
                                      <IconButton
                                        label={`Add ${prob.title} to custom sheet`}
                                        size="sm"
                                        onClick={() => setAddTargetProblem(prob)}
                                      >
                                        <FolderPlus className="w-3.5 h-3.5" />
                                      </IconButton>
                                    )}
                                    {isOwnedCustom && (
                                      <IconButton
                                        label={`Remove ${prob.title} from sheet`}
                                        size="sm"
                                        onClick={() => void handleRemoveFromCustomSheet(prob.id)}
                                      >
                                        <MinusCircle className="w-3.5 h-3.5 text-[var(--lp-danger)]" />
                                      </IconButton>
                                    )}
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      rightIcon={<ArrowRight className="w-3 h-3" />}
                                      onClick={() => navigate('problem', { problemSlug: prob.slug })}
                                    >
                                      Studio
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Create Custom Sheet Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Custom DSA Sheet"
        description="Curate your own private list from Launchpad's complete problems."
        size="md"
      >
        <form onSubmit={handleCreateCustomSheet} className="space-y-4">
          <Input
            label="Sheet Title *"
            required
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="e.g. Weekend Revision Set"
          />
          <Input
            label="Description"
            value={customDesc}
            onChange={(e) => setCustomDesc(e.target.value)}
            placeholder="Focus areas or target timeline"
          />
          <div className="space-y-2">
            <div className="text-xs font-medium text-[var(--lp-text-secondary)]">
              Select Problems ({selectedProblemIds.length} selected)
            </div>
            <div className="max-h-48 overflow-y-auto divide-y divide-[var(--lp-divider)] rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)]">
              {problems.map((p) => {
                const picked = selectedProblemIds.includes(p.id);
                return (
                  <label
                    key={p.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-xs cursor-pointer hover:bg-[var(--lp-surface-3)]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={picked}
                        onChange={() =>
                          setSelectedProblemIds((prev) =>
                            picked ? prev.filter((id) => id !== p.id) : [...prev, p.id]
                          )
                        }
                        className="accent-[#D6AD70]"
                      />
                      <span className="truncate text-[var(--lp-text)]">{p.title}</span>
                    </span>
                    <span className="text-[10px] font-mono text-[var(--lp-text-subtle)] shrink-0">
                      {p.difficulty}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" loading={creating}>
              Create Sheet
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Custom Sheet Modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Custom Sheet"
        size="sm"
      >
        <form onSubmit={handleEditCustomSheet} className="space-y-4">
          <Input
            label="Title *"
            required
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <Input
            label="Description"
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" loading={savingEdit}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Add to Custom Sheet Modal */}
      <Modal
        open={Boolean(addTargetProblem)}
        onClose={() => setAddTargetProblem(null)}
        title="Add to custom sheet"
        description={addTargetProblem?.title}
        size="sm"
      >
        <div className="space-y-2">
          {customSheets.map((cs) => (
            <button
              key={cs.id}
              type="button"
              disabled={addingBusy}
              onClick={() => addTargetProblem && void handleAddToCustomSheet(cs.id, addTargetProblem.id)}
              className="w-full text-left px-3.5 py-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-accent)] text-sm font-medium text-[var(--lp-text)] transition-colors"
            >
              {cs.title}
            </button>
          ))}
        </div>
      </Modal>

      {/* Quick Personal Note Modal */}
      <Modal
        open={Boolean(noteProblem)}
        onClose={() => setNoteProblem(null)}
        title="Personal Note"
        description={noteProblem?.title}
        size="md"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setNoteProblem(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              loading={savingNote}
              onClick={() => void handleSaveQuickNote()}
            >
              Save Note
            </Button>
          </>
        }
      >
        <textarea
          rows={6}
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          placeholder="Record key intuition, edge cases, or time/space trade-offs..."
          className="w-full rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-border)] p-3 text-sm text-[var(--lp-text)] placeholder:text-[var(--lp-text-muted)] focus:border-[var(--lp-accent)] focus:outline-none"
        />
      </Modal>

      {/* Delete Custom Sheet Confirmation */}
      <ConfirmationDialog
        open={Boolean(deleteTargetId)}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete custom sheet?"
        description="This permanently removes the custom sheet and its problem mappings. Your solved progress and personal notes stay intact."
        confirmLabel="Delete Sheet"
        destructive
        loading={deleting}
      />
    </PageContainer>
  );
}
