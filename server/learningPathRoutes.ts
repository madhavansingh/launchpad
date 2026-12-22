import crypto from 'crypto';
import { Router, type Response } from 'express';
import { z } from 'zod';
import { prisma } from './db.ts';
import { attachOptionalAuth, requireAdmin, requireAuth, type AuthenticatedRequest } from './auth.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import {
  buildPathRecommendations,
  type PathSummaryForRec,
} from './learningPathRecommendations.ts';
import type { ContentStatus, Prisma } from '@prisma/client';

function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

async function recordLearningActivity(userId: string, label: string) {
  const date = todayDateKey();
  const existing = await prisma.userLearningActivity.findUnique({
    where: { userId_date: { userId, date } },
  });
  const actions = Array.isArray(existing?.actions)
    ? [...(existing.actions as Array<{ type: string; label: string; at: string }>)]
    : [];
  actions.unshift({ type: 'path_lesson', label, at: new Date().toISOString() });
  const trimmed = actions.slice(0, 30);

  if (existing) {
    await prisma.userLearningActivity.update({
      where: { id: existing.id },
      data: { count: existing.count + 1, actions: trimmed },
    });
  } else {
    await prisma.userLearningActivity.create({
      data: {
        id: `act-${crypto.randomUUID()}`,
        userId,
        date,
        count: 1,
        actions: trimmed,
      },
    });
  }

  // Update streak conservatively
  const profile = await prisma.profile.findUnique({ where: { userId } });
  if (!profile) return;
  if (profile.lastActiveDate === date) return;
  const yesterday = new Date();
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yKey = yesterday.toISOString().slice(0, 10);
  const nextStreak = profile.lastActiveDate === yKey ? profile.currentStreak + 1 : 1;
  await prisma.profile.update({
    where: { userId },
    data: {
      currentStreak: nextStreak,
      longestStreak: Math.max(profile.longestStreak, nextStreak),
      lastActiveDate: date,
    },
  });
}

function sendZodOrErr(res: Response, parsed: { error: z.ZodError }) {
  return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid request payload.' });
}

