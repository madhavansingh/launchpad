import crypto from 'crypto';
import { prisma } from './db.ts';
import type { ContentStatus, Difficulty, ProgrammingLanguage, SubjectCategory, UserRole } from '@prisma/client';
import type { User, UserProfile } from '../src/types/launchpad.ts';

export const dbRoleToApi = (r: UserRole): User['role'] =>
  r === 'ADMIN' ? 'admin' : r === 'TEACHER' ? 'teacher' : 'student';

export const apiRoleToDb = (r: string): UserRole =>
  r === 'admin' ? 'ADMIN' : r === 'teacher' ? 'TEACHER' : 'STUDENT';

export const dbLangToApi = (l: ProgrammingLanguage): UserProfile['preferredLanguage'] => {
  if (l === 'PYTHON') return 'python';
  if (l === 'JAVA') return 'java';
  if (l === 'JAVASCRIPT') return 'javascript';
  return 'cpp';
};

export const apiLangToDb = (l: string | undefined): ProgrammingLanguage => {
  const k = l?.toLowerCase();
  if (k === 'python') return 'PYTHON';
  if (k === 'java') return 'JAVA';
  if (k === 'javascript') return 'JAVASCRIPT';
  return 'CPP';
};

export const dbDiffToApi = (d: Difficulty): 'Easy' | 'Medium' | 'Hard' =>
  d === 'EASY' ? 'Easy' : d === 'HARD' ? 'Hard' : 'Medium';

export const apiDiffToDb = (d: string): Difficulty =>
  d.toLowerCase() === 'easy' ? 'EASY' : d.toLowerCase() === 'hard' ? 'HARD' : 'MEDIUM';

export const dbCatToApi = (c: SubjectCategory): 'DSA' | 'Languages' | 'Core CS' | 'SQL' | 'Aptitude' | 'Placement' => {
  if (c === 'DSA') return 'DSA';
  if (c === 'LANGUAGES') return 'Languages';
  if (c === 'SQL') return 'SQL';
  if (c === 'APTITUDE') return 'Aptitude';
  if (c === 'PLACEMENT') return 'Placement';
  return 'Core CS';
};

export const apiCatToDb = (c: string): SubjectCategory => {
  if (c === 'DSA') return 'DSA';
  if (c === 'Languages') return 'LANGUAGES';
  if (c === 'SQL') return 'SQL';
  if (c === 'Aptitude') return 'APTITUDE';
  if (c === 'Placement') return 'PLACEMENT';
  return 'CORE_CS';
};

export async function dbHealthCheck(): Promise<{ ok: boolean; latencyMs: number }> {
  const start = Date.now();
  await prisma.$queryRaw`SELECT 1`;
  return { ok: true, latencyMs: Date.now() - start };
}

export async function dbCreateSession(userId: string, tokenHash: string, ttlMs: number) {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + ttlMs);
  await prisma.session.deleteMany({ where: { expiresAt: { lt: now } } });
  return prisma.session.create({
    data: {
      id: `sess-${crypto.randomUUID()}`,
      userId,
      tokenHash,
      expiresAt,
      createdAt: now,
    },
  });
}

export async function dbFindSessionUser(tokenHash: string) {
  const now = new Date();
  const session = await prisma.session.findFirst({
    where: { tokenHash, expiresAt: { gt: now } },
    include: { user: { include: { profile: true } } },
  });
  return session;
}

export async function dbRevokeSession(tokenHash: string) {
  await prisma.session.deleteMany({ where: { tokenHash } });
}

