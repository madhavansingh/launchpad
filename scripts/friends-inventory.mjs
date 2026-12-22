import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const BASE = path.resolve(process.cwd(), 'data/sources/friends');
const REPOS = [
  { key: 'shubhanshurav_Interview-Preparation-Notes', owner: 'shubhanshurav', repo: 'Interview-Preparation-Notes', url: 'https://github.com/shubhanshurav/Interview-Preparation-Notes' },
  { key: 'kishanrajput23_Java-DSA-Bootcamp', owner: 'kishanrajput23', repo: 'Java-DSA-Bootcamp', url: 'https://github.com/kishanrajput23/Java-DSA-Bootcamp' },
  { key: 'SakshamAgrwl_GFG-DSA-Problem-Solutions', owner: 'SakshamAgrwl', repo: 'GFG-DSA-Problem-Solutions', url: 'https://github.com/SakshamAgrwl/GFG-DSA-Problem-Solutions' },
  { key: 'Arora-Sir_TUFHub', owner: 'Arora-Sir', repo: 'TUFHub', url: 'https://github.com/Arora-Sir/TUFHub' },
  { key: 'naidu199_DSA', owner: 'naidu199', repo: 'DSA', url: 'https://github.com/naidu199/DSA' },
  { key: 'abhiXsliet_Solved-DSA-Problems', owner: 'abhiXsliet', repo: 'Solved-DSA-Problems', url: 'https://github.com/abhiXsliet/Solved-DSA-Problems' },
];

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

const inventory = {
  generatedAt: new Date().toISOString(),
  permissionNote: 'All 6 repository owners granted direct permission to use their original contributions on Launchpad. Third-party assets/problem statements are flagged separately for rights review.',
  repositories: [],
  totals: {
    totalFiles: 0,
    markdownNotes: 0,
    sqlFiles: 0,
    javaFiles: 0,
    cppFiles: 0,
    pythonFiles: 0,
    jsTsFiles: 0,
    pdfOrDocs: 0,
    otherFiles: 0,
    flaggedThirdPartyReview: 0,
  },
};

for (const meta of REPOS) {
  const repoDir = path.join(BASE, meta.key);
  if (!fs.existsSync(repoDir)) continue;
  const sha = execSync(`git -C "${repoDir}" rev-parse HEAD`, { encoding: 'utf-8' }).trim();
  const files = walkFiles(repoDir);
  const topFolders = new Set();
  const extCounts = {};
  let licenseFile = null;
  let readmeSnippet = '';
  let markdownNotes = 0;
  let sqlFiles = 0;
  let javaFiles = 0;
  let cppFiles = 0;
  let pythonFiles = 0;
  let jsTsFiles = 0;
  let pdfOrDocs = 0;
  let otherFiles = 0;
  const flaggedThirdParty = [];

  for (const full of files) {
    const rel = path.relative(repoDir, full);
    const parts = rel.split(path.sep);
    if (parts.length > 1) topFolders.add(parts[0]);
    const lower = rel.toLowerCase();
    const ext = path.extname(rel).toLowerCase() || '(noext)';
    extCounts[ext] = (extCounts[ext] || 0) + 1;

    if (/^license/i.test(path.basename(rel))) licenseFile = rel;
    if (!readmeSnippet && /^readme\.md$/i.test(rel)) {
      readmeSnippet = fs.readFileSync(full, 'utf-8').slice(0, 600);
    }

    if (ext === '.md') markdownNotes++;
    else if (ext === '.sql') sqlFiles++;
    else if (ext === '.java') javaFiles++;
    else if (ext === '.cpp' || ext === '.cc' || ext === '.c' || ext === '.hpp' || ext === '.h') cppFiles++;
    else if (ext === '.py' || ext === '.ipynb') pythonFiles++;
    else if (ext === '.js' || ext === '.ts' || ext === '.jsx' || ext === '.tsx') jsTsFiles++;
    else if (ext === '.pdf' || ext === '.doc' || ext === '.docx' || ext === '.ppt' || ext === '.pptx') pdfOrDocs++;
    else otherFiles++;

    // Flag files likely containing third-party PDFs/books/extension code or commercial site dumps
    if (ext === '.pdf' || /takeuforward|striver|leetcode|gfg|geeksforgeeks/i.test(lower)) {
      if (flaggedThirdParty.length < 40) flaggedThirdParty.push(rel);
    }
  }

  const isExtensionRepo = meta.repo === 'TUFHub';
  inventory.repositories.push({
    ...meta,
    commitSha: sha,
    permissionStatus: 'owner_direct_permission',
    licenseFile: licenseFile || 'None (authorized via direct owner permission)',
    isExtensionRepo,
    totalFiles: files.length,
    topFolders: Array.from(topFolders).sort(),
    extCounts,
    counts: { markdownNotes, sqlFiles, javaFiles, cppFiles, pythonFiles, jsTsFiles, pdfOrDocs, otherFiles },
    flaggedThirdPartySampleCount: flaggedThirdParty.length,
    flaggedThirdPartySample: flaggedThirdParty,
    readmePreview: readmeSnippet.replace(/\s+/g, ' ').slice(0, 280),
  });

  inventory.totals.totalFiles += files.length;
  inventory.totals.markdownNotes += markdownNotes;
  inventory.totals.sqlFiles += sqlFiles;
  inventory.totals.javaFiles += javaFiles;
  inventory.totals.cppFiles += cppFiles;
  inventory.totals.pythonFiles += pythonFiles;
  inventory.totals.jsTsFiles += jsTsFiles;
  inventory.totals.pdfOrDocs += pdfOrDocs;
  inventory.totals.otherFiles += otherFiles;
  inventory.totals.flaggedThirdPartyReview += flaggedThirdParty.length;
}

