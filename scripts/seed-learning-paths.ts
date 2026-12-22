import 'dotenv/config';
import { prisma } from '../server/db.ts';
import { SERIES_01_DSA } from './learning-paths/series-01-dsa.ts';
import { SERIES_02_SQL } from './learning-paths/series-02-sql.ts';
import { SERIES_03_PYTHON } from './learning-paths/series-03-python.ts';
import { SERIES_04_AIML } from './learning-paths/series-04-aiml.ts';
import { SERIES_05_CORECS } from './learning-paths/series-05-corecs.ts';
import { SERIES_06_APTITUDE } from './learning-paths/series-06-aptitude.ts';
import { SERIES_07_PLACEMENT } from './learning-paths/series-07-placement.ts';
import { SERIES_08_INTERVIEW } from './learning-paths/series-08-interview.ts';
import { SERIES_09_FULLSTACK } from './learning-paths/series-09-fullstack.ts';
import { SERIES_10_PROJECTS } from './learning-paths/series-10-projects.ts';
import type { LearningPathSeed } from './learning-paths/types.ts';

const ALL_PATHS: LearningPathSeed[] = [
  SERIES_01_DSA,
  SERIES_02_SQL,
  SERIES_03_PYTHON,
  SERIES_04_AIML,
  SERIES_05_CORECS,
  SERIES_06_APTITUDE,
  SERIES_07_PLACEMENT,
  SERIES_08_INTERVIEW,
  SERIES_09_FULLSTACK,
  SERIES_10_PROJECTS,
];

async function seedPath(p: LearningPathSeed) {
  await prisma.learningPath.upsert({
    where: { id: p.id },
    create: {
      id: p.id,
      slug: p.slug,
      seriesNumber: p.seriesNumber,
      title: p.title,
      shortTitle: p.shortTitle,
      category: p.category,
      badge: p.badge || null,
      description: p.description,
      overview: p.overview,
      durationDays: p.durationDays,
      estimatedHours: p.estimatedHours,
      level: p.level,
      language: p.language,
      isDayByDay: p.isDayByDay,
      prerequisites: p.prerequisites,
      learningObjectives: p.learningObjectives,
      expectedOutcomes: p.expectedOutcomes,
      completionCriteria: p.completionCriteria,
      targetRoles: p.targetRoles,
      targetGoals: p.targetGoals,
      recommendedOrder: p.recommendedOrder,
      featured: p.featured,
      status: 'PUBLISHED',
    },
    update: {
      slug: p.slug,
      seriesNumber: p.seriesNumber,
      title: p.title,
      shortTitle: p.shortTitle,
      category: p.category,
      badge: p.badge || null,
      description: p.description,
      overview: p.overview,
      durationDays: p.durationDays,
      estimatedHours: p.estimatedHours,
      level: p.level,
      language: p.language,
      isDayByDay: p.isDayByDay,
      prerequisites: p.prerequisites,
      learningObjectives: p.learningObjectives,
      expectedOutcomes: p.expectedOutcomes,
      completionCriteria: p.completionCriteria,
      targetRoles: p.targetRoles,
      targetGoals: p.targetGoals,
      recommendedOrder: p.recommendedOrder,
      featured: p.featured,
      status: 'PUBLISHED',
    },
  });

  // Upsert modules sequentially (safe for Supabase pooler)
  for (const mod of p.modules) {
    await prisma.pathModule.upsert({
      where: { id: mod.id },
      create: {
        id: mod.id,
        pathId: p.id,
        orderIndex: mod.orderIndex,
        title: mod.title,
        dayRange: mod.dayRange,
        summary: mod.summary,
        estimatedMinutes: mod.estimatedMinutes,
        assessmentNote: mod.assessmentNote,
      },
      update: {
        pathId: p.id,
        orderIndex: mod.orderIndex,
        title: mod.title,
        dayRange: mod.dayRange,
        summary: mod.summary,
        estimatedMinutes: mod.estimatedMinutes,
        assessmentNote: mod.assessmentNote,
      },
    });

    // Batch lessons inside a transaction of <= 20 upserts to keep latency low without exhausting pooler
    const BATCH = 20;
    for (let i = 0; i < mod.lessons.length; i += BATCH) {
      const slice = mod.lessons.slice(i, i + BATCH);
      await prisma.$transaction(
        slice.map((l) =>
          prisma.pathLesson.upsert({
            where: { id: l.id },
            create: {
              id: l.id,
              moduleId: mod.id,
              orderIndex: l.orderIndex,
              dayNumber: l.dayNumber,
              title: l.title,
              lessonType: l.lessonType,
              estimatedMinutes: l.estimatedMinutes,
              objective: l.objective,
              explanation: l.explanation,
              keyConcepts: l.keyConcepts,
              examples: l.examples as unknown as object,
              practiceTask: l.practiceTask,
              commonMistakes: l.commonMistakes,
              quickRevision: l.quickRevision,
              completionTask: l.completionTask,
              sandboxNote: l.sandboxNote || null,
              resources: (l.resources || []) as unknown as object,
              refLessonId: l.refLessonId || null,
              status: 'PUBLISHED',
            },
            update: {
              moduleId: mod.id,
              orderIndex: l.orderIndex,
              dayNumber: l.dayNumber,
              title: l.title,
              lessonType: l.lessonType,
              estimatedMinutes: l.estimatedMinutes,
              objective: l.objective,
              explanation: l.explanation,
              keyConcepts: l.keyConcepts,
              examples: l.examples as unknown as object,
              practiceTask: l.practiceTask,
              commonMistakes: l.commonMistakes,
              quickRevision: l.quickRevision,
              completionTask: l.completionTask,
              sandboxNote: l.sandboxNote || null,
              resources: (l.resources || []) as unknown as object,
              refLessonId: l.refLessonId || null,
              status: 'PUBLISHED',
            },
          })
        )
      );
    }
  }

  console.log(`Seeded ${p.title}: ${p.modules.length} modules, ${p.modules.flatMap((m) => m.lessons).length} lessons`);
}

async function main() {
  for (const p of ALL_PATHS) {
    await seedPath(p);
  }
  const [pathCount, modCount, lessonCount] = await Promise.all([
    prisma.learningPath.count(),
    prisma.pathModule.count(),
    prisma.pathLesson.count(),
  ]);
  console.log('FINAL SUPABASE LEARNING PATH COUNTS:', { pathCount, modCount, lessonCount });
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