export async function dbGetCatalog(userId?: string) {
  // Batch <= 2 concurrent Prisma queries to protect Supabase Session Pooler (pool_size: 15)
  const [sheets, topics] = await Promise.all([
    prisma.sheet.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.sheetTopic.findMany({ orderBy: { orderIndex: 'asc' } }),
  ]);
  const problems = await prisma.problem.findMany({
    include: { examples: true, sheetMappings: true },
    orderBy: { title: 'asc' },
  });

  const userProgress: Record<string, unknown> = {};
  const userBookmarks: string[] = [];
  const userNotes: Record<string, unknown> = {};
  const userRoadmapProgress: Record<string, string[]> = {};

  if (userId) {
    const [progs, bms] = await Promise.all([
      prisma.userProblemProgress.findMany({ where: { userId } }),
      prisma.userBookmark.findMany({ where: { userId } }),
    ]);
    const [notes, rmProgs] = await Promise.all([
      prisma.problemNote.findMany({ where: { userId } }),
      prisma.userRoadmapModuleProgress.findMany({
        where: { userId, completed: true },
        select: { roadmapId: true, moduleId: true },
      }),
    ]);
    for (const rp of rmProgs) {
      if (!userRoadmapProgress[rp.roadmapId]) userRoadmapProgress[rp.roadmapId] = [];
      userRoadmapProgress[rp.roadmapId].push(rp.moduleId);
    }
    for (const p of progs) {
      userProgress[p.problemId] = {
        userId: p.userId,
        problemId: p.problemId,
        solved: p.solved,
        attempts: p.attempts,
        lastLanguage: dbLangToApi(p.lastLanguage),
        lastCode: p.lastCode ?? undefined,
        solvedAt: p.solvedAt?.toISOString() ?? null,
        updatedAt: p.updatedAt.toISOString(),
      };
    }
    for (const b of bms) userBookmarks.push(b.problemId);
    for (const n of notes) {
      userNotes[n.problemId] = {
        userId: n.userId,
        problemId: n.problemId,
        content: n.content,
        updatedAt: n.updatedAt.toISOString(),
      };
    }
  }

  return {
    sheets: sheets.map((s) => ({
      id: s.id,
      slug: s.slug,
      title: s.title,
      description: s.description,
      category: s.category as 'Official' | 'Custom',
      ownerId: s.ownerId,
      estimatedHours: s.estimatedHours,
      featured: s.featured,
      createdAt: s.createdAt.toISOString(),
    })),
    topics: topics.map((t) => ({
      id: t.id,
      sheetId: t.sheetId,
      title: t.title,
      orderIndex: t.orderIndex,
      description: t.description,
    })),
    problems: problems.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      difficulty: dbDiffToApi(p.difficulty),
      platform: p.platform,
      topicTags: p.topicTags,
      companies: p.companies,
      statement: p.statement,
      examples: p.examples.map((e) => ({
        input: e.input,
        output: e.output,
        explanation: e.explanation ?? undefined,
      })),
      constraints: p.constraints,
      hints: p.hints,
      starterCode: p.starterCode,
      defaultStdin: p.defaultStdin,
      relatedProblemSlugs: [],
      sheetMappings: p.sheetMappings.map((m) => ({
        sheetId: m.sheetId,
        topicId: m.topicId,
        orderIndex: m.orderIndex,
      })),
      resources: {
        id: `res-${p.id}`,
        problemId: p.id,
        problemUrl: '',
        isVerifiedProblemUrl: false,
        videoUrl: '',
        isVerifiedVideoUrl: false,
        editorialUrl: '',
        isVerifiedEditorialUrl: false,
        editorialMarkdown: p.editorialMarkdown,
        timeComplexity: p.timeComplexity,
        spaceComplexity: p.spaceComplexity,
      },
    })),
    userProgress,
    userBookmarks,
    userNotes,
    userRoadmapProgress,
  };
}

