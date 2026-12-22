import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Lightbulb,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Save,
  Send,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import type { Difficulty, ProgrammingLanguage } from '../../types/launchpad.ts';
import {
  Badge,
  Button,
  CodeEditor,
  ConfirmationDialog,
  EmptyState,
  PageContainer,
  SegmentedControl,
  Select,
  SimpleMarkdown,
  Tabs,
} from '../ui/index.ts';

interface RunResult {
  ok: boolean;
  verdict: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  statusDescription: string;
  timeMs: number | null;
  memoryKb: number | null;
}

interface SubmitResult {
  submissionId: string;
  verdict: string;
  passedTests: number;
  totalTests: number;
  error: string | null;
}

interface LanguagesMeta {
  sandboxConfigured: boolean;
  languages: Array<{ key: ProgrammingLanguage; id: number; label: string; version: string }>;
}

const LANGUAGE_LABELS: Record<ProgrammingLanguage, string> = {
  cpp: 'C++',
  java: 'Java',
  python: 'Python 3',
  javascript: 'JavaScript',
};

const PROGRAMIZ_COMPILER_URLS: Record<ProgrammingLanguage, string> = {
  cpp: 'https://www.programiz.com/cpp-programming/online-compiler/',
  java: 'https://www.programiz.com/java-programming/online-compiler/',
  python: 'https://www.programiz.com/python-programming/online-compiler/',
  javascript: 'https://www.programiz.com/javascript/online-compiler/',
};

const SPLIT_STORAGE_KEY = 'lp_studio_split_pct';

function draftKey(userId: string | undefined, problemId: string, lang: ProgrammingLanguage): string {
  return `lp_draft_${userId || 'guest'}_${problemId}_${lang}`;
}

function langKey(userId: string | undefined, problemId: string): string {
  return `lp_lang_${userId || 'guest'}_${problemId}`;
}

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage quota errors
  }
}

function difficultyTone(d: Difficulty): 'success' | 'warning' | 'danger' {
  if (d === 'Easy') return 'success';
  if (d === 'Medium') return 'warning';
  return 'danger';
}

function verdictTone(verdict: string): 'success' | 'warning' | 'danger' {
  if (verdict === 'ACCEPTED') return 'success';
  if (verdict === 'WRONG_ANSWER') return 'warning';
  return 'danger';
}

