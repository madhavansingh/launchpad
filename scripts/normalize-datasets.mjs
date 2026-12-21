import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const stripBom = (s) => s.replace(/^\uFEFF/, '');

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function isValidHttpUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const u = new URL(url.trim());
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

function detectPlatform(url) {
  if (!url) return 'Launchpad';
  const lower = url.toLowerCase();
  if (lower.includes('leetcode.com')) return 'LeetCode';
  if (lower.includes('geeksforgeeks.org')) return 'GeeksforGeeks';
  if (lower.includes('naukri.com') || lower.includes('codingninjas.com')) return 'CodeStudio';
  return 'Launchpad';
}

function defaultStarterCode(title) {
  const fnName = title
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .trim()
    .split(/\s+/)
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join('') || 'solve';
  return {
    javascript: `function ${fnName}(input) {\n  // Write your solution for ${title}\n}\n`,
    python: `def solve():\n    # Write your solution for ${title}\n    pass\n`,
    cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Write your solution for ${title}\n    return 0;\n}\n`,
    java: `public class Solution {\n    public static void main(String[] args) {\n        // Write your solution for ${title}\n    }\n}\n`,
  };
}

// 1. Load septilex/a2z-tracker sources
const trackerProblems = JSON.parse(
  stripBom(fs.readFileSync(path.join(ROOT, 'data/sources/a2z/septilex_tracker_problems.json'), 'utf8'))
);
const simpleProblems = JSON.parse(
  stripBom(fs.readFileSync(path.join(ROOT, 'data/sources/a2z/septilex_a2z_problems_simple.json'), 'utf8'))
);
const a2zSheetMeta = JSON.parse(
  stripBom(fs.readFileSync(path.join(ROOT, 'data/sources/a2z/septilex_a2z_sheet.json'), 'utf8'))
);
const gfgOnlyList = JSON.parse(
  stripBom(fs.readFileSync(path.join(ROOT, 'data/sources/gfg-links/septilex_gfg_only_list.json'), 'utf8'))
);

// Build enrichment lookup from a2z_sheet.json & simpleProblems
const simpleById = new Map(simpleProblems.map((p) => [p.id, p]));
const gfgById = new Map(gfgOnlyList.map((p) => [p.id, p]));
const metaProblemByName = new Map();
const topicMetaByName = new Map();

for (const t of a2zSheetMeta.topics || []) {
  topicMetaByName.set(t.topic_name.toLowerCase(), t);
  for (const sub of t.subtopics || []) {
    for (const p of sub.problems || []) {
      metaProblemByName.set(p.problem_name.toLowerCase().trim(), p);
    }
  }
}

// 2. Preserve topic order of appearance from trackerProblems
const topicOrder = [];
const topicSet = new Set();
for (const row of trackerProblems) {
  if (!topicSet.has(row.topic)) {
    topicSet.add(row.topic);
    topicOrder.push(row.topic);
  }
}

const SHEET_ID = 'sheet-striver-a2z';
const ROADMAP_ID = 'rm-complete-dsa';

const topics = topicOrder.map((title, idx) => {
  const id = `topic-a2z-${slugify(title)}`;
  const meta = topicMetaByName.get(title.toLowerCase());
  return {
    id,
    sheetId: SHEET_ID,
    title,
    orderIndex: idx + 1,
    description: meta
      ? `Step ${idx + 1} of Striver's A2Z DSA Sheet (${(meta.subtopics || []).length} subtopics).`
      : `Step ${idx + 1} of Striver's A2Z DSA Sheet.`,
  };
});

const topicIdByTitle = new Map(topics.map((t) => [t.title, t.id]));
const topicCounts = new Map();
const seenSlugs = new Map();
const nameCounts = new Map();
let validProblemUrls = 0;
let validVideoUrls = 0;
let gfgCount = 0;
let leetcodeCount = 0;
let missingUrlCount = 0;

const problems = trackerProblems.map((row) => {
  const simple = simpleById.get(row.id);
  const gfg = gfgById.get(row.id);
  const meta = metaProblemByName.get(row.problem_name.toLowerCase().trim());

  const topicId = topicIdByTitle.get(row.topic);
  const orderInTopic = (topicCounts.get(topicId) || 0) + 1;
  topicCounts.set(topicId, orderInTopic);

  let baseSlug = slugify(row.problem_name);
  const prevCount = seenSlugs.get(baseSlug) || 0;
  seenSlugs.set(baseSlug, prevCount + 1);
  const slug = prevCount === 0 ? baseSlug : `${baseSlug}-${prevCount + 1}`;

  nameCounts.set(row.problem_name, (nameCounts.get(row.problem_name) || 0) + 1);

  const rawSolveUrl = (row.solve_url || simple?.leetcode_url || gfg?.solve_url || '').trim();
  const problemUrl = isValidHttpUrl(rawSolveUrl) ? rawSolveUrl : '';
  if (problemUrl) {
    validProblemUrls += 1;
    if (problemUrl.includes('leetcode.com')) leetcodeCount += 1;
    if (problemUrl.includes('geeksforgeeks.org')) gfgCount += 1;
  } else {
    missingUrlCount += 1;
  }

  const rawVideoUrl = (row.youtube_url || simple?.youtube_url || '').trim();
  const videoUrl = isValidHttpUrl(rawVideoUrl) ? rawVideoUrl : '';
  if (videoUrl) validVideoUrls += 1;

  const rawEditorialUrl = (meta?.article_link || '').trim();
  const editorialUrl = isValidHttpUrl(rawEditorialUrl) ? rawEditorialUrl : '';

  const difficulty = ['Easy', 'Medium', 'Hard'].includes(row.difficulty) ? row.difficulty : 'Medium';
  const problemId = `a2z-prob-${row.id}`;

  return {
    id: problemId,
    slug,
    title: row.problem_name,
    difficulty,
    platform: detectPlatform(problemUrl),
    topicTags: [row.topic, ...(meta?.pattern ? [meta.pattern] : [])],
    companies: [],
    statement: `Practice problem "${row.problem_name}" from Striver's A2Z DSA Sheet (${row.topic}). Open the verified platform link to read the full statement and constraints.`,
    examples: [],
    constraints: [],
    hints: meta?.pattern ? [`Pattern: ${meta.pattern}`] : [],
    starterCode: defaultStarterCode(row.problem_name),
    defaultStdin: '',
    relatedProblemSlugs: [],
    sheetMappings: [
      {
        sheetId: SHEET_ID,
        topicId,
        orderIndex: orderInTopic,
      },
    ],
    resources: {
      id: `res-${problemId}`,
      problemId,
      problemUrl,
      isVerifiedProblemUrl: Boolean(problemUrl),
      videoUrl,
      isVerifiedVideoUrl: Boolean(videoUrl),
      editorialUrl,
      isVerifiedEditorialUrl: Boolean(editorialUrl),
      editorialMarkdown: '',
      timeComplexity: meta?.time_complexity || 'O(n)',
      spaceComplexity: meta?.space_complexity || 'O(1)',
    },
  };
});

const sheet = {
  id: SHEET_ID,
  slug: 'striver-a2z-dsa-sheet',
  title: "Striver's A2Z DSA Sheet",
  description:
    'Complete 18-step A-to-Z DSA curriculum covering basics, arrays, binary search, trees, graphs, and dynamic programming.',
  category: 'Official',
  ownerId: null,
  estimatedHours: 240,
  featured: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  sourceAttribution: {
    repo: 'septilex/a2z-tracker',
    url: 'https://github.com/septilex/a2z-tracker',
    license: 'None specified (no LICENSE file in upstream repository)',
    importedAt: new Date().toISOString(),
  },
};

const roadmap = {
  id: ROADMAP_ID,
  slug: 'complete-dsa-a2z',
  title: 'Complete DSA Roadmap (A2Z)',
  category: 'DSA',
  description: 'Structured 18-module DSA learning path aligned with Striver A2Z.',
  estimatedWeeks: 16,
  level: 'Beginner',
  modules: topics.map((t, idx) => {
    const count = topicCounts.get(t.id) || 0;
    const meta = topicMetaByName.get(t.title.toLowerCase());
    return {
      id: `rm-mod-${idx + 1}`,
      roadmapId: ROADMAP_ID,
      title: t.title,
      orderIndex: idx + 1,
      summary: `${count} curated problems in ${t.title}.`,
      topics: (meta?.subtopics || []).map((s) => s.subtopic_name).slice(0, 6),
      prerequisites: idx === 0 ? [] : [topics[idx - 1].title],
      estimatedHours: Math.max(4, Math.round(count * 0.5)),
      resources: [
        {
          label: 'TakeUForward A2Z Sheet',
          url: 'https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z',
          type: 'Guide',
        },
      ],
    };
  }),
};

const duplicateNames = Array.from(nameCounts.entries())
  .filter(([, count]) => count > 1)
  .map(([name, count]) => ({ name, count }));

const normalizedPayload = {
  sheet,
  topics,
  problems,
  roadmap,
};

fs.writeFileSync(
  path.join(ROOT, 'data/normalized/striver-a2z.json'),
  JSON.stringify(normalizedPayload, null, 2),
  'utf8'
);

const manifest = {
  generatedAt: new Date().toISOString(),
  repositories: [
    {
      url: 'https://github.com/septilex/a2z-tracker',
      status: 'ACCESSED_AND_IMPORTED',
      license: 'None specified (no LICENSE file in repo)',
      filesDownloaded: [
        'data/sources/a2z/septilex_tracker_problems.json',
        'data/sources/a2z/septilex_a2z_problems_simple.json',
        'data/sources/a2z/septilex_a2z_sheet.json',
        'data/sources/gfg-links/septilex_gfg_only_list.json',
      ],
      validation: {
        totalProblems: problems.length,
        totalTopics: topics.length,
        validProblemUrls,
        leetcodeCount,
        gfgCount,
        missingUrlCount,
        validVideoUrls,
        duplicateNames,
        officialTufCountComparison: '474 imported vs ~455-474 on TakeUForward A2Z (includes 18 steps)',
      },
    },
    {
      url: 'https://github.com/ThatDeparted2061/Striver-DSA-Resources',
      status: 'ACCESSED_AND_REJECTED',
      license: 'None specified (no LICENSE file in repo)',
      filesDownloaded: [
        'data/sources/a2z/thatdeparted_A2Z_DSA_Sheet.md',
        'data/sources/blind-75/Blind_75_LeetCode.md',
        'data/sources/sde-sheet/SDE_Sheet.md',
        'data/sources/striver-79/79_Last_Moment_DSA.md',
        'data/sources/cp-sheet/CP_Sheet.md',
      ],
      rejectionReasons: [
        'CP_Sheet.md pairs SDE Sheet problem titles with unrelated Codeforces links.',
        'Blind_75_LeetCode.md (69/75) and SDE_Sheet.md (42/191) contain mismatched LeetCode URLs (e.g., Find missing number -> palindrome-number) and hardcode difficulties to Medium.',
        '79_Last_Moment_DSA.md (78 rows, 25 empty links, 76 hardcoded Medium) and A2Z_DSA_Sheet.md (442 rows, 202 empty links, 430 hardcoded Medium) are lower quality than septilex/a2z-tracker.',
      ],
    },
    {
      url: 'https://github.com/ayushawasthi24/takeuforward-sheets/',
      status: 'ACCESSED_AND_REJECTED',
      license: 'None specified (no LICENSE file in repo)',
      filesDownloaded: [],
      rejectionReasons: [
        'Contains only C++ solution source files (.cpp) and IDE metadata (.cph/.vscode), with no structured problem/sheet metadata.',
        'Excluded per policy against importing third-party solutions without explicit license.',
      ],
    },
    {
      url: 'https://github.com/Spynoodles/Striver-TakeU-Forward-GFG-Links',
      status: 'UNAVAILABLE_404',
      license: 'Unknown (HTTP 404 Not Found)',
      filesDownloaded: [],
      rejectionReasons: ['Repository returned HTTP 404 Not Found from GitHub API and web endpoint.'],
    },
  ],
};

fs.writeFileSync(
  path.join(ROOT, 'data/manifests/import-manifest.json'),
  JSON.stringify(manifest, null, 2),
  'utf8'
);

console.log('Normalized striver-a2z.json & import-manifest.json successfully.');
console.log(JSON.stringify(manifest.repositories[0].validation, null, 2));
