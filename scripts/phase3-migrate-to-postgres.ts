import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { PrismaClient, Difficulty, ContentOrigin, ContentStatus, SubjectCategory, ProgrammingLanguage, UserRole } from '@prisma/client';

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes('--dry-run');

const toDiff = (d: string): Difficulty =>
  d?.toLowerCase() === 'easy' ? 'EASY' : d?.toLowerCase() === 'hard' ? 'HARD' : 'MEDIUM';

const toRole = (r: string): UserRole =>
  r?.toLowerCase() === 'admin' ? 'ADMIN' : r?.toLowerCase() === 'teacher' ? 'TEACHER' : 'STUDENT';

const toLang = (l: string): ProgrammingLanguage => {
  const k = l?.toLowerCase();
  if (k === 'python') return 'PYTHON';
  if (k === 'java') return 'JAVA';
  if (k === 'javascript') return 'JAVASCRIPT';
  return 'CPP';
};

const toCat = (c: string): SubjectCategory => {
  if (c === 'DSA') return 'DSA';
  if (c === 'Languages') return 'LANGUAGES';
  if (c === 'SQL') return 'SQL';
  if (c === 'Aptitude') return 'APTITUDE';
  if (c === 'Placement') return 'PLACEMENT';
  return 'CORE_CS';
};

const toStatus = (s: string): ContentStatus => {
  if (s === 'PUBLISHED') return 'PUBLISHED';
  if (s === 'IN_REVIEW') return 'IN_REVIEW';
  if (s === 'ARCHIVED') return 'ARCHIVED';
  return 'DRAFT';
};

const toOrigin = (o: string | undefined): ContentOrigin => {
  if (o === 'OPEN_LICENSED') return 'OPEN_LICENSED';
  if (o === 'AI_DRAFT') return 'AI_DRAFT';
  return 'ORIGINAL_LAUNCHPAD';
};

