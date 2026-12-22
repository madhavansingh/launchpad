import 'dotenv/config';
import { prisma } from '../server/db.ts';
import { SQL_PROBLEMS, runInEphemeralSqlSandbox } from '../server/sqlSandbox.ts';
import { SEED_SUBJECTS } from '../src/data/curriculumLibrary.ts';
import { APTITUDE_QUIZ } from '../src/data/placementData.ts';

interface Issue {
  severity: 'ERROR' | 'WARN';
  collection: string;
  id: string;
  message: string;
}

const issues: Issue[] = [];
const add = (severity: 'ERROR' | 'WARN', collection: string, id: string, message: string) => {
  issues.push({ severity, collection, id, message });
};

const LATEX_RE = /\\\(|\\\)|\\\[|\\\]|\\frac|\\sqrt|\\times|\\pm/;
const PLACEHOLDER_RE =
  /\b(adjust to|possible typo|assume typo|recalculate correctly later|simplify later|solve later|check later if needed|requires re-?solving|requires clarification|requires problem clarification|requires detailed calculation)\b/i;

async function main() {
  // 1. Validate DB Questions (Aptitude QA + MCQs)
  const questions = await prisma.question.findMany({
    where: { status: 'PUBLISHED' },
    include: { options: true },
    orderBy: { id: 'asc' },
  });

  const seenQuestionIds = new Set<string>();
  const seenAptPrompts = new Map<string, string>();
  let aptCount = 0;
  let mcqCount = 0;

  for (const q of questions) {
    if (seenQuestionIds.has(q.id)) add('ERROR', 'Question', q.id, 'Duplicate Question ID.');
    seenQuestionIds.add(q.id);

    const prompt = (q.prompt || '').trim();
    const answer = (q.answer || '').trim();
    const explanation = (q.explanation || '').trim();

    if (!prompt) add('ERROR', 'Question', q.id, 'Empty question prompt.');
    if (!answer) add('ERROR', 'Question', q.id, 'Empty answer.');
    if (!explanation) add('WARN', 'Question', q.id, 'Missing explanation.');

    if (q.questionType === 'APTITUDE_QA') {
      aptCount++;
      const norm = prompt.toLowerCase().replace(/\s+/g, ' ');
      if (seenAptPrompts.has(norm)) {
        add('WARN', 'Question(APTITUDE_QA)', q.id, `Duplicate prompt of ${seenAptPrompts.get(norm)}.`);
      } else {
        seenAptPrompts.set(norm, q.id);
      }

      if (q.topic.toLowerCase() === 'data sufficiency') {
        if (!/\(1\)/.test(prompt) || !/\(2\)/.test(prompt)) {
          add('ERROR', 'Question(APTITUDE_QA)', q.id, 'Data Sufficiency question missing (1)/(2) statements in prompt.');
        }
      }
      if (/\(1\).*\(2\)/.test(explanation) && !/\(1\)/.test(prompt) && !/\(2\)/.test(prompt)) {
        add('ERROR', 'Question(APTITUDE_QA)', q.id, 'Statements leaked into explanation instead of prompt.');
      }
      if (/\*\*Options\*\*:/.test(explanation) && !/\bA\)\s+/.test(prompt)) {
        add('ERROR', 'Question(APTITUDE_QA)', q.id, 'MCQ options leaked into explanation instead of prompt.');
      }
      if (/^(table|bar graph|pie chart|line graph|caselet|multiple table|stacked bar|combination chart)/i.test(q.topic)) {
        if (!/(\||\bTable\b|\bGraph\b|\bChart\b|\bCaselet\b)/i.test(prompt)) {
          add('ERROR', 'Question(APTITUDE_QA)', q.id, 'Data Interpretation question missing data context in prompt.');
        }
      }
      if (/^(reading comprehension|cloze test)/i.test(q.topic)) {
        if (!/\bPassage\b/i.test(prompt) && prompt.length < 160) {
          add('ERROR', 'Question(APTITUDE_QA)', q.id, 'Reading/Cloze question missing passage context.');
        }
      }
      if (LATEX_RE.test(`${prompt} ${answer} ${explanation}`)) {
        add('ERROR', 'Question(APTITUDE_QA)', q.id, 'Raw unrendered LaTeX delimiter detected.');
      }
      if (PLACEHOLDER_RE.test(`${answer} ${explanation}`)) {
        add('ERROR', 'Question(APTITUDE_QA)', q.id, 'Unresolved placeholder/inconsistency phrase in published record.');
      }
    } else {
      mcqCount++;
      if (q.options.length < 2) {
        add('ERROR', 'Question(MCQ)', q.id, `MCQ has fewer than 2 options (${q.options.length}).`);
      }
      const correctOpts = q.options.filter((o) => o.isCorrect);
      if (correctOpts.length !== 1) {
        add('ERROR', 'Question(MCQ)', q.id, `MCQ must have exactly 1 correct option (found ${correctOpts.length}).`);
      } else if (correctOpts[0].text.trim() !== answer) {
        add('ERROR', 'Question(MCQ)', q.id, 'MCQ answer field does not match the marked correct option text.');
      }
      const optTexts = q.options.map((o) => o.text.trim().toLowerCase());
      if (new Set(optTexts).size !== optTexts.length) {
        add('WARN', 'Question(MCQ)', q.id, 'MCQ contains duplicate option texts.');
      }
    }
  }

  // 2. Validate DSA Problems + Examples + Test Cases
  const problems = await prisma.problem.findMany({
    include: { examples: true, testCases: true },
    orderBy: { id: 'asc' },
  });
  for (const p of problems) {
    if (!p.statement?.trim()) add('ERROR', 'Problem', p.id, 'Empty problem statement.');
    if (!p.constraints?.length) add('ERROR', 'Problem', p.id, 'Missing constraints.');
    if (!p.examples?.length) add('ERROR', 'Problem', p.id, 'Missing examples.');
    if (!p.testCases?.length) add('ERROR', 'Problem', p.id, 'Missing test cases.');
    for (const tc of p.testCases) {
      if (!tc.input && tc.input !== '') add('ERROR', 'TestCase', tc.id, `Empty input on ${p.id}.`);
      if (!tc.expectedOutput?.trim()) add('ERROR', 'TestCase', tc.id, `Empty expectedOutput on ${p.id}.`);
    }
  }

  // 3. Validate SQL Sandbox exercises (structure + live WASM reference query check)
  const seenSql = new Set<string>();
  for (const sp of SQL_PROBLEMS) {
    if (seenSql.has(sp.id)) add('ERROR', 'SqlProblem', sp.id, 'Duplicate SQL problem ID.');
    seenSql.add(sp.id);
    if (!sp.prompt.trim() || !sp.schemaSql.trim() || !sp.seedSql.trim() || !sp.referenceQuery.trim()) {
      add('ERROR', 'SqlProblem', sp.id, 'Missing required SQL problem fields.');
    }
    const res = await runInEphemeralSqlSandbox(sp, sp.referenceQuery);
    if (!res.ok) add('ERROR', 'SqlProblem', sp.id, `Reference query failed in WASM sandbox: ${res.error}`);
  }

  // 4. Validate Course Quizzes (src/data/curriculumLibrary.ts)
  let courseQuizCount = 0;
  for (const subj of SEED_SUBJECTS) {
    for (const mod of subj.modules) {
      for (const q of mod.quizzes) {
        courseQuizCount++;
        if (!q.question.trim()) add('ERROR', 'CourseQuiz', q.id, 'Empty question.');
        if (q.options.length < 2) add('ERROR', 'CourseQuiz', q.id, 'Fewer than 2 options.');
        if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
          add('ERROR', 'CourseQuiz', q.id, `Invalid correctIndex ${q.correctIndex}.`);
        }
        if (!q.explanation.trim()) add('WARN', 'CourseQuiz', q.id, 'Missing explanation.');
      }
    }
  }

  // 5. Validate Placement Quizzes (src/data/placementData.ts)
  for (const q of APTITUDE_QUIZ) {
    if (!q.question.trim()) add('ERROR', 'PlacementQuiz', q.id, 'Empty question.');
    if (q.options.length < 2) add('ERROR', 'PlacementQuiz', q.id, 'Fewer than 2 options.');
    if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      add('ERROR', 'PlacementQuiz', q.id, `Invalid correctIndex ${q.correctIndex}.`);
    }
    const lower = q.options.map((o) => o.trim().toLowerCase());
    if (new Set(lower).size !== lower.length) {
      add('WARN', 'PlacementQuiz', q.id, 'Duplicate option texts.');
    }
    if (!q.explanation.trim()) add('WARN', 'PlacementQuiz', q.id, 'Missing explanation.');
  }

  const errors = issues.filter((i) => i.severity === 'ERROR');
  const warns = issues.filter((i) => i.severity === 'WARN');

  console.log(
    `Validated PUBLISHED inventory: APTITUDE_QA=${aptCount}, MCQ=${mcqCount}, Problems=${problems.length}, SqlProblems=${SQL_PROBLEMS.length}, CourseQuizzes=${courseQuizCount}, PlacementQuizzes=${APTITUDE_QUIZ.length}`
  );
  console.log(`Results: ${errors.length} ERROR(s), ${warns.length} WARN(s).`);
  for (const e of errors) console.error(`[ERROR] ${e.collection}:${e.id} — ${e.message}`);
  for (const w of warns) console.warn(`[WARN]  ${w.collection}:${w.id} — ${w.message}`);

  await prisma.$disconnect();
  if (errors.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
