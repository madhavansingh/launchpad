import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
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
import type { ProgrammingLanguage } from '../../types/launchpad.ts';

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

function draftKey(userId: string | undefined, problemId: string, lang: ProgrammingLanguage): string {
  return `lp_draft_${userId || 'guest'}_${problemId}_${lang}`;
}

function readDraft(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeDraft(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage quota errors
  }
}

function verdictStyle(verdict: string): string {
  if (verdict === 'ACCEPTED') return 'text-[#16A34A] dark:text-[#4ADE80]';
  if (verdict === 'WRONG_ANSWER') return 'text-amber-600 dark:text-amber-400';
  return 'text-rose-600 dark:text-rose-400';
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

  const [leftTab, setLeftTab] = useState<'description' | 'editorial' | 'notes'>('description');
  const [consoleTab, setConsoleTab] = useState<'input' | 'output'>('input');
  const [language, setLanguage] = useState<ProgrammingLanguage>(
    session?.profile.preferredLanguage || 'cpp'
  );
  const [code, setCode] = useState('');
  const [stdin, setStdin] = useState('');
  const [fullscreen, setFullscreen] = useState(false);

  const [sandboxConfigured, setSandboxConfigured] = useState<boolean | null>(null);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);
  const [execError, setExecError] = useState<string | null>(null);

  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const [noteText, setNoteText] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [localAttempts, setLocalAttempts] = useState<number>(0);

  const editorRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    void apiFetch<LanguagesMeta>('/api/execution/languages')
      .then((res) => setSandboxConfigured(res.sandboxConfigured))
      .catch(() => setSandboxConfigured(false));
  }, []);

  useEffect(() => {
    if (!problem) return;
    const savedProgress = userProgress[problem.id];
    const targetLang = (savedProgress?.lastLanguage ||
      session?.profile.preferredLanguage ||
      'cpp') as ProgrammingLanguage;
    setLanguage(targetLang);
    const local = readDraft(draftKey(session?.user.id, problem.id, targetLang));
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
    setConsoleTab('input');
    setOpenHints({});
  }, [problem?.id, session?.user.id]);

  if (!problem) {
    return (
      <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-center">
        <p className="text-sm text-[#64748B]">Problem not found.</p>
        <button
          type="button"
          onClick={() => navigate('sheets')}
          className="mt-3 text-sm font-semibold text-[#635BFF]"
        >
          Return to DSA Sheets
        </button>
      </div>
    );
  }

  const isSolved = Boolean(userProgress[problem.id]?.solved);
  const isBookmarked = userBookmarks.includes(problem.id);
  const related = problems.filter((p) => problem.relatedProblemSlugs.includes(p.slug));
  const lineCount = Math.max(1, code.split('\n').length);

  const handleCodeChange = (next: string) => {
    setCode(next);
    writeDraft(draftKey(session?.user.id, problem.id, language), next);
  };

  const handleLanguageChange = (nextLang: ProgrammingLanguage) => {
    // Save current language draft before switching so code is never lost
    writeDraft(draftKey(session?.user.id, problem.id, language), code);
    setLanguage(nextLang);
    const saved = readDraft(draftKey(session?.user.id, problem.id, nextLang));
    setCode(saved ?? problem.starterCode[nextLang]);
    setRunResult(null);
    setSubmitResult(null);
    setExecError(null);
  };

  const handleReset = () => {
    const ok = window.confirm(
      `Reset your ${LANGUAGE_LABELS[language]} editor back to the starter template?`
    );
    if (!ok) return;
    const starter = problem.starterCode[language];
    setCode(starter);
    writeDraft(draftKey(session?.user.id, problem.id, language), starter);
    showToast('Editor reset to starter template.', 'info');
  };

  const handleRunCode = async () => {
    if (running || submitting) return;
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
        err instanceof Error
          ? err.message
          : 'Code execution is temporarily unavailable because the secure execution service is not configured.'
      );
    } finally {
      setRunning(false);
    }
  };

  const handleSubmitSolution = async () => {
    if (running || submitting) return;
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
        err instanceof Error
          ? err.message
          : 'Submission could not be evaluated because the secure execution service is not configured.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${code.slice(0, start)}  ${code.slice(end)}`;
      handleCodeChange(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
      return;
    }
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

  const openExternalCompiler = () => {
    const url = PROGRAMIZ_COMPILER_URLS[language];
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyAndOpenCompiler = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        showToast('Code copied. Paste it into the external compiler.', 'success');
      } else {
        showToast('Clipboard unavailable — please copy your code manually from the editor.', 'info');
      }
    } catch {
      showToast('Could not copy automatically. Please copy your code manually from the editor.', 'info');
    }
    openExternalCompiler();
  };

  const externalMode = sandboxConfigured !== true;

  return (
    <div className="space-y-4">
      {/* Compact Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="space-y-1 min-w-0">
          <button
            type="button"
            onClick={() => navigate('sheets')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to DSA Sheets</span>
          </button>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight truncate">
            {problem.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            <span
              className={`font-semibold ${
                problem.difficulty === 'Easy'
                  ? 'text-[#16A34A]'
                  : problem.difficulty === 'Medium'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {problem.difficulty}
            </span>
            <span>·</span>
            <span>{problem.topicTags.join(' / ')}</span>
            <span>·</span>
            <span className="font-mono">Attempts: {localAttempts}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void toggleBookmark(problem.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${
              isBookmarked
                ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF]'
                : 'border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
          <button
            type="button"
            onClick={() => void toggleProblemSolved(problem.id, !isSolved)}
            title={
              externalMode
                ? 'Manually mark this problem as solved (not auto-verified)'
                : 'Mark problem as solved'
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              isSolved
                ? 'bg-[#16A34A] text-white'
                : 'bg-[#635BFF] hover:bg-[#5249F5] text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {isSolved
                ? externalMode
                  ? 'Solved (Manual)'
                  : 'Solved'
                : 'Mark Solved'}
            </span>
          </button>
        </div>
      </div>

      {/* Unobtrusive External Compiler Note (₹0 Programiz mode) */}
      {externalMode && (
        <div className="px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
          <span>
            Run your code using <strong>Programiz</strong>. Your problem description and progress remain in Launchpad.
          </span>
          <span className="text-[11px] text-[#64748B] shrink-0">
            External runs are not auto-verified · use Mark Solved to track completion
          </span>
        </div>
      )}

      {/* Split Workspace */}
      <div className={`grid gap-4 items-start ${fullscreen ? 'grid-cols-1' : 'lg:grid-cols-12'}`}>
        {/* Left: Description, Editorial & Notes */}
        {!fullscreen && (
          <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden">
            <div className="flex border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]">
              {(['description', 'editorial', 'notes'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setLeftTab(tab)}
                  className={`flex-1 py-2.5 px-3 text-xs font-semibold capitalize border-b-2 transition-colors ${
                    leftTab === tab
                      ? 'border-[#635BFF] text-[#635BFF] bg-white dark:bg-[#111827]'
                      : 'border-transparent text-[#64748B] dark:text-[#94A3B8]'
                  }`}
                >
                  {tab === 'notes' ? 'Notes' : tab}
                </button>
              ))}
            </div>

            <div className="p-5 space-y-5 max-h-[72vh] overflow-y-auto">
              {leftTab === 'description' && (
                <>
                  <p className="text-sm leading-relaxed text-[#111827] dark:text-[#F8FAFC] whitespace-pre-line">
                    {problem.statement}
                  </p>

                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      Examples
                    </div>
                    {problem.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] font-mono text-xs space-y-1"
                      >
                        <div>
                          <span className="text-[#64748B]">Input: </span>
                          <span>{ex.input}</span>
                        </div>
                        <div>
                          <span className="text-[#64748B]">Output: </span>
                          <span className="text-[#16A34A] font-semibold">{ex.output}</span>
                        </div>
                        {ex.explanation && (
                          <div className="text-[#64748B] pt-1 font-sans">{ex.explanation}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      Constraints
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                      {problem.constraints.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  {problem.hints.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      <div className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                        Hints
                      </div>
                      {problem.hints.map((hint, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                            }
                            className="w-full px-3 py-2 flex items-center justify-between text-xs font-medium hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/40"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                              Hint {idx + 1}
                            </span>
                            {openHints[idx] ? (
                              <ChevronDown className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5" />
                            )}
                          </button>
                          {openHints[idx] && (
                            <div className="px-3 pb-3 pt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                              {hint}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {related.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      <div className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                        Related Problems
                      </div>
                      <div className="space-y-1.5">
                        {related.map((rel) => (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => navigate('problem', { problemSlug: rel.slug })}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] hover:border-[#635BFF] border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-medium transition-colors"
                          >
                            <span>{rel.title}</span>
                            <span className="text-[#64748B]">{rel.difficulty}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {leftTab === 'editorial' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                      <div className="text-[#64748B]">Time Complexity</div>
                      <div className="font-mono font-semibold mt-1">{problem.resources.timeComplexity}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                      <div className="text-[#64748B]">Space Complexity</div>
                      <div className="font-mono font-semibold mt-1">{problem.resources.spaceComplexity}</div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold mb-1.5">Approach Walkthrough</h3>
                    <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line">
                      {problem.resources.editorialMarkdown}
                    </p>
                  </div>
                </div>
              )}

              {leftTab === 'notes' && (
                <div className="space-y-3">
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    Record key insights or edge cases for {problem.title}.
                  </p>
                  <textarea
                    rows={10}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Write your approach notes here..."
                    className="w-full p-3 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm focus:outline-none focus:border-[#635BFF]"
                  />
                  <button
                    type="button"
                    disabled={savingNote}
                    onClick={() => void handleSaveNote()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold disabled:opacity-60"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{savingNote ? 'Saving...' : 'Save Notes'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Right: Coding Workspace */}
        <div
          className={`${fullscreen ? 'col-span-1' : 'lg:col-span-7'} rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden flex flex-col`}
        >
          {/* Editor Toolbar */}
          <div className="px-3 py-2.5 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as ProgrammingLanguage)}
                aria-label="Select programming language"
                className="px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs font-semibold focus:outline-none focus:border-[#635BFF]"
              >
                <option value="cpp">C++ (GCC)</option>
                <option value="java">Java (OpenJDK)</option>
                <option value="python">Python 3</option>
                <option value="javascript">JavaScript</option>
              </select>
              {externalMode && (
                <span className="hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A5A0FF] text-[11px] font-medium">
                  <ExternalLink className="w-3 h-3" />
                  <span>Programiz</span>
                </span>
              )}
              <button
                type="button"
                onClick={handleReset}
                title="Reset to starter code"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B] hover:text-[#111827] dark:hover:text-[#F8FAFC]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setFullscreen((f) => !f)}
                title={fullscreen ? 'Exit fullscreen' : 'Fullscreen editor'}
                aria-label={fullscreen ? 'Exit fullscreen editor' : 'Expand fullscreen editor'}
                className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] hover:text-[#111827] dark:hover:text-[#F8FAFC]"
              >
                {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {externalMode ? (
                <>
                  <button
                    type="button"
                    onClick={openExternalCompiler}
                    title={`Open Programiz ${LANGUAGE_LABELS[language]} compiler in a new tab`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] hover:border-[#635BFF] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
                    <span className="hidden sm:inline">Open External Compiler</span>
                    <span className="sm:hidden">Open</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyAndOpenCompiler()}
                    title={`Copy code and open Programiz ${LANGUAGE_LABELS[language]} compiler`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code &amp; Open Compiler</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={running || submitting}
                    onClick={() => void handleRunCode()}
                    title="Run against custom stdin (Cmd/Ctrl + Enter)"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] hover:border-[#635BFF] disabled:opacity-60 text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>{running ? 'Running...' : 'Run'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={running || submitting}
                    onClick={() => void handleSubmitSolution()}
                    title="Evaluate against hidden test cases (Cmd/Ctrl + Shift + Enter)"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#635BFF] hover:bg-[#5249F5] disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Submitting...' : 'Submit'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Code Editor with Line-Number Gutter */}
          <div className="flex bg-[#0F172A] text-slate-100 font-mono text-[13px] leading-[1.6] overflow-hidden">
            <div
              aria-hidden="true"
              className="select-none py-4 pl-3 pr-2.5 text-right text-slate-500 border-r border-slate-800 bg-[#0B1220] shrink-0"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i + 1}>{i + 1}</div>
              ))}
            </div>
            <textarea
              ref={editorRef}
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              onKeyDown={handleEditorKeyDown}
              spellCheck={false}
              rows={Math.max(16, Math.min(28, lineCount + 2))}
              aria-label="Code editor"
              className="flex-1 w-full py-4 px-3.5 bg-transparent text-slate-100 focus:outline-none resize-y min-h-[340px] leading-[1.6]"
            />
          </div>

          {/* Console Tabs: Custom Input | Output */}
          <div className="border-t border-[#E2E8F0] dark:border-[#1E293B]">
            <div className="flex items-center justify-between px-3 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19]">
              <div className="flex">
                <button
                  type="button"
                  onClick={() => setConsoleTab('input')}
                  className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors ${
                    consoleTab === 'input'
                      ? 'border-[#635BFF] text-[#635BFF]'
                      : 'border-transparent text-[#64748B]'
                  }`}
                >
                  Custom Input
                </button>
                <button
                  type="button"
                  onClick={() => setConsoleTab('output')}
                  className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors ${
                    consoleTab === 'output'
                      ? 'border-[#635BFF] text-[#635BFF]'
                      : 'border-transparent text-[#64748B]'
                  }`}
                >
                  Output &amp; Results
                </button>
              </div>
              <span className="text-[11px] text-[#94A3B8] hidden sm:inline">
                {externalMode
                  ? 'Draft auto-saved locally per language'
                  : 'Draft auto-saved · ⌘/Ctrl+Enter to Run'}
              </span>
            </div>

            <div className="p-4">
              {consoleTab === 'input' && (
                <textarea
                  rows={3}
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  placeholder="Optional stdin lines passed to your program..."
                  className="w-full p-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] font-mono text-xs focus:outline-none focus:border-[#635BFF]"
                />
              )}

              {consoleTab === 'output' && (
                <div className="space-y-3 text-xs">
                  {(running || submitting) && (
                    <div className="text-[#64748B]">
                      {submitting
                        ? 'Evaluating against test cases...'
                        : 'Running code in isolated sandbox...'}
                    </div>
                  )}

                  {execError && (
                    <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300">
                      {execError}
                    </div>
                  )}

                  {submitResult && (
                    <div className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 font-display text-sm font-bold ${verdictStyle(submitResult.verdict)}`}
                        >
                          {submitResult.verdict === 'ACCEPTED' ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          <span>{submitResult.verdict.replace(/_/g, ' ')}</span>
                        </span>
                        <span className="font-mono text-[#64748B] tabular-nums">
                          {submitResult.passedTests} / {submitResult.totalTests} tests passed
                        </span>
                      </div>
                      {submitResult.error && (
                        <pre className="p-2.5 rounded bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 font-mono text-[11px] whitespace-pre-wrap">
                          {submitResult.error}
                        </pre>
                      )}
                    </div>
                  )}

                  {runResult && (
                    <div className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2 font-mono">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                        <span className={`font-semibold ${verdictStyle(runResult.verdict)}`}>
                          {runResult.statusDescription}
                        </span>
                        <span className="text-[#64748B] tabular-nums">
                          {runResult.timeMs !== null ? `${runResult.timeMs} ms` : '—'} ·{' '}
                          {runResult.memoryKb !== null ? `${runResult.memoryKb} KB` : '—'}
                        </span>
                      </div>
                      {runResult.compileOutput && (
                        <div>
                          <div className="text-amber-600 dark:text-amber-400 font-semibold">
                            Compilation Output:
                          </div>
                          <pre className="whitespace-pre-wrap mt-1 text-rose-600 dark:text-rose-400">
                            {runResult.compileOutput}
                          </pre>
                        </div>
                      )}
                      {runResult.stderr && (
                        <div>
                          <div className="text-rose-600 dark:text-rose-400 font-semibold">Stderr:</div>
                          <pre className="whitespace-pre-wrap mt-1 text-rose-600 dark:text-rose-400">
                            {runResult.stderr}
                          </pre>
                        </div>
                      )}
                      <div>
                        <div className="text-[#64748B] font-semibold">Stdout:</div>
                        <pre className="whitespace-pre-wrap mt-1 text-[#111827] dark:text-[#F8FAFC]">
                          {runResult.stdout || '(empty output)'}
                        </pre>
                      </div>
                    </div>
                  )}

                  {!running && !submitting && !execError && !runResult && !submitResult && (
                    <div className="text-[#64748B]">
                      Click <strong>Run</strong> to test with custom input or <strong>Submit</strong> to evaluate against hidden test cases.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
