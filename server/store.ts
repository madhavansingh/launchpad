import fs from 'fs';
import path from 'path';
import type {
  Achievement,
  DailyChallenge,
  DSASheet,
  Problem,
  Roadmap,
  Subject,
  Topic,
  User,
  UserActivity,
  UserBookmark,
  UserLessonProgress,
  UserNotes,
  UserProblemProgress,
  UserProfile,
  UserQuizAttempt,
  UserRoadmapProgress,
} from '../src/types/launchpad.ts';
import { SEED_PROBLEMS, SEED_ROADMAPS, SEED_SHEETS, SEED_TOPICS } from '../src/data/seedCatalog.ts';
import { SEED_SUBJECTS } from '../src/data/curriculumLibrary.ts';

export interface StoredUser extends User {
  passwordHash: string;
  recoveryKeyHash: string;
}

export interface StoredSession {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: string;
  createdAt: string;
}

export interface StoreData {
  users: StoredUser[];
  profiles: UserProfile[];
  sessions: StoredSession[];
  adminPasscodeHash: string | null;
  sheets: DSASheet[];
  topics: Topic[];
  problems: Problem[];
  roadmaps: Roadmap[];
  subjects: Subject[];
  problemProgress: UserProblemProgress[];
  bookmarks: UserBookmark[];
  notes: UserNotes[];
  roadmapProgress: UserRoadmapProgress[];
  lessonProgress: UserLessonProgress[];
  quizAttempts: UserQuizAttempt[];
  dailyChallenge: DailyChallenge;
  activities: UserActivity[];
  achievements: Achievement[];
  placementCompletions: Record<string, string[]>;
}

function resolveStorePath(): { dir: string; file: string } {
  const candidates = [
    path.resolve(process.cwd(), 'data'),
    path.join('/tmp', 'launchpad-data'),
  ];
  for (const dir of candidates) {
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.accessSync(dir, fs.constants.W_OK);
      return { dir, file: path.join(dir, 'launchpad-store.json') };
    } catch {
      // try next candidate
    }
  }
  const fallback = path.join('/tmp', 'launchpad-data');
  return { dir: fallback, file: path.join(fallback, 'launchpad-store.json') };
}

const RESOLVED_STORE = resolveStorePath();
const DATA_DIR = RESOLVED_STORE.dir;
const STORE_PATH = RESOLVED_STORE.file;

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function pickDailyProblem(problems: Problem[], dateStr: string): string {
  if (problems.length === 0) return '';
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
  }
  return problems[hash % problems.length].id;
}

function createInitialStore(): StoreData {
  const today = todayIsoDate();
  return {
    users: [],
    profiles: [],
    sessions: [],
    adminPasscodeHash: null,
    sheets: structuredClone(SEED_SHEETS),
    topics: structuredClone(SEED_TOPICS),
    problems: structuredClone(SEED_PROBLEMS),
    roadmaps: structuredClone(SEED_ROADMAPS),
    subjects: structuredClone(SEED_SUBJECTS),
    problemProgress: [],
    bookmarks: [],
    notes: [],
    roadmapProgress: [],
    lessonProgress: [],
    quizAttempts: [],
    dailyChallenge: {
      id: `dc-${today}`,
      date: today,
      problemId: pickDailyProblem(SEED_PROBLEMS, today),
      bonusPoints: 50,
    },
    activities: [],
    achievements: [],
    placementCompletions: {},
  };
}

let cachedStore: StoreData | null = null;

function ensureDailyChallengeCurrent(store: StoreData): boolean {
  const today = todayIsoDate();
  if (store.dailyChallenge.date !== today || !store.problems.some((p) => p.id === store.dailyChallenge.problemId)) {
    store.dailyChallenge = {
      id: `dc-${today}`,
      date: today,
      problemId: pickDailyProblem(store.problems, today),
      bonusPoints: 50,
    };
    return true;
  }
  return false;
}

