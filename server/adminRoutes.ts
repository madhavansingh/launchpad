import crypto from 'crypto';
import express, { type Router } from 'express';
import { z } from 'zod';
import { prisma } from './db.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import { type AuthenticatedRequest, requireAdmin, requireAuth } from './auth.ts';
import { apiDiffToDb, apiRoleToDb, dbRoleToApi } from './prismaRepo.ts';
import { SEED_ROADMAPS } from '../src/data/seedCatalog.ts';

async function logAdminAudit(
  actorId: string,
  action: string,
  entityType: string,
  entityId: string,
  metadata: object = {}
) {
  try {
    await prisma.auditLog.create({
      data: {
        id: `aud-${crypto.randomUUID()}`,
        actorId,
        action,
        entityType,
        entityId,
        metadata,
      },
    });
  } catch {
    // non-fatal audit log write
  }
}

function makeSlug(prefix: string, title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
  return `${base || prefix}-${crypto.randomUUID().slice(0, 5)}`;
}

export function createAdminCrudRouter(): Router {
  const router = wrapAsyncRouter(express.Router());

  // Strict admin authorization on every route in this router
  router.use('/admin', requireAuth, requireAdmin);

  // ==========================================
  // PAGINATED USER DIRECTORY & ACCOUNT STATUS
  // ==========================================
  router.get('/admin/users', async (req, res) => {
    const q = String(req.query.q || '').trim();
    const roleFilter = String(req.query.role || 'ALL').toUpperCase();
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));

    const where = {
      ...(roleFilter !== 'ALL' && ['STUDENT', 'TEACHER', 'ADMIN'].includes(roleFilter)
        ? { role: roleFilter as 'STUDENT' | 'TEACHER' | 'ADMIN' }
        : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: 'insensitive' as const } },
              { email: { contains: q, mode: 'insensitive' as const } },
            ],
          }
        : {}),
    };

    const [total, users] = await Promise.all([
      prisma.user.count({ where }),
      prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          createdAt: true,
          profile: { select: { college: true, graduationYear: true, currentStreak: true } },
          _count: { select: { problemProgress: { where: { solved: true } }, sessions: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    res.json({
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      users: users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name,
        role: dbRoleToApi(u.role),
        isActive: u.isActive,
        college: u.profile?.college || '',
        graduationYear: u.profile?.graduationYear ?? null,
        streak: u.profile?.currentStreak || 0,
        solvedCount: u._count.problemProgress,
        createdAt: u.createdAt.toISOString(),
      })),
    });
  });

  router.patch('/admin/users/:id/role', async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ role: z.enum(['student', 'teacher', 'admin']) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid role.' });
      return;
    }
    const target = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!target) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    const nextRole = apiRoleToDb(parsed.data.role);
    if (target.role === 'ADMIN' && nextRole !== 'ADMIN') {
      const adminCount = await prisma.user.count({ where: { role: 'ADMIN', isActive: true } });
      if (adminCount <= 1) {
        res.status(409).json({ error: 'Cannot remove the last active administrator account.' });
        return;
      }
    }
    const updated = await prisma.$transaction(async (tx) => {
      const u = await tx.user.update({
        where: { id: target.id },
        data: { role: nextRole },
        select: { id: true, email: true, name: true, role: true, isActive: true, createdAt: true },
      });
      if (nextRole === 'TEACHER') {
        await tx.teacherProfile.upsert({
          where: { userId: u.id },
          update: {},
          create: { userId: u.id },
        });
      }
      return u;
    });
    await logAdminAudit(req.authUser!.id, 'UPDATE_USER_ROLE', 'User', updated.id, {
      from: target.role,
      to: updated.role,
    });
    res.json({
      user: {
        ...updated,
        role: dbRoleToApi(updated.role),
        createdAt: updated.createdAt.toISOString(),
      },
    });
  });

  router.patch('/admin/users/:id/status', async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({ isActive: z.boolean() }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'isActive boolean is required.' });
      return;
    }
    const target = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!target) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    if (!parsed.data.isActive && target.id === req.authUser!.id) {
      res.status(409).json({ error: 'You cannot deactivate your own account.' });
      return;
    }
    if (!parsed.data.isActive && target.role === 'ADMIN') {
      const adminCount = await prisma.user.count({ where: { role: 'ADMIN', isActive: true } });
      if (adminCount <= 1) {
        res.status(409).json({ error: 'Cannot deactivate the last active administrator account.' });
        return;
      }
    }
    const updated = await prisma.$transaction(async (tx) => {
      const u = await tx.user.update({
        where: { id: target.id },
        data: { isActive: parsed.data.isActive },
        select: { id: true, email: true, name: true, role: true, isActive: true },
      });
      if (!parsed.data.isActive) {
        await tx.session.deleteMany({ where: { userId: u.id } });
      }
      return u;
    });
    await logAdminAudit(
      req.authUser!.id,
      parsed.data.isActive ? 'REACTIVATE_USER' : 'DEACTIVATE_USER',
      'User',
      updated.id,
      { email: updated.email }
    );
    res.json({ user: { ...updated, role: dbRoleToApi(updated.role) } });
  });

  // ==========================================
  // CONTENT REVIEW QUEUE (PROVENANCE-AWARE)
  // ==========================================
  router.get('/admin/content-queue', async (req, res) => {
    const status = String(req.query.status || 'IN_REVIEW').toUpperCase();
    const valid = ['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED'];
    const where =
      status === 'ALL'
        ? undefined
        : { status: (valid.includes(status) ? status : 'IN_REVIEW') as 'DRAFT' | 'IN_REVIEW' | 'PUBLISHED' | 'ARCHIVED' };

    const lessons = await prisma.lesson.findMany({
      where,
      select: {
        id: true,
        title: true,
        summary: true,
        origin: true,
        status: true,
        version: true,
        updatedAt: true,
        module: { select: { title: true, subject: { select: { id: true, title: true, category: true } } } },
        source: { select: { name: true, license: true, attribution: true, url: true } },
        reviews: {
          orderBy: { reviewedAt: 'desc' },
          take: 1,
          select: { status: true, notes: true, reviewedAt: true, reviewer: { select: { name: true } } },
        },
      },
      orderBy: { updatedAt: 'desc' },
      take: 60,
    });

    res.json({
      lessons: lessons.map((l) => ({
        ...l,
        updatedAt: l.updatedAt.toISOString(),
        latestReview: l.reviews[0]
          ? {
              status: l.reviews[0].status,
              notes: l.reviews[0].notes,
              reviewedAt: l.reviews[0].reviewedAt.toISOString(),
              reviewerName: l.reviews[0].reviewer.name,
            }
          : null,
        reviews: undefined,
      })),
    });
  });

  router.post('/admin/curriculum/lessons/:id/review', async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']),
        notes: z.string().trim().max(1000).optional().default(''),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid review decision.' });
      return;
    }
    const existing = await prisma.lesson.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Lesson not found.' });
      return;
    }
    const [lesson, review] = await prisma.$transaction([
      prisma.lesson.update({
        where: { id: existing.id },
        data: { status: parsed.data.status, version: { increment: 1 } },
      }),
      prisma.contentReview.create({
        data: {
          id: `rev-${crypto.randomUUID().slice(0, 10)}`,
          lessonId: existing.id,
          reviewerId: req.authUser!.id,
          status: parsed.data.status,
          notes: parsed.data.notes,
        },
      }),
    ]);
    await logAdminAudit(req.authUser!.id, `LESSON_${parsed.data.status}`, 'Lesson', existing.id, {
      title: existing.title,
      notes: parsed.data.notes,
    });
    res.json({ lesson, review });
  });

  // ==========================================
  // PROBLEMS CRUD (/api/admin/problems)
  // ==========================================
  router.get('/admin/problems', async (_req, res) => {
    const problems = await prisma.problem.findMany({
      select: {
        id: true,
        slug: true,
        title: true,
        difficulty: true,
        platform: true,
        topicTags: true,
        timeComplexity: true,
        spaceComplexity: true,
        _count: { select: { testCases: true, examples: true, sheetMappings: true } },
      },
      orderBy: { title: 'asc' },
    });
    res.json({ problems });
  });

  router.post('/admin/problems', async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        title: z.string().trim().min(3).max(160),
        difficulty: z.enum(['Easy', 'Medium', 'Hard']),
        platform: z.string().trim().min(2).max(40).default('Launchpad'),
        topicTags: z.array(z.string().trim().min(1).max(40)).min(1).max(10),
        companies: z.array(z.string().trim().min(1).max(40)).max(12).optional().default([]),
        statement: z.string().trim().min(10).max(10_000),
        constraints: z.array(z.string().trim().max(240)).max(15).optional().default([]),
        hints: z.array(z.string().trim().max(500)).max(6).optional().default([]),
        editorialMarkdown: z.string().trim().max(10_000).optional().default(''),
        timeComplexity: z.string().trim().max(60).optional().default(''),
        spaceComplexity: z.string().trim().max(60).optional().default(''),
        sheetId: z.string().optional(),
        topicId: z.string().optional(),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid problem payload.' });
      return;
    }

    const id = `prob-${crypto.randomUUID().slice(0, 8)}`;
    const slug = makeSlug('problem', parsed.data.title);
    const starterCode = {
      cpp: `// ${parsed.data.title}\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n  return 0;\n}\n`,
      java: `// ${parsed.data.title}\npublic class Main {\n  public static void main(String[] args) {\n  }\n}\n`,
      python: `# ${parsed.data.title}\ndef solve():\n  pass\n`,
      javascript: `// ${parsed.data.title}\nfunction solve() {\n}\n`,
    };

    const problem = await prisma.$transaction(async (tx) => {
      const p = await tx.problem.create({
        data: {
          id,
          slug,
          title: parsed.data.title,
          difficulty: apiDiffToDb(parsed.data.difficulty),
          platform: parsed.data.platform,
          topicTags: parsed.data.topicTags,
          companies: parsed.data.companies,
          statement: parsed.data.statement,
          constraints: parsed.data.constraints,
          hints: parsed.data.hints,
          starterCode,
          editorialMarkdown: parsed.data.editorialMarkdown,
          timeComplexity: parsed.data.timeComplexity,
          spaceComplexity: parsed.data.spaceComplexity,
        },
      });
      if (parsed.data.sheetId && parsed.data.topicId) {
        const topic = await tx.sheetTopic.findFirst({
          where: { id: parsed.data.topicId, sheetId: parsed.data.sheetId },
        });
        if (topic) {
          const cnt = await tx.problemTopic.count({
            where: { sheetId: parsed.data.sheetId, topicId: topic.id },
          });
          await tx.problemTopic.create({
            data: {
              problemId: p.id,
              sheetId: parsed.data.sheetId,
              topicId: topic.id,
              orderIndex: cnt + 1,
            },
          });
        }
      }
      return p;
    });

    await logAdminAudit(req.authUser!.id, 'CREATE_PROBLEM', 'Problem', problem.id, {
      title: problem.title,
    });
    res.status(201).json({ problem });
  });

  router.patch('/admin/problems/:id', async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.problem.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Problem not found.' });
      return;
    }
    const parsed = z
      .object({
        title: z.string().trim().min(3).max(160).optional(),
        difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
        topicTags: z.array(z.string().trim().min(1).max(40)).min(1).max(10).optional(),
        statement: z.string().trim().min(10).max(10_000).optional(),
        editorialMarkdown: z.string().trim().max(10_000).optional(),
        timeComplexity: z.string().trim().max(60).optional(),
        spaceComplexity: z.string().trim().max(60).optional(),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid problem update.' });
      return;
    }
    const updated = await prisma.problem.update({
      where: { id: existing.id },
      data: {
        ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
        ...(parsed.data.difficulty !== undefined
          ? { difficulty: apiDiffToDb(parsed.data.difficulty) }
          : {}),
        ...(parsed.data.topicTags !== undefined ? { topicTags: parsed.data.topicTags } : {}),
        ...(parsed.data.statement !== undefined ? { statement: parsed.data.statement } : {}),
        ...(parsed.data.editorialMarkdown !== undefined
          ? { editorialMarkdown: parsed.data.editorialMarkdown }
          : {}),
        ...(parsed.data.timeComplexity !== undefined
          ? { timeComplexity: parsed.data.timeComplexity }
          : {}),
        ...(parsed.data.spaceComplexity !== undefined
          ? { spaceComplexity: parsed.data.spaceComplexity }
          : {}),
      },
    });
    await logAdminAudit(req.authUser!.id, 'UPDATE_PROBLEM', 'Problem', updated.id, {
      title: updated.title,
    });
    res.json({ problem: updated });
  });

  router.delete('/admin/problems/:id', async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.problem.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Problem not found.' });
      return;
    }
    await prisma.problem.delete({ where: { id: existing.id } });
    await logAdminAudit(req.authUser!.id, 'DELETE_PROBLEM', 'Problem', existing.id, {
      title: existing.title,
    });
    res.json({ ok: true });
  });

  // ==========================================
  // OFFICIAL SHEETS & TOPICS CRUD
  // ==========================================
  router.get('/admin/sheets', async (_req, res) => {
    const sheets = await prisma.sheet.findMany({
      include: {
        topics: { orderBy: { orderIndex: 'asc' }, include: { _count: { select: { mappings: true } } } },
        _count: { select: { mappings: true } },
      },
      orderBy: [{ category: 'asc' }, { createdAt: 'desc' }],
    });
    res.json({ sheets });
  });

  router.post('/admin/sheets', async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        title: z.string().trim().min(2).max(120),
        description: z.string().trim().min(5).max(500),
        estimatedHours: z.number().int().min(1).max(500).default(40),
        featured: z.boolean().optional().default(false),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid sheet payload.' });
      return;
    }
    const id = `sheet-${crypto.randomUUID().slice(0, 8)}`;
    const sheet = await prisma.sheet.create({
      data: {
        id,
        slug: makeSlug('sheet', parsed.data.title),
        title: parsed.data.title,
        description: parsed.data.description,
        category: 'Official',
        estimatedHours: parsed.data.estimatedHours,
        featured: parsed.data.featured,
      },
    });
    await logAdminAudit(req.authUser!.id, 'CREATE_SHEET', 'Sheet', sheet.id, {
      title: sheet.title,
    });
    res.status(201).json({ sheet });
  });

  router.delete('/admin/sheets/:id', async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.sheet.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Sheet not found.' });
      return;
    }
    await prisma.sheet.delete({ where: { id: existing.id } });
    await logAdminAudit(req.authUser!.id, 'DELETE_SHEET', 'Sheet', existing.id, {
      title: existing.title,
    });
    res.json({ ok: true });
  });

  router.post('/admin/topics', async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        sheetId: z.string().min(1),
        title: z.string().trim().min(2).max(120),
        description: z.string().trim().max(400).optional().default(''),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid topic payload.' });
      return;
    }
    const sheet = await prisma.sheet.findUnique({ where: { id: parsed.data.sheetId } });
    if (!sheet) {
      res.status(404).json({ error: 'Target sheet not found.' });
      return;
    }
    const count = await prisma.sheetTopic.count({ where: { sheetId: sheet.id } });
    const topic = await prisma.sheetTopic.create({
      data: {
        id: `top-${crypto.randomUUID().slice(0, 8)}`,
        sheetId: sheet.id,
        title: parsed.data.title,
        description: parsed.data.description,
        orderIndex: count + 1,
      },
    });
    await logAdminAudit(req.authUser!.id, 'CREATE_SHEET_TOPIC', 'SheetTopic', topic.id, {
      sheetId: sheet.id,
      title: topic.title,
    });
    res.status(201).json({ topic });
  });

  router.delete('/admin/topics/:id', async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.sheetTopic.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Topic not found.' });
      return;
    }
    await prisma.sheetTopic.delete({ where: { id: existing.id } });
    await logAdminAudit(req.authUser!.id, 'DELETE_SHEET_TOPIC', 'SheetTopic', existing.id, {
      title: existing.title,
    });
    res.json({ ok: true });
  });

  // ==========================================
  // CURATED ROADMAPS (HONEST READ-ONLY SOURCE)
  // ==========================================
  router.get('/admin/roadmaps', (_req, res) => {
    res.json({
      source: 'curated_code',
      readOnly: true,
      roadmaps: SEED_ROADMAPS.map((r) => ({
        id: r.id,
        title: r.title,
        category: r.category,
        level: r.level,
        estimatedWeeks: r.estimatedWeeks,
        moduleCount: r.modules.length,
      })),
    });
  });

  // ==========================================
  // ASSESSMENTS OVERSIGHT
  // ==========================================
  router.get('/admin/assessments', async (_req, res) => {
    const tests = await prisma.testTemplate.findMany({
      select: {
        id: true,
        title: true,
        batchId: true,
        durationMinutes: true,
        passingMarks: true,
        resultsPublished: true,
        status: true,
        createdAt: true,
        _count: { select: { attempts: true, sections: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    res.json({
      assessments: tests.map((t) => ({
        ...t,
        createdAt: t.createdAt.toISOString(),
      })),
    });
  });

  // ==========================================
  // AUDIT LOGS (PAGINATED, NO SECRETS)
  // ==========================================
  router.get('/admin/audit-logs', async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 25));
    const [total, logs] = await Promise.all([
      prisma.auditLog.count(),
      prisma.auditLog.findMany({
        select: {
          id: true,
          action: true,
          entityType: true,
          entityId: true,
          metadata: true,
          createdAt: true,
          actor: { select: { name: true, email: true, role: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);
    res.json({
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      logs: logs.map((l) => ({
        ...l,
        actor: {
          name: l.actor.name,
          email: l.actor.email,
          role: dbRoleToApi(l.actor.role),
        },
        createdAt: l.createdAt.toISOString(),
      })),
    });
  });

  return router;
}