export async function dbGetCurriculum(userId?: string, includeUnpublished = false) {
  const subjects = await prisma.subject.findMany({
    where: includeUnpublished ? undefined : { status: 'PUBLISHED' },
    include: {
      modules: {
        orderBy: { orderIndex: 'asc' },
        include: {
          lessons: {
            where: includeUnpublished
              ? { origin: 'ORIGINAL_LAUNCHPAD' }
              : { status: 'PUBLISHED', origin: 'ORIGINAL_LAUNCHPAD' },
            orderBy: { orderIndex: 'asc' },
            include: { examples: true },
          },
        },
      },
    },
    orderBy: { title: 'asc' },
  });

  const banks = await prisma.questionBank.findMany({
    include: {
      questions: {
        where: { questionType: 'MCQ', status: 'PUBLISHED' },
        include: { options: true },
        take: 3,
      },
    },
  });
  const quizBySubject = new Map(banks.map((b) => [b.subjectId, b.questions]));

  const completedLessons = userId
    ? (await prisma.userLessonProgress.findMany({ where: { userId, completed: true } })).map((lp) => lp.lessonId)
    : [];

  return {
    subjects: subjects.map((s) => ({
      id: s.id,
      slug: s.slug,
      title: s.title,
      category: dbCatToApi(s.category),
      description: s.description,
      level: s.level as 'Beginner' | 'Intermediate' | 'Advanced',
      estimatedHours: s.estimatedHours,
      status: s.status,
      version: s.version,
      updatedAt: s.updatedAt.toISOString(),
      modules: s.modules.map((m, mIdx) => ({
        id: m.id,
        subjectId: m.subjectId,
        title: m.title,
        orderIndex: m.orderIndex,
        description: m.description,
        lessons: m.lessons.map((l) => ({
          id: l.id,
          moduleId: l.moduleId,
          title: l.title,
          orderIndex: l.orderIndex,
          estimatedMinutes: l.estimatedMinutes,
          summary: l.summary,
          content: l.content,
          keyTakeaways: l.keyTakeaways,
          examples: l.examples.map((e) => ({ language: e.language, label: e.label, code: e.code })),
          complexity:
            l.timeComplexity || l.spaceComplexity
              ? { time: l.timeComplexity ?? undefined, space: l.spaceComplexity ?? undefined }
              : undefined,
          status: l.status,
          origin: l.origin,
          version: l.version,
          updatedAt: l.updatedAt.toISOString(),
        })),
        quizzes:
          mIdx === 0
            ? (quizBySubject.get(s.id) || []).map((q) => ({
                id: q.id,
                moduleId: m.id,
                question: q.prompt,
                options: q.options.map((o) => o.text),
                correctIndex: q.options.findIndex((o) => o.isCorrect),
                explanation: q.explanation,
                difficulty: dbDiffToApi(q.difficulty),
                status: q.status,
              }))
            : [],
      })),
    })),
    completedLessons,
  };
}

