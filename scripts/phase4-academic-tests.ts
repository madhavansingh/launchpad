import assert from 'node:assert/strict';
import express from 'express';
import { prisma } from '../server/db.ts';
import { createApiRouter } from '../server/routes.ts';
import { createAcademicRouter } from '../server/academicRoutes.ts';
import { hashSecret } from '../server/auth.ts';

async function main() {
  const app = express();
  app.use(express.json());
  app.use('/api', createApiRouter());
  app.use('/api/academic', createAcademicRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;

  const stamp = Date.now();
  const adminEmail = `p4-admin-${stamp}@lp.local`;
  const studentEmail = `p4-student-${stamp}@lp.local`;
  const t1Email = `p4-t1-${stamp}@lp.local`;
  const t2Email = `p4-t2-${stamp}@lp.local`;

  const createdUsers: string[] = [];
  let createdDeptId = '';
  let createdBatchId = '';
  let passed = 0;
  const check = async (name: string, fn: () => Promise<void>) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  try {
    // Seed temporary admin directly via Prisma (no auto-admin claim bypass!)
    const adminId = `p4-adm-${stamp}`;
    await prisma.user.create({
      data: {
        id: adminId,
        email: adminEmail,
        name: 'Phase4 Admin',
        role: 'ADMIN',
        passwordHash: hashSecret('AdminPass!1'),
        recoveryKeyHash: hashSecret('rec-key'),
      },
    });
    createdUsers.push(adminId);

    const login = async (email: string, password: string) => {
      const r = await fetch(`${base}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      assert.equal(r.status, 200);
      return ((await r.json()) as { token: string }).token;
    };

    const admToken = await login(adminEmail, 'AdminPass!1');
    const hdr = (t: string) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${t}` });

    // Register student
    const regS = await fetch(`${base}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Phase4 Student', email: studentEmail, password: 'StudentPass!1' }),
    });
    const studentJson = (await regS.json()) as { token: string; session: { user: { id: string } } };
    const studentId = studentJson.session.user.id;
    const stuToken = studentJson.token;
    createdUsers.push(studentId);

    let t1Id = '';
    let t2Id = '';
    await check('Admin creates department & two teachers', async () => {
      const d = await fetch(`${base}/api/academic/admin/departments`, {
        method: 'POST',
        headers: hdr(admToken),
        body: JSON.stringify({ name: `CS Dept ${stamp}`, code: `CS${String(stamp).slice(-5)}` }),
      });
      assert.equal(d.status, 201);
      createdDeptId = ((await d.json()) as { department: { id: string } }).department.id;

      const r1 = await fetch(`${base}/api/academic/admin/teachers`, {
        method: 'POST',
        headers: hdr(admToken),
        body: JSON.stringify({ name: 'Teacher One', email: t1Email, password: 'TeachPass!1', departmentId: createdDeptId }),
      });
      assert.equal(r1.status, 201);
      t1Id = ((await r1.json()) as { teacher: { id: string } }).teacher.id;
      createdUsers.push(t1Id);

      const r2 = await fetch(`${base}/api/academic/admin/teachers`, {
        method: 'POST',
        headers: hdr(admToken),
        body: JSON.stringify({ name: 'Teacher Two', email: t2Email, password: 'TeachPass!1', departmentId: createdDeptId }),
      });
      assert.equal(r2.status, 201);
      t2Id = ((await r2.json()) as { teacher: { id: string } }).teacher.id;
      createdUsers.push(t2Id);
    });

    const t1Token = await login(t1Email, 'TeachPass!1');
    const t2Token = await login(t2Email, 'TeachPass!1');

    await check('Admin creates batch, assigns Teacher 1, enrolls student', async () => {
      const b = await fetch(`${base}/api/academic/admin/batches`, {
        method: 'POST',
        headers: hdr(admToken),
        body: JSON.stringify({ name: `Batch ${stamp}`, departmentId: createdDeptId, year: 2026, semester: 6 }),
      });
      assert.equal(b.status, 201);
      createdBatchId = ((await b.json()) as { batch: { id: string } }).batch.id;

      const assign = await fetch(`${base}/api/academic/admin/batches/${createdBatchId}/teachers`, {
        method: 'POST',
        headers: hdr(admToken),
        body: JSON.stringify({ teacherId: t1Id }),
      });
      assert.equal(assign.status, 201);

      const enr = await fetch(`${base}/api/academic/admin/batches/${createdBatchId}/enroll`, {
        method: 'POST',
        headers: hdr(admToken),
        body: JSON.stringify({ userId: studentId }),
      });
      assert.equal(enr.status, 201);
    });

    await check('RBAC: Teacher 1 allowed, Teacher 2 & Student denied (403)', async () => {
      const ok = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/roster`, { headers: hdr(t1Token) });
      assert.equal(ok.status, 200);
      const t2 = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/roster`, { headers: hdr(t2Token) });
      assert.equal(t2.status, 403);
      const st = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/roster`, { headers: hdr(stuToken) });
      assert.equal(st.status, 403);
    });

    let assignmentId = '';
    let submissionId = '';
    await check('Assignment create -> Student submit -> Teacher grade -> Student sees feedback', async () => {
      const a = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/assignments`, {
        method: 'POST',
        headers: hdr(t1Token),
        body: JSON.stringify({ title: 'Binary Search Lab', maxMarks: 50, status: 'PUBLISHED' }),
      });
      assert.equal(a.status, 201);
      assignmentId = ((await a.json()) as { assignment: { id: string } }).assignment.id;

      const sub = await fetch(`${base}/api/academic/student/assignments/${assignmentId}/submit`, {
        method: 'POST',
        headers: hdr(stuToken),
        body: JSON.stringify({ content: 'O(log n) solution submitted' }),
      });
      assert.equal(sub.status, 201);
      submissionId = ((await sub.json()) as { submission: { id: string } }).submission.id;

      const gr = await fetch(`${base}/api/academic/teacher/submissions/${submissionId}/grade`, {
        method: 'PATCH',
        headers: hdr(t1Token),
        body: JSON.stringify({ marks: 48, feedback: 'Clean implementation' }),
      });
      assert.equal(gr.status, 200);

      const list = (await (await fetch(`${base}/api/academic/student/assignments`, { headers: hdr(stuToken) })).json()) as {
        assignments: Array<{ mySubmission: { status: string; marks: number } }>;
      };
      assert.equal(list.assignments[0].mySubmission.status, 'GRADED');
      assert.equal(list.assignments[0].mySubmission.marks, 48);
    });

    await check('Attendance record & duplicate detection (409) + Student summary', async () => {
      const dup = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/attendance`, {
        method: 'POST',
        headers: hdr(t1Token),
        body: JSON.stringify({
          title: 'Dup Lab',
          sessionDate: '2026-12-21',
          records: [{ userId: studentId, status: 'PRESENT' }, { userId: studentId, status: 'ABSENT' }],
        }),
      });
      assert.equal(dup.status, 409);

      const ok = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/attendance`, {
        method: 'POST',
        headers: hdr(t1Token),
        body: JSON.stringify({
          title: 'DSA Lecture 1',
          sessionDate: '2026-12-21',
          records: [{ userId: studentId, status: 'PRESENT' }],
        }),
      });
      assert.equal(ok.status, 201);

      const att = (await (await fetch(`${base}/api/academic/student/attendance`, { headers: hdr(stuToken) })).json()) as {
        summary: { total: number; percentage: number };
      };
      assert.equal(att.summary.total, 1);
      assert.equal(att.summary.percentage, 100);
    });

    await check('Announcement publish -> Student read status + Classroom session', async () => {
      const ann = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/announcements`, {
        method: 'POST',
        headers: hdr(t1Token),
        body: JSON.stringify({ title: 'Mock Interview Notice', body: 'Prepare Arrays & SQL.' }),
      });
      assert.equal(ann.status, 201);
      const annId = ((await ann.json()) as { announcement: { id: string } }).announcement.id;

      const rd = await fetch(`${base}/api/academic/student/announcements/${annId}/read`, { method: 'POST', headers: hdr(stuToken) });
      assert.equal(rd.status, 200);

      const cls = await fetch(`${base}/api/academic/teacher/batches/${createdBatchId}/classroom`, {
        method: 'POST',
        headers: hdr(t1Token),
        body: JSON.stringify({ title: 'DP Workshop', scheduledAt: new Date(Date.now() + 86400000).toISOString(), durationMin: 60 }),
      });
      assert.equal(cls.status, 201);
    });

    await check('Admin analytics aggregates live PostgreSQL counts', async () => {
      const r = await fetch(`${base}/api/academic/admin/analytics`, { headers: hdr(admToken) });
      assert.equal(r.status, 200);
      const d = (await r.json()) as { totalTeachers: number; activeBatches: number; attendanceRate: number };
      assert.ok(d.totalTeachers >= 2);
      assert.ok(d.activeBatches >= 1);
    });
  } finally {
    if (createdBatchId) await prisma.batch.deleteMany({ where: { id: createdBatchId } });
    if (createdDeptId) await prisma.department.deleteMany({ where: { id: createdDeptId } });
    if (createdUsers.length) await prisma.user.deleteMany({ where: { id: { in: createdUsers } } });
    server.close();
    await prisma.$disconnect();
  }

  console.log(`\nALL ${passed} PHASE 4 ACADEMIC WORKFLOW & RBAC TESTS PASSED.`);
}

main().catch((err) => {
  console.error('PHASE 4 TEST FAILED:', err);
  process.exit(1);
});
