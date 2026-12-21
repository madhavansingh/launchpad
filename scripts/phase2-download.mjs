import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();

const DIRS = [
  'data/educational-library/dsa',
  'data/educational-library/cpp',
  'data/educational-library/java',
  'data/educational-library/python',
  'data/educational-library/dbms',
  'data/educational-library/operating-systems',
  'data/educational-library/computer-networks',
  'data/educational-library/oop',
  'data/educational-library/system-design',
  'data/educational-library/sql',
  'data/educational-library/aptitude',
  'data/educational-library/interview-preparation',
  'data/sources',
  'data/normalized',
  'data/import-reports',
];

for (const d of DIRS) {
  fs.mkdirSync(path.join(ROOT, d), { recursive: true });
}

async function download(url, destRel) {
  const res = await fetch(url, { headers: { 'User-Agent': 'launchpad-phase2-downloader' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const text = await res.text();
  const dest = path.join(ROOT, destRel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, text, 'utf8');
  return { destRel, url, bytes: Buffer.byteLength(text, 'utf8') };
}

const APTITUDE_BASE = 'https://raw.githubusercontent.com/rohanmistry231/CSE-Aptitude-Test-Practice-Hub/main';
const APTITUDE_FILES = [
  ['01 Quantitative Aptitude (Numerical Ability)/01 Basic/README.md', 'quant-basic.md'],
  ['01 Quantitative Aptitude (Numerical Ability)/02 Intermediate/README.md', 'quant-intermediate.md'],
  ['01 Quantitative Aptitude (Numerical Ability)/03 Advance/README.md', 'quant-advance.md'],
  ['02 Logical Reasoning (Analytical Ability)/01 Basic/README.md', 'logical-basic.md'],
  ['02 Logical Reasoning (Analytical Ability)/02 Intermediate/README.md', 'logical-intermediate.md'],
  ['02 Logical Reasoning (Analytical Ability)/03 Advance/README.md', 'logical-advance.md'],
  ['03 Verbal Ability (English Comprehension)/01 Basic/README.md', 'verbal-basic.md'],
  ['03 Verbal Ability (English Comprehension)/02 Intermediate/README.md', 'verbal-intermediate.md'],
  ['03 Verbal Ability (English Comprehension)/03 Advance/README.md', 'verbal-advance.md'],
  ['04 Data Interpretation and Analysis/01 Basic/README.md', 'di-basic.md'],
  ['04 Data Interpretation and Analysis/02 Intermediate/README.md', 'di-intermediate.md'],
  ['04 Data Interpretation and Analysis/03 Advance/README.md', 'di-advance.md'],
  ['05 Abstract Reasoning (Non-Verbal Reasoning)/01 Basic/README.md', 'abstract-basic.md'],
  ['05 Abstract Reasoning (Non-Verbal Reasoning)/02 Intermediate/README.md', 'abstract-intermediate.md'],
  ['05 Abstract Reasoning (Non-Verbal Reasoning)/03 Advance/README.md', 'abstract-advance.md'],
  ['06 Technical Aptitude (Basic Programming and AIML Concepts)/01 Basic/README.md', 'technical-basic.md'],
  ['06 Technical Aptitude (Basic Programming and AIML Concepts)/02 Intermediate/README.md', 'technical-intermediate.md'],
  ['06 Technical Aptitude (Basic Programming and AIML Concepts)/03 Advance/README.md', 'technical-advance.md'],
];

const HANDBOOK_BASE = 'https://raw.githubusercontent.com/yangshun/tech-interview-handbook/main/apps/website/contents/algorithms';
const HANDBOOK_FILES = [
  'array.md',
  'binary.md',
  'dynamic-programming.md',
  'graph.md',
  'hash-table.md',
  'heap.md',
  'interval.md',
  'linked-list.md',
  'matrix.md',
  'oop.md',
  'queue.md',
  'recursion.md',
  'sorting-searching.md',
  'stack.md',
  'string.md',
  'study-cheatsheet.md',
  'tree.md',
  'trie.md',
];

const TREKHLEB_BASE = 'https://raw.githubusercontent.com/trekhleb/javascript-algorithms/master/src';
const TREKHLEB_FILES = [
  ['algorithms/graph/dijkstra/README.md', 'algo-dijkstra.md'],
  ['algorithms/graph/breadth-first-search/README.md', 'algo-bfs.md'],
  ['algorithms/graph/depth-first-search/README.md', 'algo-dfs.md'],
  ['algorithms/graph/bellman-ford/README.md', 'algo-bellman-ford.md'],
  ['algorithms/graph/floyd-warshall/README.md', 'algo-floyd-warshall.md'],
  ['algorithms/graph/kruskal/README.md', 'algo-kruskal.md'],
  ['algorithms/sorting/merge-sort/README.md', 'algo-merge-sort.md'],
  ['algorithms/sorting/quick-sort/README.md', 'algo-quick-sort.md'],
  ['algorithms/search/binary-search/README.md', 'algo-binary-search.md'],
  ['data-structures/trie/README.md', 'ds-trie.md'],
  ['data-structures/heap/README.md', 'ds-heap.md'],
  ['data-structures/disjoint-set/README.md', 'ds-disjoint-set.md'],
];

const results = [];

console.log('Downloading CSE Aptitude Test Practice Hub (MIT)...');
for (const [remote, local] of APTITUDE_FILES) {
  const url = `${APTITUDE_BASE}/${remote.split('/').map(encodeURIComponent).join('/')}`;
  results.push(await download(url, `data/educational-library/aptitude/${local}`));
}

console.log('Downloading Tech Interview Handbook DSA/OOP guides (MIT)...');
for (const file of HANDBOOK_FILES) {
  const url = `${HANDBOOK_BASE}/${file}`;
  const targetDir = file === 'oop.md' ? 'oop' : 'dsa';
  results.push(await download(url, `data/educational-library/${targetDir}/tih-${file}`));
}

console.log('Downloading trekhleb/javascript-algorithms READMEs (MIT)...');
for (const [remote, local] of TREKHLEB_FILES) {
  const url = `${TREKHLEB_BASE}/${remote}`;
  results.push(await download(url, `data/educational-library/dsa/trekhleb-${local}`));
}

const sourceManifest = {
  generatedAt: new Date().toISOString(),
  totalFilesDownloaded: results.length,
  totalBytes: results.reduce((a, r) => a + r.bytes, 0),
  sources: [
    {
      id: 'cse-aptitude-hub',
      name: 'CSE-Aptitude-Test-Practice-Hub',
      owner: 'rohanmistry231',
      url: 'https://github.com/rohanmistry231/CSE-Aptitude-Test-Practice-Hub',
      license: 'MIT',
      licenseUrl: 'https://raw.githubusercontent.com/rohanmistry231/CSE-Aptitude-Test-Practice-Hub/main/LICENSE',
      attribution: 'Copyright (c) 2025 rohanmistry231 (MIT License)',
      redistributionAllowed: true,
      modificationAllowed: true,
      commercialUseAllowed: true,
      decision: 'APPROVED',
      fileCount: APTITUDE_FILES.length,
    },
    {
      id: 'tech-interview-handbook',
      name: 'tech-interview-handbook',
      owner: 'yangshun',
      url: 'https://github.com/yangshun/tech-interview-handbook',
      license: 'MIT',
      licenseUrl: 'https://raw.githubusercontent.com/yangshun/tech-interview-handbook/main/LICENSE',
      attribution: 'Copyright (c) 2017-Present Yangshun Tay (MIT License)',
      redistributionAllowed: true,
      modificationAllowed: true,
      commercialUseAllowed: true,
      decision: 'APPROVED',
      notes: 'External links stripped during normalization so no student-facing redirects exist.',
      fileCount: HANDBOOK_FILES.length,
    },
    {
      id: 'javascript-algorithms',
      name: 'javascript-algorithms',
      owner: 'trekhleb',
      url: 'https://github.com/trekhleb/javascript-algorithms',
      license: 'MIT',
      licenseUrl: 'https://raw.githubusercontent.com/trekhleb/javascript-algorithms/master/LICENSE',
      attribution: 'Copyright (c) 2018 Oleksii Trekhleb (MIT License)',
      redistributionAllowed: true,
      modificationAllowed: true,
      commercialUseAllowed: true,
      decision: 'APPROVED',
      fileCount: TREKHLEB_FILES.length,
    },
    {
      id: 'coding-interview-university',
      name: 'coding-interview-university',
      owner: 'jwasham',
      url: 'https://github.com/jwasham/coding-interview-university',
      license: 'CC-BY-SA-4.0',
      decision: 'REVIEW_REQUIRED',
      notes: 'ShareAlike license requires derivative content to carry CC-BY-SA-4.0; held back pending legal review.',
    },
    {
      id: 'rejected-no-license',
      name: 'Unlicensed repositories (Asabeneh/30-Days-Of-Python, XD-DENG/SQL-exercise, learning-zone/*, DopplerHQ/awesome-interview-questions, sudheerj/javascript-interview-questions)',
      license: 'NONE',
      decision: 'REJECTED',
      notes: 'No LICENSE file present; redistribution rights cannot be verified.',
    },
  ],
  files: results,
};

fs.writeFileSync(
  path.join(ROOT, 'data/sources/source-manifest.json'),
  JSON.stringify(sourceManifest, null, 2),
  'utf8'
);

console.log(`Downloaded ${results.length} files (${(sourceManifest.totalBytes / 1024).toFixed(1)} KB total).`);