export async function dbGetGuides(params: { q?: string; subjectId?: string; page?: number; limit?: number }) {
  const q = (params.q || '').trim();
  const subjectId = params.subjectId && params.subjectId !== 'All' ? params.subjectId : undefined;
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(200, Math.max(1, params.limit || 60));

  const where = {
    origin: 'OPEN_LICENSED' as const,
    status: 'PUBLISHED' as ContentStatus,
    ...(subjectId ? { module: { subjectId } } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: 'insensitive' as const } },
            { summary: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  // Batch <= 2 concurrent Prisma queries to protect Supabase Session Pooler (pool_size: 15)
  const [items, total] = await Promise.all([
    prisma.lesson.findMany({
      where,
      include: { module: true, source: true },
      orderBy: { title: 'asc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.lesson.count({ where }),
  ]);
  const [allTotal, subjectRows] = await Promise.all([
    prisma.lesson.count({ where: { origin: 'OPEN_LICENSED', status: 'PUBLISHED' } }),
    prisma.module.findMany({
      where: { lessons: { some: { origin: 'OPEN_LICENSED', status: 'PUBLISHED' } } },
      select: { subjectId: true },
      distinct: ['subjectId'],
    }),
  ]);

  return {
    items: items.map((l) => ({
      content_id: l.id,
      subject_id: l.module.subjectId,
      title: l.title,
      summary: l.summary,
      content: l.content,
      source_name: l.source?.name || 'Open Licensed',
      license: l.source?.license || 'MIT',
      attribution: l.source?.attribution || '',
      publication_status: l.status,
    })),
    total,
    allTotal,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    subjects: subjectRows.map((r) => r.subjectId).sort(),
  };
}

let aptCategoriesCache: { categories: string[]; ts: number } | null = null;

export async function dbGetAptitude(params: {
  q?: string;
  category?: string;
  difficulty?: string;
  page?: number;
  limit?: number;
}) {
  const q = (params.q || '').trim();
  const category = params.category && params.category !== 'All' ? params.category : undefined;
  const difficulty = params.difficulty && params.difficulty !== 'All' ? apiDiffToDb(params.difficulty) : undefined;
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(50, Math.max(1, params.limit || 10));

  const where = {
    questionType: 'APTITUDE_QA',
    status: 'PUBLISHED' as ContentStatus,
    ...(difficulty ? { difficulty } : {}),
    ...(category ? { topic: { contains: category, mode: 'insensitive' as const } } : {}),
    ...(q
      ? {
          OR: [
            { prompt: { contains: q, mode: 'insensitive' as const } },
            { topic: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  // Batch <= 2 concurrent Prisma queries to protect Supabase Session Pooler (pool_size: 15)
  const [items, total] = await Promise.all([
    prisma.question.findMany({
      where,
      include: { source: true },
      orderBy: { id: 'asc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.question.count({ where }),
  ]);

  const now = Date.now();
  if (!aptCategoriesCache || now - aptCategoriesCache.ts > 300_000) {
    const topicRows = await prisma.question.findMany({
      where: { questionType: 'APTITUDE_QA', status: 'PUBLISHED' },
      select: { topic: true },
      distinct: ['topic'],
      orderBy: { topic: 'asc' },
    });
    aptCategoriesCache = {
      categories: topicRows.map((t) => t.topic),
      ts: now,
    };
  }

  return {
    items: items.map((item) => ({
      content_id: item.id,
      category: item.topic,
      topic: item.topic,
      difficulty: dbDiffToApi(item.difficulty),
      question: item.prompt,
      solution: item.explanation,
      answer: item.answer,
      license: item.source?.license || 'MIT',
      attribution: item.source?.attribution || '',
    })),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    categories: aptCategoriesCache.categories,
    attribution: 'CSE-Aptitude-Test-Practice-Hub — Copyright (c) 2025 rohanmistry231 (MIT License)',
  };
}

export async function dbGetTopics(subjectId?: string) {
  const where = {
    status: 'PUBLISHED' as ContentStatus,
    ...(subjectId && subjectId !== 'All' ? { subjectId } : {}),
  };
  const [items, allTotal, subjectRows] = await Promise.all([
    prisma.topic.findMany({ where, orderBy: [{ subjectId: 'asc' }, { orderIndex: 'asc' }] }),
    prisma.topic.count({ where: { status: 'PUBLISHED' } }),
    prisma.topic.findMany({ select: { subjectId: true }, distinct: ['subjectId'] }),
  ]);
  return {
    items: items.map((t) => ({
      topic_id: t.id,
      subject_id: t.subjectId,
      title: t.title,
      order_index: t.orderIndex,
      description: t.description,
      linked_guide_ids: [],
      publication_status: t.status,
    })),
    total: items.length,
    allTotal,
    subjects: subjectRows.map((r) => r.subjectId).sort(),
  };
}

export async function dbGetQuestions(params: { subjectId?: string; difficulty?: string; q?: string }) {
  const subjectId = params.subjectId && params.subjectId !== 'All' ? params.subjectId : undefined;
  const difficulty = params.difficulty && params.difficulty !== 'All' ? apiDiffToDb(params.difficulty) : undefined;
  const q = (params.q || '').trim();

  const where = {
    questionType: 'MCQ',
    status: 'PUBLISHED' as ContentStatus,
    ...(subjectId ? { bank: { subjectId } } : {}),
    ...(difficulty ? { difficulty } : {}),
    ...(q
      ? {
          OR: [
            { prompt: { contains: q, mode: 'insensitive' as const } },
            { topic: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  const [items, allTotal, bankRows] = await Promise.all([
    prisma.question.findMany({
      where,
      include: { bank: true, options: { orderBy: { id: 'asc' } } },
      orderBy: { id: 'asc' },
    }),
    prisma.question.count({ where: { questionType: 'MCQ', status: 'PUBLISHED' } }),
    prisma.questionBank.findMany({
      where: { questions: { some: { questionType: 'MCQ', status: 'PUBLISHED' } } },
      select: { subjectId: true },
      distinct: ['subjectId'],
    }),
  ]);

  // Answer keys strictly omitted from student-facing payload!
  return {
    items: items.map((item) => ({
      content_id: item.id,
      subject_id: item.bank.subjectId,
      topic: item.topic,
      difficulty: dbDiffToApi(item.difficulty),
      question_type: item.questionType,
      question: item.prompt,
      options: item.options.map((o) => o.text),
      origin: item.origin,
      verification_status: 'VERIFIED',
      publication_status: item.status,
    })),
    total: items.length,
    allTotal,
    subjects: bankRows.map((b) => b.subjectId).sort(),
  };
}

export async function dbCheckQuestion(contentId: string, selectedIndex: number) {
  const item = await prisma.question.findUnique({
    where: { id: contentId },
    include: { options: { orderBy: { id: 'asc' } } },
  });
  if (!item) return null;
  const correctIndex = item.options.findIndex((o) => o.isCorrect);
  return {
    correct: correctIndex === selectedIndex,
    correctIndex,
    answer: item.answer,
    explanation: item.explanation,
  };
}