export function createLearningPathRouter() {
  const router = wrapAsyncRouter(Router());

  // Helper: fetch summary rows sequentially (safe for Supabase Session Pooler pool_size: 15)
  async function buildUserPathSummaries(userId?: string, includeUnpublished = false) {
    const paths = await prisma.learningPath.findMany({
      where: includeUnpublished ? undefined : { status: 'PUBLISHED' },
      orderBy: [{ recommendedOrder: 'asc' }, { seriesNumber: 'asc' }],
      include: {
        modules: {
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: {
              where: includeUnpublished ? undefined : { status: 'PUBLISHED' },
              orderBy: [{ dayNumber: 'asc' }, { orderIndex: 'asc' }],
              select: {
                id: true,
                dayNumber: true,
                title: true,
                estimatedMinutes: true,
                lessonType: true,
                practiceTask: true,
                orderIndex: true,
                status: true,
              },
            },
          },
        },
      },
    });

    const enrollments = userId
      ? await prisma.pathEnrollment.findMany({ where: { userId } })
      : [];
    const progressRows = userId
      ? await prisma.pathLessonProgress.findMany({
          where: { userId, completed: true },
          select: { pathId: true, lessonId: true },
        })
      : [];

    const enrollByPath = new Map(enrollments.map((e) => [e.pathId, e]));
    const completedByPath = new Map<string, Set<string>>();
    for (const pr of progressRows) {
      let set = completedByPath.get(pr.pathId);
      if (!set) {
        set = new Set();
        completedByPath.set(pr.pathId, set);
      }
      set.add(pr.lessonId);
    }

    const summaryCards = paths.map((p) => {
      const doneSet = completedByPath.get(p.id) || new Set<string>();
      const orderedLessons = p.modules.flatMap((m) =>
        m.lessons.map((l) => ({ ...l, moduleTitle: m.title }))
      );
      const totalLessons = orderedLessons.length;
      const completedLessons = orderedLessons.filter((l) => doneSet.has(l.id)).length;
      const enrollment = enrollByPath.get(p.id) || null;
      const progressPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

      // Next incomplete lesson (or resume lastLessonId if incomplete)
      let nextLesson = orderedLessons.find((l) => !doneSet.has(l.id)) || null;
      if (enrollment?.lastLessonId) {
        const lastMatch = orderedLessons.find((l) => l.id === enrollment.lastLessonId);
        if (lastMatch && !doneSet.has(lastMatch.id)) {
          nextLesson = lastMatch;
        }
      }

      const summaryForRec: PathSummaryForRec = {
        id: p.id,
        slug: p.slug,
        seriesNumber: p.seriesNumber,
        title: p.title,
        shortTitle: p.shortTitle || p.title,
        category: p.category,
        level: p.level,
        durationDays: p.durationDays,
        estimatedHours: p.estimatedHours,
        targetRoles: p.targetRoles,
        targetGoals: p.targetGoals,
        recommendedOrder: p.recommendedOrder,
        totalLessons,
        completedLessons,
        enrolled: Boolean(enrollment),
        nextLesson: nextLesson
          ? {
              id: nextLesson.id,
              dayNumber: nextLesson.dayNumber,
              title: nextLesson.title,
              estimatedMinutes: nextLesson.estimatedMinutes,
              lessonType: nextLesson.lessonType,
              practiceTask: nextLesson.practiceTask,
              moduleTitle: nextLesson.moduleTitle,
            }
          : null,
      };

      return {
        card: {
          id: p.id,
          slug: p.slug,
          seriesNumber: p.seriesNumber,
          title: p.title,
          shortTitle: p.shortTitle || p.title,
          category: p.category,
          badge: p.badge,
          description: p.description,
          durationDays: p.durationDays,
          estimatedHours: p.estimatedHours,
          level: p.level,
          language: p.language,
          isDayByDay: p.isDayByDay,
          prerequisites: p.prerequisites,
          expectedOutcomes: p.expectedOutcomes,
          featured: p.featured,
          status: p.status,
          moduleCount: p.modules.length,
          lessonCount: totalLessons,
          completedLessons,
          progressPct,
          enrolled: Boolean(enrollment),
          enrollmentStatus:
            progressPct === 100 && totalLessons > 0
              ? 'COMPLETED'
              : enrollment?.status || null,
          lastAccessedAt: enrollment?.lastAccessedAt?.toISOString() || null,
          lastLessonId: enrollment?.lastLessonId || null,
          nextLesson: nextLesson
            ? {
                id: nextLesson.id,
                dayNumber: nextLesson.dayNumber,
                title: nextLesson.title,
                moduleTitle: nextLesson.moduleTitle,
                estimatedMinutes: nextLesson.estimatedMinutes,
              }
            : null,
        },
        rec: summaryForRec,
      };
    });

    return summaryCards;
  }

  // GET /api/paths — browse all published guided learning paths + user enrollment/progress
  router.get(
    '/paths',
    attachOptionalAuth,
    async (req: AuthenticatedRequest, res) => {
      const userId = req.authUser?.id;
      const items = await buildUserPathSummaries(userId, false);
      let profileRec = null;
      if (userId) {
        const p = await prisma.profile.findUnique({ where: { userId } });
        if (p) {
          profileRec = {
            dsaLevel: p.dsaLevel,
            careerPath: p.careerPath,
            onboardingGoals: p.onboardingGoals,
            dailyStudyTime: p.dailyStudyTime,
            preferredLanguage: p.preferredLanguage,
            dailyGoal: p.dailyGoal,
          };
        }
      }
      const recommendations = buildPathRecommendations(
        profileRec,
        items.map((x) => x.rec)
      );
      res.json({
        paths: items.map((x) => x.card),
        recommendations,
      });
    }
  );

  // GET /api/paths/recommendations — compact personalized Start Here + Today's Focus for Dashboard
  router.get(
    '/paths/recommendations',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      const userId = req.authUser!.id;
      const items = await buildUserPathSummaries(userId, false);
      const p = await prisma.profile.findUnique({ where: { userId } });
      const recommendations = buildPathRecommendations(
        p
          ? {
              dsaLevel: p.dsaLevel,
              careerPath: p.careerPath,
              onboardingGoals: p.onboardingGoals,
              dailyStudyTime: p.dailyStudyTime,
              preferredLanguage: p.preferredLanguage,
              dailyGoal: p.dailyGoal,
            }
          : null,
        items.map((x) => x.rec)
      );
      const enrolledPaths = items
        .map((x) => x.card)
        .filter((c) => c.enrolled)
        .sort((a, b) => (b.lastAccessedAt || '').localeCompare(a.lastAccessedAt || ''));

      res.json({
        ...recommendations,
        enrolledCount: enrolledPaths.length,
        enrolledPaths: enrolledPaths.slice(0, 6),
        completedCount: enrolledPaths.filter((c) => c.enrollmentStatus === 'COMPLETED').length,
      });
    }
  );

  // GET /api/paths/:slug — full overview + curriculum outline (lightweight lesson list)
  router.get(
    '/paths/:slug',
    attachOptionalAuth,
    async (req: AuthenticatedRequest, res) => {
      const slug = String(req.params.slug);
      const isAdmin = req.authUser?.role === 'admin';
      const pathRow = await prisma.learningPath.findUnique({
        where: { slug },
        include: {
          modules: {
            orderBy: { orderIndex: 'asc' },
            include: {
              lessons: {
                where: isAdmin ? undefined : { status: 'PUBLISHED' },
                orderBy: [{ dayNumber: 'asc' }, { orderIndex: 'asc' }],
                select: {
                  id: true,
                  orderIndex: true,
                  dayNumber: true,
                  title: true,
                  lessonType: true,
                  estimatedMinutes: true,
                  objective: true,
                  status: true,
                  refLessonId: true,
                },
              },
            },
          },
        },
      });

      if (!pathRow || (!isAdmin && pathRow.status !== 'PUBLISHED')) {
        res.status(404).json({ error: 'Learning path not found.' });
        return;
      }

      const userId = req.authUser?.id;
      const enrollment = userId
        ? await prisma.pathEnrollment.findUnique({
            where: { userId_pathId: { userId, pathId: pathRow.id } },
          })
        : null;
      const completedRows = userId
        ? await prisma.pathLessonProgress.findMany({
            where: { userId, pathId: pathRow.id, completed: true },
            select: { lessonId: true },
          })
        : [];
      const completedLessonIds = completedRows.map((r) => r.lessonId);
      const doneSet = new Set(completedLessonIds);

      const allLessons = pathRow.modules.flatMap((m) => m.lessons);
      const totalLessons = allLessons.length;
      const completedCount = allLessons.filter((l) => doneSet.has(l.id)).length;
      const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
      const nextLesson = allLessons.find((l) => !doneSet.has(l.id)) || allLessons[0] || null;

      res.json({
        path: {
          id: pathRow.id,
          slug: pathRow.slug,
          seriesNumber: pathRow.seriesNumber,
          title: pathRow.title,
          shortTitle: pathRow.shortTitle || pathRow.title,
          category: pathRow.category,
          badge: pathRow.badge,
          description: pathRow.description,
          overview: pathRow.overview,
          durationDays: pathRow.durationDays,
          estimatedHours: pathRow.estimatedHours,
          level: pathRow.level,
          language: pathRow.language,
          isDayByDay: pathRow.isDayByDay,
          prerequisites: pathRow.prerequisites,
          learningObjectives: pathRow.learningObjectives,
          expectedOutcomes: pathRow.expectedOutcomes,
          completionCriteria: pathRow.completionCriteria,
          status: pathRow.status,
          featured: pathRow.featured,
          modules: pathRow.modules.map((m) => ({
            id: m.id,
            orderIndex: m.orderIndex,
            title: m.title,
            dayRange: m.dayRange,
            summary: m.summary,
            estimatedMinutes: m.estimatedMinutes,
            assessmentNote: m.assessmentNote,
            completedCount: m.lessons.filter((l) => doneSet.has(l.id)).length,
            totalCount: m.lessons.length,
            lessons: m.lessons.map((l) => ({
              ...l,
              completed: doneSet.has(l.id),
            })),
          })),
        },
        enrollment: enrollment
          ? {
              status: progressPct === 100 && totalLessons > 0 ? 'COMPLETED' : enrollment.status,
              enrolledAt: enrollment.enrolledAt.toISOString(),
              lastAccessedAt: enrollment.lastAccessedAt.toISOString(),
              lastLessonId: enrollment.lastLessonId,
              completedAt: enrollment.completedAt?.toISOString() || null,
            }
          : null,
        completedLessonIds,
        progress: {
          completed: completedCount,
          total: totalLessons,
          pct: progressPct,
          nextLessonId: nextLesson?.id || null,
        },
      });
    }
  );

  // GET /api/paths/:slug/lessons/:lessonId — full lesson content for workspace reading
  router.get(
    '/paths/:slug/lessons/:lessonId',
    attachOptionalAuth,
    async (req: AuthenticatedRequest, res) => {
      const slug = String(req.params.slug);
      const lessonId = String(req.params.lessonId);
      const isAdmin = req.authUser?.role === 'admin';

      const lesson = await prisma.pathLesson.findFirst({
        where: {
          id: lessonId,
          ...(isAdmin ? {} : { status: 'PUBLISHED' }),
          module: {
            path: {
              slug,
              ...(isAdmin ? {} : { status: 'PUBLISHED' }),
            },
          },
        },
        include: {
          module: {
            include: {
              path: {
                select: { id: true, slug: true, title: true, durationDays: true, isDayByDay: true },
              },
            },
          },
        },
      });

      if (!lesson) {
        res.status(404).json({ error: 'Lesson not found in this learning path.' });
        return;
      }

      let completed = false;
      const userId = req.authUser?.id;
      if (userId) {
        const prog = await prisma.pathLessonProgress.findUnique({
          where: { userId_lessonId: { userId, lessonId: lesson.id } },
        });
        completed = Boolean(prog?.completed);

        // Touch lastLessonId only if user is already enrolled (do NOT silently enroll on preview)
        await prisma.pathEnrollment.updateMany({
          where: { userId, pathId: lesson.module.path.id },
          data: { lastLessonId: lesson.id, lastAccessedAt: new Date() },
        });
      }

      // Optional linked existing Launchpad reference lesson metadata
      let referencedLesson: { id: string; title: string; subjectId: string; summary: string } | null = null;
      if (lesson.refLessonId) {
        const ref = await prisma.lesson.findUnique({
          where: { id: lesson.refLessonId },
          select: { id: true, title: true, summary: true, module: { select: { subjectId: true } } },
        });
        if (ref) {
          referencedLesson = {
            id: ref.id,
            title: ref.title,
            summary: ref.summary,
            subjectId: ref.module.subjectId,
          };
        }
      }

      res.json({
        lesson: {
          id: lesson.id,
          moduleId: lesson.moduleId,
          moduleTitle: lesson.module.title,
          moduleDayRange: lesson.module.dayRange,
          moduleAssessmentNote: lesson.module.assessmentNote,
          pathId: lesson.module.path.id,
          pathSlug: lesson.module.path.slug,
          pathTitle: lesson.module.path.title,
          pathDurationDays: lesson.module.path.durationDays,
          orderIndex: lesson.orderIndex,
          dayNumber: lesson.dayNumber,
          title: lesson.title,
          lessonType: lesson.lessonType,
          estimatedMinutes: lesson.estimatedMinutes,
          objective: lesson.objective,
          explanation: lesson.explanation,
          keyConcepts: lesson.keyConcepts,
          examples: lesson.examples,
          practiceTask: lesson.practiceTask,
          commonMistakes: lesson.commonMistakes,
          quickRevision: lesson.quickRevision,
          completionTask: lesson.completionTask,
          sandboxNote: lesson.sandboxNote,
          resources: lesson.resources,
          refLessonId: lesson.refLessonId,
          referencedLesson,
          status: lesson.status,
          completed,
        },
      });
    }
  );

  // POST /api/paths/:slug/enroll — idempotent enrollment
  router.post(
    '/paths/:slug/enroll',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      const slug = String(req.params.slug);
      const userId = req.authUser!.id;
      const pathRow = await prisma.learningPath.findUnique({
        where: { slug },
        include: {
          modules: {
            orderBy: { orderIndex: 'asc' },
            take: 1,
            include: {
              lessons: {
                where: { status: 'PUBLISHED' },
                orderBy: [{ dayNumber: 'asc' }, { orderIndex: 'asc' }],
                take: 1,
                select: { id: true },
              },
            },
          },
        },
      });

      if (!pathRow || pathRow.status !== 'PUBLISHED') {
        res.status(404).json({ error: 'Published learning path not found.' });
        return;
      }

      const firstLessonId = pathRow.modules[0]?.lessons[0]?.id || null;
      const enrollment = await prisma.pathEnrollment.upsert({
        where: { userId_pathId: { userId, pathId: pathRow.id } },
        create: {
          id: `enr-${crypto.randomUUID()}`,
          userId,
          pathId: pathRow.id,
          status: 'ACTIVE',
          lastLessonId: firstLessonId,
        },
        update: {
          lastAccessedAt: new Date(),
        },
      });

      res.json({
        ok: true,
        enrollment: {
          id: enrollment.id,
          pathId: enrollment.pathId,
          status: enrollment.status,
          enrolledAt: enrollment.enrolledAt.toISOString(),
          lastLessonId: enrollment.lastLessonId,
        },
      });
    }
  );

  // POST /api/paths/:slug/lessons/:lessonId/progress — explicit completion toggle (auto-enrolls cleanly & server-computes pct)
  const progressSchema = z.object({
    completed: z.boolean(),
  });

  router.post(
    '/paths/:slug/lessons/:lessonId/progress',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      const parsed = progressSchema.safeParse(req.body);
      if (!parsed.success) return sendZodOrErr(res, parsed);

      const userId = req.authUser!.id;
      const slug = String(req.params.slug);
      const lessonId = String(req.params.lessonId);
      const { completed } = parsed.data;

      const lesson = await prisma.pathLesson.findFirst({
        where: {
          id: lessonId,
          status: 'PUBLISHED',
          module: { path: { slug, status: 'PUBLISHED' } },
        },
        include: {
          module: { include: { path: { select: { id: true, slug: true, title: true } } } },
        },
      });

      if (!lesson) {
        res.status(404).json({ error: 'Lesson not found.' });
        return;
      }

      const pathId = lesson.module.path.id;

      // Ensure enrollment exists atomically
      await prisma.pathEnrollment.upsert({
        where: { userId_pathId: { userId, pathId } },
        create: {
          id: `enr-${crypto.randomUUID()}`,
          userId,
          pathId,
          status: 'ACTIVE',
          lastLessonId: lesson.id,
        },
        update: {
          lastLessonId: lesson.id,
          lastAccessedAt: new Date(),
        },
      });

      // Track whether transitioning false -> true to avoid inflating activity counts on duplicate submits
      const prev = await prisma.pathLessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId: lesson.id } },
      });

      await prisma.pathLessonProgress.upsert({
        where: { userId_lessonId: { userId, lessonId: lesson.id } },
        create: {
          userId,
          pathId,
          lessonId: lesson.id,
          completed,
          completedAt: completed ? new Date() : null,
        },
        update: {
          completed,
          completedAt: completed ? new Date() : null,
        },
      });

      if (completed && !prev?.completed) {
        await recordLearningActivity(userId, `${lesson.module.path.title}: ${lesson.title}`);
      }

      // Recompute authoritative progress across this path ONLY
      const [totalLessons, completedRows] = await Promise.all([
        prisma.pathLesson.count({
          where: { status: 'PUBLISHED', module: { pathId } },
        }),
        prisma.pathLessonProgress.findMany({
          where: { userId, pathId, completed: true },
          select: { lessonId: true },
        }),
      ]);

      const completedLessonIds = completedRows.map((r) => r.lessonId);
      const completedCount = completedLessonIds.length;
      const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
      const finished = totalLessons > 0 && completedCount >= totalLessons;

      await prisma.pathEnrollment.update({
        where: { userId_pathId: { userId, pathId } },
        data: {
          status: finished ? 'COMPLETED' : 'ACTIVE',
          completedAt: finished ? new Date() : null,
          lastAccessedAt: new Date(),
        },
      });

      res.json({
        ok: true,
        lessonId: lesson.id,
        completed,
        completedLessonIds,
        progress: {
          completed: completedCount,
          total: totalLessons,
          pct,
        },
        enrollmentStatus: finished ? 'COMPLETED' : 'ACTIVE',
      });
    }
  );

  // POST /api/paths/:slug/sync-planner — push today's next incomplete lesson into Personal Planner without duplicates
  router.post(
    '/paths/:slug/sync-planner',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      const userId = req.authUser!.id;
      const slug = String(req.params.slug);
      const pathRow = await prisma.learningPath.findUnique({
        where: { slug },
        include: {
          modules: {
            orderBy: { orderIndex: 'asc' },
            include: {
              lessons: {
                where: { status: 'PUBLISHED' },
                orderBy: [{ dayNumber: 'asc' }, { orderIndex: 'asc' }],
                select: { id: true, dayNumber: true, title: true, estimatedMinutes: true },
              },
            },
          },
        },
      });
      if (!pathRow || pathRow.status !== 'PUBLISHED') {
        res.status(404).json({ error: 'Learning path not found.' });
        return;
      }

      const doneRows = await prisma.pathLessonProgress.findMany({
        where: { userId, pathId: pathRow.id, completed: true },
        select: { lessonId: true },
      });
      const doneSet = new Set(doneRows.map((d) => d.lessonId));
      const nextLesson = pathRow.modules
        .flatMap((m) => m.lessons)
        .find((l) => !doneSet.has(l.id));

      if (!nextLesson) {
        res.json({ ok: true, alreadyCompleted: true, message: 'All lessons in this path are complete.' });
        return;
      }

      const today = todayDateKey();
      const planner = await prisma.studyPlanner.findUnique({ where: { userId } });
      const tasks = Array.isArray(planner?.tasks)
        ? [...(planner.tasks as Array<Record<string, unknown>>)]
        : [];
      const taskId = `lp-path-${pathRow.slug}-${nextLesson.id}`;
      if (!tasks.some((t) => t.id === taskId)) {
        const area =
          pathRow.category.startsWith('DSA')
            ? 'DSA'
            : pathRow.category.startsWith('SQL')
            ? 'SQL'
            : pathRow.category === 'Aptitude'
            ? 'Aptitude'
            : pathRow.category === 'Core CS'
            ? 'Core CS'
            : pathRow.category.includes('Placement') || pathRow.category.includes('Interview')
            ? 'Placement'
            : 'Programming';
        tasks.unshift({
          id: taskId,
          date: today,
          area,
          title: `${pathRow.shortTitle || pathRow.title}${nextLesson.dayNumber ? ` · Day ${nextLesson.dayNumber}` : ''}: ${nextLesson.title}`,
          minutes: nextLesson.estimatedMinutes || 45,
          targetView: 'paths',
          status: 'pending',
          completedAt: null,
        });
      }

      await prisma.studyPlanner.upsert({
        where: { userId },
        create: {
          userId,
          weeklyAreas: ['DSA', 'Core CS', 'SQL'],
          restDays: ['Sun'],
          sprintGoal: `Complete ${pathRow.title}`,
          sprintStart: today,
          tasks: tasks as unknown as Prisma.InputJsonValue,
        },
        update: {
          tasks: tasks as unknown as Prisma.InputJsonValue,
        },
      });

      res.json({ ok: true, addedTaskId: taskId, lessonTitle: nextLesson.title });
    }
  );

  // ==========================================
  // ADMIN COURSE CONTENT MANAGEMENT APIs
  // ==========================================

  router.get(
    '/admin/paths',
    requireAuth,
    requireAdmin,
    async (_req, res) => {
      const paths = await prisma.learningPath.findMany({
        orderBy: [{ recommendedOrder: 'asc' }, { seriesNumber: 'asc' }],
        include: {
          _count: { select: { modules: true, enrollments: true } },
          modules: {
            orderBy: { orderIndex: 'asc' },
            include: { _count: { select: { lessons: true } } },
          },
        },
      });
      res.json({
        paths: paths.map((p) => ({
          id: p.id,
          slug: p.slug,
          seriesNumber: p.seriesNumber,
          title: p.title,
          category: p.category,
          level: p.level,
          durationDays: p.durationDays,
          estimatedHours: p.estimatedHours,
          status: p.status,
          featured: p.featured,
          moduleCount: p._count.modules,
          lessonCount: p.modules.reduce((acc, m) => acc + m._count.lessons, 0),
          enrollmentCount: p._count.enrollments,
          updatedAt: p.updatedAt.toISOString(),
        })),
      });
    }
  );

  const statusSchema = z.object({
    status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']),
  });

  router.patch(
    '/admin/paths/:id/status',
    requireAuth,
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const parsed = statusSchema.safeParse(req.body);
      if (!parsed.success) return sendZodOrErr(res, parsed);

      const id = String(req.params.id);
      const existing = await prisma.learningPath.findUnique({
        where: { id },
        include: { modules: { include: { _count: { select: { lessons: true } } } } },
      });
      if (!existing) {
        res.status(404).json({ error: 'Learning path not found.' });
        return;
      }

      // Guard: refuse to publish an empty course!
      const totalLessons = existing.modules.reduce((a, m) => a + m._count.lessons, 0);
      if (parsed.data.status === 'PUBLISHED' && (existing.modules.length === 0 || totalLessons === 0)) {
        res.status(400).json({ error: 'Cannot publish an empty learning path without modules and lessons.' });
        return;
      }

      const updated = await prisma.learningPath.update({
        where: { id },
        data: { status: parsed.data.status as ContentStatus },
      });

      await prisma.auditLog.create({
        data: {
          id: `aud-${crypto.randomUUID()}`,
          actorId: req.authUser!.id,
          action: 'UPDATE_PATH_STATUS',
          entityType: 'LearningPath',
          entityId: id,
          metadata: { status: parsed.data.status, title: existing.title },
        },
      });

      res.json({ ok: true, path: { id: updated.id, status: updated.status } });
    }
  );

  const createPathSchema = z.object({
    title: z.string().min(3).max(120),
    slug: z.string().min(3).max(80).regex(/^[a-z0-9-]+$/),
    category: z.string().min(2).max(50),
    level: z.string().min(2).max(50),
    durationDays: z.number().int().min(1).max(365),
    estimatedHours: z.number().int().min(1).max(500),
    description: z.string().min(10).max(500),
    overview: z.string().min(10).max(4000).optional(),
    prerequisites: z.array(z.string()).optional(),
    learningObjectives: z.array(z.string()).optional(),
  });

  router.post(
    '/admin/paths',
    requireAuth,
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const parsed = createPathSchema.safeParse(req.body);
      if (!parsed.success) return sendZodOrErr(res, parsed);

      const d = parsed.data;
      const existing = await prisma.learningPath.findUnique({ where: { slug: d.slug } });
      if (existing) {
        res.status(409).json({ error: 'A learning path with that slug already exists.' });
        return;
      }
      const created = await prisma.learningPath.create({
        data: {
          id: `path-${d.slug}`,
          slug: d.slug,
          title: d.title,
          shortTitle: d.title,
          category: d.category,
          level: d.level,
          durationDays: d.durationDays,
          estimatedHours: d.estimatedHours,
          description: d.description,
          overview: d.overview || d.description,
          prerequisites: d.prerequisites || [],
          learningObjectives: d.learningObjectives || [],
          status: 'DRAFT', // New courses always start as DRAFT until populated and reviewed
        },
      });
      await prisma.auditLog.create({
        data: {
          id: `aud-${crypto.randomUUID()}`,
          actorId: req.authUser!.id,
          action: 'CREATE_PATH',
          entityType: 'LearningPath',
          entityId: created.id,
          metadata: { title: created.title, slug: created.slug },
        },
      });
      res.status(201).json({ ok: true, path: created });
    }
  );

  const updateLessonSchema = z.object({
    title: z.string().min(3).max(160).optional(),
    objective: z.string().min(5).max(500).optional(),
    explanation: z.string().min(20).max(20000).optional(),
    practiceTask: z.string().min(5).max(2000).optional(),
    completionTask: z.string().min(5).max(1000).optional(),
    status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']).optional(),
  });

  router.patch(
    '/admin/paths/lessons/:lessonId',
    requireAuth,
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const parsed = updateLessonSchema.safeParse(req.body);
      if (!parsed.success) return sendZodOrErr(res, parsed);

      const lessonId = String(req.params.lessonId);
      const updated = await prisma.pathLesson.update({
        where: { id: lessonId },
        data: parsed.data,
      });

      await prisma.auditLog.create({
        data: {
          id: `aud-${crypto.randomUUID()}`,
          actorId: req.authUser!.id,
          action: 'UPDATE_PATH_LESSON',
          entityType: 'PathLesson',
          entityId: lessonId,
          metadata: { title: updated.title, status: updated.status },
        },
      });

      res.json({ ok: true, lesson: updated });
    }
  );

  return router;
}
