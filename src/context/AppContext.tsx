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
  | 'prephub'
  | 'paths'
  | 'learn'
  | 'sheets'
  | 'problem'
  | 'roadmaps'
  | 'planner'
  | 'practice'
  | 'sql'
  | 'placement'
  | 'academics'
  | 'assessments'
  | 'teacher'
  | 'profile'
  | 'achievements'
  | 'blogs'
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
  courseId?: string;
  pathSlug?: string;
  pathLessonId?: string;
  authMode?: 'login' | 'register';
}

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated' | 'error';

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  view: AppView;
  authMode: 'login' | 'register';
  activeSheetId: string;
  activeProblemSlug: string;
  activeRoadmapId: string;
  activePathSlug: string | null;
  activePathLessonId: string | null;
  navigate: (nextView: AppView, opts?: NavigateOptions) => void;
  session: AuthSessionUser | null;
  authLoading: boolean;
  authStatus: AuthStatus;
  authError: string | null;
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

const KNOWN_VIEWS: ReadonlySet<AppView> = new Set<AppView>([
  'landing',
  'auth',
  'onboarding',
  'dashboard',
  'prephub',
  'paths',
  'learn',
  'sheets',
  'problem',
  'roadmaps',
  'planner',
  'practice',
  'sql',
  'placement',
  'academics',
  'assessments',
  'teacher',
  'profile',
  'achievements',
  'blogs',
  'admin',
]);

const PUBLIC_VIEWS: ReadonlySet<AppView> = new Set<AppView>(['landing', 'auth']);
const RETURN_STORAGE_KEY = 'launchpad_return_to';
const SAFE_COURSE_ID_RE = /^[a-zA-Z0-9_-]{1,80}$/;

export interface ParsedRoute {
  view: AppView | null;
  problemSlug?: string;
  sheetId?: string;
  roadmapId?: string;
  courseId?: string;
  pathSlug?: string;
  pathLessonId?: string;
}

function parseUrlRoute(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { view: null };
  let parts: string[];
  try {
    parts = clean.slice(1).split('/').map((s) => decodeURIComponent(s));
  } catch {
    return { view: null };
  }
  if (parts[0] === 'prep' && !parts[1]) return { view: 'prephub' };
  if (parts[0] === 'aptitude' && !parts[1]) return { view: 'learn' };
  if (parts[0] === 'paths') {
    if (parts[1] && parts[2]) return { view: 'paths', pathSlug: parts[1], pathLessonId: parts[2] };
    if (parts[1]) return { view: 'paths', pathSlug: parts[1] };
    return { view: 'paths' };
  }
  if (parts[0] === 'problems' && parts[1]) return { view: 'problem', problemSlug: parts[1] };
  if (parts[0] === 'sheets' && parts[1]) return { view: 'sheets', sheetId: parts[1] };
  if (parts[0] === 'roadmaps' && parts[1]) return { view: 'roadmaps', roadmapId: parts[1] };
  if (KNOWN_VIEWS.has(parts[0] as AppView)) return { view: parts[0] as AppView };
  return { view: null };
}

function buildUrlPath(
  view: AppView,
  problemSlug?: string,
  sheetId?: string,
  roadmapId?: string,
  pathSlug?: string,
  pathLessonId?: string
): string {
  if (view === 'landing') return '/';
  if (view === 'paths' && pathSlug && pathLessonId) {
    return `/paths/${encodeURIComponent(pathSlug)}/${encodeURIComponent(pathLessonId)}`;
  }
  if (view === 'paths' && pathSlug) return `/paths/${encodeURIComponent(pathSlug)}`;
  if (view === 'problem' && problemSlug) return `/problems/${encodeURIComponent(problemSlug)}`;
  if (view === 'sheets' && sheetId) return `/sheets/${encodeURIComponent(sheetId)}`;
  if (view === 'roadmaps' && roadmapId) return `/roadmaps/${encodeURIComponent(roadmapId)}`;
  return `/${view}`;
}

