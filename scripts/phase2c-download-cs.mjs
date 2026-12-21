import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const REPO = 'JayrajSinh16/CS-Fundamentals-Interview';
const BRANCH = 'main';
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/${BRANCH}`;

const DIR_MAP = {
  CN: 'data/educational-library/computer-networks',
  DBMS: 'data/educational-library/dbms',
  OOPS: 'data/educational-library/oop',
  OS_COA: 'data/educational-library/operating-systems',
  REST_API: 'data/educational-library/system-design/rest-api',
  System_Design: 'data/educational-library/system-design',
};

const SUBJECT_MAP = {
  CN: 'subj-cn',
  DBMS: 'subj-dbms',
  OOPS: 'subj-oop',
  OS_COA: 'subj-os',
  REST_API: 'subj-sysdesign',
  System_Design: 'subj-sysdesign',
};

const SQL_FILES = new Set([
  'aggregate-functions.md',
  'basic-sql-queries.md',
  'group-by-having-order.md',
  'sql-joins.md',
  'subqueries.md',
  'views-procedures-triggers.md',
]);

const JAVA_FILES = new Set([
  'advanced-java-topics.md',
  'collections-framework.md',
  'custom-exceptions.md',
  'exception-hierarchy.md',
  'final-keyword.md',
  'garbage-collection.md',
  'iteration-mechanisms.md',
  'java8-features.md',
  'jdk-jre-jvm.md',
  'list-implementations.md',
  'map-implementations.md',
  'memory-management.md',
  'multithreading-basics.md',
  'queue-implementations.md',
  'set-implementations.md',
  'static-keyword.md',
  'string-handling.md',
  'this-super-keywords.md',
  'throw-vs-throws.md',
  'try-catch-finally.md',
  'wrapper-classes.md',
]);

function stripExternal(md) {
  return md
    .replace(/^import\s+.*$/gm, '')
    .replace(/<[A-Z][A-Za-z0-9]*\s*\/>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|\.{0,2}\/|README)[^)]*\)/gi, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\.md(?:#[^)]*)?\)/gi, '$1')
    .replace(/https?:\/\/[^\s)>\]]+/gi, '')
    .replace(/<a\s+[^>]*href="[^"]*"[^>]*>(.*?)<\/a>/gi, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
}

const treeRes = await fetch(`https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`, {
  headers: { 'User-Agent': 'launchpad-phase2c-downloader' },
});
const treeData = await treeRes.json();
const mdFiles = (treeData.tree || []).filter(
  (x) =>
    x.type === 'blob' &&
    x.path.endsWith('.md') &&
    !x.path.endsWith('README.md') &&
    Object.keys(DIR_MAP).some((prefix) => x.path.startsWith(`${prefix}/`))
);

console.log(`Found ${mdFiles.length} MIT-licensed lesson files in ${REPO}. Downloading...`);

const lessons = [];
const BATCH = 12;

for (let i = 0; i < mdFiles.length; i += BATCH) {
  const chunk = mdFiles.slice(i, i + BATCH);
  await Promise.all(
    chunk.map(async (entry) => {
      const [topDir, fileName] = entry.path.split('/');
      const url = `${RAW_BASE}/${entry.path}`;
      const res = await fetch(url, { headers: { 'User-Agent': 'launchpad-phase2c-downloader' } });
      if (!res.ok) return;
      const raw = await res.text();

      let targetDir = DIR_MAP[topDir];
      let subjectId = SUBJECT_MAP[topDir];
      if (topDir === 'DBMS' && SQL_FILES.has(fileName)) {
        targetDir = 'data/educational-library/sql';
        subjectId = 'subj-sql';
      } else if (topDir === 'OOPS' && JAVA_FILES.has(fileName)) {
        targetDir = 'data/educational-library/java';
        subjectId = 'subj-java';
      }

      const fullDest = path.join(ROOT, targetDir, `csf-${fileName}`);
      fs.mkdirSync(path.dirname(fullDest), { recursive: true });
      fs.writeFileSync(fullDest, raw, 'utf8');

      const withoutCode = raw.replace(/```[\s\S]*?```/g, '');
      const h1 = withoutCode.match(/^#\s+(.+)$/m);
      const title = (h1?.[1] || fileName.replace(/\.md$/, '').replace(/-/g, ' '))
        .replace(/[*`#]/g, '')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();

      const cleanedContent = stripExternal(raw).slice(0, 14000);
      if (cleanedContent.length < 200) return;

      const contentId = `csf-${slugify(`${topDir}-${fileName.replace(/\.md$/, '')}`)}`;
      lessons.push({
        content_id: contentId,
        subject_id: subjectId,
        module_id: `mod-${slugify(topDir)}`,
        title,
        content_type: 'lesson_guide',
        difficulty: 'Medium',
        summary: cleanedContent.replace(/^#.*$/m, '').trim().slice(0, 200).replace(/\s+/g, ' '),
        content: cleanedContent,
        source_name: 'CS-Fundamentals-Interview',
        source_url: `https://github.com/${REPO}`,
        license: 'MIT',
        attribution: 'Copyright (c) 2025 Jayraj (MIT License)',
        origin: 'OPEN_LICENSED',
        verification_status: 'VERIFIED',
        publication_status: 'PUBLISHED',
        version: 1,
      });
    })
  );
}

lessons.sort((a, b) => a.subject_id.localeCompare(b.subject_id) || a.title.localeCompare(b.title));

fs.writeFileSync(
  path.join(ROOT, 'data/normalized/cs-fundamentals-lessons.json'),
  JSON.stringify(lessons, null, 2),
  'utf8'
);

const bySubject = {};
for (const l of lessons) {
  bySubject[l.subject_id] = (bySubject[l.subject_id] || 0) + 1;
}
console.log(JSON.stringify({ totalImported: lessons.length, bySubject }, null, 2));