export function ProblemDetailView() {
  const {
    activeProblemSlug,
    problems,
    navigate,
    session,
    userProgress,
    userBookmarks,
    userNotes,
    toggleProblemSolved,
    toggleBookmark,
    saveNote,
    showToast,
  } = useApp();

  const problem = useMemo(
    () => problems.find((p) => p.slug === activeProblemSlug) || problems[0],
    [activeProblemSlug, problems]
  );

  const [leftTab, setLeftTab] = useState<'problem' | 'editorial' | 'notes'>('problem');
  const [mobilePane, setMobilePane] = useState<'problem' | 'code' | 'notes'>('problem');
  const [consoleTab, setConsoleTab] = useState<'input' | 'output'>('input');

  const [language, setLanguage] = useState<ProgrammingLanguage>(
    session?.profile.preferredLanguage || 'cpp'
  );
  const [code, setCode] = useState('');
  const [stdin, setStdin] = useState('');
  const [fullscreen, setFullscreen] = useState(false);

  const [splitPct, setSplitPct] = useState<number>(() => {
    const saved = Number(readStorage(SPLIT_STORAGE_KEY));
    if (Number.isFinite(saved) && saved >= 35 && saved <= 58) return saved;
    return 43;
  });
  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const [sandboxConfigured, setSandboxConfigured] = useState<boolean>(false);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);
  const [execError, setExecError] = useState<string | null>(null);

  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const [editorialRevealed, setEditorialRevealed] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [clipboardError, setClipboardError] = useState<string | null>(null);

  const [noteText, setNoteText] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [localAttempts, setLocalAttempts] = useState<number>(0);

  useEffect(() => {
    void apiFetch<LanguagesMeta>('/api/execution/languages')
      .then((res) => setSandboxConfigured(Boolean(res.sandboxConfigured)))
      .catch(() => setSandboxConfigured(false));
  }, []);

  useEffect(() => {
    if (!problem) return;
    const savedProgress = userProgress[problem.id];
    const storedLang = readStorage(langKey(session?.user.id, problem.id)) as ProgrammingLanguage | null;
    const validStoredLang =
      storedLang && ['cpp', 'java', 'python', 'javascript'].includes(storedLang) ? storedLang : null;
    const targetLang = (validStoredLang ||
      savedProgress?.lastLanguage ||
      session?.profile.preferredLanguage ||
      'cpp') as ProgrammingLanguage;

    setLanguage(targetLang);
    const local = readStorage(draftKey(session?.user.id, problem.id, targetLang));
    const initial =
      local ??
      (savedProgress?.lastCode && savedProgress.lastLanguage === targetLang
        ? savedProgress.lastCode
        : problem.starterCode[targetLang]);

    setCode(initial);
    setStdin(problem.defaultStdin || '');
    setNoteText(userNotes[problem.id]?.content || '');
    setLocalAttempts(savedProgress?.attempts || 0);
    setRunResult(null);
    setSubmitResult(null);
    setExecError(null);
    setClipboardError(null);
    setConsoleTab('input');
    setOpenHints({});
    setEditorialRevealed(false);
  }, [problem?.id, session?.user.id]);

  // Pointer drag listener for desktop resizable split pane
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current || !splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      if (rect.width <= 0) return;
      const next = ((e.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(58, Math.max(35, Math.round(next * 10) / 10));
      setSplitPct(clamped);
    };
    const onUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
      writeStorage(SPLIT_STORAGE_KEY, String(splitPct));
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [splitPct]);

  if (!problem) {
    return (
      <PageContainer>
        <EmptyState
          title="Problem not found"
          description="Select a problem from the Practice Arena or DSA Sheets."
          action={
            <Button variant="primary" size="sm" onClick={() => navigate('practice')}>
              Open Practice Arena
            </Button>
          }
        />
      </PageContainer>
    );
  }

  const externalMode = !sandboxConfigured;
  const isSolved = Boolean(userProgress[problem.id]?.solved);
  const isBookmarked = userBookmarks.includes(problem.id);
  const related = problems.filter((p) => problem.relatedProblemSlugs.includes(p.slug));

  const handleCodeChange = (next: string) => {
    setCode(next);
    writeStorage(draftKey(session?.user.id, problem.id, language), next);
  };

  const handleLanguageChange = (nextLang: ProgrammingLanguage) => {
    // Save current draft and remember active language before switching
    writeStorage(draftKey(session?.user.id, problem.id, language), code);
    writeStorage(langKey(session?.user.id, problem.id), nextLang);
    setLanguage(nextLang);
    const saved = readStorage(draftKey(session?.user.id, problem.id, nextLang));
    setCode(saved ?? problem.starterCode[nextLang]);
    setRunResult(null);
    setSubmitResult(null);
    setExecError(null);
    setClipboardError(null);
  };

  const confirmReset = () => {
    const starter = problem.starterCode[language];
    setCode(starter);
    writeStorage(draftKey(session?.user.id, problem.id, language), starter);
    setResetOpen(false);
    showToast(`${LANGUAGE_LABELS[language]} editor reset to starter template.`, 'info');
  };

  const copyCodeToClipboard = async (): Promise<boolean> => {
    setClipboardError(null);
    try {
      if (!navigator.clipboard?.writeText) {
        setClipboardError('Clipboard access is unavailable in this browser context. Select and copy manually from the editor.');
        return false;
      }
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
      return true;
    } catch {
      setClipboardError('Clipboard permission denied. Select and copy your code manually before pasting into Programiz.');
      return false;
    }
  };

  const handleCopyOnly = async () => {
    const ok = await copyCodeToClipboard();
    if (ok) showToast(`${LANGUAGE_LABELS[language]} code copied to clipboard.`, 'success');
    else showToast('Could not copy automatically. Copy manually from the editor.', 'error');
  };

  const openExternalCompiler = () => {
    const url = PROGRAMIZ_COMPILER_URLS[language];
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyAndOpenCompiler = async () => {
    const ok = await copyCodeToClipboard();
    if (ok) {
      showToast('Code copied. Paste it into the external compiler.', 'success');
    } else {
      showToast('Clipboard denied — opening Programiz; copy your code manually.', 'info');
    }
    openExternalCompiler();
  };

  const handleRunCode = async () => {
    if (externalMode || running || submitting) return;
    if (!session) {
      navigate('auth', { authMode: 'login' });
      showToast('Sign in to run code.', 'info');
      return;
    }
    setRunning(true);
    setExecError(null);
    setRunResult(null);
    setSubmitResult(null);
    setConsoleTab('output');

    try {
      const result = await apiFetch<RunResult>(
        '/api/execution/run',
        {
          method: 'POST',
          body: JSON.stringify({ language, sourceCode: code, stdin }),
        },
        18_000
      );
      setRunResult(result);
    } catch (err) {
      setExecError(
        err instanceof Error ? err.message : 'Code execution is temporarily unavailable.'
      );
    } finally {
      setRunning(false);
    }
  };

  const handleSubmitSolution = async () => {
    if (externalMode || running || submitting) return;
    if (!session) {
      navigate('auth', { authMode: 'login' });
      showToast('Sign in to submit your solution.', 'info');
      return;
    }
    setSubmitting(true);
    setExecError(null);
    setRunResult(null);
    setSubmitResult(null);
    setConsoleTab('output');
    setLocalAttempts((a) => a + 1);

    try {
      const result = await apiFetch<SubmitResult>(
        '/api/execution/submit',
        {
          method: 'POST',
          body: JSON.stringify({ problemId: problem.id, language, sourceCode: code }),
        },
        25_000
      );
      setSubmitResult(result);
      if (result.verdict === 'ACCEPTED') {
        await toggleProblemSolved(problem.id, true);
        showToast(`Accepted (${result.passedTests}/${result.totalTests} tests passed)!`, 'success');
      } else {
        showToast(`Submission verdict: ${result.verdict.replace(/_/g, ' ')}`, 'error');
      }
    } catch (err) {
      setExecError(
        err instanceof Error ? err.message : 'Submission could not be evaluated.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (externalMode) {
        void handleCopyAndOpenCompiler();
      } else if (e.shiftKey) {
        void handleSubmitSolution();
      } else {
        void handleRunCode();
      }
    }
  };

  const handleSaveNote = async () => {
    setSavingNote(true);
    try {
      await saveNote(problem.id, noteText);
    } finally {
      setSavingNote(false);
    }
  };

  const renderProblemContent = () => (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-[var(--lp-text)] whitespace-pre-line">
        {problem.statement}
      </p>

      <div className="space-y-3">
        <h3 className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Examples</h3>
        {problem.examples.map((ex, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] font-mono text-xs space-y-1.5"
          >
            <div className="text-[10px] uppercase tracking-wider text-[var(--lp-text-muted)]">
              Example {idx + 1}
            </div>
            <div>
              <span className="text-[var(--lp-text-subtle)]">Input: </span>
              <span className="text-[var(--lp-text)]">{ex.input}</span>
            </div>
            <div>
              <span className="text-[var(--lp-text-subtle)]">Output: </span>
              <span className="text-[var(--lp-success)] font-semibold">{ex.output}</span>
            </div>
            {ex.explanation && (
              <div className="text-[var(--lp-text-secondary)] pt-1 font-sans leading-relaxed">
                {ex.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <h3 className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Constraints</h3>
        <ul className="list-disc pl-5 space-y-1 text-xs font-mono text-[var(--lp-text-secondary)]">
          {problem.constraints.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>

      {problem.hints.length > 0 && (
        <div className="space-y-2 pt-4 border-t border-[var(--lp-divider)]">
          <h3 className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Hints</h3>
          {problem.hints.map((hint, idx) => {
            const open = Boolean(openHints[idx]);
            return (
              <div
                key={idx}
                className="rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)]/50 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenHints((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-[var(--lp-text)] hover:bg-[var(--lp-surface-2)] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Lightbulb className="w-3.5 h-3.5 text-[var(--lp-accent)]" aria-hidden="true" />
                    Hint {idx + 1}
                  </span>
                  {open ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--lp-text-subtle)]" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--lp-text-subtle)]" />
                  )}
                </button>
                {open && (
                  <div className="px-3.5 pb-3 pt-1 text-xs text-[var(--lp-text-secondary)] leading-relaxed lp-animate-accordion">
                    {hint}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {related.length > 0 && (
        <div className="space-y-2 pt-4 border-t border-[var(--lp-divider)]">
          <h3 className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Related Problems</h3>
          <div className="space-y-1.5">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => navigate('problem', { problemSlug: rel.slug })}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] hover:border-[var(--lp-accent)] text-xs font-medium text-[var(--lp-text)] transition-colors"
              >
                <span className="truncate">{rel.title}</span>
                <Badge tone={difficultyTone(rel.difficulty)}>{rel.difficulty}</Badge>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderEditorialContent = () => (
    <div className="space-y-4">
      {!editorialRevealed ? (
        <div className="p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-center space-y-3">
          <Eye className="w-5 h-5 text-[var(--lp-accent)] mx-auto" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[var(--lp-text)]">Editorial hidden</h3>
            <p className="text-xs text-[var(--lp-text-subtle)] max-w-xs mx-auto">
              Attempt the problem and inspect the hints first. Reveal the walkthrough when you are ready.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Eye className="w-3.5 h-3.5" />}
            onClick={() => setEditorialRevealed(true)}
          >
            Reveal Editorial
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="lp-type-eyebrow text-[var(--lp-accent)]">Complexity &amp; Approach</span>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<EyeOff className="w-3.5 h-3.5" />}
              onClick={() => setEditorialRevealed(false)}
            >
              Hide
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)]">
              <div className="text-[var(--lp-text-subtle)]">Time Complexity</div>
              <div className="font-mono font-semibold text-[var(--lp-text)] mt-1">
                {problem.resources.timeComplexity}
              </div>
            </div>
            <div className="p-3 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)]">
              <div className="text-[var(--lp-text-subtle)]">Space Complexity</div>
              <div className="font-mono font-semibold text-[var(--lp-text)] mt-1">
                {problem.resources.spaceComplexity}
              </div>
            </div>
          </div>
          <div className="pt-1">
            <SimpleMarkdown content={problem.resources.editorialMarkdown} />
          </div>
        </div>
      )}
    </div>
  );

  const renderNotesContent = () => (
    <div className="space-y-3">
      <p className="text-xs text-[var(--lp-text-subtle)]">
        Record your approach, complexity trade-offs, and edge cases for {problem.title}.
      </p>
      <textarea
        rows={11}
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        placeholder="Write your approach notes, edge cases, or revision reminders..."
        aria-label="Personal problem notes"
        className="w-full p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-sm text-[var(--lp-text)] placeholder:text-[var(--lp-text-muted)] focus:outline-none focus:border-[var(--lp-accent)] leading-relaxed"
      />
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
          {noteText.length} chars
        </span>
        <Button
          variant="primary"
          size="sm"
          loading={savingNote}
          leftIcon={<Save className="w-3.5 h-3.5" />}
          onClick={() => void handleSaveNote()}
        >
          {savingNote ? 'Saving...' : 'Save Notes'}
        </Button>
      </div>
    </div>
  );

  const renderEditorPane = () => (
    <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden flex flex-col min-w-0">
      {/* Editor Toolbar */}
      <div className="px-3 py-2.5 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-36 shrink-0">
            <Select
              aria-label="Select programming language"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as ProgrammingLanguage)}
              options={[
                { value: 'cpp', label: 'C++ (GCC)' },
                { value: 'java', label: 'Java (OpenJDK)' },
                { value: 'python', label: 'Python 3' },
                { value: 'javascript', label: 'JavaScript' },
              ]}
            />
          </div>

          {externalMode && (
            <Badge tone="accent" className="hidden sm:inline-flex">
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
              External compiler
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={copiedCode ? <Check className="w-3.5 h-3.5 text-[var(--lp-success)]" /> : <Copy className="w-3.5 h-3.5" />}
            onClick={() => void handleCopyOnly()}
          >
            {copiedCode ? 'Copied' : 'Copy'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={() => setResetOpen(true)}
          >
            <span className="hidden sm:inline">Reset</span>
          </Button>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            title={fullscreen ? 'Exit fullscreen' : 'Fullscreen editor'}
            aria-label={fullscreen ? 'Exit fullscreen editor' : 'Expand fullscreen editor'}
            className="hidden lg:inline-flex p-1.5 rounded-[var(--lp-radius-sm)] border border-[var(--lp-border)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:bg-[var(--lp-surface-3)] transition-colors"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Honest ₹0 Programiz Handoff Bar OR Judge0 Execution Bar */}
      <div className="px-3 py-2 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        {externalMode ? (
          <>
            <p className="text-[11px] text-[var(--lp-text-subtle)] leading-snug">
              Run in <strong className="text-[var(--lp-text)]">Programiz</strong> — problem and progress stay in Launchpad. External runs are not auto-verified.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<ExternalLink className="w-3.5 h-3.5" />}
                onClick={openExternalCompiler}
                title={`Open Programiz ${LANGUAGE_LABELS[language]} compiler`}
              >
                Open Compiler
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Copy className="w-3.5 h-3.5" />}
                onClick={() => void handleCopyAndOpenCompiler()}
                title={`Copy code and open Programiz ${LANGUAGE_LABELS[language]} compiler (Cmd/Ctrl+Enter)`}
              >
                Copy Code &amp; Open Compiler
              </Button>
            </div>
          </>
        ) : (
          <>
            <span className="text-[11px] text-[var(--lp-text-subtle)] font-mono">
              Isolated sandbox ready · ⌘/Ctrl+Enter Run · ⌘/Ctrl+Shift+Enter Submit
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                disabled={running || submitting}
                leftIcon={<Play className="w-3.5 h-3.5 text-[var(--lp-success)]" />}
                onClick={() => void handleRunCode()}
              >
                {running ? 'Running...' : 'Run'}
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={running || submitting}
                leftIcon={<Send className="w-3.5 h-3.5" />}
                onClick={() => void handleSubmitSolution()}
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </Button>
            </div>
          </>
        )}
      </div>

      {clipboardError && (
        <div
          role="alert"
          className="px-3.5 py-2 border-b border-[var(--lp-warning)]/30 bg-[var(--lp-warning)]/10 text-xs text-[var(--lp-warning)]"
        >
          {clipboardError}
        </div>
      )}

      {/* Code Editor */}
      <CodeEditor
        value={code}
        onChange={handleCodeChange}
        onKeyDown={handleEditorKeyDown}
        language={LANGUAGE_LABELS[language]}
        ariaLabel={`${LANGUAGE_LABELS[language]} code editor`}
        minHeight={fullscreen ? 460 : 380}
        className="border-0 rounded-none"
        statusRight={
          externalMode
            ? `Draft saved locally (${LANGUAGE_LABELS[language]})`
            : 'Draft auto-saved locally'
        }
      />

      {/* Footer Scratchpad (External Mode) OR Run/Submit Console (Judge0 Mode) */}
      {externalMode ? (
        <div className="border-t border-[var(--lp-divider)] bg-[var(--lp-surface-2)]/60 p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--lp-text-subtle)]">
              Sample Input Scratchpad
            </span>
            <span className="text-[11px] text-[var(--lp-text-subtle)]">
              For pasting into Programiz · Not executed inside Launchpad
            </span>
          </div>
          <textarea
            rows={2}
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            placeholder="Optional input notes for external testing..."
            aria-label="Sample input scratchpad"
            className="w-full p-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] font-mono text-xs text-[var(--lp-text)] placeholder:text-[var(--lp-text-muted)] focus:outline-none focus:border-[var(--lp-accent)]"
          />
        </div>
      ) : (
        <div className="border-t border-[var(--lp-divider)]">
          <div className="px-3 py-2 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)] flex items-center justify-between gap-2">
            <Tabs
              items={[
                { id: 'input', label: 'Custom Input' },
                { id: 'output', label: 'Output & Verdict' },
              ]}
              value={consoleTab}
              onChange={(v) => setConsoleTab(v as 'input' | 'output')}
            />
          </div>

          <div className="p-4">
            {consoleTab === 'input' && (
              <textarea
                rows={3}
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                placeholder="Optional stdin lines passed to your program..."
                className="w-full p-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] font-mono text-xs text-[var(--lp-text)] focus:outline-none focus:border-[var(--lp-accent)]"
              />
            )}

            {consoleTab === 'output' && (
              <div className="space-y-3 text-xs">
                {(running || submitting) && (
                  <div className="text-[var(--lp-text-subtle)]">
                    {submitting
                      ? 'Evaluating against test cases...'
                      : 'Running code in isolated sandbox...'}
                  </div>
                )}

                {execError && (
                  <div className="p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-warning)]/30 bg-[var(--lp-warning)]/10 text-[var(--lp-warning)]">
                    {execError}
                  </div>
                )}

                {submitResult && (
                  <div className="p-4 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-border)] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone={verdictTone(submitResult.verdict)}>
                        {submitResult.verdict === 'ACCEPTED' ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        {submitResult.verdict.replace(/_/g, ' ')}
                      </Badge>
                      <span className="font-mono text-[var(--lp-text-subtle)] tabular-nums">
                        {submitResult.passedTests} / {submitResult.totalTests} tests passed
                      </span>
                    </div>
                    {submitResult.error && (
                      <pre className="p-2.5 rounded-[var(--lp-radius-sm)] bg-[var(--lp-danger)]/10 text-[var(--lp-danger)] font-mono text-[11px] whitespace-pre-wrap">
                        {submitResult.error}
                      </pre>
                    )}
                  </div>
                )}

                {runResult && (
                  <div className="p-4 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-border)] space-y-2 font-mono">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--lp-divider)]">
                      <Badge tone={verdictTone(runResult.verdict)}>
                        {runResult.statusDescription}
                      </Badge>
                      <span className="text-[var(--lp-text-subtle)] tabular-nums">
                        {runResult.timeMs !== null ? `${runResult.timeMs} ms` : '—'} ·{' '}
                        {runResult.memoryKb !== null ? `${runResult.memoryKb} KB` : '—'}
                      </span>
                    </div>
                    {runResult.compileOutput && (
                      <div>
                        <div className="text-[var(--lp-warning)] font-semibold">Compilation Output:</div>
                        <pre className="whitespace-pre-wrap mt-1 text-[var(--lp-danger)]">
                          {runResult.compileOutput}
                        </pre>
                      </div>
                    )}
                    {runResult.stderr && (
                      <div>
                        <div className="text-[var(--lp-danger)] font-semibold">Stderr:</div>
                        <pre className="whitespace-pre-wrap mt-1 text-[var(--lp-danger)]">
                          {runResult.stderr}
                        </pre>
                      </div>
                    )}
                    <div>
                      <div className="text-[var(--lp-text-subtle)] font-semibold">Stdout:</div>
                      <pre className="whitespace-pre-wrap mt-1 text-[var(--lp-text)]">
                        {runResult.stdout || '(empty output)'}
                      </pre>
                    </div>
                  </div>
                )}

                {!running && !submitting && !execError && !runResult && !submitResult && (
                  <p className="text-[var(--lp-text-subtle)]">
                    Click <strong>Run</strong> to test with custom input or <strong>Submit</strong> to evaluate against hidden test cases.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <PageContainer width="full" className="space-y-4">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[var(--lp-divider)]">
        <div className="space-y-1.5 min-w-0">
          <button
            type="button"
            onClick={() => navigate('practice')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lp-text-subtle)] hover:text-[var(--lp-text)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Practice Arena</span>
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="lp-type-page-title truncate">{problem.title}</h1>
            <Badge tone={difficultyTone(problem.difficulty)}>{problem.difficulty}</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lp-text-subtle)] tabular-nums">
            <span>{problem.topicTags.join(' · ')}</span>
            {localAttempts > 0 && (
              <>
                <span>·</span>
                <span className="font-mono">Attempts: {localAttempts}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            variant={isBookmarked ? 'secondary' : 'ghost'}
            size="sm"
            leftIcon={
              <Bookmark
                className={`w-3.5 h-3.5 ${isBookmarked ? 'text-[var(--lp-accent)]' : ''}`}
                fill={isBookmarked ? 'currentColor' : 'none'}
              />
            }
            onClick={() => void toggleBookmark(problem.id)}
          >
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </Button>
          <Button
            variant={isSolved ? 'secondary' : 'primary'}
            size="sm"
            leftIcon={
              <CheckCircle2
                className={`w-3.5 h-3.5 ${isSolved ? 'text-[var(--lp-success)]' : ''}`}
              />
            }
            onClick={() => void toggleProblemSolved(problem.id, !isSolved)}
            title={
              externalMode
                ? 'Manually mark this problem as solved (not auto-verified)'
                : 'Toggle solved status'
            }
          >
            {isSolved ? (externalMode ? 'Solved (Manual)' : 'Solved') : 'Mark Solved'}
          </Button>
        </div>
      </div>

      {/* Mobile View Switcher (Problem | Code | Notes) */}
      <div className="lg:hidden">
        <SegmentedControl
          value={mobilePane}
          onChange={(v) => setMobilePane(v as 'problem' | 'code' | 'notes')}
          ariaLabel="Workspace pane"
          items={[
            { id: 'problem', label: 'Problem' },
            { id: 'code', label: 'Code' },
            { id: 'notes', label: 'Notes' },
          ]}
          className="w-full"
        />
      </div>

      {/* Mobile Content */}
      <div className="lg:hidden">
        {mobilePane === 'problem' && (
          <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
            <div className="px-4 py-2 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
              <Tabs
                items={[
                  { id: 'problem', label: 'Statement' },
                  { id: 'editorial', label: 'Editorial' },
                ]}
                value={leftTab === 'editorial' ? 'editorial' : 'problem'}
                onChange={(v) => setLeftTab(v as 'problem' | 'editorial')}
              />
            </div>
            <div className="p-4">
              {leftTab === 'editorial' ? renderEditorialContent() : renderProblemContent()}
            </div>
          </div>
        )}
        {mobilePane === 'code' && renderEditorPane()}
        {mobilePane === 'notes' && (
          <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-4">
            {renderNotesContent()}
          </div>
        )}
      </div>

      {/* Desktop Resizable Split IDE */}
      <div
        ref={splitContainerRef}
        className="hidden lg:flex items-stretch gap-0 min-h-[600px]"
      >
        {!fullscreen && (
          <>
            <div
              className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden flex flex-col min-w-0 shrink-0"
              style={{ width: `${splitPct}%` }}
            >
              <div className="px-4 pt-2 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
                <Tabs
                  items={[
                    { id: 'problem', label: 'Problem' },
                    { id: 'editorial', label: 'Editorial' },
                    { id: 'notes', label: 'Notes' },
                  ]}
                  value={leftTab}
                  onChange={(v) => setLeftTab(v as 'problem' | 'editorial' | 'notes')}
                />
              </div>
              <div className="p-5 overflow-y-auto flex-1 max-h-[74vh]">
                {leftTab === 'problem' && renderProblemContent()}
                {leftTab === 'editorial' && renderEditorialContent()}
                {leftTab === 'notes' && renderNotesContent()}
              </div>
            </div>

            <div
              role="separator"
              tabIndex={0}
              aria-orientation="vertical"
              aria-label="Resize problem and editor panes"
              aria-valuemin={35}
              aria-valuemax={58}
              aria-valuenow={Math.round(splitPct)}
              onPointerDown={() => {
                draggingRef.current = true;
                document.body.style.userSelect = 'none';
                document.body.style.cursor = 'col-resize';
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setSplitPct((p) => {
                    const next = Math.max(35, p - 2);
                    writeStorage(SPLIT_STORAGE_KEY, String(next));
                    return next;
                  });
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setSplitPct((p) => {
                    const next = Math.min(58, p + 2);
                    writeStorage(SPLIT_STORAGE_KEY, String(next));
                    return next;
                  });
                }
              }}
              className="group w-3 shrink-0 flex items-center justify-center cursor-col-resize focus:outline-none"
            >
              <div className="w-[3px] h-16 rounded-full bg-[var(--lp-border)] group-hover:bg-[var(--lp-accent)] group-focus:bg-[var(--lp-accent)] transition-colors" />
            </div>
          </>
        )}

        <div className="flex-1 min-w-0">{renderEditorPane()}</div>
      </div>

      {/* Confirmation Dialog for Reset */}
      <ConfirmationDialog
        open={resetOpen}
        title={`Reset ${LANGUAGE_LABELS[language]} editor?`}
        description="This replaces your current draft for this language with the starter template. Drafts for other languages stay saved."
        confirmLabel="Reset Editor"
        cancelLabel="Keep Code"
        destructive
        onClose={() => setResetOpen(false)}
        onConfirm={confirmReset}
      />
    </PageContainer>
  );
}
