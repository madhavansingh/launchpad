import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { apiFetch, setMemoryToken } from '../lib/api.ts';
import type {
  AuthSessionUser,
  CatalogPayload,
  DailyChallenge,
  DSASheet,
  Problem,
  ProgrammingLanguage,
  Roadmap,
  Topic,
  UserNotes,
  UserProblemProgress,
} from '../types/launchpad.ts';

export type AppView =
  | 'landing'
  | 'auth'
  | 'onboarding'
  | 'dashboard'
  | 'learn'
  | 'sheets'
  | 'problem'
  | 'roadmaps'
  | 'practice'
  | 'sql'
  | 'placement'
  | 'academics'
  | 'assessments'
  | 'teacher'
  | 'profile'
  | 'admin';

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface NavigateOptions {
  sheetId?: string;
  problemSlug?: string;
  roadmapId?: string;
  authMode?: 'login' | 'register';
}

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  view: AppView;
  authMode: 'login' | 'register';
  activeSheetId: string;
  activeProblemSlug: string;
  activeRoadmapId: string;
  navigate: (nextView: AppView, opts?: NavigateOptions) => void;
  session: AuthSessionUser | null;
  authLoading: boolean;
  catalogLoading: boolean;
  sheets: DSASheet[];
  topics: Topic[];
  problems: Problem[];
  roadmaps: Roadmap[];
  dailyChallenge: DailyChallenge | null;
  userProgress: Record<string, UserProblemProgress>;
  userBookmarks: string[];
  userNotes: Record<string, UserNotes>;
  userRoadmapProgress: Record<string, string[]>;
  toasts: ToastItem[];
  showToast: (message: string, tone?: 'success' | 'error' | 'info') => void;
  dismissToast: (id: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  refreshAll: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
    college?: string;
    graduationYear?: number;
    preferredLanguage?: ProgrammingLanguage;
  }) => Promise<void>;
  logout: () => Promise<void>;
  loggingOut: boolean;
  tourOpen: boolean;
  setTourOpen: (open: boolean) => void;
  startProductTour: () => void;
  completeProductTour: () => Promise<void>;
  toggleProblemSolved: (problemId: string, nextSolved: boolean) => Promise<void>;
  toggleBookmark: (problemId: string) => Promise<void>;
  saveNote: (problemId: string, content: string) => Promise<void>;
  toggleRoadmapModule: (roadmapId: string, moduleId: string, completed: boolean) => Promise<void>;
  togglePlacementTopic: (topicId: string, completed: boolean) => Promise<void>;
  setSessionDirect: (session: AuthSessionUser | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('launchpad_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  const [view, setView] = useState<AppView>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeSheetId, setActiveSheetId] = useState<string>('sheet-launchpad-core');
  const [activeProblemSlug, setActiveProblemSlug] = useState<string>('pair-sum-indices');
  const [activeRoadmapId, setActiveRoadmapId] = useState<string>('rm-launchpad-dsa');

  const [session, setSession] = useState<AuthSessionUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(true);

  const [sheets, setSheets] = useState<DSASheet[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallenge | null>(null);
  const [userProgress, setUserProgress] = useState<Record<string, UserProblemProgress>>({});
  const [userBookmarks, setUserBookmarks] = useState<string[]>([]);
  const [userNotes, setUserNotes] = useState<Record<string, UserNotes>>({});
  const [userRoadmapProgress, setUserRoadmapProgress] = useState<Record<string, string[]>>({});
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [tourOpen, setTourOpen] = useState<boolean>(false);
  const [loggingOut, setLoggingOut] = useState<boolean>(false);
  const oauthHandledRef = useRef<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('launchpad_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((message: string, tone: 'success' | 'error' | 'info' = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const refreshCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const data = await apiFetch<CatalogPayload>('/api/catalog');
      setSheets(data.sheets);
      setTopics(data.topics);
      setProblems(data.problems);
      setRoadmaps(data.roadmaps);
      setDailyChallenge(data.dailyChallenge);
      setUserProgress(data.userProgress || {});
      setUserBookmarks(data.userBookmarks || []);
      setUserNotes(data.userNotes || {});
      setUserRoadmapProgress(data.userRoadmapProgress || {});
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load curriculum catalog.', 'error');
    } finally {
      setCatalogLoading(false);
    }
  }, [showToast]);

  const refreshAll = useCallback(async () => {
    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const authError = params?.get('auth_error');
    const authSuccess = params?.get('auth_success');
    const authCode = params?.get('auth_code');

    if (authError) {
      setAuthMode('login');
      setView('auth');
    }

    if (authSuccess === 'google' && params && !oauthHandledRef.current) {
      oauthHandledRef.current = true;
      params.delete('auth_success');
      params.delete('auth_code');
      const nextSearch = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`);

      if (authCode) {
        try {
          const exchanged = await apiFetch<{ token: string }>('/api/auth/google/exchange', {
            method: 'POST',
            body: JSON.stringify({ code: authCode }),
          });
          if (exchanged.token) {
            setMemoryToken(exchanged.token);
          }
        } catch (err) {
          showToast(
            err instanceof Error ? err.message : 'Unable to complete Google sign-in.',
            'error'
          );
        }
      }
    }

    let resolvedSession: AuthSessionUser | null = null;
    let meFailed = false;
    try {
      const me = await apiFetch<{ session: AuthSessionUser | null }>('/api/auth/me');
      resolvedSession = me.session;
      setSession(me.session);
    } catch {
      meFailed = true;
      // Do NOT clear an existing session on a transient network error
    } finally {
      setAuthLoading(false);
    }

    if (authSuccess === 'google') {
      if (resolvedSession) {
        if (resolvedSession.user.role === 'student' && !resolvedSession.profile.onboardingCompletedAt) {
          setView('onboarding');
          showToast(`Welcome to Launchpad, ${resolvedSession.user.name}! Let's personalize your setup.`, 'success');
        } else {
          showToast(`Signed in with Google as ${resolvedSession.user.name}.`, 'success');
          if (resolvedSession.user.role === 'admin') setView('admin');
          else if (resolvedSession.user.role === 'teacher') setView('teacher');
          else setView('dashboard');
        }
      } else {
        setAuthMode('login');
        setView('auth');
        showToast(
          'Google sign-in verified, but your browser did not retain the session. Please try again or use email/password.',
          'error'
        );
      }
    } else if (resolvedSession && !authError && !meFailed) {
      // Restore authenticated users directly into their workspace on page refresh
      setView((curr) => {
        if (curr !== 'landing') return curr;
        if (resolvedSession!.user.role === 'admin') return 'admin';
        if (resolvedSession!.user.role === 'teacher') return 'teacher';
        if (!resolvedSession!.profile.onboardingCompletedAt) return 'onboarding';
        return 'dashboard';
      });
    }

    await refreshCatalog();
  }, [refreshCatalog, showToast]);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const navigate = useCallback(
    (nextView: AppView, opts?: NavigateOptions) => {
      if (opts?.sheetId) setActiveSheetId(opts.sheetId);
      if (opts?.problemSlug) setActiveProblemSlug(opts.problemSlug);
      if (opts?.roadmapId) setActiveRoadmapId(opts.roadmapId);
      if (opts?.authMode) setAuthMode(opts.authMode);

      const protectedViews: AppView[] = ['dashboard', 'profile', 'admin', 'onboarding'];
      if (protectedViews.includes(nextView) && !session && !authLoading) {
        setAuthMode('login');
        setView('auth');
        showToast('Sign in to access your personalized workspace.', 'info');
        return;
      }

      if (
        session &&
        session.user.role === 'student' &&
        !session.profile.onboardingCompletedAt &&
        nextView !== 'onboarding' &&
        nextView !== 'landing' &&
        nextView !== 'auth'
      ) {
        setView('onboarding');
        showToast('Complete your quick setup to unlock your personalized dashboard.', 'info');
        return;
      }

      setView(nextView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [authLoading, session, showToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await apiFetch<{ token: string; session: AuthSessionUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      setMemoryToken(res.token);
      setSession(res.session);
      void refreshCatalog();
      showToast(`Welcome back, ${res.session.user.name}.`, 'success');
      if (res.session.user.role === 'admin') setView('admin');
      else if (res.session.user.role === 'teacher') setView('teacher');
      else if (!res.session.profile.onboardingCompletedAt) setView('onboarding');
      else setView('dashboard');
    },
    [refreshCatalog, showToast]
  );

  const register = useCallback(
    async (payload: {
      name: string;
      email: string;
      password: string;
      college?: string;
      graduationYear?: number;
      preferredLanguage?: ProgrammingLanguage;
    }) => {
      const res = await apiFetch<{ token: string; session: AuthSessionUser }>(
        '/api/auth/register',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
      setMemoryToken(res.token);
      setSession(res.session);
      void refreshCatalog();
      if (res.session.user.role === 'student' && !res.session.profile.onboardingCompletedAt) {
        setView('onboarding');
        showToast(`Account created! Welcome to Launchpad, ${res.session.user.name}.`, 'success');
      } else {
        setView('dashboard');
        showToast('Account created successfully.', 'success');
      }
    },
    [refreshCatalog, showToast]
  );

  const logout = useCallback(async () => {
    setLoggingOut(true);
    let backendRevoked = false;
    let logoutError: string | null = null;
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
      backendRevoked = true;
    } catch (err) {
      logoutError = err instanceof Error ? err.message : 'Server session revocation failed.';
    } finally {
      setMemoryToken(null);
      setSession(null);
      setTourOpen(false);
      setUserProgress({});
      setUserBookmarks([]);
      setUserNotes({});
      setUserRoadmapProgress({});
      setAuthMode('login');
      setView('auth');
      setLoggingOut(false);
    }
    if (backendRevoked) {
      showToast('Signed out successfully.', 'info');
    } else {
      showToast(
        `Signed out locally, but the server could not confirm session revocation (${logoutError}).`,
        'error'
      );
    }
  }, [showToast]);

  const startProductTour = useCallback(() => {
    setView('dashboard');
    setTourOpen(true);
  }, []);

  const completeProductTour = useCallback(async () => {
    setTourOpen(false);
    if (!session) return;
    try {
      const res = await apiFetch<{ session: AuthSessionUser }>('/api/profile/tour-complete', {
        method: 'POST',
      });
      setSession(res.session);
    } catch {
      // non-blocking; tour is closed locally
    }
  }, [session]);

  const toggleProblemSolved = useCallback(
    async (problemId: string, nextSolved: boolean) => {
      if (!session) {
        setAuthMode('login');
        setView('auth');
        showToast('Sign in to save your solved progress.', 'info');
        return;
      }
      const res = await apiFetch<{ progress: UserProblemProgress; session: AuthSessionUser }>(
        '/api/progress/problem',
        {
          method: 'POST',
          body: JSON.stringify({ problemId, solved: nextSolved }),
        }
      );
      setUserProgress((prev) => ({ ...prev, [problemId]: res.progress }));
      setSession(res.session);
      showToast(nextSolved ? 'Marked as solved.' : 'Marked as unsolved.', 'success');
    },
    [session, showToast]
  );

  const toggleBookmark = useCallback(
    async (problemId: string) => {
      if (!session) {
        setAuthMode('login');
        setView('auth');
        showToast('Sign in to bookmark problems.', 'info');
        return;
      }
      const res = await apiFetch<{ bookmarked: boolean }>('/api/bookmarks/toggle', {
        method: 'POST',
        body: JSON.stringify({ problemId }),
      });
      setUserBookmarks((prev) =>
        res.bookmarked ? Array.from(new Set([...prev, problemId])) : prev.filter((id) => id !== problemId)
      );
      showToast(res.bookmarked ? 'Added to bookmarks.' : 'Removed from bookmarks.', 'info');
    },
    [session, showToast]
  );

  const saveNote = useCallback(
    async (problemId: string, content: string) => {
      if (!session) {
        setAuthMode('login');
        setView('auth');
        showToast('Sign in to save personal notes.', 'info');
        return;
      }
      const res = await apiFetch<{ note: UserNotes }>(`/api/notes/${problemId}`, {
        method: 'PUT',
        body: JSON.stringify({ content }),
      });
      setUserNotes((prev) => ({ ...prev, [problemId]: res.note }));
      showToast('Personal notes saved.', 'success');
    },
    [session, showToast]
  );

  const toggleRoadmapModule = useCallback(
    async (roadmapId: string, moduleId: string, completed: boolean) => {
      if (!session) {
        setAuthMode('login');
        setView('auth');
        showToast('Sign in to track roadmap completion.', 'info');
        return;
      }
      const res = await apiFetch<{ completedModuleIds: string[]; session: AuthSessionUser }>(
        '/api/progress/roadmap',
        {
          method: 'POST',
          body: JSON.stringify({ roadmapId, moduleId, completed }),
        }
      );
      setUserRoadmapProgress((prev) => ({ ...prev, [roadmapId]: res.completedModuleIds }));
      setSession(res.session);
      showToast(completed ? 'Module completed.' : 'Module unmarked.', 'success');
    },
    [session, showToast]
  );

  const togglePlacementTopic = useCallback(
    async (topicId: string, completed: boolean) => {
      if (!session) {
        setAuthMode('login');
        setView('auth');
        showToast('Sign in to track placement preparation.', 'info');
        return;
      }
      const res = await apiFetch<{ completedPlacementTopics: string[] }>('/api/progress/placement', {
        method: 'POST',
        body: JSON.stringify({ topicId, completed }),
      });
      setSession((prev) =>
        prev ? { ...prev, completedPlacementTopics: res.completedPlacementTopics } : prev
      );
      showToast(completed ? 'Topic marked reviewed.' : 'Topic unmarked.', 'info');
    },
    [session, showToast]
  );

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        view,
        authMode,
        activeSheetId,
        activeProblemSlug,
        activeRoadmapId,
        navigate,
        session,
        authLoading,
        catalogLoading,
        sheets,
        topics,
        problems,
        roadmaps,
        dailyChallenge,
        userProgress,
        userBookmarks,
        userNotes,
        userRoadmapProgress,
        toasts,
        showToast,
        dismissToast,
        searchOpen,
        setSearchOpen,
        refreshAll,
        login,
        register,
        logout,
        loggingOut,
        tourOpen,
        setTourOpen,
        startProductTour,
        completeProductTour,
        toggleProblemSolved,
        toggleBookmark,
        saveNote,
        toggleRoadmapModule,
        togglePlacementTopic,
        setSessionDirect: setSession,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
