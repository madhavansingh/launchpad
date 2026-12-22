import crypto from 'crypto';
import express, { type Router } from 'express';
import { z } from 'zod';
import { prisma } from './db.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import { type AuthenticatedRequest, createRateLimiter, requireAuth } from './auth.ts';
import { executeInIsolatedSandbox, JUDGE0_LANGUAGES, outputsMatch } from './executionService.ts';
import {
  getSqlProblemSampleTables,
  gradeSqlSubmission,
  runInEphemeralSqlSandbox,
  SQL_PROBLEMS,
} from './sqlSandbox.ts';

export function createExecutionAndSqlRouter(): Router {
  const router = wrapAsyncRouter(express.Router());
  const execLimiter = createRateLimiter('exec_v2', 20, 60_000);

  // --- PINNED LANGUAGE RUNTIMES ---
  router.get('/execution/languages', (_req, res) => {
    res.json({
      sandboxConfigured: Boolean((process.env.JUDGE0_API_URL || '').trim()),
      languages: Object.entries(JUDGE0_LANGUAGES).map(([key, info]) => ({ key, ...info })),
    });
  });

  // --- CUSTOM INPUT RUN (Authenticated + Rate-Limited, Never inside Express) ---
  router.post('/execution/run', requireAuth, execLimiter, async (req, res) => {
    const parsed = z
      .object({
        language: z.enum(['cpp', 'java', 'python', 'javascript']),
        sourceCode: z.string().min(1).max(30_000),
        stdin: z.string().max(10_000).optional(),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid execution request.' });
      return;
    }
    const result = await executeInIsolatedSandbox({
      language: parsed.data.language,
      sourceCode: parsed.data.sourceCode,
      stdin: parsed.data.stdin,
    });
    res.status(result.statusDescription.startsWith('SANDBOX_UNAVAILABLE') ? 503 : 200).json(result);
  });

  // --- OFFICIAL CODING SUBMISSION (Evaluates hidden TestCases server-side) ---
  router.post('/execution/submit', requireAuth, execLimiter, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        problemId: z.string().min(1),
        language: z.enum(['cpp', 'java', 'python', 'javascript']),
        sourceCode: z.string().min(1).max(30_000),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid submission payload.' });
      return;
    }
    const problem = await prisma.problem.findUnique({
      where: { id: parsed.data.problemId },
      include: { testCases: true },
    });
    if (!problem) {
      res.status(404).json({ error: 'Problem not found.' });
      return;
    }
    if (problem.testCases.length === 0) {
      res.status(409).json({ error: 'Automated test cases are not configured for this problem yet.' });
      return;
    }

    let passedCount = 0;
    let finalVerdict = 'ACCEPTED';
    let lastError = '';
    for (const tc of problem.testCases) {
      const exec = await executeInIsolatedSandbox({
        language: parsed.data.language,
        sourceCode: parsed.data.sourceCode,
        stdin: tc.input,
      });
      if (exec.statusDescription.startsWith('SANDBOX_UNAVAILABLE')) {
        res.status(503).json({ error: exec.statusDescription });
        return;
      }
      if (exec.verdict !== 'ACCEPTED') {
        finalVerdict = exec.verdict;
        lastError = exec.compileOutput || exec.stderr || exec.statusDescription;
        break;
      }
      if (outputsMatch(exec.stdout, tc.expectedOutput)) {
        passedCount++;
      } else {
        finalVerdict = 'WRONG_ANSWER';
        break;
      }
    }

    const langEnum = parsed.data.language.toUpperCase() as 'CPP' | 'JAVA' | 'PYTHON' | 'JAVASCRIPT';
    const submission = await prisma.submission.create({
      data: {
        id: `sub-${crypto.randomUUID().slice(0, 10)}`,
        userId: req.authUser!.id,
        problemId: problem.id,
        language: langEnum,
        code: parsed.data.sourceCode,
        status: finalVerdict,
      },
    });
    if (finalVerdict === 'ACCEPTED') {
      await prisma.userProblemProgress.upsert({
        where: { userId_problemId: { userId: req.authUser!.id, problemId: problem.id } },
        update: { solved: true, solvedAt: new Date(), lastLanguage: langEnum },
        create: { userId: req.authUser!.id, problemId: problem.id, solved: true, attempts: 1, solvedAt: new Date(), lastLanguage: langEnum },
      });
    }
    // Hidden test cases & expected outputs are NEVER returned!
    res.status(201).json({
      submissionId: submission.id,
      verdict: finalVerdict,
      passedTests: passedCount,
      totalTests: problem.testCases.length,
      error: lastError || null,
    });
  });

  // --- STUDENT SUBMISSION HISTORY (Strictly owned by authenticated user) ---
  router.get('/execution/submissions', requireAuth, async (req: AuthenticatedRequest, res) => {
    const submissions = await prisma.submission.findMany({
      where: { userId: req.authUser!.id },
      include: { problem: { select: { title: true, slug: true } } },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    res.json({ submissions });
  });

  // --- ISOLATED WASM SQL SANDBOX (ZERO production Supabase exposure!) ---
  router.get('/sql/problems', async (_req, res) => {
    // Reference queries strictly stripped from student payload!
    const problems = await Promise.all(
      SQL_PROBLEMS.map(async ({ referenceQuery: _rq, seedSql: _ss, ...pub }) => ({
        ...pub,
        sampleTables: await getSqlProblemSampleTables(
          SQL_PROBLEMS.find((p) => p.id === pub.id)!
        ),
      }))
    );
    res.json({ problems });
  });

  router.post('/sql/execute', execLimiter, async (req, res) => {
    const parsed = z.object({ problemId: z.string().min(1), query: z.string().min(1).max(4000) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid SQL execution request.' });
      return;
    }
    const prob = SQL_PROBLEMS.find((p) => p.id === parsed.data.problemId);
    if (!prob) {
      res.status(404).json({ error: 'SQL problem not found.' });
      return;
    }
    const result = await runInEphemeralSqlSandbox(prob, parsed.data.query);
    res.status(result.ok ? 200 : 400).json(result);
  });

  router.post('/sql/submit', execLimiter, async (req, res) => {
    const parsed = z.object({ problemId: z.string().min(1), query: z.string().min(1).max(4000) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid SQL submission request.' });
      return;
    }
    const prob = SQL_PROBLEMS.find((p) => p.id === parsed.data.problemId);
    if (!prob) {
      res.status(404).json({ error: 'SQL problem not found.' });
      return;
    }
    const graded = await gradeSqlSubmission(prob, parsed.data.query);
    res.json(graded);
  });

  return router;
}
