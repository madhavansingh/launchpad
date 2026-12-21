import assert from 'node:assert/strict';
import express from 'express';
import { prisma } from '../server/db.ts';
import { hashSecret, verifySecret, requireTeacherOrAdmin, type AuthenticatedRequest } from '../server/auth.ts';
import { createApiRouter } from '../server/routes.ts';

async function runTests() {
  let passed = 0;
  const check = async (name: string, fn: () => Promise<void> | void) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  await check('scrypt hashSecret & verifySecret match and reject wrong password', () => {
    const hash = hashSecret('SecurePass#123');
    assert.equal(verifySecret('SecurePass#123', hash), true);
    assert.equal(verifySecret('WrongPass#999', hash), false);
    assert.equal(verifySecret('SecurePass#123', 'malformed'), false);
  });

  await check('requireTeacherOrAdmin allows teacher/admin and blocks student', () => {
    const call = (role?: 'student' | 'teacher' | 'admin') => {
      let status = 200;
      let nextCalled = false;
      const req = { authUser: role ? { role } : undefined } as AuthenticatedRequest;
      const res = { status: (s: number) => { status = s; return { json: () => {} }; } } as unknown as express.Response;
      requireTeacherOrAdmin(req, res, () => { nextCalled = true; });
      return { status, nextCalled };
    };
    assert.deepEqual(call(undefined), { status: 401, nextCalled: false });
    assert.deepEqual(call('student'), { status: 403, nextCalled: false });
    assert.deepEqual(call('teacher'), { status: 200, nextCalled: true });
    assert.deepEqual(call('admin'), { status: 200, nextCalled: true });
  });

  const app = express();
  app.use(express.json());
  app.use('/api', createApiRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;

  const testEmail = `phase3-test-${Date.now()}@launchpad.local`;
  let token = '';
  let testUserId = '';

  try {
    await check('GET /api/health confirms live supabase-postgresql', async () => {
      const r = await fetch(`${base}/api/health`);
      assert.equal(r.status, 200);
      const d = (await r.json()) as { persistence: string; db: { ok: boolean } };
      assert.equal(d.persistence, 'supabase-postgresql');
      assert.equal(d.db.ok, true);
    });

    await check('POST /api/execute & GET /api/admin/analytics reject unauth (401)', async () => {
      const e = await fetch(`${base}/api/execute`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language: 'javascript', sourceCode: '1' }) });
      const a = await fetch(`${base}/api/admin/analytics`);
      assert.equal(e.status, 401);
      assert.equal(a.status, 401);
    });

    await check('POST /api/auth/register persists user + session in Supabase', async () => {
      const r = await fetch(`${base}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Phase3 Test Student', email: testEmail, password: 'TestPassword!1', college: 'Test College' }),
      });
      assert.equal(r.status, 201);
      const d = (await r.json()) as { token: string; session: { user: { id: string } } };
      token = d.token;
      testUserId = d.session.user.id;
      assert.ok(token.length > 20);
      const dbUser = await prisma.user.findUnique({ where: { id: testUserId } });
      assert.equal(dbUser?.email, testEmail);
    });

    const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${token}` });

    await check('POST /api/auth/register rejects duplicate email (409)', async () => {
      const r = await fetch(`${base}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Dup', email: testEmail, password: 'TestPassword!1' }),
      });
      assert.equal(r.status, 409);
    });

    await check('Student blocked from /api/admin/analytics (403)', async () => {
      const r = await fetch(`${base}/api/admin/analytics`, { headers: authHeaders() });
      assert.equal(r.status, 403);
    });

    await check('PUT /api/profile persists changes in Supabase', async () => {
      const r = await fetch(`${base}/api/profile`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ college: 'Launchpad Engineering College', dailyGoal: 4 }),
      });
      assert.equal(r.status, 200);
      const dbProf = await prisma.profile.findUnique({ where: { userId: testUserId } });
      assert.equal(dbProf?.college, 'Launchpad Engineering College');
      assert.equal(dbProf?.dailyGoal, 4);
    });

    await check('POST /api/progress/problem persists solved state in Supabase', async () => {
      const r = await fetch(`${base}/api/progress/problem`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ problemId: 'lp-prob-pair-sum', solved: true, incrementAttempt: true, language: 'cpp' }),
      });
      assert.equal(r.status, 200);
      const row = await prisma.userProblemProgress.findUnique({
        where: { userId_problemId: { userId: testUserId, problemId: 'lp-prob-pair-sum' } },
      });
      assert.equal(row?.solved, true);
      assert.equal(row?.attempts, 1);
    });

    await check('Bookmark toggle & Note create/update/delete persist in Supabase', async () => {
      const b1 = await fetch(`${base}/api/bookmarks/toggle`, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ problemId: 'lp-prob-pair-sum' }) });
      assert.equal(((await b1.json()) as { bookmarked: boolean }).bookmarked, true);
      const n1 = await fetch(`${base}/api/notes/lp-prob-pair-sum`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify({ content: 'Hash map O(n)' }) });
      assert.equal(n1.status, 200);
      const dbNote = await prisma.problemNote.findUnique({ where: { userId_problemId: { userId: testUserId, problemId: 'lp-prob-pair-sum' } } });
      assert.equal(dbNote?.content, 'Hash map O(n)');
      const d1 = await fetch(`${base}/api/notes/lp-prob-pair-sum`, { method: 'DELETE', headers: authHeaders() });
      assert.equal(d1.status, 200);
    });

    await check('Lesson progress persists in Supabase', async () => {
      const r = await fetch(`${base}/api/curriculum/lesson-progress`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ subjectId: 'subj-dsa', lessonId: 'les-dsa-bigo', completed: true }),
      });
      assert.equal(r.status, 200);
      const lp = await prisma.userLessonProgress.findUnique({ where: { userId_lessonId: { userId: testUserId, lessonId: 'les-dsa-bigo' } } });
      assert.equal(lp?.completed, true);
    });

    await check('GET /api/library/guides returns all 254 live Supabase guides', async () => {
      const r = await fetch(`${base}/api/library/guides`);
      const d = (await r.json()) as { allTotal: number };
      assert.equal(d.allTotal, 254);
    });

    await check('GET /api/library/questions hides answers & POST /check grades accurately', async () => {
      const list = (await (await fetch(`${base}/api/library/questions?subjectId=subj-dbms`)).json()) as {
        items: Array<Record<string, unknown> & { content_id: string; question: string }>;
      };
      assert.equal('correct_index' in list.items[0], false);
      const pk = list.items.find((x) => x.question.includes('PRIMARY KEY'))!;
      const chk = (await (await fetch(`${base}/api/library/questions/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentId: pk.content_id, selectedIndex: 2 }),
      })).json()) as { correct: boolean };
      assert.equal(chk.correct, true);
    });

    await check('GET /api/library/topics (256) & /api/library/aptitude (1,742)', async () => {
      const t = (await (await fetch(`${base}/api/library/topics`)).json()) as { total: number };
      const a = (await (await fetch(`${base}/api/library/aptitude?page=1&limit=10`)).json()) as { total: number };
      assert.equal(t.total, 256);
      assert.equal(a.total, 1742);
    });

    await check('POST /api/auth/logout revokes session in Supabase', async () => {
      const r = await fetch(`${base}/api/auth/logout`, { method: 'POST', headers: authHeaders() });
      assert.equal(r.status, 200);
      const me = (await (await fetch(`${base}/api/auth/me`, { headers: authHeaders() })).json()) as { session: unknown };
      assert.equal(me.session, null);
    });
  } finally {
    if (testUserId) {
      await prisma.user.deleteMany({ where: { id: testUserId } });
    }
    server.close();
    await prisma.$disconnect();
  }

  console.log(`\nALL ${passed} LIVE SUPABASE POSTGRESQL INTEGRATION TESTS PASSED.`);
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
