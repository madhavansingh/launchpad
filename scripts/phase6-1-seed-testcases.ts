import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const TEST_CASES: Array<{
  problemId: string;
  cases: Array<{ input: string; expectedOutput: string; isHidden: boolean }>;
}> = [
  {
    problemId: 'lp-prob-pair-sum',
    cases: [
      { input: '4\n3 8 12 5\n13', expectedOutput: '1 3', isHidden: false },
      { input: '2\n3 3\n6', expectedOutput: '0 1', isHidden: true },
      { input: '5\n-1 4 7 2 9\n6', expectedOutput: '0 2', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-max-subarray',
    cases: [
      { input: '6\n-2 4 -1 3 -5 2', expectedOutput: '6', isHidden: false },
      { input: '4\n-5 -2 -8 -1', expectedOutput: '-1', isHidden: true },
      { input: '5\n1 2 3 4 5', expectedOutput: '15', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-rotated-search',
    cases: [
      { input: '7\n6 7 1 2 3 4 5\n2', expectedOutput: '3', isHidden: false },
      { input: '5\n4 5 1 2 3\n9', expectedOutput: '-1', isHidden: true },
      { input: '1\n42\n42', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-merge-intervals',
    cases: [
      { input: '3\n1 4\n2 6\n8 10', expectedOutput: '1 6\n8 10', isHidden: false },
      { input: '2\n1 5\n5 8', expectedOutput: '1 8', isHidden: true },
      { input: '3\n1 2\n4 5\n7 8', expectedOutput: '1 2\n4 5\n7 8', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-cycle-detect',
    cases: [
      { input: '4\n1 2 3 4\n1', expectedOutput: 'true', isHidden: false },
      { input: '3\n10 20 30\n-1', expectedOutput: 'false', isHidden: true },
      { input: '1\n7\n0', expectedOutput: 'true', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-subsets',
    cases: [
      { input: '2\n1 2', expectedOutput: '4', isHidden: false },
      { input: '3\n1 2 3', expectedOutput: '8', isHidden: true },
      { input: '0', expectedOutput: '1', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-single-unique',
    cases: [
      { input: '5\n7 3 5 3 7', expectedOutput: '5', isHidden: false },
      { input: '1\n99', expectedOutput: '99', isHidden: true },
      { input: '7\n-4 2 8 2 -4 8 11', expectedOutput: '11', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-balanced-brackets',
    cases: [
      { input: '{[()]}', expectedOutput: 'true', isHidden: false },
      { input: '([)]', expectedOutput: 'false', isHidden: true },
      { input: '((()))[]{}', expectedOutput: 'true', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-longest-unique-substr',
    cases: [
      { input: 'abcbde', expectedOutput: '4', isHidden: false },
      { input: 'aaaa', expectedOutput: '1', isHidden: true },
      { input: 'abcdef', expectedOutput: '6', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-kth-largest',
    cases: [
      { input: '5\n4 1 9 2 7\n2', expectedOutput: '7', isHidden: false },
      { input: '4\n5 5 5 5\n1', expectedOutput: '5', isHidden: true },
      { input: '6\n-1 -5 -2 0 3 2\n4', expectedOutput: '-1', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-activity-selection',
    cases: [
      { input: '4\n1 3\n2 4\n3 5\n6 8', expectedOutput: '3', isHidden: false },
      { input: '3\n1 10\n2 3\n4 5', expectedOutput: '2', isHidden: true },
      { input: '2\n1 2\n2 3', expectedOutput: '2', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-tree-level-order',
    cases: [
      { input: '10 5 15 2 7', expectedOutput: '10 | 5 15 | 2 7', isHidden: false },
      { input: '1', expectedOutput: '1', isHidden: true },
      { input: '1 2 3 null 4', expectedOutput: '1 | 2 3 | 4', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-grid-islands',
    cases: [
      { input: '3 3\n1 1 0\n1 0 0\n0 0 1', expectedOutput: '2', isHidden: false },
      { input: '2 2\n0 0\n0 0', expectedOutput: '0', isHidden: true },
      { input: '3 3\n1 0 1\n0 1 0\n1 0 1', expectedOutput: '5', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-coin-change',
    cases: [
      { input: '3\n1 3 4\n6', expectedOutput: '2', isHidden: false },
      { input: '2\n2 5\n3', expectedOutput: '-1', isHidden: true },
      { input: '3\n1 2 5\n11', expectedOutput: '3', isHidden: true },
    ],
  },
  {
    problemId: 'lp-prob-prefix-trie',
    cases: [
      { input: '3\ninsert launch\nstartsWith lau\nsearch lau', expectedOutput: 'true false', isHidden: false },
      { input: '3\ninsert code\nsearch code\nstartsWith cod', expectedOutput: 'true true', isHidden: true },
      { input: '2\ninsert tree\nsearch trees', expectedOutput: 'false', isHidden: true },
    ],
  },
];

async function main() {
  const prisma = new PrismaClient();
  try {
    let seeded = 0;
    for (const entry of TEST_CASES) {
      const exists = await prisma.problem.findUnique({ where: { id: entry.problemId }, select: { id: true } });
      if (!exists) {
        console.warn(`SKIP: Problem ${entry.problemId} not found in DB.`);
        continue;
      }
      for (let i = 0; i < entry.cases.length; i++) {
        const tc = entry.cases[i];
        const id = `${entry.problemId}-tc-${i + 1}`;
        await prisma.testCase.upsert({
          where: { id },
          update: { input: tc.input, expectedOutput: tc.expectedOutput, isHidden: tc.isHidden },
          create: { id, problemId: entry.problemId, input: tc.input, expectedOutput: tc.expectedOutput, isHidden: tc.isHidden },
        });
        seeded++;
      }
    }
    const total = await prisma.testCase.count();
    const hidden = await prisma.testCase.count({ where: { isHidden: true } });
    const pub = await prisma.testCase.count({ where: { isHidden: false } });
    console.log(JSON.stringify({ seeded, totalInDb: total, publicCount: pub, hiddenCount: hidden }, null, 2));
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('SEED_ERROR:', err);
  process.exit(1);
});
