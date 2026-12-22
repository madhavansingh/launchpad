import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();

function stripExternalLinks(md) {
  return md
    // Remove MDX/ESM import lines and custom JSX component tags
    .replace(/^import\s+.*$/gm, '')
    .replace(/<[A-Z][A-Za-z0-9]*\s*\/>/g, '')
    // Remove HTML comments (e.g. <!-- ## References ... -->)
    .replace(/<!--[\s\S]*?-->/g, '')
    // Remove image tags (broken relative or external images)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    // Replace Markdown links (both http and relative .md links) with plain label
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|\.{0,2}\/|README)[^)]*\)/gi, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\.md(?:#[^)]*)?\)/gi, '$1')
    // Remove bare external URLs
    .replace(/https?:\/\/[^\s)>\]]+/gi, '')
    // Remove inline anchor HTML
    .replace(/<a\s+[^>]*href="[^"]*"[^>]*>(.*?)<\/a>/gi, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
}

// 1. Parse CSE-Aptitude-Test-Practice-Hub Markdown files
const APT_DIR = path.join(ROOT, 'data/educational-library/aptitude');
const CATEGORY_LABELS = {
  quant: 'Quantitative Aptitude',
  logical: 'Logical Reasoning',
  verbal: 'Verbal Ability',
  di: 'Data Interpretation',
  abstract: 'Abstract Reasoning',
  technical: 'Technical Aptitude',
};
const DIFF_MAP = {
  basic: 'Easy',
  intermediate: 'Medium',
  advance: 'Hard',
};

const aptRecords = [];
const seenQuestions = new Set();
let aptDuplicates = 0;
let aptIncomplete = 0;

const CONTEXT_HEADER_RE =
  /^\*\*(Table|Bar Graph|Pie Chart|Line Graph|Stacked Bar Graph|Combination Chart|Caselet|Passage|Cloze|Data Set|Dataset|Scenario|Chart|Graph|Figure)\b/i;

function latexToUnicode(s) {
  let out = s;
  for (let pass = 0; pass < 3; pass++) {
    out = out.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
  }
  return out
    .replace(/\\sqrt\[3\]\{([^{}]+)\}/g, '∛($1)')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\pm/g, '±')
    .replace(/\\cdot/g, '·')
    .replace(/\\approx/g, '≈')
    .replace(/\\neq/g, '≠')
    .replace(/\\leq|\\le\b/g, '≤')
    .replace(/\\geq|\\ge\b/g, '≥')
    .replace(/\\\(|\\\)|\\\[|\\\]/g, '')
    .trim();
}

