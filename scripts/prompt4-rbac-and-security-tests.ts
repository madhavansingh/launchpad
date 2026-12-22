import 'dotenv/config';
import assert from 'node:assert/strict';
import crypto from 'crypto';
import express from 'express';
import { prisma } from '../server/db.ts';
import { createApiRouter } from '../server/routes.ts';
import { createAdminCrudRouter } from '../server/adminRoutes.ts';
import { createBlogRouter } from '../server/blogRoutes.ts';
import { createAcademicRouter } from '../server/academicRoutes.ts';
import { createAssessmentRouter } from '../server/assessmentRoutes.ts';
import { createSession, hashSecret } from '../server/auth.ts';

async function main() {
  const app = express();
  app.use(express.json());
  app.use('/api', createAdminCrudRouter());
  app.use('/api', createBlogRouter());
  app.use('/api', createApiRouter());
  app.use('/api/academic', createAcademicRouter());
  app.use('/api/assessments', createAssessmentRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;

  const suffix = crypto.randomUUID().slice(0, 8);
  const studentId = `tmp-stu-${suffix}`;
  const teacherId = `tmp-tch-${suffix}`;
  const adminId = `tmp-adm-${suffix}`;
  const batchAId = `tmp-ba-${suffix}`;
  const batchBId = `tmp-bb-${suffix}`;
  const createdBlogIds: string[] = [];
  const createdSessionTokens: string[] = [];
  let passed = 0;

  const check = async (name: string, fn: () => Promise<void>) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  try {
    // Provision isolated temporary test users & batches (always deleted in finally)
    await prisma.user.createMany({
      data: [
        {
          id: studentId,
          email: `stu-${suffix}@test.launchpad.local`,
          name: 'Temp Student',
          role: 'STUDENT',
          passwordHash: hashSecret('Pass!12345'),
          recoveryKeyHash: hashSecret('rec-1'),
        },
        {
          id: teacherId,
          email: `tch-${suffix}@test.launchpad.local`,
          name: 'Temp Teacher',
          role: 'TEACHER',
          passwordHash: hashSecret('Pass!12345'),
          recoveryKeyHash: hashSecret('rec-2'),
        },
        {
          id: adminId,
          email: `adm-${suffix}@test.launchpad.local`,
          name: 'Temp Admin',
          role: 'ADMIN',
          passwordHash: hashSecret('Pass!12345'),
          recoveryKeyHash: hashSecret('rec-3'),
        },
      ],
    });
    await prisma.profile.createMany({
      data: [{ userId: studentId }, { userId: teacherId }, { userId: adminId }],
    });
    await prisma.batch.createMany({
      data: [
        { id: batchAId, name: `Batch A ${suffix}`, year: 2026, semester: 5, teacherId },
        { id: batchBId, name: `Batch B ${suffix}`, year: 2026, semester: 5 },
      ],
    });

    const noopRes = { append: () => noopRes } as unknown as express.Response;
    const [stuTok, tchTok, admTok] = await Promise.all([
      createSession(studentId, noopRes),
      createSession(teacherId, noopRes),
      createSession(adminId, noopRes),
    ]);
    createdSessionTokens.push(stuTok, tchTok, admTok);

    const authHeaders = (tok: string) => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tok}`,
    });

    await check('Unauthenticated requests return 401 on protected Prompt 4 APIs', async () => {
      for (const ep of [
        '/api/achievements',
        '/api/profile/saved',
        '/api/admin/users',
        '/api/admin/problems',
        '/api/admin/sheets',
        '/api/admin/audit-logs',
        '/api/academic/teacher/dashboard',
        '/api/academic/student/batches',
        '/api/assessments/available',
        '/api/blogs/mine',
      ]) {
        const res = await fetch(`${base}${ep}`);
        assert.equal(res.status, 401, `Expected 401 on ${ep}, got ${res.status}`);
      }
    });

    await check('Student receives 403 on all admin, teacher, and self-promotion routes', async () => {
      for (const ep of [
        '/api/admin/analytics',
        '/api/admin/users',
        '/api/admin/problems',
        '/api/admin/sheets',
        '/api/admin/roadmaps',
        '/api/admin/content-queue',
        '/api/admin/audit-logs',
        '/api/admin/blogs',
        '/api/admin/assessments',
        '/api/academic/teacher/dashboard',
        '/api/academic/admin/departments',
        '/api/assessments/teacher',
      ]) {
        const res = await fetch(`${base}${ep}`, { headers: authHeaders(stuTok) });
        assert.equal(res.status, 403, `Expected 403 for student on ${ep}, got ${res.status}`);
      }
      const promo = await fetch(`${base}/api/admin/users/${studentId}/role`, {
        method: 'PATCH',
        headers: authHeaders(stuTok),
        body: JSON.stringify({ role: 'admin' }),
      });
      assert.equal(promo.status, 403);
    });

    await check('Profile rejects unsafe javascript: avatar URL with 400', async () => {
      const res = await fetch(`${base}/api/profile`, {
        method: 'PUT',
        headers: authHeaders(stuTok),
        body: JSON.stringify({ avatarUrl: 'javascript:alert(1)' }),
      });
      assert.equal(res.status, 400);
    });

    await check('Achievements evaluates deterministically in Asia/Kolkata with no duplicates', async () => {
      const r1 = await fetch(`${base}/api/achievements`, { headers: authHeaders(stuTok) });
      assert.equal(r1.status, 200);
      const d1 = (await r1.json()) as { timezone: string; summary: { earned: number; total: number } };
      assert.equal(d1.timezone, 'Asia/Kolkata');
      assert.equal(d1.summary.earned, 0);
      assert.ok(d1.summary.total >= 12);

      const r2 = await fetch(`${base}/api/achievements`, { headers: authHeaders(stuTok) });
      assert.equal(r2.status, 200);
      const count = await prisma.userAchievement.count({ where: { userId: studentId } });
      assert.equal(count, 0);
    });

    await check('Student blog submission cannot self-publish and stays hidden from public list', async () => {
      const createRes = await fetch(`${base}/api/blogs`, {
        method: 'POST',
        headers: authHeaders(stuTok),
        body: JSON.stringify({
          title: `Draft Test ${suffix}`,
          summary: 'Testing non-admin blog moderation workflow safely.',
          content:
            '## Safe Markdown Test\n\nThis body is long enough to satisfy the 40-character minimum validation check.',
          category: 'Programming',
          tags: ['test'],
          status: 'PUBLISHED',
        }),
      });
      assert.equal(createRes.status, 201);
      const created = (await createRes.json()) as { post: { id: string; slug: string; status: string } };
      createdBlogIds.push(created.post.id);
      assert.equal(created.post.status, 'IN_REVIEW');

      // Other user (teacher) cannot read unpublished post -> 404
      const spy = await fetch(`${base}/api/blogs/${created.post.slug}`, {
        headers: authHeaders(tchTok),
      });
      assert.equal(spy.status, 404);

      // Public list does not include IN_REVIEW post
      const pub = (await (await fetch(`${base}/api/blogs`)).json()) as { posts: Array<{ id: string }> };
      assert.equal(pub.posts.some((p) => p.id === created.post.id), false);
    });

    await check('Teacher can access assigned batch A but gets 403 on unassigned batch B and admin routes', async () => {
      const okA = await fetch(`${base}/api/academic/teacher/batches/${batchAId}/roster`, {
        headers: authHeaders(tchTok),
      });
      assert.equal(okA.status, 200);

      const denyB = await fetch(`${base}/api/academic/teacher/batches/${batchBId}/roster`, {
        headers: authHeaders(tchTok),
      });
      assert.equal(denyB.status, 403);

      const denyAdmin = await fetch(`${base}/api/admin/users`, {
        headers: authHeaders(tchTok),
      });
      assert.equal(denyAdmin.status, 403);
    });

    await check('Admin can access analytics, CRUD read routes, audit logs, and cannot self-deactivate', async () => {
      for (const ep of [
        '/api/admin/analytics',
        '/api/admin/users',
        '/api/admin/problems',
        '/api/admin/sheets',
        '/api/admin/roadmaps',
        '/api/admin/assessments',
        '/api/admin/audit-logs',
      ]) {
        const res = await fetch(`${base}${ep}`, { headers: authHeaders(admTok) });
        assert.equal(res.status, 200, `Expected 200 for admin on ${ep}, got ${res.status}`);
      }

      const selfDeact = await fetch(`${base}/api/admin/users/${adminId}/status`, {
        method: 'PATCH',
        headers: authHeaders(admTok),
        body: JSON.stringify({ isActive: false }),
      });
      assert.equal(selfDeact.status, 409);
    });
  } finally {
    // Cleanup strictly scoped to temporary test entities
    if (createdBlogIds.length > 0) {
      await prisma.blogPost.deleteMany({ where: { id: { in: createdBlogIds } } }).catch(() => {});
    }
    await prisma.batch.deleteMany({ where: { id: { in: [batchAId, batchBId] } } }).catch(() => {});
    await prisma.user.deleteMany({ where: { id: { in: [studentId, teacherId, adminId] } } }).catch(() => {});
    server.close();
    await prisma.$disconnect();
  }

  console.log(`\nALL ${passed} PROMPT 4 RBAC & SECURITY TESTS PASSED.`);
}

main().catch((err) => {
  console.error('PROMPT 4 SECURITY TEST FAILED:', err);
  process.exit(1);
});
