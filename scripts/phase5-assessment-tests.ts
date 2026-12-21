import assert from 'node:assert/strict';
import express from 'express';
import { prisma } from '../server/db.ts';
import { createApiRouter } from '../server/routes.ts';
import { createAcademicRouter } from '../server/academicRoutes.ts';
import { createAssessmentRouter } from '../server/assessmentRoutes.ts';
import { hashSecret } from '../server/auth.ts';

async function main() {
  const app = express();
  app.use(express.json());
  app.use('/api', createApiRouter());
  app.use('/api/academic', createAcademicRouter());
  app.use('/api/assessments', createAssessmentRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;

  const stamp = Date.now();
  const teacherId = `p5-tch-${stamp}`;
  const student1Id = `p5-s1-${stamp}`;
  const student2Id = `p5-s2-${stamp}`;
  let batchId = '';
  let testId = '';
  let passed = 0;

  const check = async (name: string, fn: () => Promise<void>) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  try {
    await prisma.user.createMany({
      data: [
        { id: teacherId, email: `p5-t-${stamp}@lp.local`, name: 'P5 Teacher', role: 'TEACHER', passwordHash: hashSecret('Pass!123'), recoveryKeyHash: hashSecret('r') },
        { id: student1Id, email: `p5-s1-${stamp}@lp.local`, name: 'P5 Student 1', role: 'STUDENT', passwordHash: hashSecret('Pass!123'), recoveryKeyHash: hashSecret('r') },
        { id: student2Id, email: `p5-s2-${stamp}@lp.local`, name: 'P5 Student 2', role: 'STUDENT', passwordHash: hashSecret('Pass!123'), recoveryKeyHash: hashSecret('r') },
      ],
    });

    const login = async (email: string) => {
      const r = await fetch(`${base}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'Pass!123' }),
      });
      return ((await r.json()) as { token: string }).token;
    };

    const tTok = await login(`p5-t-${stamp}@lp.local`);
    const s1Tok = await login(`p5-s1-${stamp}@lp.local`);
    const s2Tok = await login(`p5-s2-${stamp}@lp.local`);
    const hdr = (tok: string) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${tok}` });

    // Create batch, assign teacher, enroll ONLY student1
    batchId = `p5-batch-${stamp}`;
    await prisma.batch.create({ data: { id: batchId, name: `P5 Batch ${stamp}`, year: 2026, teacherId } });
    await prisma.batchEnrollment.create({ data: { batchId, userId: student1Id } });

    // Pick 3 real published MCQs from Supabase
    const mcqs = await prisma.question.findMany({
      where: { questionType: 'MCQ', status: 'PUBLISHED' },
      include: { options: { orderBy: { id: 'asc' } } },
      take: 3,
    });
    assert.equal(mcqs.length, 3);

    await check('Teacher creates CBT exam with negative marking (2 marks, -0.5 wrong)', async () => {
      const r = await fetch(`${base}/api/assessments/teacher`, {
        method: 'POST',
        headers: hdr(tTok),
        body: JSON.stringify({
          title: `Mock CBT ${stamp}`,
          batchId,
          durationMinutes: 30,
          marksPerQuestion: 2,
          negativeMarking: 0.5,
          passingMarks: 1,
          questionIds: mcqs.map((q) => q.id),
          resultsPublished: true,
          status: 'PUBLISHED',
        }),
      });
      assert.equal(r.status, 201);
      testId = ((await r.json()) as { test: { id: string } }).test.id;
    });

    await check('Student 1 sees exam; unenrolled Student 2 blocked (403)', async () => {
      const avail = (await (await fetch(`${base}/api/assessments/available`, { headers: hdr(s1Tok) })).json()) as { tests: Array<{ id: string }> };
      assert.ok(avail.tests.some((t) => t.id === testId));
      const blocked = await fetch(`${base}/api/assessments/${testId}/start`, { method: 'POST', headers: hdr(s2Tok) });
      assert.equal(blocked.status, 403);
    });

    let attemptId = '';
    await check('Student 1 starts exam -> answer keys strictly stripped & server timer set', async () => {
      const r = await fetch(`${base}/api/assessments/${testId}/start`, { method: 'POST', headers: hdr(s1Tok) });
      assert.equal(r.status, 201);
      const d = (await r.json()) as {
        attempt: { id: string; expiresAt: string; remainingSec: number };
        questions: Array<{ options: Array<Record<string, unknown>> }>;
      };
      attemptId = d.attempt.id;
      assert.ok(d.attempt.remainingSec > 1700 && d.attempt.remainingSec <= 1800);
      assert.equal('isCorrect' in d.questions[0].options[0], false);
    });

    await check('Autosave answers (1 right, 1 wrong, 1 skipped) + proctor event + IDOR block', async () => {
      const rightOpt = mcqs[0].options.find((o) => o.isCorrect)!.id;
      const wrongOpt = mcqs[1].options.find((o) => !o.isCorrect)!.id;

      const a1 = await fetch(`${base}/api/assessments/attempts/${attemptId}/answers/${mcqs[0].id}`, {
        method: 'PUT',
        headers: hdr(s1Tok),
        body: JSON.stringify({ selectedOption: rightOpt }),
      });
      assert.equal(a1.status, 200);

      const a2 = await fetch(`${base}/api/assessments/attempts/${attemptId}/answers/${mcqs[1].id}`, {
        method: 'PUT',
        headers: hdr(s1Tok),
        body: JSON.stringify({ selectedOption: wrongOpt, markedForReview: true }),
      });
      assert.equal(a2.status, 200);

      const idor = await fetch(`${base}/api/assessments/attempts/${attemptId}/answers/${mcqs[2].id}`, {
        method: 'PUT',
        headers: hdr(s2Tok),
        body: JSON.stringify({ selectedOption: wrongOpt }),
      });
      assert.equal(idor.status, 403);

      const pe = await fetch(`${base}/api/assessments/attempts/${attemptId}/proctor-event`, {
        method: 'POST',
        headers: hdr(s1Tok),
        body: JSON.stringify({ eventType: 'TAB_HIDDEN', context: 'Test switch' }),
      });
      assert.equal(pe.status, 201);
    });

    await check('Atomic submit grades with negative marking (2 - 0.5 = 1.5) & blocks duplicate (409)', async () => {
      const r = await fetch(`${base}/api/assessments/attempts/${attemptId}/submit`, { method: 'POST', headers: hdr(s1Tok) });
      assert.equal(r.status, 200);
      const d = (await r.json()) as {
        result: { score: number; maxScore: number; correctCount: number; incorrectCount: number; unattemptedCount: number; passed: boolean };
      };
      assert.equal(d.result.score, 1.5);
      assert.equal(d.result.maxScore, 6);
      assert.equal(d.result.correctCount, 1);
      assert.equal(d.result.incorrectCount, 1);
      assert.equal(d.result.unattemptedCount, 1);
      assert.equal(d.result.passed, true);

      const dup = await fetch(`${base}/api/assessments/attempts/${attemptId}/submit`, { method: 'POST', headers: hdr(s1Tok) });
      assert.equal(dup.status, 409);
    });

    await check('Teacher views results & persisted proctor events', async () => {
      const r = await fetch(`${base}/api/assessments/teacher/${testId}/results`, { headers: hdr(tTok) });
      assert.equal(r.status, 200);
      const d = (await r.json()) as { attempts: Array<{ proctorEvents: unknown[]; result: { score: number } }> };
      assert.equal(d.attempts.length, 1);
      assert.equal(d.attempts[0].result.score, 1.5);
      assert.equal(d.attempts[0].proctorEvents.length, 1);
    });
  } finally {
    if (testId) await prisma.testTemplate.deleteMany({ where: { id: testId } });
    if (batchId) await prisma.batch.deleteMany({ where: { id: batchId } });
    await prisma.user.deleteMany({ where: { id: { in: [teacherId, student1Id, student2Id] } } });
    server.close();
    await prisma.$disconnect();
  }

  console.log(`\nALL ${passed} PHASE 5 CBT ASSESSMENT TESTS PASSED.`);
}

main().catch((err) => {
  console.error('PHASE 5 TEST FAILED:', err);
  process.exit(1);
});
