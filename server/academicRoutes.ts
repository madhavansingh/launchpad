import crypto from 'crypto';
import express, { type Router } from 'express';
import { z } from 'zod';
import { prisma } from './db.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import {
  type AuthenticatedRequest,
  hashSecret,
  requireAdmin,
  requireAuth,
  requireTeacherOrAdmin,
} from './auth.ts';

async function canAccessBatch(userId: string, role: string, batchId: string): Promise<boolean> {
  if (role === 'admin') return true;
  if (role !== 'teacher') return false;
  const [legacy, assigned] = await Promise.all([
    prisma.batch.findFirst({ where: { id: batchId, teacherId: userId } }),
    prisma.batchTeacher.findUnique({ where: { batchId_teacherId: { batchId, teacherId: userId } } }),
  ]);
  return Boolean(legacy || assigned);
}

async function logAudit(actorId: string, action: string, entityType: string, entityId: string, metadata: object = {}) {
  try {
    await prisma.auditLog.create({
      data: { id: `aud-${crypto.randomUUID()}`, actorId, action, entityType, entityId, metadata },
    });
  } catch {
    // non-fatal audit write
  }
}

function isSafeMeetingInfo(info: string): boolean {
  const trimmed = info.trim();
  if (!trimmed) return true;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return /^https?:\/\//i.test(trimmed);
  }
  return true;
}