export function sanitizeReturnPath(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  // Must be a single-slash internal path; reject protocol-relative, backslashes, schemes, and control chars
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) return null;
  if (/[\u0000-\u001F\u007F\\]/.test(trimmed)) return null;
  if (trimmed.includes('://')) return null;
  try {
    const decodedOnce = decodeURIComponent(trimmed);
    if (decodedOnce.startsWith('//') || decodedOnce.includes('://') || decodedOnce.includes('\\')) return null;
    const url = new URL(trimmed, 'https://launchpad.local');
    if (url.origin !== 'https://launchpad.local') return null;
    const parsed = parseUrlRoute(url.pathname);
    if (!parsed.view || PUBLIC_VIEWS.has(parsed.view) || parsed.view === 'onboarding') return null;
    const canonical = buildUrlPath(parsed.view, parsed.problemSlug, parsed.sheetId, parsed.roadmapId, parsed.pathSlug, parsed.pathLessonId);
    const course = url.searchParams.get('course');
    if (parsed.view === 'learn' && course && SAFE_COURSE_ID_RE.test(course)) {
      return `${canonical}?course=${encodeURIComponent(course)}`;
    }
    return canonical;
  } catch {
    return null;
  }
}

function readStoredReturnPath(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const fromQuery = new URLSearchParams(window.location.search).get('next');
    const safeQuery = sanitizeReturnPath(fromQuery);
    if (safeQuery) return safeQuery;
    return sanitizeReturnPath(window.sessionStorage.getItem(RETURN_STORAGE_KEY));
  } catch {
    return null;
  }
}

