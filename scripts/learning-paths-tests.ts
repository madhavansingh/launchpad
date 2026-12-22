import 'dotenv/config';
import assert from 'node:assert/strict';
import crypto from 'crypto';
import express from 'express';
import { prisma } from '../server/db.ts';
import { createLearningPathRouter } from '../server/learningPathRoutes.ts';
import { createSession, hashSecret } from '../server/auth.ts';

async function main() {
  const app = express();
  app.use(express.json());
  app.use('/api', createLearningPathRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;

  const suffix = crypto.randomUUID().slice(0, 8);
  const stuA = `tmp-lpa-${suffix}`;
  const stuB = `tmp-lpb-${suffix}`;
  const teacher = `tmp-lpt-${suffix}`;
  const admin = `tmp-lpadm-${suffix}`;
  const draftSlug = `tmp-empty-draft-${suffix}`;
  let createdDraftId: string | null = null;
  let passed = 0;

  const check = async (name: string, fn: () => Promise<void>) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  try {
    await prisma.user.createMany({
      data: [
        { id: stuA, email: `lpa-${suffix}@test.local`, name: 'LP Student A', role: 'STUDENT', passwordHash: hashSecret('Pass!12345'), recoveryKeyHash: hashSecret('r1') },
        { id: stuB, email: `lpb-${suffix}@test.local`, name: 'LP Student B', role: 'STUDENT', passwordHash: hashSecret('Pass!12345'), recoveryKeyHash: hashSecret('r2') },
        { id: teacher, email: `lpt-${suffix}@test.local`, name: 'LP Teacher', role: 'TEACHER', passwordHash: hashSecret('Pass!12345'), recoveryKeyHash: hashSecret('r3') },
        { id: admin, email: `lpadm-${suffix}@test.local`, name: 'LP Admin', role: 'ADMIN', passwordHash: hashSecret('Pass!12345'), recoveryKeyHash: hashSecret('r4') },
      ],
    });
    await prisma.profile.createMany({
      data: [
        { userId: stuA, careerPath: 'AI/ML Engineer', dsaLevel: 'beginner', dailyStudyTime: '2 hours', preferredLanguage: 'PYTHON', onboardingGoals: ['Crack campus placements'] },
        { userId: stuB, careerPath: 'Software Development Engineer', dsaLevel: 'complete_beginner', dailyStudyTime: '1 hour', preferredLanguage: 'CPP', onboardingGoals: ['Become strong in DSA'] },
      ],
    });

    const noopRes = { append: () => noopRes } as unknown as express.Response;
    const tokA = await createSession(stuA, noopRes);
    const tokB = await createSession(stuB, noopRes);
    const tokT = await createSession(teacher, noopRes);
    const tokAdm = await createSession(admin, noopRes);

    const authHdr = (t: string) => ({ Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' });

    await check('1. Catalog returns 10+ published paths with real modules/lessons and zero empty courses', async () => {
      const r = await fetch(`${base}/api/paths`);
      assert.equal(r.status, 200);
      const j = (await r.json()) as { paths: Array<{ slug: string; moduleCount: number; lessonCount: number; status: string }> };
      assert.ok(j.paths.length >= 10, `Expected >= 10 paths, got ${j.paths.length}`);
      for (const p of j.paths) {
        assert.equal(p.status, 'PUBLISHED');
        assert.ok(p.moduleCount > 0, `${p.slug} empty modules`);
        assert.ok(p.lessonCount > 0, `${p.slug} empty lessons`);
      }
      const dsa = j.paths.find((p) => p.slug === 'dsa-in-90-days');
      const sql = j.paths.find((p) => p.slug === 'sql-in-90-days');
      const aiml = j.paths.find((p) => p.slug === 'ai-ml-foundations-to-projects');
      assert.equal(dsa?.lessonCount, 90);
      assert.equal(sql?.lessonCount, 90);
      assert.equal(aiml?.lessonCount, 90);
    });

    await check('2. Unauthenticated callers are blocked (401) from enrolling, progress mutations, recs, and admin routes', async () => {
      assert.equal((await fetch(`${base}/api/paths/dsa-in-90-days/enroll`, { method: 'POST' })).status, 401);
      assert.equal(
        (await fetch(`${base}/api/paths/dsa-in-90-days/lessons/lp-s01-d01/progress`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: true }),
        })).status,
        401
      );
      assert.equal((await fetch(`${base}/api/paths/recommendations`)).status, 401);
      assert.equal((await fetch(`${base}/api/admin/paths`)).status, 401);
    });

    await check('3. Personalized recommendations differ cleanly for AI/ML vs SDE onboarding profiles', async () => {
      const ra = await fetch(`${base}/api/paths/recommendations`, { headers: authHdr(tokA) });
      const ja = (await ra.json()) as { recommendedPlan: Array<{ slug: string }>; todayFocus: { slug: string } };
      const rb = await fetch(`${base}/api/paths/recommendations`, { headers: authHdr(tokB) });
      const jb = (await rb.json()) as { recommendedPlan: Array<{ slug: string }>; todayFocus: { slug: string } };

      assert.equal(ja.recommendedPlan[0].slug, 'python-for-placements');
      assert.equal(ja.recommendedPlan[1].slug, 'ai-ml-foundations-to-projects');
      assert.equal(jb.recommendedPlan[0].slug, 'dsa-in-90-days');
      assert.equal(jb.recommendedPlan[1].slug, 'sql-in-90-days');
      assert.notEqual(ja.todayFocus.slug, jb.todayFocus.slug);
    });

    await check('4. Duplicate enrollment is idempotent (exactly 1 row in PathEnrollment)', async () => {
      const r1 = await fetch(`${base}/api/paths/dsa-in-90-days/enroll`, { method: 'POST', headers: authHdr(tokA) });
      const r2 = await fetch(`${base}/api/paths/dsa-in-90-days/enroll`, { method: 'POST', headers: authHdr(tokA) });
      assert.equal(r1.status, 200);
      assert.equal(r2.status, 200);
      const count = await prisma.pathEnrollment.count({ where: { userId: stuA, pathId: 'path-dsa-90' } });
      assert.equal(count, 1);
    });

    await check('5. Progress calculation, multi-course isolation, and cross-account isolation work strictly', async () => {
      const p1 = await fetch(`${base}/api/paths/dsa-in-90-days/lessons/lp-s01-d01/progress`, {
        method: 'POST',
        headers: authHdr(tokA),
        body: JSON.stringify({ completed: true }),
      });
      assert.equal(p1.status, 200);
      const j1 = (await p1.json()) as { progress: { completed: number; total: number; pct: number } };
      assert.equal(j1.progress.completed, 1);
      assert.equal(j1.progress.total, 90);
      assert.equal(j1.progress.pct, 1);

      // Duplicate completion submit stays idempotent (still 1 completed lesson)
      const pDup = await fetch(`${base}/api/paths/dsa-in-90-days/lessons/lp-s01-d01/progress`, {
        method: 'POST',
        headers: authHdr(tokA),
        body: JSON.stringify({ completed: true }),
      });
      assert.equal(((await pDup.json()) as { progress: { completed: number } }).progress.completed, 1);

      // SQL path remains completely unaffected (0 completed!)
      const sqlDetail = (await (await fetch(`${base}/api/paths/sql-in-90-days`, { headers: authHdr(tokA) })).json()) as {
        progress: { completed: number };
      };
      assert.equal(sqlDetail.progress.completed, 0);

      // Student B remains completely unaffected (0 completed on DSA!)
      const dsaDetailB = (await (await fetch(`${base}/api/paths/dsa-in-90-days`, { headers: authHdr(tokB) })).json()) as {
        progress: { completed: number };
        enrollment: unknown;
      };
      assert.equal(dsaDetailB.progress.completed, 0);
      assert.equal(dsaDetailB.enrollment, null);

      // Today's focus advances past Day 1 to Day 2 for Student A
      const recsAfter = (await (await fetch(`${base}/api/paths/recommendations`, { headers: authHdr(tokA) })).json()) as {
        todayFocus: { slug: string; lessonId: string; dayNumber: number };
      };
      assert.equal(recsAfter.todayFocus.slug, 'dsa-in-90-days');
      assert.equal(recsAfter.todayFocus.dayNumber, 2);
      assert.equal(recsAfter.todayFocus.lessonId, 'lp-s01-d02');
    });

    await check('6. Syncing next incomplete lesson to Personal Planner is idempotent', async () => {
      const s1 = await fetch(`${base}/api/paths/dsa-in-90-days/sync-planner`, { method: 'POST', headers: authHdr(tokA) });
      const s2 = await fetch(`${base}/api/paths/dsa-in-90-days/sync-planner`, { method: 'POST', headers: authHdr(tokA) });
      assert.equal(s1.status, 200);
      assert.equal(s2.status, 200);
      const planner = await prisma.studyPlanner.findUnique({ where: { userId: stuA } });
      const tasks = Array.isArray(planner?.tasks) ? (planner!.tasks as Array<{ id: string }>) : [];
      assert.equal(tasks.filter((t) => t.id === 'lp-path-dsa-in-90-days-lp-s01-d02').length, 1);
    });

    await check('7. RBAC strictly guards Admin Paths API and blocks publishing empty courses', async () => {
      assert.equal((await fetch(`${base}/api/admin/paths`, { headers: authHdr(tokA) })).status, 403);
      assert.equal((await fetch(`${base}/api/admin/paths`, { headers: authHdr(tokT) })).status, 403);
      const admRes = await fetch(`${base}/api/admin/paths`, { headers: authHdr(tokAdm) });
      assert.equal(admRes.status, 200);

      // Admin creates empty draft course
      const createRes = await fetch(`${base}/api/admin/paths`, {
        method: 'POST',
        headers: authHdr(tokAdm),
        body: JSON.stringify({
          title: 'Temporary Empty Draft Path',
          slug: draftSlug,
          category: 'DSA',
          level: 'Beginner',
          durationDays: 10,
          estimatedHours: 5,
          description: 'Temporary empty test draft verifying empty publish protection.',
        }),
      });
      assert.equal(createRes.status, 201);
      createdDraftId = ((await createRes.json()) as { path: { id: string } }).path.id;

      // Attempting to publish empty course MUST fail with 400
      const pubFail = await fetch(`${base}/api/admin/paths/${createdDraftId}/status`, {
        method: 'PATCH',
        headers: authHdr(tokAdm),
        body: JSON.stringify({ status: 'PUBLISHED' }),
      });
      assert.equal(pubFail.status, 400);

      // Non-admin cannot see draft course
      const draftPublic = await fetch(`${base}/api/paths/${draftSlug}`, { headers: authHdr(tokA) });
      assert.equal(draftPublic.status, 404);
    });

    console.log(`\nALL LEARNING PATHS INTEGRATION & RBAC TESTS PASSED: ${passed}/7`);
  } finally {
    if (createdDraftId) {
      await prisma.learningPath.deleteMany({ where: { id: createdDraftId } });
    }
    await prisma.user.deleteMany({ where: { id: { in: [stuA, stuB, teacher, admin] } } });
    server.close();
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error('TEST FAILED:', e);
  process.exit(1);
});
