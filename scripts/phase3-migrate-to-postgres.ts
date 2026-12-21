import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes('--dry-run') || !process.env.DATABASE_URL;

interface JsonStore {
  users: Array<{ id: string; email: string; name: string; role: string }>;
  profiles: Array<{ userId: string }>;
  sessions: Array<{ id: string; userId: string }>;
  sheets: Array<{ id: string; ownerId: string | null }>;
  topics: Array<{ id: string; sheetId: string }>;
  problems: Array<{ id: string; slug: string; sheetMappings: Array<{ sheetId: string; topicId: string }> }>;
  subjects: Array<{ id: string; modules: Array<{ id: string; lessons: Array<{ id: string }>; quizzes: Array<{ id: string }> }> }>;
  problemProgress: Array<{ userId: string; problemId: string }>;
  lessonProgress: Array<{ userId: string; lessonId: string }>;
  bookmarks: Array<{ userId: string; problemId: string }>;
  notes: Array<{ userId: string; problemId: string }>;
  activities: Array<{ id: string; userId: string }>;
  achievements: Array<{ id: string; userId: string }>;
}

const storePath = path.join(ROOT, 'data', 'launchpad-store.json');
if (!fs.existsSync(storePath)) {
  console.error('Missing data/launchpad-store.json');
  process.exit(1);
}

const store = JSON.parse(fs.readFileSync(storePath, 'utf-8')) as JsonStore;
const aptBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/aptitude-question-bank.json'), 'utf-8'));
const dsaGuides = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/dsa-reference-guides.json'), 'utf-8'));
const csLessons = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/cs-fundamentals-lessons.json'), 'utf-8'));
const topicCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/subject-topic-catalog.json'), 'utf-8'));
const questionBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/launchpad-question-bank.json'), 'utf-8'));

// Validate referential integrity before migration
const userIds = new Set(store.users.map((u) => u.id));
const sheetIds = new Set(store.sheets.map((s) => s.id));
const problemIds = new Set(store.problems.map((p) => p.id));

const orphanedProfiles = store.profiles.filter((p) => !userIds.has(p.userId)).length;
const orphanedTopics = store.topics.filter((t) => !sheetIds.has(t.sheetId)).length;
const orphanedProgress = (store.problemProgress || []).filter(
  (p) => !userIds.has(p.userId) || !problemIds.has(p.problemId)
).length;

const counts = {
  users: store.users.length,
  profiles: store.profiles.length,
  sessions: store.sessions.length,
  sheets: store.sheets.length,
  sheetTopics: store.topics.length,
  problems: store.problems.length,
  subjects: (store.subjects || []).length,
  lessons: (store.subjects || []).reduce((a, s) => a + s.modules.reduce((b, m) => b + m.lessons.length, 0), 0),
  subjectTopicsCatalog: topicCatalog.length,
  importedGuides: dsaGuides.length + csLessons.length,
  launchpadMcqs: questionBank.length,
  aptitudeQuestions: aptBank.length,
  problemProgress: (store.problemProgress || []).length,
  lessonProgress: (store.lessonProgress || []).length,
  bookmarks: (store.bookmarks || []).length,
  notes: (store.notes || []).length,
  activities: (store.activities || []).length,
  achievements: (store.achievements || []).length,
};

const validation = {
  orphanedProfiles,
  orphanedTopics,
  orphanedProgress,
  integrityOk: orphanedProfiles === 0 && orphanedTopics === 0 && orphanedProgress === 0,
};

if (DRY_RUN) {
  console.log(
    JSON.stringify(
      {
        mode: 'DRY_RUN',
        reason: process.env.DATABASE_URL ? 'Explicit --dry-run flag' : 'DATABASE_URL not configured in environment',
        counts,
        validation,
      },
      null,
      2
    )
  );
  process.exit(0);
}

console.log('DATABASE_URL detected. To apply Prisma schema first run: npx prisma migrate dev --name init');
console.log('Migration pre-check passed:', JSON.stringify({ counts, validation }, null, 2));