function persistReturnPath(safePath: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (safePath) window.sessionStorage.setItem(RETURN_STORAGE_KEY, safePath);
    else window.sessionStorage.removeItem(RETURN_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function resolvePostAuthDestination(
  sessionUser: AuthSessionUser,
  rawReturnPath: string | null
): { view: AppView; problemSlug?: string; sheetId?: string; roadmapId?: string; courseId?: string } {
  const roleDefault: AppView =
    sessionUser.user.role === 'admin'
      ? 'admin'
      : sessionUser.user.role === 'teacher'
      ? 'teacher'
      : 'dashboard';

  if (sessionUser.user.role === 'student' && !sessionUser.profile.onboardingCompletedAt) {
    return { view: 'onboarding' };
  }

  const safePath = sanitizeReturnPath(rawReturnPath);
  if (!safePath) return { view: roleDefault };

  try {
    const url = new URL(safePath, 'https://launchpad.local');
    const parsed = parseUrlRoute(url.pathname);
    if (!parsed.view || PUBLIC_VIEWS.has(parsed.view) || parsed.view === 'onboarding') {
      return { view: roleDefault };
    }
    if (parsed.view === 'admin' && sessionUser.user.role !== 'admin') {
      return { view: roleDefault };
    }
    if (
      parsed.view === 'teacher' &&
      sessionUser.user.role !== 'teacher' &&
      sessionUser.user.role !== 'admin'
    ) {
      return { view: roleDefault };
    }
    const course = url.searchParams.get('course');
    return {
      view: parsed.view,
      problemSlug: parsed.problemSlug,
      sheetId: parsed.sheetId,
      roadmapId: parsed.roadmapId,
      courseId: course && SAFE_COURSE_ID_RE.test(course) ? course : undefined,
    };
  } catch {
    return { view: roleDefault };
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('launchpad_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'dark';
  });

  const [view, setView] = useState<AppView>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeSheetId, setActiveSheetId] = useState<string>('sheet-launchpad-core');
  const [activeProblemSlug, setActiveProblemSlug] = useState<string>('pair-sum-indices');
  const [activeRoadmapId, setActiveRoadmapId] = useState<string>('rm-launchpad-dsa');
  const [activePathSlug, setActivePathSlug] = useState<string | null>(null);
  const [activePathLessonId, setActivePathLessonId] = useState<string | null>(null);

  const [session, setSession] = useState<AuthSessionUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [authStatus, setAuthStatus] = useState<AuthStatus>('loading');
  const [authError, setAuthError] = useState<string | null>(null);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(true);
  const initStartedRef = useRef<boolean>(false);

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
  const [pendingReturnPath, setPendingReturnPath] = useState<string | null>(null);
  const oauthHandledRef = useRef<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#090909' : '#F6F5F1');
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
        if (!session) return;
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [session]);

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
    const oauthErrParam = params?.get('auth_error');
    const authSuccess = params?.get('auth_success');
    const authCode = params?.get('auth_code');

    if (oauthErrParam) {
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
    setAuthError(null);
    try {
      const me = await apiFetch<{ session: AuthSessionUser | null }>('/api/auth/me');
      resolvedSession = me.session;
      setSession(me.session);
      setAuthStatus(me.session ? 'authenticated' : 'unauthenticated');
    } catch (err) {
      meFailed = true;
      setAuthError(err instanceof Error ? err.message : 'Unable to verify your session.');
      setAuthStatus('error');
    } finally {
      setAuthLoading(false);
    }

    if (authSuccess === 'google') {
      if (resolvedSession) {
        const dest = resolvePostAuthDestination(resolvedSession, readStoredReturnPath());
        persistReturnPath(null);
        setPendingReturnPath(null);
        if (dest.problemSlug) setActiveProblemSlug(dest.problemSlug);
        if (dest.sheetId) setActiveSheetId(dest.sheetId);
        if (dest.roadmapId) setActiveRoadmapId(dest.roadmapId);
        if (dest.courseId) {
          try {
            window.sessionStorage.setItem('launchpad_learn_mode', 'workspace');
            window.sessionStorage.setItem('launchpad_learn_course', dest.courseId);
          } catch {
            // ignore storage errors
          }
        }
        if (dest.view === 'onboarding') {
          setView('onboarding');
          showToast(`Welcome to Launchpad, ${resolvedSession.user.name}! Let's personalize your setup.`, 'success');
        } else {
          showToast(`Signed in with Google as ${resolvedSession.user.name}.`, 'success');
          setView(dest.view);
        }
      } else {
        setAuthMode('login');
        setView('auth');
        showToast(
          'Google sign-in verified, but your browser did not retain the session. Please try again or use email/password.',
          'error'
        );
      }
    } else if (resolvedSession && !oauthErrParam && !meFailed) {
      // Restore URL deep-link first (respecting safe ?next=), falling back to last workspace view or role default
      const urlRoute = typeof window !== 'undefined' ? parseUrlRoute(window.location.pathname) : { view: null };
      const storedReturn = readStoredReturnPath();
      let savedView: AppView | null = urlRoute.view && !PUBLIC_VIEWS.has(urlRoute.view) ? urlRoute.view : null;
      try {
        if (!savedView && storedReturn) {
          const dest = resolvePostAuthDestination(resolvedSession, storedReturn);
          savedView = dest.view;
          if (dest.problemSlug) setActiveProblemSlug(dest.problemSlug);
          if (dest.sheetId) setActiveSheetId(dest.sheetId);
          if (dest.roadmapId) setActiveRoadmapId(dest.roadmapId);
          if (dest.courseId) {
            window.sessionStorage.setItem('launchpad_learn_mode', 'workspace');
            window.sessionStorage.setItem('launchpad_learn_course', dest.courseId);
          }
          persistReturnPath(null);
          setPendingReturnPath(null);
        }
        if (!savedView) {
          const raw = window.sessionStorage.getItem('launchpad_last_view');
          if (raw && !PUBLIC_VIEWS.has(raw as AppView) && KNOWN_VIEWS.has(raw as AppView)) {
            savedView = raw as AppView;
          }
        }
        const savedSlug = urlRoute.problemSlug || window.sessionStorage.getItem('launchpad_last_problem');
        if (savedSlug && !storedReturn) setActiveProblemSlug(savedSlug);
        const savedSheet = urlRoute.sheetId || window.sessionStorage.getItem('launchpad_last_sheet');
        if (savedSheet && !storedReturn) setActiveSheetId(savedSheet);
        if (urlRoute.roadmapId) setActiveRoadmapId(urlRoute.roadmapId);
        if (urlRoute.pathSlug) setActivePathSlug(urlRoute.pathSlug);
        if (urlRoute.pathLessonId) setActivePathLessonId(urlRoute.pathLessonId);
      } catch {
        // ignore storage errors
      }
      setView((curr) => {
        if (curr !== 'landing') return curr;
        if (resolvedSession!.user.role === 'student' && !resolvedSession!.profile.onboardingCompletedAt) {
          return 'onboarding';
        }
        if (savedView && savedView !== 'onboarding') {
          if (savedView === 'admin' && resolvedSession!.user.role !== 'admin') return 'dashboard';
          if (
            savedView === 'teacher' &&
            resolvedSession!.user.role !== 'teacher' &&
            resolvedSession!.user.role !== 'admin'
          ) {
            return 'dashboard';
          }
          return savedView;
        }
        if (resolvedSession!.user.role === 'admin') return 'admin';
        if (resolvedSession!.user.role === 'teacher') return 'teacher';
        return 'dashboard';
      });
    } else if (!resolvedSession && !oauthErrParam && !meFailed && typeof window !== 'undefined') {
      // STRICT AUTH GATE: only `/` (landing) and `/auth` are publicly accessible.
      const urlRoute = parseUrlRoute(window.location.pathname);
      if (urlRoute.view === 'auth') {
        const rawNext = params?.get('next');
        const safeNext = sanitizeReturnPath(rawNext);
        if (safeNext) {
          persistReturnPath(safeNext);
          setPendingReturnPath(safeNext);
        } else if (rawNext) {
          // Reject external/invalid ?next= and strip it from the URL
          persistReturnPath(null);
          setPendingReturnPath(null);
          params?.delete('next');
          const cleanSearch = params?.toString() || '';
          window.history.replaceState({}, '', `/auth${cleanSearch ? `?${cleanSearch}` : ''}`);
        }
        setAuthMode('login');
        setView('auth');
      } else if (urlRoute.view && !PUBLIC_VIEWS.has(urlRoute.view)) {
        const rawCandidate = `${window.location.pathname}${window.location.search}`;
        const safeNext = sanitizeReturnPath(rawCandidate);
        persistReturnPath(safeNext);
        setPendingReturnPath(safeNext);
        setAuthMode('login');
        setView('auth');
      }
    }

    if (resolvedSession) {
      await refreshCatalog();
    } else {
      setCatalogLoading(false);
    }
  }, [refreshCatalog, showToast]);

  useEffect(() => {
    if (initStartedRef.current) return;
    initStartedRef.current = true;
    void refreshAll();
  }, [refreshAll]);

  // Persist non-sensitive UI view state (never auth tokens!) & sync clean shareable URLs
  useEffect(() => {
    try {
      if (view !== 'landing' && view !== 'auth') {
        window.sessionStorage.setItem('launchpad_last_view', view);
      }
      window.sessionStorage.setItem('launchpad_last_problem', activeProblemSlug);
      window.sessionStorage.setItem('launchpad_last_sheet', activeSheetId);
    } catch {
      // ignore storage errors
    }

    if (typeof window !== 'undefined' && authStatus !== 'loading') {
      const qs = window.location.search;
      // Do not disturb active OAuth redirect query parameters
      if (!qs.includes('auth_success') && !qs.includes('auth_error') && !qs.includes('auth_code')) {
        const baseTarget = buildUrlPath(
          view,
          activeProblemSlug,
          activeSheetId,
          activeRoadmapId,
          activePathSlug ?? undefined,
          activePathLessonId ?? undefined
        );
        const safePending = view === 'auth' ? sanitizeReturnPath(pendingReturnPath) : null;
        const targetUrl =
          view === 'auth' && safePending
            ? `/auth?next=${encodeURIComponent(safePending)}`
            : baseTarget;
        const currentUrl = `${window.location.pathname}${window.location.search}`;
        if (currentUrl !== targetUrl) {
          const isAuthRedirect = view === 'auth' && !PUBLIC_VIEWS.has(parseUrlRoute(window.location.pathname).view || 'landing');
          if (isAuthRedirect) {
            window.history.replaceState({ view }, '', targetUrl);
          } else {
            window.history.pushState({ view }, '', targetUrl);
          }
        }
      }
    }
  }, [view, activeProblemSlug, activeSheetId, activeRoadmapId, activePathSlug, activePathLessonId, authStatus, pendingReturnPath]);

  // Browser Back / Forward navigation support (auth-gated)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const parsed = parseUrlRoute(window.location.pathname);
      if (parsed.problemSlug) setActiveProblemSlug(parsed.problemSlug);
      if (parsed.sheetId) setActiveSheetId(parsed.sheetId);
      if (parsed.roadmapId) setActiveRoadmapId(parsed.roadmapId);
      setActivePathSlug(parsed.pathSlug || null);
      setActivePathLessonId(parsed.pathLessonId || null);
      const next: AppView =
        parsed.view ||
        (session
          ? session.user.role === 'admin'
            ? 'admin'
            : session.user.role === 'teacher'
            ? 'teacher'
            : 'dashboard'
          : 'landing');
      if (!session && !PUBLIC_VIEWS.has(next)) {
        const safeNext = sanitizeReturnPath(`${window.location.pathname}${window.location.search}`);
        persistReturnPath(safeNext);
        setPendingReturnPath(safeNext);
        setAuthMode('login');
        setView('auth');
        return;
      }
      if (next === 'admin' && session?.user.role !== 'admin') return;
      if (next === 'teacher' && session?.user.role !== 'teacher' && session?.user.role !== 'admin') return;
      setView(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [session]);

  const navigate = useCallback(
    (nextView: AppView, opts?: NavigateOptions) => {
      if (opts?.authMode) setAuthMode(opts.authMode);

      // STRICT AUTH GATE: every workspace view requires authentication
      if (!PUBLIC_VIEWS.has(nextView) && !session && !authLoading) {
        const basePath = buildUrlPath(
          nextView,
          opts?.problemSlug,
          opts?.sheetId,
          opts?.roadmapId,
          opts?.pathSlug,
          opts?.pathLessonId
        );
        const rawTarget =
          nextView === 'learn' && opts?.courseId && SAFE_COURSE_ID_RE.test(opts.courseId)
            ? `${basePath}?course=${encodeURIComponent(opts.courseId)}`
            : basePath;
        const safeNext = sanitizeReturnPath(rawTarget);
        persistReturnPath(safeNext);
        setPendingReturnPath(safeNext);
        if (!opts?.authMode) setAuthMode('login');
        setView('auth');
        showToast('Sign in or create an account to continue.', 'info');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (opts?.sheetId) setActiveSheetId(opts.sheetId);
      if (opts?.problemSlug) setActiveProblemSlug(opts.problemSlug);
      if (opts?.roadmapId) setActiveRoadmapId(opts.roadmapId);
      if (nextView === 'paths') {
        setActivePathSlug(opts?.pathSlug ?? null);
        setActivePathLessonId(opts?.pathLessonId ?? null);
      }
      if (opts?.courseId && SAFE_COURSE_ID_RE.test(opts.courseId)) {
        try {
          window.sessionStorage.setItem('launchpad_learn_mode', 'workspace');
          window.sessionStorage.setItem('launchpad_learn_course', opts.courseId);
        } catch {
          // ignore storage errors
        }
      }

      if (nextView === 'auth' && !session) {
        if (!opts?.authMode) setAuthMode('login');
      }

      if (nextView === 'admin' && session && session.user.role !== 'admin') {
        showToast('Administrator access required.', 'error');
        return;
      }

      if (
        nextView === 'teacher' &&
        session &&
        session.user.role !== 'teacher' &&
        session.user.role !== 'admin'
      ) {
        showToast('Faculty access required.', 'error');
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
      const dest = resolvePostAuthDestination(res.session, pendingReturnPath || readStoredReturnPath());
      persistReturnPath(null);
      setPendingReturnPath(null);
      if (dest.problemSlug) setActiveProblemSlug(dest.problemSlug);
      if (dest.sheetId) setActiveSheetId(dest.sheetId);
      if (dest.roadmapId) setActiveRoadmapId(dest.roadmapId);
      if (dest.courseId) {
        try {
          window.sessionStorage.setItem('launchpad_learn_mode', 'workspace');
          window.sessionStorage.setItem('launchpad_learn_course', dest.courseId);
        } catch {
          // ignore storage errors
        }
      }
      setMemoryToken(res.token);
      setSession(res.session);
      setAuthStatus('authenticated');
      setAuthError(null);
      void refreshCatalog();
      showToast(`Welcome back, ${res.session.user.name}.`, 'success');
      setView(dest.view);
    },
    [pendingReturnPath, refreshCatalog, showToast]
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
      const dest = resolvePostAuthDestination(res.session, pendingReturnPath || readStoredReturnPath());
      persistReturnPath(null);
      setPendingReturnPath(null);
      if (dest.problemSlug) setActiveProblemSlug(dest.problemSlug);
      if (dest.sheetId) setActiveSheetId(dest.sheetId);
      if (dest.roadmapId) setActiveRoadmapId(dest.roadmapId);
      if (dest.courseId) {
        try {
          window.sessionStorage.setItem('launchpad_learn_mode', 'workspace');
          window.sessionStorage.setItem('launchpad_learn_course', dest.courseId);
        } catch {
          // ignore storage errors
        }
      }
      setMemoryToken(res.token);
      setSession(res.session);
      setAuthStatus('authenticated');
      setAuthError(null);
      void refreshCatalog();
      if (res.session.user.role === 'student' && !res.session.profile.onboardingCompletedAt) {
        setView('onboarding');
        showToast(`Account created! Welcome to Launchpad, ${res.session.user.name}.`, 'success');
      } else {
        setView(dest.view);
        showToast('Account created successfully.', 'success');
      }
    },
    [pendingReturnPath, refreshCatalog, showToast]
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
      setAuthStatus('unauthenticated');
      setTourOpen(false);
      setSearchOpen(false);
      setPendingReturnPath(null);
      setSheets([]);
      setTopics([]);
      setProblems([]);
      setRoadmaps([]);
      setDailyChallenge(null);
      setUserProgress({});
      setUserBookmarks([]);
      setUserNotes({});
      setUserRoadmapProgress({});
      try {
        window.sessionStorage.removeItem(RETURN_STORAGE_KEY);
        window.sessionStorage.removeItem('launchpad_last_view');
        window.sessionStorage.removeItem('launchpad_last_problem');
        window.sessionStorage.removeItem('launchpad_last_sheet');
        window.sessionStorage.removeItem('launchpad_learn_mode');
        window.sessionStorage.removeItem('launchpad_learn_course');
        window.sessionStorage.removeItem('launchpad_learn_lesson');
      } catch {
        // ignore storage errors
      }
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
      const res = await apiFetch<{ progress: UserProblemProgress; session?: AuthSessionUser }>(
        '/api/progress/problem',
        {
          method: 'POST',
          body: JSON.stringify({ problemId, solved: nextSolved }),
        }
      );
      setUserProgress((prev) => ({ ...prev, [problemId]: res.progress }));
      if (res.session) {
        setSession(res.session);
      }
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
      const res = await apiFetch<{ completedModuleIds: string[]; session?: AuthSessionUser }>(
        '/api/progress/roadmap',
        {
          method: 'POST',
          body: JSON.stringify({ roadmapId, moduleId, completed }),
        }
      );
      setUserRoadmapProgress((prev) => ({ ...prev, [roadmapId]: res.completedModuleIds }));
      if (res.session) {
        setSession(res.session);
      }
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
        activePathSlug,
        activePathLessonId,
        navigate,
        session,
        authLoading,
        authStatus,
        authError,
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