fs.writeFileSync(
  path.resolve(process.cwd(), 'data/import-reports/friends-repositories-inventory.json'),
  JSON.stringify(inventory, null, 2)
);

const mdLines = [
  '# Authorized Friends Repositories — Content Inventory',
  '',
  `Generated: ${inventory.generatedAt}`,
  '',
  inventory.permissionNote,
  '',
  '| Repository | Total Files | MD Notes | SQL | Java | C/C++ | Python | JS/TS | PDF/Docs | License |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|---|',
  ...inventory.repositories.map(
    (r) =>
      `| [${r.owner}/${r.repo}](${r.url}) | ${r.totalFiles} | ${r.counts.markdownNotes} | ${r.counts.sqlFiles} | ${r.counts.javaFiles} | ${r.counts.cppFiles} | ${r.counts.pythonFiles} | ${r.counts.jsTsFiles} | ${r.counts.pdfOrDocs} | ${r.licenseFile} |`
  ),
  '',
  '## Totals',
  `- Total files inspected: **${inventory.totals.totalFiles}**`,
  `- Markdown notes: **${inventory.totals.markdownNotes}**`,
  `- SQL files: **${inventory.totals.sqlFiles}**`,
  `- Java files: **${inventory.totals.javaFiles}**`,
  `- C/C++ files: **${inventory.totals.cppFiles}**`,
  `- Python/notebooks: **${inventory.totals.pythonFiles}**`,
  `- JS/TS files: **${inventory.totals.jsTsFiles}**`,
  `- PDF/Docs: **${inventory.totals.pdfOrDocs}**`,
  '',
  '## Top Folders per Repository',
  ...inventory.repositories.map(
    (r) => `- **${r.owner}/${r.repo}** (\`${r.commitSha.slice(0, 7)}\`): ${r.topFolders.join(', ') || '(root only)'}`
  ),
  '',
  '## TUFHub Special Inspection',
  'Inspected separately: `Arora-Sir/TUFHub` is a browser extension repository; extension source files are excluded from the Launchpad educational catalog.',
];

fs.writeFileSync(
  path.resolve(process.cwd(), 'data/import-reports/friends-repositories-inventory.md'),
  mdLines.join('\n')
);

console.log(mdLines.join('\n'));