function ensureIndependentCatalog(store: StoreData): boolean {
  let changed = false;

  // Remove any legacy third-party imported records (no external TakeUForward/Blind-75 dependencies)
  const legacySheetIds = new Set(['sheet-striver-a2z', 'sheet-blind-75', 'sheet-launchpad-150']);
  const legacyRoadmapIds = new Set(['rm-complete-dsa', 'roadmap-dsa-foundations']);

  const prevSheets = store.sheets.length;
  store.sheets = store.sheets.filter((s) => !legacySheetIds.has(s.id));
  if (store.sheets.length !== prevSheets) changed = true;

  const prevTopics = store.topics.length;
  store.topics = store.topics.filter(
    (t) => !legacySheetIds.has(t.sheetId) && !t.id.startsWith('topic-a2z-') && t.id !== 'topic-arrays' && t.id !== 'topic-trees'
  );
  if (store.topics.length !== prevTopics) changed = true;

  const prevProbs = store.problems.length;
  store.problems = store.problems.filter(
    (p) => !p.id.startsWith('a2z-prob-') && p.id !== 'prob-two-sum' && p.id !== 'prob-valid-anagram'
  );
  if (store.problems.length !== prevProbs) changed = true;

  const prevRoadmaps = store.roadmaps.length;
  store.roadmaps = store.roadmaps.filter((r) => !legacyRoadmapIds.has(r.id));
  if (store.roadmaps.length !== prevRoadmaps) changed = true;

  // Idempotently ensure Launchpad's own original seed catalog & curriculum exist
  for (const sheet of SEED_SHEETS) {
    if (!store.sheets.some((s) => s.id === sheet.id)) {
      store.sheets.push(structuredClone(sheet));
      changed = true;
    }
  }
  for (const topic of SEED_TOPICS) {
    if (!store.topics.some((t) => t.id === topic.id)) {
      store.topics.push(structuredClone(topic));
      changed = true;
    }
  }
  for (const prob of SEED_PROBLEMS) {
    const existing = store.problems.find((p) => p.id === prob.id);
    if (!existing) {
      store.problems.push(structuredClone(prob));
      changed = true;
    } else if (JSON.stringify(existing.sheetMappings) !== JSON.stringify(prob.sheetMappings)) {
      existing.sheetMappings = structuredClone(prob.sheetMappings);
      changed = true;
    }
  }
  for (const rm of SEED_ROADMAPS) {
    if (!store.roadmaps.some((r) => r.id === rm.id)) {
      store.roadmaps.push(structuredClone(rm));
      changed = true;
    }
  }
  if (!Array.isArray(store.subjects)) {
    store.subjects = [];
    changed = true;
  }
  if (!Array.isArray(store.lessonProgress)) {
    store.lessonProgress = [];
    changed = true;
  }
  if (!Array.isArray(store.quizAttempts)) {
    store.quizAttempts = [];
    changed = true;
  }
  // Remove superseded composite subjects now split into dedicated subjects (lesson IDs are preserved)
  const supersededSubjects = new Set(['subj-languages', 'subj-core-cs']);
  const prevSubjs = store.subjects.length;
  store.subjects = store.subjects.filter((s) => !supersededSubjects.has(s.id));
  if (store.subjects.length !== prevSubjs) changed = true;

  for (const subj of SEED_SUBJECTS) {
    const existingSubj = store.subjects.find((s) => s.id === subj.id);
    if (!existingSubj) {
      store.subjects.push(structuredClone(subj));
      changed = true;
    } else {
      for (const mod of subj.modules) {
        const existingMod = existingSubj.modules.find((m) => m.id === mod.id);
        if (!existingMod) {
          existingSubj.modules.push(structuredClone(mod));
          changed = true;
        } else {
          for (const les of mod.lessons) {
            if (!existingMod.lessons.some((l) => l.id === les.id)) {
              existingMod.lessons.push(structuredClone(les));
              changed = true;
            }
          }
          for (const q of mod.quizzes) {
            if (!existingMod.quizzes.some((eq) => eq.id === q.id)) {
              existingMod.quizzes.push(structuredClone(q));
              changed = true;
            }
          }
        }
      }
    }
  }

  return changed;
}

export function getStore(): StoreData {
  if (cachedStore) {
    let dirty = ensureIndependentCatalog(cachedStore);
    if (ensureDailyChallengeCurrent(cachedStore)) dirty = true;
    if (dirty) {
      saveStore(cachedStore);
    }
    return cachedStore;
  }

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as StoreData;
      cachedStore = {
        ...createInitialStore(),
        ...parsed,
      };
      let dirty = ensureIndependentCatalog(cachedStore);
      if (ensureDailyChallengeCurrent(cachedStore)) dirty = true;
      if (dirty) {
        saveStore(cachedStore);
      }
      return cachedStore;
    }
  } catch (err) {
    console.error('Failed to read persisted store, initializing fresh store:', err);
  }

  cachedStore = createInitialStore();
  ensureIndependentCatalog(cachedStore);
  saveStore(cachedStore);
  return cachedStore;
}

export function saveStore(store: StoreData): void {
  cachedStore = store;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${STORE_PATH}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
    fs.renameSync(tmpPath, STORE_PATH);
  } catch (err) {
    console.error('Failed to persist store:', err);
  }
}

export function sanitizeUser(user: StoredUser): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export function isSafeAssetOrHttpsUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/src/assets/images/') && !url.includes('..')) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
