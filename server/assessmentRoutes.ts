import crypto from 'crypto';
import express, { type Router } from 'express';
import { z } from 'zod';
import { prisma } from './db.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import { type AuthenticatedRequest, requireAuth, requireTeacherOrAdmin } from './auth.ts';

async function canManageBatch(userId: string, role: string, batchId: string | null): Promise<boolean> {
  if (role === 'admin') return true;
  if (role !== 'teacher') return false;
  if (!batchId) return true; // teacher-owned personal draft allowed
  const [legacy, assigned] = await Promise.all([
    prisma.batch.findFirst({ where: { id: batchId, teacherId: userId } }),
    prisma.batchTeacher.findUnique({ where: { batchId_teacherId: { batchId, teacherId: userId } } }),
  ]);
  return Boolean(legacy || assigned);
}

export function createAssessmentRouter(): Router {
  const router = wrapAsyncRouter(express.Router());

  // ==========================================
  // TEACHER / ADMIN EXAM MANAGEMENT
  // ==========================================
  router.get('/teacher', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const isAdmin = req.authUser!.role === 'admin';
    const tests = await prisma.testTemplate.findMany({
      where: isAdmin ? undefined : { createdById: req.authUser!.id },
      include: {
        sections: { include: { _count: { select: { questions: true } } } },
        _count: { select: { attempts: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ tests });
  });

  router.post('/teacher', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        title: z.string().trim().min(2).max(160),
        description: z.string().trim().max(1000).default(''),
        instructions: z.string().trim().max(2000).optional(),
        batchId: z.string().nullable().optional(),
        durationMinutes: z.number().int().min(1).max(360).default(30),
        passingMarks: z.number().min(0).max(1000).default(0),
        negativeMarking: z.number().min(0).max(10).default(0),
        maxAttempts: z.number().int().min(1).max(10).default(1),
        resultsPublished: z.boolean().default(true),
        status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).default('PUBLISHED'),
        questionIds: z.array(z.string().min(1)).min(1).max(100),
        marksPerQuestion: z.number().min(0.5).max(100).default(1),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid test payload.' });
      return;
    }
    const batchId = parsed.data.batchId || null;
    if (batchId && !(await canManageBatch(req.authUser!.id, req.authUser!.role, batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }

    const validQuestions = await prisma.question.findMany({
      where: { id: { in: parsed.data.questionIds }, questionType: 'MCQ', status: 'PUBLISHED' },
      select: { id: true },
    });
    if (validQuestions.length === 0) {
      res.status(400).json({ error: 'No valid published MCQ questions found for the selected IDs.' });
      return;
    }

    const templateId = `test-${crypto.randomUUID().slice(0, 8)}`;
    const sectionId = `sec-${crypto.randomUUID().slice(0, 8)}`;
    const test = await prisma.testTemplate.create({
      data: {
        id: templateId,
        title: parsed.data.title,
        description: parsed.data.description,
        ...(parsed.data.instructions ? { instructions: parsed.data.instructions } : {}),
        batchId,
        createdById: req.authUser!.id,
        durationMinutes: parsed.data.durationMinutes,
        passingMarks: parsed.data.passingMarks,
        negativeMarking: parsed.data.negativeMarking,
        maxAttempts: parsed.data.maxAttempts,
        resultsPublished: parsed.data.resultsPublished,
        status: parsed.data.status,
        sections: {
          create: {
            id: sectionId,
            title: 'Section A — Objective Assessment',
            orderIndex: 1,
            questions: {
              create: validQuestions.map((q) => ({ questionId: q.id, marks: parsed.data.marksPerQuestion })),
            },
          },
        },
      },
      include: { sections: { include: { questions: true } } },
    });
    res.status(201).json({ test });
  });

  router.patch('/teacher/:id/status', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }
    const existing = await prisma.testTemplate.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Examination not found.' });
      return;
    }
    if (req.authUser!.role !== 'admin' && existing.createdById !== req.authUser!.id) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    const test = await prisma.testTemplate.update({ where: { id: existing.id }, data: { status: parsed.data.status } });
    res.json({ test });
  });

  router.post('/teacher/:id/publish-results', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.testTemplate.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Examination not found.' });
      return;
    }
    if (req.authUser!.role !== 'admin' && existing.createdById !== req.authUser!.id) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    const test = await prisma.testTemplate.update({ where: { id: existing.id }, data: { resultsPublished: true } });
    res.json({ test });
  });

  router.get('/teacher/:id/results', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.testTemplate.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Examination not found.' });
      return;
    }
    if (req.authUser!.role !== 'admin' && existing.createdById !== req.authUser!.id) {
      if (!existing.batchId || !(await canManageBatch(req.authUser!.id, req.authUser!.role, existing.batchId))) {
        res.status(403).json({ error: 'Forbidden.' });
        return;
      }
    }
    const attempts = await prisma.testAttempt.findMany({
      where: { templateId: existing.id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        result: true,
        proctorEvents: { orderBy: { createdAt: 'desc' } },
      },
      orderBy: { startedAt: 'desc' },
    });
    res.json({ test: existing, attempts });
  });

  // ==========================================
  // STUDENT EXAMINATION WORKFLOW
  // ==========================================
  router.get('/available', requireAuth, async (req: AuthenticatedRequest, res) => {
    const enrollments = await prisma.batchEnrollment.findMany({
      where: { userId: req.authUser!.id },
      select: { batchId: true },
    });
    const batchIds = enrollments.map((e) => e.batchId);
    const tests = await prisma.testTemplate.findMany({
      where: {
        status: 'PUBLISHED',
        OR: [{ batchId: null }, { batchId: { in: batchIds } }],
      },
      include: {
        sections: { include: { _count: { select: { questions: true } } } },
        attempts: {
          where: { userId: req.authUser!.id },
          include: { result: true },
          orderBy: { startedAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      tests: tests.map((t) => ({
        id: t.id,
        title: t.title,
        description: t.description,
        instructions: t.instructions,
        durationMinutes: t.durationMinutes,
        passingMarks: t.passingMarks,
        negativeMarking: t.negativeMarking,
        maxAttempts: t.maxAttempts,
        resultsPublished: t.resultsPublished,
        questionCount: t.sections.reduce((a, s) => a + s._count.questions, 0),
        attempts: t.attempts.map((a) => ({
          id: a.id,
          status: a.status,
          startedAt: a.startedAt,
          expiresAt: a.expiresAt,
          submittedAt: a.submittedAt,
          result: t.resultsPublished ? a.result : null,
        })),
      })),
    });
  });

  router.post('/:id/start', requireAuth, async (req: AuthenticatedRequest, res) => {
    const test = await prisma.testTemplate.findUnique({
      where: { id: req.params.id },
      include: {
        sections: {
          orderBy: { orderIndex: 'asc' },
          include: {
            questions: {
              include: { question: { include: { options: { orderBy: { id: 'asc' } } } } },
            },
          },
        },
      },
    });
    if (!test || test.status !== 'PUBLISHED') {
      res.status(404).json({ error: 'Published examination not found.' });
      return;
    }
    if (test.batchId) {
      const enrolled = await prisma.batchEnrollment.findUnique({
        where: { batchId_userId: { batchId: test.batchId, userId: req.authUser!.id } },
      });
      if (!enrolled && req.authUser!.role === 'student') {
        res.status(403).json({ error: 'Forbidden: you are not enrolled in this examination batch.' });
        return;
      }
    }
    const nowCheck = new Date();
    if (test.startsAt && nowCheck < test.startsAt && req.authUser!.role === 'student') {
      res.status(403).json({ error: 'This examination has not opened yet.' });
      return;
    }
    if (test.endsAt && nowCheck > test.endsAt && req.authUser!.role === 'student') {
      res.status(403).json({ error: 'This examination deadline has passed.' });
      return;
    }

    const existingAttempts = await prisma.testAttempt.findMany({
      where: { templateId: test.id, userId: req.authUser!.id },
      orderBy: { startedAt: 'desc' },
    });

    const active = existingAttempts.find((a) => a.status === 'IN_PROGRESS' && (!a.expiresAt || a.expiresAt > new Date()));
    let attempt = active;
    if (!attempt) {
      if (existingAttempts.length >= test.maxAttempts) {
        res.status(409).json({ error: `Maximum attempts (${test.maxAttempts}) reached.` });
        return;
      }
      const now = new Date();
      attempt = await prisma.testAttempt.create({
        data: {
          id: `att-${crypto.randomUUID().slice(0, 10)}`,
          templateId: test.id,
          userId: req.authUser!.id,
          startedAt: now,
          expiresAt: new Date(now.getTime() + test.durationMinutes * 60_000),
          status: 'IN_PROGRESS',
        },
      });
    }

    const savedAnswers = await prisma.testAnswer.findMany({ where: { attemptId: attempt.id } });
    // Strictly strip isCorrect, answer, and explanation from question payload!
    const questions = test.sections.flatMap((sec) =>
      sec.questions.map((tq) => ({
        questionId: tq.questionId,
        sectionTitle: sec.title,
        marks: tq.marks,
        topic: tq.question.topic,
        prompt: tq.question.prompt,
        options: tq.question.options.map((o) => ({ id: o.id, text: o.text })),
      }))
    );

    const remainingSec = attempt.expiresAt
      ? Math.max(0, Math.floor((attempt.expiresAt.getTime() - Date.now()) / 1000))
      : test.durationMinutes * 60;

    res.status(active ? 200 : 201).json({
      attempt: {
        id: attempt.id,
        templateId: test.id,
        title: test.title,
        instructions: test.instructions,
        negativeMarking: test.negativeMarking,
        startedAt: attempt.startedAt,
        expiresAt: attempt.expiresAt,
        remainingSec,
        status: attempt.status,
      },
      questions,
      savedAnswers: savedAnswers.map((sa) => ({
        questionId: sa.questionId,
        selectedOption: sa.selectedOption,
        markedForReview: sa.markedForReview,
      })),
    });
  });

  router.put('/attempts/:attemptId/answers/:questionId', requireAuth, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({ selectedOption: z.string().nullable().optional(), markedForReview: z.boolean().optional() })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid answer payload.' });
      return;
    }
    const attempt = await prisma.testAttempt.findUnique({ where: { id: req.params.attemptId } });
    if (!attempt) {
      res.status(404).json({ error: 'Attempt not found.' });
      return;
    }
    if (attempt.userId !== req.authUser!.id) {
      res.status(403).json({ error: 'Forbidden: cannot modify another student’s attempt.' });
      return;
    }
    if (attempt.status !== 'IN_PROGRESS') {
      res.status(409).json({ error: 'This examination attempt is already closed.' });
      return;
    }
    if (attempt.expiresAt && new Date() > attempt.expiresAt) {
      res.status(409).json({ error: 'Examination deadline has expired.' });
      return;
    }
    const saved = await prisma.testAnswer.upsert({
      where: { attemptId_questionId: { attemptId: attempt.id, questionId: req.params.questionId } },
      update: {
        ...(parsed.data.selectedOption !== undefined ? { selectedOption: parsed.data.selectedOption } : {}),
        ...(parsed.data.markedForReview !== undefined ? { markedForReview: parsed.data.markedForReview } : {}),
        savedAt: new Date(),
      },
      create: {
        attemptId: attempt.id,
        questionId: req.params.questionId,
        selectedOption: parsed.data.selectedOption ?? null,
        markedForReview: parsed.data.markedForReview ?? false,
      },
    });
    res.json({ ok: true, savedAt: saved.savedAt });
  });

  router.post('/attempts/:attemptId/proctor-event', requireAuth, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        eventType: z.enum(['TAB_HIDDEN', 'FULLSCREEN_EXIT', 'WINDOW_BLUR']),
        context: z.string().max(300).default(''),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid proctor event payload.' });
      return;
    }
    const attempt = await prisma.testAttempt.findUnique({ where: { id: req.params.attemptId } });
    if (!attempt || attempt.userId !== req.authUser!.id) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    const event = await prisma.proctorEvent.create({
      data: {
        id: `pe-${crypto.randomUUID().slice(0, 10)}`,
        attemptId: attempt.id,
        userId: req.authUser!.id,
        eventType: parsed.data.eventType,
        context: parsed.data.context,
      },
    });
    res.status(201).json({ event });
  });

  router.post('/attempts/:attemptId/submit', requireAuth, async (req: AuthenticatedRequest, res) => {
    const attempt = await prisma.testAttempt.findUnique({
      where: { id: req.params.attemptId },
      include: {
        template: {
          include: {
            sections: {
              include: {
                questions: { include: { question: { include: { options: true } } } },
              },
            },
          },
        },
        answers: true,
      },
    });
    if (!attempt) {
      res.status(404).json({ error: 'Attempt not found.' });
      return;
    }
    if (attempt.userId !== req.authUser!.id) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    if (attempt.status !== 'IN_PROGRESS') {
      res.status(409).json({ error: 'Examination has already been submitted.' });
      return;
    }

    const answerMap = new Map(attempt.answers.map((a) => [a.questionId, a.selectedOption]));
    let score = 0;
    let maxScore = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;
    const updates: Array<{ questionId: string; isCorrect: boolean }> = [];

    for (const sec of attempt.template.sections) {
      for (const tq of sec.questions) {
        maxScore += tq.marks;
        const pickedOptionId = answerMap.get(tq.questionId);
        if (!pickedOptionId) {
          unattemptedCount++;
          continue;
        }
        const correctOpt = tq.question.options.find((o) => o.isCorrect);
        const isCorrect = Boolean(correctOpt && correctOpt.id === pickedOptionId);
        updates.push({ questionId: tq.questionId, isCorrect });
        if (isCorrect) {
          correctCount++;
          score += tq.marks;
        } else {
          incorrectCount++;
          score -= attempt.template.negativeMarking;
        }
      }
    }

    const now = new Date();
    const durationSec = Math.max(0, Math.floor((now.getTime() - attempt.startedAt.getTime()) / 1000));
    const totalQ = correctCount + incorrectCount + unattemptedCount;
    const accuracy = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
    const passed = score >= attempt.template.passingMarks;

    const result = await prisma.$transaction(async (tx) => {
      await tx.testAttempt.update({
        where: { id: attempt.id },
        data: { status: 'SUBMITTED', submittedAt: now },
      });
      for (const u of updates) {
        await tx.testAnswer.updateMany({
          where: { attemptId: attempt.id, questionId: u.questionId },
          data: { isCorrect: u.isCorrect },
        });
      }
      return tx.testResult.create({
        data: {
          id: `res-${crypto.randomUUID().slice(0, 10)}`,
          attemptId: attempt.id,
          score,
          maxScore,
          accuracy,
          correctCount,
          incorrectCount,
          unattemptedCount,
          passed,
          durationSec,
        },
      });
    });

    res.json({
      ok: true,
      resultsPublished: attempt.template.resultsPublished,
      result: attempt.template.resultsPublished ? result : null,
    });
  });

  router.get('/results/:resultId', requireAuth, async (req: AuthenticatedRequest, res) => {
    const result = await prisma.testResult.findUnique({
      where: { id: req.params.resultId },
      include: { attempt: { include: { template: true } } },
    });
    if (!result) {
      res.status(404).json({ error: 'Result not found.' });
      return;
    }
    const isOwner = result.attempt.userId === req.authUser!.id;
    const isAdmin = req.authUser!.role === 'admin';
    let isAuthorizedTeacher = false;
    if (req.authUser!.role === 'teacher') {
      isAuthorizedTeacher =
        result.attempt.template.createdById === req.authUser!.id ||
        (Boolean(result.attempt.template.batchId) &&
          (await canManageBatch(
            req.authUser!.id,
            req.authUser!.role,
            result.attempt.template.batchId
          )));
    }
    if (!isOwner && !isAdmin && !isAuthorizedTeacher) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    if (isOwner && !result.attempt.template.resultsPublished) {
      res.status(403).json({ error: 'Results for this examination have not been released yet.' });
      return;
    }
    res.json({ result });
  });

  return router;
}