async function main() {
  const storePath = path.join(ROOT, 'data', 'launchpad-store.json');
  const store = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
  const aptBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/aptitude-question-bank.json'), 'utf-8'));
  const dsaGuides = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/dsa-reference-guides.json'), 'utf-8'));
  const csLessons = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/cs-fundamentals-lessons.json'), 'utf-8'));
  const topicCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/subject-topic-catalog.json'), 'utf-8'));
  const mcqBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/launchpad-question-bank.json'), 'utf-8'));

  const userIds = new Set<string>(store.users.map((u: { id: string }) => u.id));
  const problemIds = new Set<string>(store.problems.map((p: { id: string }) => p.id));
  const skippedProgress = (store.problemProgress || []).filter(
    (pp: { userId: string; problemId: string }) => !userIds.has(pp.userId) || !problemIds.has(pp.problemId)
  );
  const validProgress = (store.problemProgress || []).filter(
    (pp: { userId: string; problemId: string }) => userIds.has(pp.userId) && problemIds.has(pp.problemId)
  );
  const validNotes = (store.notes || []).filter(
    (n: { userId: string; problemId: string }) => userIds.has(n.userId) && problemIds.has(n.problemId)
  );
  const validBookmarks = (store.bookmarks || []).filter(
    (b: { userId: string; problemId: string }) => userIds.has(b.userId) && problemIds.has(b.problemId)
  );

  const summary = {
    mode: DRY_RUN ? 'DRY_RUN' : 'LIVE',
    users: store.users.length,
    profiles: store.profiles.length,
    sheets: store.sheets.length,
    sheetTopics: store.topics.length,
    problems: store.problems.length,
    subjects: (store.subjects || []).length,
    originalLessons: (store.subjects || []).reduce((a: number, s: { modules: Array<{ lessons: unknown[] }> }) => a + s.modules.reduce((b, m) => b + m.lessons.length, 0), 0),
    topicsCatalog: topicCatalog.length,
    importedGuides: dsaGuides.length + csLessons.length,
    launchpadMcqs: mcqBank.length,
    aptitudeQuestions: aptBank.length,
    validProblemProgress: validProgress.length,
    skippedOrphanedProgress: skippedProgress.length,
    validNotes: validNotes.length,
    validBookmarks: validBookmarks.length,
    activities: (store.activities || []).length,
    achievements: (store.achievements || []).length,
  };

  if (DRY_RUN) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  const prisma = new PrismaClient();
  try {
    // 1. Content Sources
    const sources = [
      { id: 'src-launchpad', name: 'Launchpad Original Curriculum', owner: 'Launchpad', url: '', license: 'Internal Original', attribution: 'Launchpad CRT Platform', redistributionAllowed: true, modificationAllowed: true },
      { id: 'src-aptitude-hub', name: 'CSE-Aptitude-Test-Practice-Hub', owner: 'rohanmistry231', url: 'https://github.com/rohanmistry231/CSE-Aptitude-Test-Practice-Hub', license: 'MIT', attribution: 'Copyright (c) 2025 rohanmistry231 (MIT)', redistributionAllowed: true, modificationAllowed: true },
      { id: 'src-tih', name: 'tech-interview-handbook', owner: 'yangshun', url: 'https://github.com/yangshun/tech-interview-handbook', license: 'MIT', attribution: 'Copyright (c) 2017-Present Yangshun Tay (MIT)', redistributionAllowed: true, modificationAllowed: true },
      { id: 'src-js-algos', name: 'javascript-algorithms', owner: 'trekhleb', url: 'https://github.com/trekhleb/javascript-algorithms', license: 'MIT', attribution: 'Copyright (c) 2018 Oleksii Trekhleb (MIT)', redistributionAllowed: true, modificationAllowed: true },
      { id: 'src-cs-fund', name: 'CS-Fundamentals-Interview', owner: 'JayrajSinh16', url: 'https://github.com/JayrajSinh16/CS-Fundamentals-Interview', license: 'MIT', attribution: 'Copyright (c) 2025 Jayraj (MIT)', redistributionAllowed: true, modificationAllowed: true },
    ];
    for (const src of sources) {
      await prisma.contentSource.upsert({ where: { id: src.id }, update: src, create: src });
    }

    // 2. Users & Profiles
    for (const u of store.users) {
      await prisma.user.upsert({
        where: { id: u.id },
        update: { email: u.email, name: u.name, role: toRole(u.role) },
        create: { id: u.id, email: u.email, name: u.name, role: toRole(u.role), passwordHash: u.passwordHash, recoveryKeyHash: u.recoveryKeyHash },
      });
    }
    for (const pr of store.profiles) {
      if (!userIds.has(pr.userId)) continue;
      await prisma.profile.upsert({
        where: { userId: pr.userId },
        update: { college: pr.college || '', graduationYear: pr.graduationYear || 2027, preferredLanguage: toLang(pr.preferredLanguage), dailyGoal: pr.dailyGoal || 2, currentStreak: pr.currentStreak || 0, longestStreak: pr.longestStreak || 0 },
        create: { userId: pr.userId, avatarUrl: pr.avatarUrl || '', college: pr.college || '', graduationYear: pr.graduationYear || 2027, preferredLanguage: toLang(pr.preferredLanguage), learningGoals: pr.learningGoals || '', targetCompanies: pr.targetCompanies || [], dailyGoal: pr.dailyGoal || 2, currentStreak: pr.currentStreak || 0, longestStreak: pr.longestStreak || 0, lastActiveDate: pr.lastActiveDate || null },
      });
    }

    // 3. Sheets, SheetTopics, Problems
    for (const sh of store.sheets) {
      await prisma.sheet.upsert({
        where: { id: sh.id },
        update: { title: sh.title, description: sh.description, category: sh.category },
        create: { id: sh.id, slug: sh.slug, title: sh.title, description: sh.description, category: sh.category, ownerId: sh.ownerId && userIds.has(sh.ownerId) ? sh.ownerId : null, estimatedHours: sh.estimatedHours || 40, featured: Boolean(sh.featured) },
      });
    }
    for (const st of store.topics) {
      await prisma.sheetTopic.upsert({
        where: { id: st.id },
        update: { title: st.title, orderIndex: st.orderIndex, description: st.description || '' },
        create: { id: st.id, sheetId: st.sheetId, title: st.title, orderIndex: st.orderIndex, description: st.description || '' },
      });
    }
    for (const prob of store.problems) {
      await prisma.problem.upsert({
        where: { id: prob.id },
        update: { title: prob.title, difficulty: toDiff(prob.difficulty), statement: prob.statement },
        create: {
          id: prob.id,
          slug: prob.slug,
          title: prob.title,
          difficulty: toDiff(prob.difficulty),
          platform: prob.platform || 'Launchpad',
          topicTags: prob.topicTags || [],
          companies: prob.companies || [],
          statement: prob.statement,
          constraints: prob.constraints || [],
          hints: prob.hints || [],
          starterCode: prob.starterCode || {},
          defaultStdin: prob.defaultStdin || '',
          editorialMarkdown: prob.resources?.editorialMarkdown || '',
          timeComplexity: prob.resources?.timeComplexity || '',
          spaceComplexity: prob.resources?.spaceComplexity || '',
        },
      });
      for (let i = 0; i < (prob.examples || []).length; i++) {
        const ex = prob.examples[i];
        const exId = `${prob.id}-ex-${i + 1}`;
        await prisma.problemExample.upsert({
          where: { id: exId },
          update: { input: ex.input, output: ex.output, explanation: ex.explanation || null },
          create: { id: exId, problemId: prob.id, input: ex.input, output: ex.output, explanation: ex.explanation || null },
        });
      }
      for (const m of prob.sheetMappings || []) {
        await prisma.problemTopic.upsert({
          where: { problemId_sheetId_topicId: { problemId: prob.id, sheetId: m.sheetId, topicId: m.topicId } },
          update: { orderIndex: m.orderIndex },
          create: { problemId: prob.id, sheetId: m.sheetId, topicId: m.topicId, orderIndex: m.orderIndex },
        });
      }
    }

    // 4. Subjects, Modules, Original Lessons, CodeExamples
    const subjectIds = new Set<string>();
    const moduleIdsBySubject = new Map<string, string>();
    for (const subj of store.subjects || []) {
      subjectIds.add(subj.id);
      await prisma.subject.upsert({
        where: { id: subj.id },
        update: { title: subj.title, description: subj.description, status: toStatus(subj.status), version: subj.version || 1 },
        create: { id: subj.id, slug: subj.slug, title: subj.title, category: toCat(subj.category), description: subj.description, level: subj.level || 'Beginner', estimatedHours: subj.estimatedHours || 10, status: toStatus(subj.status), version: subj.version || 1 },
      });
      await prisma.questionBank.upsert({
        where: { id: `qb-${subj.id}` },
        update: { title: `${subj.title} Question Bank` },
        create: { id: `qb-${subj.id}`, subjectId: subj.id, title: `${subj.title} Question Bank`, description: `Verified practice questions for ${subj.title}.` },
      });
      for (const mod of subj.modules || []) {
        if (!moduleIdsBySubject.has(subj.id)) moduleIdsBySubject.set(subj.id, mod.id);
        await prisma.module.upsert({
          where: { id: mod.id },
          update: { title: mod.title, orderIndex: mod.orderIndex, description: mod.description || '' },
          create: { id: mod.id, subjectId: subj.id, title: mod.title, orderIndex: mod.orderIndex, description: mod.description || '' },
        });
        for (const les of mod.lessons || []) {
          await prisma.lesson.upsert({
            where: { id: les.id },
            update: { title: les.title, summary: les.summary, content: les.content, status: toStatus(les.status), version: les.version || 1 },
            create: { id: les.id, moduleId: mod.id, sourceId: 'src-launchpad', title: les.title, orderIndex: les.orderIndex, estimatedMinutes: les.estimatedMinutes || 15, summary: les.summary, content: les.content, keyTakeaways: les.keyTakeaways || [], timeComplexity: les.complexity?.time || null, spaceComplexity: les.complexity?.space || null, origin: toOrigin(les.origin), status: toStatus(les.status), version: les.version || 1 },
          });
          for (let ei = 0; ei < (les.examples || []).length; ei++) {
            const ex = les.examples[ei];
            const exId = `${les.id}-code-${ei + 1}`;
            await prisma.codeExample.upsert({
              where: { id: exId },
              update: { code: ex.code, label: ex.label, language: ex.language },
              create: { id: exId, lessonId: les.id, code: ex.code, label: ex.label, language: ex.language },
            });
          }
        }
      }
    }

    // 5. Topics Catalog (256)
    await prisma.topic.createMany({
      data: topicCatalog
        .filter((t: { subject_id: string }) => subjectIds.has(t.subject_id))
        .map((t: { topic_id: string; subject_id: string; title: string; order_index: number; description: string }) => ({
          id: t.topic_id,
          subjectId: t.subject_id,
          title: t.title,
          orderIndex: t.order_index,
          description: t.description || '',
          status: 'PUBLISHED' as ContentStatus,
        })),
      skipDuplicates: true,
    });

    // 6. Imported MIT Guides (254) as OPEN_LICENSED Lessons
    const allGuides = [...dsaGuides, ...csLessons];
    const sourceMap: Record<string, string> = {
      'tech-interview-handbook': 'src-tih',
      'javascript-algorithms': 'src-js-algos',
      'CS-Fundamentals-Interview': 'src-cs-fund',
    };
    const guideRows = allGuides
      .filter((g: { subject_id: string }) => moduleIdsBySubject.has(g.subject_id))
      .map((g: { content_id: string; subject_id: string; title: string; summary: string; content: string; source_name: string }, idx: number) => ({
        id: g.content_id,
        moduleId: moduleIdsBySubject.get(g.subject_id)!,
        sourceId: sourceMap[g.source_name] || 'src-cs-fund',
        title: g.title,
        orderIndex: 100 + idx,
        estimatedMinutes: 15,
        summary: g.summary || g.title,
        content: g.content,
        keyTakeaways: [],
        origin: 'OPEN_LICENSED' as ContentOrigin,
        status: 'PUBLISHED' as ContentStatus,
        version: 1,
      }));
    await prisma.lesson.createMany({ data: guideRows, skipDuplicates: true });

    // 7. Question Banks: Launchpad MCQs (67) + Aptitude Bank (1,742)
    const mcqRows = mcqBank
      .filter((q: { subject_id: string }) => subjectIds.has(q.subject_id))
      .map((q: { content_id: string; subject_id: string; topic: string; difficulty: string; question: string; answer: string; explanation: string }) => ({
        id: q.content_id,
        bankId: `qb-${q.subject_id}`,
        sourceId: 'src-launchpad',
        topic: q.topic,
        difficulty: toDiff(q.difficulty),
        questionType: 'MCQ',
        prompt: q.question,
        answer: q.answer,
        explanation: q.explanation,
        origin: 'ORIGINAL_LAUNCHPAD' as ContentOrigin,
        status: 'PUBLISHED' as ContentStatus,
      }));
    await prisma.question.createMany({ data: mcqRows, skipDuplicates: true });

    const optionRows: Array<{ id: string; questionId: string; text: string; isCorrect: boolean }> = [];
    for (const q of mcqBank) {
      if (!subjectIds.has(q.subject_id)) continue;
      (q.options || []).forEach((opt: string, idx: number) => {
        optionRows.push({ id: `${q.content_id}-opt-${idx + 1}`, questionId: q.content_id, text: opt, isCorrect: idx === q.correct_index });
      });
    }
    await prisma.questionOption.createMany({ data: optionRows, skipDuplicates: true });

    const aptRows = aptBank.map((a: { content_id: string; topic: string; difficulty: string; question: string; answer: string; solution: string }) => ({
      id: a.content_id,
      bankId: 'qb-subj-aptitude',
      sourceId: 'src-aptitude-hub',
      topic: a.topic,
      difficulty: toDiff(a.difficulty),
      questionType: 'APTITUDE_QA',
      prompt: a.question,
      answer: a.answer,
      explanation: a.solution || '',
      origin: 'OPEN_LICENSED' as ContentOrigin,
      status: 'PUBLISHED' as ContentStatus,
    }));
    await prisma.question.createMany({ data: aptRows, skipDuplicates: true });

    // 8. User Progress, Notes, Bookmarks, Activities, Achievements
    for (const pp of validProgress) {
      await prisma.userProblemProgress.upsert({
        where: { userId_problemId: { userId: pp.userId, problemId: pp.problemId } },
        update: { solved: Boolean(pp.solved), attempts: pp.attempts || 0 },
        create: { userId: pp.userId, problemId: pp.problemId, solved: Boolean(pp.solved), attempts: pp.attempts || 0, lastLanguage: toLang(pp.lastLanguage) },
      });
    }
    for (const n of validNotes) {
      await prisma.problemNote.upsert({
        where: { userId_problemId: { userId: n.userId, problemId: n.problemId } },
        update: { content: n.content },
        create: { userId: n.userId, problemId: n.problemId, content: n.content },
      });
    }
    for (const b of validBookmarks) {
      await prisma.userBookmark.upsert({
        where: { userId_problemId: { userId: b.userId, problemId: b.problemId } },
        update: {},
        create: { userId: b.userId, problemId: b.problemId },
      });
    }
    for (const act of store.activities || []) {
      if (!userIds.has(act.userId)) continue;
      await prisma.userLearningActivity.upsert({
        where: { userId_date: { userId: act.userId, date: act.date } },
        update: { count: act.count || 0, actions: act.actions || [] },
        create: { id: act.id, userId: act.userId, date: act.date, count: act.count || 0, actions: act.actions || [] },
      });
    }
    for (const ach of store.achievements || []) {
      if (!userIds.has(ach.userId)) continue;
      await prisma.userAchievement.upsert({
        where: { userId_code: { userId: ach.userId, code: ach.code } },
        update: { title: ach.title, description: ach.description },
        create: { id: ach.id, userId: ach.userId, code: ach.code, title: ach.title, description: ach.description },
      });
    }

    // Verify final live counts from Supabase
    const dbCounts = {
      contentSources: await prisma.contentSource.count(),
      users: await prisma.user.count(),
      profiles: await prisma.profile.count(),
      sheets: await prisma.sheet.count(),
      sheetTopics: await prisma.sheetTopic.count(),
      problems: await prisma.problem.count(),
      subjects: await prisma.subject.count(),
      modules: await prisma.module.count(),
      topics: await prisma.topic.count(),
      lessons: await prisma.lesson.count(),
      questionBanks: await prisma.questionBank.count(),
      questions: await prisma.question.count(),
      questionOptions: await prisma.questionOption.count(),
      notes: await prisma.problemNote.count(),
      activities: await prisma.userLearningActivity.count(),
      achievements: await prisma.userAchievement.count(),
    };

    console.log(JSON.stringify({ status: 'MIGRATION_COMPLETE', summary, dbCounts }, null, 2));
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('MIGRATION_ERROR:', err instanceof Error ? err.message : err);
  process.exit(1);
});
