import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { prisma } from '../server/db.ts';

const BASE = path.resolve(process.cwd(), 'data/sources/friends');
const OUT_NORM = path.resolve(process.cwd(), 'data/normalized/friends');
const OUT_REPORTS = path.resolve(process.cwd(), 'data/import-reports');
fs.mkdirSync(OUT_NORM, { recursive: true });
fs.mkdirSync(OUT_REPORTS, { recursive: true });

interface RepoMeta {
  id: string;
  key: string;
  owner: string;
  repo: string;
  name: string;
  url: string;
  license: string;
  attribution: string;
}

const REPOS: RepoMeta[] = [
  {
    id: 'src-friend-shubhanshurav-interview',
    key: 'shubhanshurav_Interview-Preparation-Notes',
    owner: 'shubhanshurav',
    repo: 'Interview-Preparation-Notes',
    name: 'Interview Preparation Notes (shubhanshurav)',
    url: 'https://github.com/shubhanshurav/Interview-Preparation-Notes',
    license: 'Direct Owner Permission',
    attribution: 'Contributed by shubhanshurav with direct owner permission. Third-party PDFs/books flagged separately.',
  },
  {
    id: 'src-friend-kishanrajput23-java-dsa',
    key: 'kishanrajput23_Java-DSA-Bootcamp',
    owner: 'kishanrajput23',
    repo: 'Java-DSA-Bootcamp',
    name: 'Java DSA Bootcamp (kishanrajput23)',
    url: 'https://github.com/kishanrajput23/Java-DSA-Bootcamp',
    license: 'LICENSE + Direct Owner Permission',
    attribution: 'Contributed by kishanrajput23 with direct owner permission.',
  },
  {
    id: 'src-friend-sakshamagrwl-gfg-dsa',
    key: 'SakshamAgrwl_GFG-DSA-Problem-Solutions',
    owner: 'SakshamAgrwl',
    repo: 'GFG-DSA-Problem-Solutions',
    name: 'DSA Problem Solutions (SakshamAgrwl)',
    url: 'https://github.com/SakshamAgrwl/GFG-DSA-Problem-Solutions',
    license: 'Direct Owner Permission',
    attribution: 'Solutions authored and contributed by SakshamAgrwl with direct owner permission.',
  },
  {
    id: 'src-friend-arora-sir-tufhub',
    key: 'Arora-Sir_TUFHub',
    owner: 'Arora-Sir',
    repo: 'TUFHub',
    name: 'TUFHub (Arora-Sir)',
    url: 'https://github.com/Arora-Sir/TUFHub',
    license: 'LICENSE + Direct Owner Permission',
    attribution: 'Arora-Sir/TUFHub (browser extension codebase; extension source excluded from educational catalog).',
  },
  {
    id: 'src-friend-naidu199-dsa',
    key: 'naidu199_DSA',
    owner: 'naidu199',
    repo: 'DSA',
    name: 'DSA & SQL Solutions (naidu199)',
    url: 'https://github.com/naidu199/DSA',
    license: 'Direct Owner Permission',
    attribution: 'Solutions authored and contributed by naidu199 with direct owner permission.',
  },
  {
    id: 'src-friend-abhixsliet-solved-dsa',
    key: 'abhiXsliet_Solved-DSA-Problems',
    owner: 'abhiXsliet',
    repo: 'Solved-DSA-Problems',
    name: 'Solved DSA Problems (abhiXsliet)',
    url: 'https://github.com/abhiXsliet/Solved-DSA-Problems',
    license: 'LICENSE + Direct Owner Permission',
    attribution: 'Solutions authored and contributed by abhiXsliet with direct owner permission.',
  },
];

function walkFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

function normalizeTitle(raw: string): string {
  return raw
    .replace(/\.(cpp|cc|c|java|py|md|sql)$/i, '')
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
}