for (const file of fs.readdirSync(APT_DIR).filter((f) => f.endsWith('.md')).sort()) {
  const base = file.replace(/\.md$/, '');
  const [catKey, diffKey] = base.split('-');
  const category = CATEGORY_LABELS[catKey] || catKey;
  const difficulty = DIFF_MAP[diffKey] || 'Medium';
  const raw = fs.readFileSync(path.join(APT_DIR, file), 'utf8').replace(/\r\n/g, '\n');

  let currentTopic = 'General';
  let currentContext = '';
  let currentCtxRange = null;
  const lines = raw.split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      currentTopic = h2[1].replace(/[#*]/g, '').trim();
      currentContext = '';
      currentCtxRange = null;
      i++;
      continue;
    }
    if (CONTEXT_HEADER_RE.test(line)) {
      const blocks = [];
      let ctxRange = null;
      while (i < lines.length && CONTEXT_HEADER_RE.test(lines[i].trim())) {
        const hdr = lines[i].trim();
        const rng = hdr.match(/Questions?\s+(\d+)\s*[–-]\s*(\d+)/i);
        if (rng && Number(rng[2]) <= 150) {
          ctxRange = [Number(rng[1]), Number(rng[2])];
        }
        const buf = [hdr];
        i++;
        while (i < lines.length) {
          const ns = lines[i].trim();
          if (/^\d+\.\s*\*\*Question\*\*:/i.test(ns) || /^##\s+/.test(ns) || CONTEXT_HEADER_RE.test(ns)) break;
          if (ns || (buf.length > 0 && buf[buf.length - 1] !== '')) buf.push(ns);
          i++;
        }
        while (buf.length > 0 && buf[buf.length - 1] === '') buf.pop();
        blocks.push(buf.join('\n'));
      }
      currentContext = blocks.join('\n\n');
      currentCtxRange = ctxRange;
      continue;
    }
    const qMatch = line.match(/^(\d+)\.\s*\*\*Question\*\*:\s*(.+)$/i);
    if (qMatch) {
      const qNum = Number(qMatch[1]);
      const qLines = [qMatch[2].trim()];
      const solutionLines = [];
      const answerLines = [];
      let state = 'question';
      i++;
      while (i < lines.length) {
        const l = lines[i].trim();
        if (/^\d+\.\s*\*\*Question\*\*:/i.test(l) || /^##\s+/.test(l) || CONTEXT_HEADER_RE.test(l)) break;
        if (/^\*\*Solution\*\*:/i.test(l)) {
          state = 'solution';
          const rest = l.replace(/^\*\*Solution\*\*:\s*/i, '').trim();
          if (rest) solutionLines.push(rest);
        } else if (/^\*\*(Answer|Corrected)\*\*:/i.test(l)) {
          state = 'answer';
          const rest = l.replace(/^\*\*(Answer|Corrected)\*\*:\s*/i, '').trim();
          if (rest) answerLines.push(rest);
        } else if (l) {
          if (state === 'question') qLines.push(l);
          else if (state === 'solution') solutionLines.push(l);
          else answerLines.push(l);
        }
        i++;
      }
      const ctxApplies = currentContext && (!currentCtxRange || (qNum >= currentCtxRange[0] && qNum <= currentCtxRange[1]));
      const promptParts = [];
      if (ctxApplies) promptParts.push(currentContext);
      promptParts.push(qLines[0]);
      if (qLines.length > 1) promptParts.push(qLines.slice(1).join('\n'));
      const question = latexToUnicode(stripExternalLinks(promptParts.join('\n\n')));
      const solution = latexToUnicode(stripExternalLinks(solutionLines.join('\n')));
      const answer = latexToUnicode(stripExternalLinks(answerLines.join(' ')));
      if (!question || !answer) {
        aptIncomplete++;
        continue;
      }
      // Deduplicate on the FULL question (including statements/context/options), never the first line alone
      const normQ = question.toLowerCase().replace(/\s+/g, ' ');
      if (seenQuestions.has(normQ)) {
        aptDuplicates++;
        continue;
      }
      seenQuestions.add(normQ);

      const contentId = `apt-${catKey}-${diffKey}-${aptRecords.length + 1}`;
      aptRecords.push({
        content_id: contentId,
        subject_id: 'subj-aptitude',
        module_id: `mod-apt-${catKey}`,
        topic_id: `topic-apt-${slugify(currentTopic)}`,
        title: `${currentTopic} (${difficulty})`,
        content_type: 'aptitude_qa',
        category,
        topic: currentTopic,
        difficulty,
        question,
        solution,
        answer,
        source_name: 'CSE-Aptitude-Test-Practice-Hub',
        source_url: 'https://github.com/rohanmistry231/CSE-Aptitude-Test-Practice-Hub',
        license: 'MIT',
        attribution: 'Copyright (c) 2025 rohanmistry231 (MIT License)',
        verification_status: 'VERIFIED',
        publication_status: 'PUBLISHED',
        version: 1,
      });
      continue;
    }
    i++;
  }
}

// 2. Parse Tech Interview Handbook & trekhleb DSA/OOP Markdown guides
const guides = [];
let strippedLinksCount = 0;

function ingestGuideDir(dirRel, sourceName, sourceUrl, attribution, defaultSubjectId) {
  const fullDir = path.join(ROOT, dirRel);
  if (!fs.existsSync(fullDir)) return;
  for (const file of fs.readdirSync(fullDir).filter((f) => f.endsWith('.md')).sort()) {
    const isTih = file.startsWith('tih-');
    const isTrek = file.startsWith('trekhleb-');
    if (sourceName === 'tech-interview-handbook' && !isTih) continue;
    if (sourceName === 'javascript-algorithms' && !isTrek) continue;

    const raw = fs.readFileSync(path.join(fullDir, file), 'utf8').replace(/\r\n/g, '\n');
    const linkMatches = raw.match(/https?:\/\/[^\s)>\]]+/gi);
    strippedLinksCount += linkMatches ? linkMatches.length : 0;

    // Extract frontmatter title if present before stripping frontmatter
    const fmMatch = raw.match(/^---[\s\S]*?---\n/);
    const fmTitleMatch = fmMatch?.[0].match(/^title:\s*["']?(.+?)["']?\s*$/m);
    const withoutFrontmatter = fmMatch ? raw.slice(fmMatch[0].length) : raw;

    // Only look for top-level markdown heading OUTSIDE fenced code blocks
    const withoutCode = withoutFrontmatter.replace(/```[\s\S]*?```/g, '');
    const headingMatch = withoutCode.match(/^#\s+(.+)$/m);

    const filenameTitle = file
      .replace(/^(tih-|trekhleb-)/, '')
      .replace(/^(algo-|ds-)/, '')
      .replace(/\.md$/, '')
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const cleanedTitle = (fmTitleMatch?.[1] || headingMatch?.[1] || filenameTitle)
      .replace(/[*`]/g, '')
      .trim();

    const cleanedContent = stripExternalLinks(withoutFrontmatter).slice(0, 12000);
    const slug = slugify(`${sourceName === 'javascript-algorithms' ? 'algo' : 'guide'}-${cleanedTitle}`);
    guides.push({
      content_id: `guide-${slug}`,
      subject_id: file === 'tih-oop.md' ? 'subj-oop' : defaultSubjectId,
      module_id: file === 'tih-oop.md' ? 'mod-oop-core' : 'mod-dsa-guides',
      topic_id: `topic-${slug}`,
      title: cleanedTitle,
      content_type: 'lesson_guide',
      difficulty: 'Medium',
      content: cleanedContent,
      summary: cleanedContent.replace(/^#.*$/m, '').trim().slice(0, 220).replace(/\s+/g, ' '),
      source_name: sourceName,
      source_url: sourceUrl,
      license: 'MIT',
      attribution,
      verification_status: 'VERIFIED',
      publication_status: 'PUBLISHED',
      version: 1,
    });
  }
}

ingestGuideDir(
  'data/educational-library/dsa',
  'tech-interview-handbook',
  'https://github.com/yangshun/tech-interview-handbook',
  'Copyright (c) 2017-Present Yangshun Tay (MIT License)',
  'subj-dsa'
);
ingestGuideDir(
  'data/educational-library/oop',
  'tech-interview-handbook',
  'https://github.com/yangshun/tech-interview-handbook',
  'Copyright (c) 2017-Present Yangshun Tay (MIT License)',
  'subj-oop'
);
ingestGuideDir(
  'data/educational-library/dsa',
  'javascript-algorithms',
  'https://github.com/trekhleb/javascript-algorithms',
  'Copyright (c) 2018 Oleksii Trekhleb (MIT License)',
  'subj-dsa'
);

// Write normalized outputs
fs.writeFileSync(
  path.join(ROOT, 'data/normalized/aptitude-question-bank.json'),
  JSON.stringify(aptRecords, null, 2),
  'utf8'
);
fs.writeFileSync(
  path.join(ROOT, 'data/normalized/dsa-reference-guides.json'),
  JSON.stringify(guides, null, 2),
  'utf8'
);

// Build category breakdown
const byCategory = {};
for (const r of aptRecords) {
  byCategory[r.category] = (byCategory[r.category] || 0) + 1;
}

const report = {
  generatedAt: new Date().toISOString(),
  aptitudeQuestionBank: {
    totalImported: aptRecords.length,
    duplicatesSkipped: aptDuplicates,
    incompleteSkipped: aptIncomplete,
    byCategory,
    license: 'MIT',
    attribution: 'Copyright (c) 2025 rohanmistry231',
  },
  dsaReferenceGuides: {
    totalImported: guides.length,
    externalLinksStripped: strippedLinksCount,
    fromTechInterviewHandbook: guides.filter((g) => g.source_name === 'tech-interview-handbook').length,
    fromJavaScriptAlgorithms: guides.filter((g) => g.source_name === 'javascript-algorithms').length,
    license: 'MIT',
  },
  remainingExternalUrlsInNormalized:
    JSON.stringify(aptRecords).match(/https?:\/\/(?!github\.com\/(rohanmistry231|yangshun|trekhleb))/g)?.length || 0,
};

fs.writeFileSync(
  path.join(ROOT, 'data/import-reports/phase2-validation-report.json'),
  JSON.stringify(report, null, 2),
  'utf8'
);

console.log(JSON.stringify(report, null, 2));