export function createAcademicRouter(): Router {
  const router = wrapAsyncRouter(express.Router());

  // ==========================================
  // ADMIN ACADEMIC MANAGEMENT
  // ==========================================
  router.get('/admin/departments', requireAuth, requireAdmin, async (_req, res) => {
    const departments = await prisma.department.findMany({ orderBy: { name: 'asc' } });
    res.json({ departments });
  });

  router.post('/admin/departments', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ name: z.string().trim().min(2).max(100), code: z.string().trim().min(2).max(16) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Valid department name and code are required.' });
      return;
    }
    const code = parsed.data.code.toUpperCase();
    const dept = await prisma.department.upsert({
      where: { code },
      update: { name: parsed.data.name },
      create: { id: `dept-${crypto.randomUUID().slice(0, 8)}`, name: parsed.data.name, code },
    });
    await logAudit(req.authUser!.id, 'UPSERT_DEPARTMENT', 'Department', dept.id, { code });
    res.status(201).json({ department: dept });
  });

  router.get('/admin/teachers', requireAuth, requireAdmin, async (_req, res) => {
    const teachers = await prisma.user.findMany({
      where: { role: 'TEACHER' },
      include: { teacherProfile: { include: { department: true } }, batchTeachers: { include: { batch: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      teachers: teachers.map((t) => ({
        id: t.id,
        name: t.name,
        email: t.email,
        isActive: t.isActive,
        department: t.teacherProfile?.department?.name || '',
        specialization: t.teacherProfile?.specialization || '',
        batches: t.batchTeachers.map((bt) => ({ id: bt.batch.id, name: bt.batch.name })),
        createdAt: t.createdAt.toISOString(),
      })),
    });
  });

  router.post('/admin/teachers', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        name: z.string().trim().min(2).max(80),
        email: z.string().trim().email(),
        password: z.string().min(6).max(128),
        departmentId: z.string().optional(),
        specialization: z.string().trim().max(120).optional(),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid teacher payload.' });
      return;
    }
    const email = parsed.data.email.toLowerCase();
    if (await prisma.user.findUnique({ where: { email } })) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }
    const id = `tch-${crypto.randomUUID().slice(0, 12)}`;
    const user = await prisma.user.create({
      data: {
        id,
        name: parsed.data.name,
        email,
        role: 'TEACHER',
        passwordHash: hashSecret(parsed.data.password),
        recoveryKeyHash: hashSecret(crypto.randomBytes(12).toString('hex')),
        profile: { create: { avatarUrl: '/src/assets/images/avatar_engineer_rohan_1796432653536.jpg' } },
        teacherProfile: {
          create: {
            departmentId: parsed.data.departmentId || null,
            specialization: parsed.data.specialization || '',
          },
        },
      },
    });
    await logAudit(req.authUser!.id, 'CREATE_TEACHER', 'User', user.id, { email });
    res.status(201).json({ teacher: { id: user.id, name: user.name, email: user.email, role: 'teacher' } });
  });

  router.get('/admin/batches', requireAuth, requireAdmin, async (_req, res) => {
    const batches = await prisma.batch.findMany({
      include: {
        department: true,
        teachers: { include: { teacher: { select: { id: true, name: true, email: true } } } },
        _count: { select: { enrollments: true, assignments: true, attendanceSessions: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ batches });
  });

  router.post('/admin/batches', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        name: z.string().trim().min(2).max(120),
        description: z.string().trim().max(400).optional(),
        departmentId: z.string().optional(),
        year: z.number().int().min(2020).max(2040).default(2026),
        semester: z.number().int().min(1).max(8).default(1),
        capacity: z.number().int().min(1).max(500).default(60),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid batch payload.' });
      return;
    }
    const batch = await prisma.batch.create({
      data: {
        id: `batch-${crypto.randomUUID().slice(0, 8)}`,
        name: parsed.data.name,
        description: parsed.data.description || '',
        departmentId: parsed.data.departmentId || null,
        year: parsed.data.year,
        semester: parsed.data.semester,
        capacity: parsed.data.capacity,
      },
    });
    await logAudit(req.authUser!.id, 'CREATE_BATCH', 'Batch', batch.id, { name: batch.name });
    res.status(201).json({ batch });
  });

  router.post('/admin/batches/:batchId/teachers', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ teacherId: z.string().min(1) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'teacherId is required.' });
      return;
    }
    const teacher = await prisma.user.findUnique({ where: { id: parsed.data.teacherId } });
    if (!teacher || teacher.role !== 'TEACHER') {
      res.status(404).json({ error: 'Teacher account not found.' });
      return;
    }
    const assignment = await prisma.batchTeacher.upsert({
      where: { batchId_teacherId: { batchId: req.params.batchId, teacherId: teacher.id } },
      update: {},
      create: { batchId: req.params.batchId, teacherId: teacher.id },
    });
    await logAudit(req.authUser!.id, 'ASSIGN_TEACHER', 'Batch', req.params.batchId, { teacherId: teacher.id });
    res.status(201).json({ assignment });
  });

  router.post('/admin/batches/:batchId/enroll', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ userId: z.string().min(1) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'userId is required.' });
      return;
    }
    const batch = await prisma.batch.findUnique({
      where: { id: req.params.batchId },
      include: { _count: { select: { enrollments: true } } },
    });
    if (!batch) {
      res.status(404).json({ error: 'Batch not found.' });
      return;
    }
    if (batch._count.enrollments >= batch.capacity) {
      res.status(409).json({ error: 'Batch capacity reached.' });
      return;
    }
    const enrollment = await prisma.batchEnrollment.upsert({
      where: { batchId_userId: { batchId: batch.id, userId: parsed.data.userId } },
      update: {},
      create: { batchId: batch.id, userId: parsed.data.userId },
    });
    await logAudit(req.authUser!.id, 'ENROLL_STUDENT', 'Batch', batch.id, { userId: parsed.data.userId });
    res.status(201).json({ enrollment });
  });

  router.delete('/admin/batches/:batchId/teachers/:teacherId', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    await prisma.batchTeacher.deleteMany({
      where: { batchId: req.params.batchId, teacherId: req.params.teacherId },
    });
    await logAudit(req.authUser!.id, 'UNASSIGN_TEACHER', 'Batch', req.params.batchId, {
      teacherId: req.params.teacherId,
    });
    res.json({ ok: true });
  });

  router.delete('/admin/batches/:batchId/enroll/:userId', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    await prisma.batchEnrollment.deleteMany({
      where: { batchId: req.params.batchId, userId: req.params.userId },
    });
    await logAudit(req.authUser!.id, 'UNENROLL_STUDENT', 'Batch', req.params.batchId, {
      userId: req.params.userId,
    });
    res.json({ ok: true });
  });

  router.patch('/admin/batches/:batchId/status', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ status: z.enum(['ACTIVE', 'ARCHIVED']) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }
    const batch = await prisma.batch.update({
      where: { id: req.params.batchId },
      data: { status: parsed.data.status },
    });
    await logAudit(req.authUser!.id, 'UPDATE_BATCH_STATUS', 'Batch', batch.id, { status: batch.status });
    res.json({ batch });
  });

  router.get('/admin/analytics', requireAuth, requireAdmin, async (_req, res) => {
    const [totalTeachers, totalStudents, activeBatches, totalAssignments, totalAttendanceRecords, presentRecords] =
      await Promise.all([
        prisma.user.count({ where: { role: 'TEACHER' } }),
        prisma.user.count({ where: { role: 'STUDENT' } }),
        prisma.batch.count({ where: { status: 'ACTIVE' } }),
        prisma.assignment.count(),
        prisma.attendanceRecord.count(),
        prisma.attendanceRecord.count({ where: { status: { in: ['PRESENT', 'LATE'] } } }),
      ]);
    res.json({
      totalTeachers,
      totalStudents,
      activeBatches,
      totalAssignments,
      attendanceRate: totalAttendanceRecords > 0 ? Math.round((presentRecords / totalAttendanceRecords) * 100) : 0,
    });
  });

  // ==========================================
  // TEACHER PORTAL (Strictly Batch-Scoped)
  // ==========================================
  router.get('/teacher/dashboard', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const isAdmin = req.authUser!.role === 'admin';
    const batches = await prisma.batch.findMany({
      where: isAdmin ? undefined : { OR: [{ teacherId: req.authUser!.id }, { teachers: { some: { teacherId: req.authUser!.id } } }] },
      include: { _count: { select: { enrollments: true, assignments: true, attendanceSessions: true } } },
    });
    const batchIds = batches.map((b) => b.id);
    const [pendingSubmissions, upcomingSessions, totalRecords, attendedRecords] = await Promise.all([
      prisma.assignmentSubmission.count({
        where: { assignment: { batchId: { in: batchIds } }, status: { in: ['SUBMITTED', 'LATE'] } },
      }),
      prisma.classroomSession.findMany({
        where: { batchId: { in: batchIds }, scheduledAt: { gte: new Date() }, status: 'SCHEDULED' },
        orderBy: { scheduledAt: 'asc' },
        take: 5,
      }),
      prisma.attendanceRecord.count({ where: { session: { batchId: { in: batchIds } } } }),
      prisma.attendanceRecord.count({ where: { session: { batchId: { in: batchIds } }, status: { in: ['PRESENT', 'LATE'] } } }),
    ]);
    res.json({
      totalBatches: batches.length,
      totalStudents: batches.reduce((a, b) => a + b._count.enrollments, 0),
      pendingSubmissions,
      attendanceRate: totalRecords > 0 ? Math.round((attendedRecords / totalRecords) * 100) : 0,
      upcomingSessions,
      batches,
    });
  });

  router.get('/teacher/batches', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const isAdmin = req.authUser!.role === 'admin';
    const batches = await prisma.batch.findMany({
      where: isAdmin ? undefined : { OR: [{ teacherId: req.authUser!.id }, { teachers: { some: { teacherId: req.authUser!.id } } }] },
      include: {
        department: true,
        _count: { select: { enrollments: true, assignments: true, attendanceSessions: true, classroomSessions: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ batches });
  });

  router.get('/teacher/batches/:batchId/roster', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const enrollments = await prisma.batchEnrollment.findMany({
      where: { batchId: req.params.batchId },
      include: {
        user: {
          include: {
            profile: true,
            problemProgress: { where: { solved: true } },
            attendanceRecords: { where: { session: { batchId: req.params.batchId } } },
          },
        },
      },
    });
    res.json({
      students: enrollments.map((e) => {
        const total = e.user.attendanceRecords.length;
        const present = e.user.attendanceRecords.filter((r) => r.status === 'PRESENT' || r.status === 'LATE').length;
        return {
          id: e.user.id,
          name: e.user.name,
          email: e.user.email,
          college: e.user.profile?.college || '',
          solvedProblems: e.user.problemProgress.length,
          attendancePercentage: total > 0 ? Math.round((present / total) * 100) : 0,
          joinedAt: e.joinedAt.toISOString(),
        };
      }),
    });
  });

  router.get('/teacher/batches/:batchId/assignments', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const assignments = await prisma.assignment.findMany({
      where: { batchId: req.params.batchId },
      include: { _count: { select: { submissions: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ assignments });
  });

  router.get('/teacher/batches/:batchId/attendance', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const sessions = await prisma.attendanceSession.findMany({
      where: { batchId: req.params.batchId },
      include: { records: { select: { status: true } } },
      orderBy: { sessionDate: 'desc' },
      take: 30,
    });
    res.json({
      sessions: sessions.map((s) => ({
        id: s.id,
        title: s.title,
        sessionDate: s.sessionDate,
        total: s.records.length,
        present: s.records.filter((r) => r.status === 'PRESENT' || r.status === 'LATE').length,
        absent: s.records.filter((r) => r.status === 'ABSENT').length,
      })),
    });
  });

  router.get('/teacher/batches/:batchId/announcements', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const announcements = await prisma.announcement.findMany({
      where: { batchId: req.params.batchId },
      include: { _count: { select: { reads: true } } },
      orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
    });
    res.json({ announcements });
  });

  router.get('/teacher/batches/:batchId/classroom', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const sessions = await prisma.classroomSession.findMany({
      where: { batchId: req.params.batchId },
      orderBy: { scheduledAt: 'asc' },
    });
    res.json({ sessions });
  });

  router.post('/teacher/batches/:batchId/assignments', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const parsed = z
      .object({
        title: z.string().trim().min(2).max(160),
        description: z.string().trim().max(4000).default(''),
        submissionType: z.enum(['TEXT', 'CODE', 'FILE', 'MCQ']).default('TEXT'),
        maxMarks: z.number().int().min(1).max(1000).default(100),
        status: z.enum(['DRAFT', 'PUBLISHED', 'CLOSED']).default('PUBLISHED'),
        dueAt: z.string().optional(),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid assignment payload.' });
      return;
    }
    const assignment = await prisma.assignment.create({
      data: {
        id: `asgn-${crypto.randomUUID().slice(0, 8)}`,
        batchId: req.params.batchId,
        title: parsed.data.title,
        description: parsed.data.description,
        submissionType: parsed.data.submissionType,
        maxMarks: parsed.data.maxMarks,
        status: parsed.data.status,
        createdById: req.authUser!.id,
        dueAt: parsed.data.dueAt ? new Date(parsed.data.dueAt) : null,
      },
    });
    res.status(201).json({ assignment });
  });

  router.get('/teacher/assignments/:assignmentId/submissions', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const asgn = await prisma.assignment.findUnique({ where: { id: req.params.assignmentId } });
    if (!asgn) {
      res.status(404).json({ error: 'Assignment not found.' });
      return;
    }
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, asgn.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const submissions = await prisma.assignmentSubmission.findMany({
      where: { assignmentId: asgn.id },
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { submittedAt: 'desc' },
    });
    res.json({ assignment: asgn, submissions });
  });

  router.patch('/teacher/submissions/:submissionId/grade', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({ marks: z.number().int().min(0).max(1000), feedback: z.string().trim().max(2000).default('') })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid grading payload.' });
      return;
    }
    const sub = await prisma.assignmentSubmission.findUnique({
      where: { id: req.params.submissionId },
      include: { assignment: true },
    });
    if (!sub) {
      res.status(404).json({ error: 'Submission not found.' });
      return;
    }
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, sub.assignment.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    if (parsed.data.marks > sub.assignment.maxMarks) {
      res.status(400).json({ error: `Marks cannot exceed max marks (${sub.assignment.maxMarks}).` });
      return;
    }
    const graded = await prisma.assignmentSubmission.update({
      where: { id: sub.id },
      data: {
        marks: parsed.data.marks,
        feedback: parsed.data.feedback,
        status: 'GRADED',
        gradedAt: new Date(),
      },
    });
    res.json({ submission: graded });
  });

  router.post('/teacher/batches/:batchId/attendance', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const parsed = z
      .object({
        title: z.string().trim().min(2).max(120),
        sessionDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        records: z
          .array(z.object({ userId: z.string().min(1), status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']) }))
          .min(1),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid attendance payload.' });
      return;
    }
    const seenUsers = new Set<string>();
    for (const r of parsed.data.records) {
      if (seenUsers.has(r.userId)) {
        res.status(409).json({ error: 'Duplicate attendance record for the same student in one session.' });
        return;
      }
      seenUsers.add(r.userId);
    }
    // Verify all students are actually enrolled in this batch
    const enrolledRows = await prisma.batchEnrollment.findMany({
      where: { batchId: req.params.batchId, userId: { in: Array.from(seenUsers) } },
      select: { userId: true },
    });
    if (enrolledRows.length !== seenUsers.size) {
      res.status(400).json({ error: 'Attendance records must belong to students enrolled in this batch.' });
      return;
    }
    const session = await prisma.$transaction(async (tx) => {
      const s = await tx.attendanceSession.create({
        data: {
          id: `att-${crypto.randomUUID().slice(0, 8)}`,
          batchId: req.params.batchId,
          title: parsed.data.title,
          sessionDate: parsed.data.sessionDate,
          createdById: req.authUser!.id,
        },
      });
      await tx.attendanceRecord.createMany({
        data: parsed.data.records.map((r) => ({
          id: `ar-${crypto.randomUUID().slice(0, 10)}`,
          sessionId: s.id,
          userId: r.userId,
          status: r.status,
        })),
      });
      return s;
    });
    res.status(201).json({ session });
  });

  router.post('/teacher/batches/:batchId/announcements', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const parsed = z
      .object({ title: z.string().trim().min(2).max(160), body: z.string().trim().min(2).max(4000), isPinned: z.boolean().default(false) })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid announcement payload.' });
      return;
    }
    const announcement = await prisma.announcement.create({
      data: {
        id: `ann-${crypto.randomUUID().slice(0, 8)}`,
        batchId: req.params.batchId,
        title: parsed.data.title,
        body: parsed.data.body,
        isPinned: parsed.data.isPinned,
        authorId: req.authUser!.id,
      },
    });
    res.status(201).json({ announcement });
  });

  router.post('/teacher/batches/:batchId/classroom', requireAuth, requireTeacherOrAdmin, async (req: AuthenticatedRequest, res) => {
    if (!(await canAccessBatch(req.authUser!.id, req.authUser!.role, req.params.batchId))) {
      res.status(403).json({ error: 'Forbidden: you are not assigned to this batch.' });
      return;
    }
    const parsed = z
      .object({
        title: z.string().trim().min(2).max(160),
        description: z.string().trim().max(2000).default(''),
        scheduledAt: z.string().min(1),
        durationMin: z.number().int().min(10).max(480).default(60),
        meetingInfo: z.string().trim().max(500).default(''),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid classroom session payload.' });
      return;
    }
    if (!isSafeMeetingInfo(parsed.data.meetingInfo)) {
      res.status(400).json({ error: 'Meeting link must use https:// or http:// (or plain room text).' });
      return;
    }
    const session = await prisma.classroomSession.create({
      data: {
        id: `cls-${crypto.randomUUID().slice(0, 8)}`,
        batchId: req.params.batchId,
        title: parsed.data.title,
        description: parsed.data.description,
        scheduledAt: new Date(parsed.data.scheduledAt),
        durationMin: parsed.data.durationMin,
        meetingInfo: parsed.data.meetingInfo,
        createdById: req.authUser!.id,
      },
    });
    res.status(201).json({ session });
  });

  // ==========================================
  // STUDENT ACADEMIC VIEWS
  // ==========================================
  router.get('/student/batches', requireAuth, async (req: AuthenticatedRequest, res) => {
    const enrollments = await prisma.batchEnrollment.findMany({
      where: { userId: req.authUser!.id },
      include: { batch: { include: { department: true, teachers: { include: { teacher: { select: { name: true, email: true } } } } } } },
    });
    res.json({ batches: enrollments.map((e) => e.batch) });
  });

  router.get('/student/assignments', requireAuth, async (req: AuthenticatedRequest, res) => {
    const enrollments = await prisma.batchEnrollment.findMany({ where: { userId: req.authUser!.id }, select: { batchId: true } });
    const batchIds = enrollments.map((e) => e.batchId);
    const assignments = await prisma.assignment.findMany({
      where: { batchId: { in: batchIds }, status: 'PUBLISHED' },
      include: {
        batch: { select: { id: true, name: true } },
        submissions: { where: { userId: req.authUser!.id } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      assignments: assignments.map((a) => ({
        ...a,
        mySubmission: a.submissions[0] || null,
        submissions: undefined,
      })),
    });
  });

  router.post('/student/assignments/:assignmentId/submit', requireAuth, async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ content: z.string().trim().min(1).max(20000) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Submission content is required.' });
      return;
    }
    const asgn = await prisma.assignment.findUnique({ where: { id: req.params.assignmentId } });
    if (!asgn || asgn.status !== 'PUBLISHED') {
      res.status(404).json({ error: 'Published assignment not found.' });
      return;
    }
    const enrolled = await prisma.batchEnrollment.findUnique({
      where: { batchId_userId: { batchId: asgn.batchId, userId: req.authUser!.id } },
    });
    if (!enrolled) {
      res.status(403).json({ error: 'Forbidden: you are not enrolled in this batch.' });
      return;
    }
    const existingSub = await prisma.assignmentSubmission.findUnique({
      where: { assignmentId_userId: { assignmentId: asgn.id, userId: req.authUser!.id } },
    });
    if (existingSub?.status === 'GRADED') {
      res.status(409).json({ error: 'This assignment has already been graded and cannot be overwritten.' });
      return;
    }
    const isLate = asgn.dueAt ? new Date() > asgn.dueAt : false;
    const submission = await prisma.assignmentSubmission.upsert({
      where: { assignmentId_userId: { assignmentId: asgn.id, userId: req.authUser!.id } },
      update: { content: parsed.data.content, status: isLate ? 'LATE' : 'SUBMITTED', submittedAt: new Date() },
      create: {
        id: `sub-${crypto.randomUUID().slice(0, 10)}`,
        assignmentId: asgn.id,
        userId: req.authUser!.id,
        content: parsed.data.content,
        status: isLate ? 'LATE' : 'SUBMITTED',
      },
    });
    res.status(201).json({ submission });
  });

  router.get('/student/attendance', requireAuth, async (req: AuthenticatedRequest, res) => {
    const records = await prisma.attendanceRecord.findMany({
      where: { userId: req.authUser!.id },
      include: { session: { include: { batch: { select: { id: true, name: true } } } } },
      orderBy: { recordedAt: 'desc' },
    });
    const total = records.length;
    const attended = records.filter((r) => r.status === 'PRESENT' || r.status === 'LATE').length;
    const absent = records.filter((r) => r.status === 'ABSENT').length;
    const late = records.filter((r) => r.status === 'LATE').length;
    res.json({
      summary: {
        total,
        attended,
        absent,
        late,
        percentage: total > 0 ? Math.round((attended / total) * 100) : 0,
      },
      records,
    });
  });

  router.get('/student/announcements', requireAuth, async (req: AuthenticatedRequest, res) => {
    const enrollments = await prisma.batchEnrollment.findMany({ where: { userId: req.authUser!.id }, select: { batchId: true } });
    const batchIds = enrollments.map((e) => e.batchId);
    const announcements = await prisma.announcement.findMany({
      where: { OR: [{ batchId: null }, { batchId: { in: batchIds } }] },
      include: { reads: { where: { userId: req.authUser!.id } }, batch: { select: { name: true } } },
      orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
    });
    res.json({
      announcements: announcements.map((a) => ({
        ...a,
        isRead: a.reads.length > 0,
        reads: undefined,
      })),
    });
  });

  router.post('/student/announcements/:id/read', requireAuth, async (req: AuthenticatedRequest, res) => {
    const ann = await prisma.announcement.findUnique({
      where: { id: req.params.id },
      select: { id: true, batchId: true },
    });
    if (!ann) {
      res.status(404).json({ error: 'Announcement not found.' });
      return;
    }
    if (ann.batchId) {
      const enrolled = await prisma.batchEnrollment.findUnique({
        where: { batchId_userId: { batchId: ann.batchId, userId: req.authUser!.id } },
      });
      if (!enrolled && req.authUser!.role === 'student') {
        res.status(403).json({ error: 'Forbidden: announcement belongs to another batch.' });
        return;
      }
    }
    await prisma.announcementRead.upsert({
      where: { announcementId_userId: { announcementId: ann.id, userId: req.authUser!.id } },
      update: {},
      create: { announcementId: ann.id, userId: req.authUser!.id },
    });
    res.json({ ok: true });
  });

  router.get('/student/classroom', requireAuth, async (req: AuthenticatedRequest, res) => {
    const enrollments = await prisma.batchEnrollment.findMany({ where: { userId: req.authUser!.id }, select: { batchId: true } });
    const sessions = await prisma.classroomSession.findMany({
      where: { batchId: { in: enrollments.map((e) => e.batchId) } },
      include: { batch: { select: { name: true } } },
      orderBy: { scheduledAt: 'asc' },
    });
    res.json({ sessions });
  });

  return router;
}
