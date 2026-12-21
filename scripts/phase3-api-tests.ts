import assert from 'node:assert/strict';
import express from 'express';
import { hashSecret, verifySecret, requireTeacherOrAdmin, type AuthenticatedRequest } from '../server/auth.ts';
import { createApiRouter } from '../server/routes.ts';

async function runTests() {
  let passed = 0;
  const check = async (name: string, fn: () => Promise<void> | void) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  // 1. Unit tests for crypto hashing
  await check('scrypt hashSecret & verifySecret match and reject wrong password', () => {
    const hash = hashSecret('SecurePass#123');
    assert.equal(verifySecret('SecurePass#123', hash), true);
    assert.equal(verifySecret('WrongPass#999', hash), false);
    assert.equal(verifySecret('SecurePass#123', 'malformed'), false);
  });

  // 2. RBAC middleware check for TEACHER role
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

  // 3. Spin up real Express router in-process
  const app = express();
  app.use(express.json());
  app.use('/api', createApiRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;

  try {
    await check('GET /api/health returns 200', async () => {
      const r = await fetch(`${base}/api/health`);
      assert.equal(r.status, 200);
    });

    await check('POST /api/execute requires authentication (401)', async () => {
      const r = await fetch(`${base}/api/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: 'javascript', sourceCode: 'console.log(1)' }),
      });
      assert.equal(r.status, 401);
    });

    await check('GET /api/admin/analytics requires authentication (401)', async () => {
      const r = await fetch(`${base}/api/admin/analytics`);
      assert.equal(r.status, 401);
    });

    await check('GET /api/library/questions hides answer keys server-side', async () => {
      const r = await fetch(`${base}/api/library/questions`);
      assert.equal(r.status, 200);
      const d = (await r.json()) as { items: Array<Record<string, unknown>>; total: number };
      assert.equal(d.total, 67);
      assert.equal('correct_index' in d.items[0], false);
      assert.equal('answer' in d.items[0], false);
      assert.equal('explanation' in d.items[0], false);
    });

    await check('POST /api/library/questions/check grades accurately', async () => {
      const list = (await (await fetch(`${base}/api/library/questions?subjectId=subj-dbms`)).json()) as {
        items: Array<{ content_id: string; question: string }>;
      };
      const pk = list.items.find((x) => x.question.includes('PRIMARY KEY'))!;
      const r = await fetch(`${base}/api/library/questions/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentId: pk.content_id, selectedIndex: 2 }),
      });
      assert.equal(r.status, 200);
      const d = (await r.json()) as { correct: boolean };
      assert.equal(d.correct, true);
    });

    await check('GET /api/library/topics returns 256 topics across 12 subjects', async () => {
      const r = await fetch(`${base}/api/library/topics`);
      assert.equal(r.status, 200);
      const d = (await r.json()) as { total: number; subjects: string[] };
      assert.equal(d.total, 256);
      assert.equal(d.subjects.length, 12);
    });

    await check('GET /api/library/guides returns 254 guides', async () => {
      const r = await fetch(`${base}/api/library/guides`);
      assert.equal(r.status, 200);
      const d = (await r.json()) as { allTotal: number };
      assert.equal(d.allTotal, 254);
    });

    await check('GET /api/library/aptitude paginates 1,742 questions', async () => {
      const r = await fetch(`${base}/api/library/aptitude?page=1&limit=10`);
      assert.equal(r.status, 200);
      const d = (await r.json()) as { total: number; items: unknown[] };
      assert.equal(d.total, 1742);
      assert.equal(d.items.length, 10);
    });
  } finally {
    server.close();
  }

  console.log(`\nALL ${passed} BACKEND SECURITY & API TESTS PASSED.`);
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