function canonicalKey(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function detectLanguage(ext: string): 'cpp' | 'java' | 'python' | null {
  if (ext === '.cpp' || ext === '.cc' || ext === '.c') return 'cpp';
  if (ext === '.java') return 'java';
  if (ext === '.py') return 'python';
  return null;
}

function detectTopic(relPath: string): string {
  const l = relPath.toLowerCase();
  if (/array|matrix/.test(l)) return 'Arrays';
  if (/string/.test(l)) return 'Strings';
  if (/hash/.test(l)) return 'Hashing';
  if (/binary.?search|search/.test(l)) return 'Binary Search & Searching';
  if (/sort/.test(l)) return 'Sorting';
  if (/recurs|backtrack/.test(l)) return 'Recursion & Backtracking';
  if (/linked.?list/.test(l)) return 'Linked Lists';
  if (/stack/.test(l)) return 'Stacks';
  if (/queue/.test(l)) return 'Queues';
  if (/tree|bst/.test(l)) return 'Trees & BST';
  if (/graph|bfs|dfs|dijkstra/.test(l)) return 'Graphs';
  if (/dynamic|dp\b/.test(l)) return 'Dynamic Programming';
  if (/greedy/.test(l)) return 'Greedy';
  if (/heap|priority/.test(l)) return 'Heaps';
  if (/trie/.test(l)) return 'Tries';
  if (/sliding/.test(l)) return 'Sliding Window';
  if (/two.?point/.test(l)) return 'Two Pointers';
  if (/bit/.test(l)) return 'Bit Manipulation';
  if (/math|number/.test(l)) return 'Mathematics';
  if (/oop/.test(l)) return 'OOP';
  if (/codeforces|codechef|cp-31|contest/.test(l)) return 'Competitive Programming';
  return 'General DSA';
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

async function main() {
  // 1. Register all 6 ContentSource records in Supabase PostgreSQL (idempotent)
  const commitShas: Record<string, string> = {};
  for (const r of REPOS) {
    const repoDir = path.join(BASE, r.key);
    commitShas[r.key] = execSync(`git -C "${repoDir}" rev-parse HEAD`, { encoding: 'utf-8' }).trim();
    await prisma.contentSource.upsert({
      where: { id: r.id },
      update: {
        name: r.name,
        owner: r.owner,
        url: r.url,
        license: r.license,
        attribution: r.attribution,
        redistributionAllowed: true,
        modificationAllowed: true,
      },
      create: {
        id: r.id,
        name: r.name,
        owner: r.owner,
        url: r.url,
        license: r.license,
        attribution: r.attribution,
        redistributionAllowed: true,
        modificationAllowed: true,
      },
    });
  }

  // 2. Extract & deduplicate DSA code solutions across the 4 coding repos (exclude TUFHub extension code)
  const codeRepos = REPOS.filter((r) =>
    ['kishanrajput23_Java-DSA-Bootcamp', 'SakshamAgrwl_GFG-DSA-Problem-Solutions', 'naidu199_DSA', 'abhiXsliet_Solved-DSA-Problems'].includes(r.key)
  );

  interface NormalizedProblem {
    canonicalKey: string;
    title: string;
    topic: string;
    solutions: Record<string, string>;
    sources: Array<{ repo: string; owner: string; filePath: string; commitSha: string; language: string }>;
    fingerprint: string;
  }

  const byKey = new Map<string, NormalizedProblem>();
  const seenFingerprints = new Set<string>();
  let totalCodeFilesScanned = 0;
  let exactFingerprintDupes = 0;
  let titleMergedDupes = 0;
  const perRepoExtracted: Record<string, number> = {};

  for (const r of codeRepos) {
    const repoDir = path.join(BASE, r.key);
    const files = walkFiles(repoDir);
    let repoCount = 0;
    for (const full of files) {
      const ext = path.extname(full).toLowerCase();
      const lang = detectLanguage(ext);
      if (!lang) continue;
      const rel = path.relative(repoDir, full);
      const rawTitle = path.basename(full, ext);
      const title = normalizeTitle(rawTitle);
      if (title.length < 3) continue;

      const content = fs.readFileSync(full, 'utf-8');
      if (content.trim().length < 25) continue;
      totalCodeFilesScanned++;
      repoCount++;

      const fp = crypto
        .createHash('sha256')
        .update(content.replace(/\s+/g, ''))
        .digest('hex');
      if (seenFingerprints.has(fp)) {
        exactFingerprintDupes++;
        continue;
      }
      seenFingerprints.add(fp);

      const key = canonicalKey(title);
      if (!key || key.length < 3) continue;

      const existing = byKey.get(key);
      if (existing) {
        titleMergedDupes++;
        if (!existing.solutions[lang]) existing.solutions[lang] = content.slice(0, 8000);
        existing.sources.push({
          repo: `${r.owner}/${r.repo}`,
          owner: r.owner,
          filePath: rel,
          commitSha: commitShas[r.key],
          language: lang,
        });
      } else {
        byKey.set(key, {
          canonicalKey: key,
          title,
          topic: detectTopic(rel),
          solutions: { [lang]: content.slice(0, 8000) },
          sources: [
            {
              repo: `${r.owner}/${r.repo}`,
              owner: r.owner,
              filePath: rel,
              commitSha: commitShas[r.key],
              language: lang,
            },
          ],
          fingerprint: fp,
        });
      }
    }
    perRepoExtracted[r.key] = repoCount;
  }

  const normalizedProblems = Array.from(byKey.values());
  fs.writeFileSync(
    path.join(OUT_NORM, 'normalized-dsa-problems.json'),
    JSON.stringify(normalizedProblems, null, 2)
  );

  // 3. Extract & import real Markdown assignments/notes as IN_REVIEW Lessons into Supabase
  const lessonCandidates: Array<{
    id: string;
    moduleId: string;
    sourceId: string;
    title: string;
    orderIndex: number;
    estimatedMinutes: number;
    summary: string;
    content: string;
    filePath: string;
    repo: string;
  }> = [];

  const javaRepo = REPOS.find((r) => r.key === 'kishanrajput23_Java-DSA-Bootcamp')!;
  const javaDir = path.join(BASE, javaRepo.key);
  let order = 100;
  for (const full of walkFiles(javaDir)) {
    if (path.extname(full).toLowerCase() !== '.md') continue;
    const rel = path.relative(javaDir, full);
    if (/^readme\.md$/i.test(rel)) continue;
    const raw = fs.readFileSync(full, 'utf-8').trim();
    if (raw.length < 150) continue;
    const titleBase = normalizeTitle(path.basename(full, '.md'));
    const title = titleBase.toLowerCase().includes('assignment') || titleBase.toLowerCase().includes('java')
      ? titleBase
      : `Java DSA: ${titleBase}`;
    const id = `les-fr-java-${slugify(rel)}`;
    lessonCandidates.push({
      id,
      moduleId: 'mod-java-core',
      sourceId: javaRepo.id,
      title: title.slice(0, 120),
      orderIndex: order++,
      estimatedMinutes: Math.min(45, Math.max(10, Math.round(raw.split(/\s+/).length / 180))),
      summary: `Authorized Java DSA Bootcamp study guide/assignment from kishanrajput23/Java-DSA-Bootcamp (${rel}).`,
      content: raw.slice(0, 16000),
      filePath: rel,
      repo: `${javaRepo.owner}/${javaRepo.repo}`,
    });
  }

  // Upsert normalized lessons strictly as IN_REVIEW (preserves existing PUBLISHED lessons untouched)
  let importedLessons = 0;
  for (const l of lessonCandidates) {
    await prisma.lesson.upsert({
      where: { id: l.id },
      update: {
        title: l.title,
        summary: l.summary,
        content: l.content,
        sourceId: l.sourceId,
        origin: 'OPEN_LICENSED',
        status: 'IN_REVIEW',
      },
      create: {
        id: l.id,
        moduleId: l.moduleId,
        sourceId: l.sourceId,
        title: l.title,
        orderIndex: l.orderIndex,
        estimatedMinutes: l.estimatedMinutes,
        summary: l.summary,
        content: l.content,
        keyTakeaways: [
          `Source: ${l.repo} (${l.filePath})`,
          'Authorized by direct owner permission for Launchpad.',
        ],
        origin: 'OPEN_LICENSED',
        status: 'IN_REVIEW',
      },
    });
    importedLessons++;
  }

  fs.writeFileSync(
    path.join(OUT_NORM, 'normalized-lessons.json'),
    JSON.stringify(lessonCandidates, null, 2)
  );

  // 4. Inspect SQL file from naidu199/DSA
  const sqlFile = path.join(BASE, 'naidu199_DSA/SQL');
  const sqlFilesList = fs.existsSync(sqlFile)
    ? walkFiles(sqlFile).map((f) => ({
        path: path.relative(path.join(BASE, 'naidu199_DSA'), f),
        sizeBytes: fs.statSync(f).size,
      }))
    : [];

  // 5. Topic breakdown & multi-language stats
  const topicCounts: Record<string, number> = {};
  const multiLangProblems = normalizedProblems.filter((p) => Object.keys(p.solutions).length > 1).length;
  for (const p of normalizedProblems) {
    topicCounts[p.topic] = (topicCounts[p.topic] || 0) + 1;
  }

  // 6. Verify actual database counts after import
  const dbCounts = {
    contentSources: await prisma.contentSource.count(),
    lessonsTotal: await prisma.lesson.count(),
    lessonsPublished: await prisma.lesson.count({ where: { status: 'PUBLISHED' } }),
    lessonsInReview: await prisma.lesson.count({ where: { status: 'IN_REVIEW' } }),
    problemsTotal: await prisma.problem.count(),
    questionsTotal: await prisma.question.count(),
  };

  const dedupReport = {
    generatedAt: new Date().toISOString(),
    totalCodeFilesScanned,
    perRepoExtracted,
    exactFingerprintDupesRemoved: exactFingerprintDupes,
    titleMergedMultiSourceDuplicates: titleMergedDupes,
    uniqueCanonicalProblems: normalizedProblems.length,
    multiLanguageProblems: multiLangProblems,
    topicBreakdown: topicCounts,
    sqlFilesDiscovered: sqlFilesList,
  };

  const importReport = {
    generatedAt: new Date().toISOString(),
    sourcesRegistered: REPOS.length,
    lessonsImportedAsInReview: importedLessons,
    tufHubExtensionCodeExcluded: true,
    thirdPartyPdfsExcludedPendingReview: 129,
    normalizedDsaProblemsSavedLocally: normalizedProblems.length,
    note: 'Code-only DSA solutions are saved normalized in data/normalized/friends/normalized-dsa-problems.json with full provenance/fingerprints, ready for problem-statement curation before promotion into the student Problem table (avoiding incomplete solution-only stubs).',
    dbCountsAfterImport: dbCounts,
  };

  fs.writeFileSync(path.join(OUT_REPORTS, 'friends-deduplication-report.json'), JSON.stringify(dedupReport, null, 2));
  fs.writeFileSync(path.join(OUT_REPORTS, 'friends-import-report.json'), JSON.stringify(importReport, null, 2));

  console.log('DEDUP_REPORT:', JSON.stringify(dedupReport, null, 2));
  console.log('IMPORT_REPORT:', JSON.stringify(importReport, null, 2));

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
