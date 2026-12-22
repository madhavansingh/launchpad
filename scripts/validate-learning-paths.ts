import fs from 'fs';
import crypto from 'crypto';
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
import { SQL_PROBLEMS } from '../server/sqlSandbox.ts';

export const ALL_LEARNING_PATHS: LearningPathSeed[] = [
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

const FORBIDDEN_PATTERNS = [
  /\b(TBD|FIXME|coming soon|placeholder lesson|insert content here)\b/i,
  /takeuforward|striver|leetcode\.com|geeksforgeeks\.org|youtube\.com|youtu\.be|hackerrank\.com|indiabix\.com|w3schools\.com/i,
  /(?<!no course can\s)(?<!cannot\s)(?<!never\s)(?<!not\s)guarantee[sd]?\s+(you\s+)?(a\s+)?(faang|placement|job|offer|maang)/i,
];

function main() {
  const refs = JSON.parse(fs.readFileSync('scripts/learning-paths/verified-refs.json', 'utf8')) as {
    lessonsBySubject: Record<string, Array<{ id: string; title: string }>>;
    problems: Array<{ id: string; slug: string; title: string }>;
    sheets: Array<{ id: string; slug: string; title: string }>;
    aptitudeTopics: Array<{ topic: string; count: number }>;
    solutionTopics: Array<{ topic: string; count: number }>;
  };

  const validLessonIds = new Set(Object.values(refs.lessonsBySubject).flat().map((l) => l.id));
  const validProblemSlugs = new Set(refs.problems.map((p) => p.slug));
  const validSheetIds = new Set(refs.sheets.map((s) => s.id));
  const validAptTopics = new Set(refs.aptitudeTopics.map((t) => t.topic));
  const validSolTopics = new Set(refs.solutionTopics.map((t) => t.topic));
  const validSqlIds = new Set(SQL_PROBLEMS.map((s) => s.id));

  const errors: string[] = [];
  const warnings: string[] = [];
  const seenPathIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenLessonIds = new Set<string>();
  const seenExplanations = new Map<string, string>();
  const linkedProblems = new Set<string>();
  const linkedSql = new Set<string>();

  let totalModules = 0;
  let totalLessons = 0;

  for (const path of ALL_LEARNING_PATHS) {
    if (seenPathIds.has(path.id)) errors.push(`Duplicate path id: ${path.id}`);
    seenPathIds.add(path.id);
    if (seenSlugs.has(path.slug)) errors.push(`Duplicate slug: ${path.slug}`);
    seenSlugs.add(path.slug);

    if (path.modules.length === 0) errors.push(`${path.slug}: has 0 modules`);
    if (path.prerequisites.length === 0) warnings.push(`${path.slug}: empty prerequisites`);
    if (path.learningObjectives.length < 3) errors.push(`${path.slug}: needs >= 3 learningObjectives`);
    if (path.expectedOutcomes.length < 3) errors.push(`${path.slug}: needs >= 3 expectedOutcomes`);
    if (path.completionCriteria.length < 2) errors.push(`${path.slug}: needs >= 2 completionCriteria`);

    const days = new Set<number>();
    const titlesInPath = new Set<string>();
    totalModules += path.modules.length;

    for (const mod of path.modules) {
      if (mod.lessons.length === 0) errors.push(`${path.slug}/${mod.id}: empty module`);
      for (const lesson of mod.lessons) {
        totalLessons++;
        if (seenLessonIds.has(lesson.id)) errors.push(`Duplicate lesson id: ${lesson.id}`);
        seenLessonIds.add(lesson.id);

        if (lesson.dayNumber < 1 || lesson.dayNumber > path.durationDays) {
          errors.push(`${path.slug}/${lesson.id}: dayNumber ${lesson.dayNumber} out of 1..${path.durationDays}`);
        }
        if (days.has(lesson.dayNumber)) {
          errors.push(`${path.slug}/${lesson.id}: duplicate dayNumber ${lesson.dayNumber}`);
        }
        days.add(lesson.dayNumber);

        const normTitle = lesson.title.trim().toLowerCase();
        if (titlesInPath.has(normTitle)) {
          errors.push(`${path.slug}/${lesson.id}: duplicate lesson title "${lesson.title}"`);
        }
        titlesInPath.add(normTitle);

        if (lesson.objective.trim().length < 20) errors.push(`${lesson.id}: objective too short`);
        if (lesson.explanation.trim().length < 180) {
          errors.push(`${lesson.id}: explanation too short (${lesson.explanation.trim().length} chars)`);
        }
        if (lesson.keyConcepts.length < 3) errors.push(`${lesson.id}: needs >= 3 keyConcepts`);
        if (lesson.examples.length < 1) errors.push(`${lesson.id}: needs >= 1 worked example`);
        if (lesson.practiceTask.trim().length < 20) errors.push(`${lesson.id}: practiceTask too short`);
        if (lesson.commonMistakes.length < 2) errors.push(`${lesson.id}: needs >= 2 commonMistakes`);
        if (lesson.quickRevision.length < 2) errors.push(`${lesson.id}: needs >= 2 quickRevision items`);
        if (lesson.completionTask.trim().length < 15) errors.push(`${lesson.id}: completionTask too short`);

        const expHash = crypto.createHash('sha1').update(lesson.explanation.trim().toLowerCase()).digest('hex');
        if (seenExplanations.has(expHash)) {
          errors.push(`${lesson.id}: duplicate explanation matching ${seenExplanations.get(expHash)}`);
        } else {
          seenExplanations.set(expHash, lesson.id);
        }

        const blob = JSON.stringify(lesson);
        for (const re of FORBIDDEN_PATTERNS) {
          const hit = blob.match(re);
          if (hit) errors.push(`${lesson.id}: forbidden phrase/link matched "${hit[0]}"`);
        }

        if (lesson.refLessonId && !validLessonIds.has(lesson.refLessonId)) {
          errors.push(`${lesson.id}: invalid refLessonId "${lesson.refLessonId}"`);
        }

        for (const res of lesson.resources || []) {
          if (res.type === 'problem' && res.refId) {
            if (!validProblemSlugs.has(res.refId)) errors.push(`${lesson.id}: invalid problem slug "${res.refId}"`);
            else linkedProblems.add(res.refId);
          }
          if (res.type === 'sql' && res.refId) {
            if (!validSqlIds.has(res.refId)) errors.push(`${lesson.id}: invalid sql id "${res.refId}"`);
            else linkedSql.add(res.refId);
          }
          if (res.type === 'sheet' && res.refId && !validSheetIds.has(res.refId)) {
            errors.push(`${lesson.id}: invalid sheet id "${res.refId}"`);
          }
          if (res.type === 'lesson' && res.refId && !validLessonIds.has(res.refId)) {
            errors.push(`${lesson.id}: invalid resource lesson id "${res.refId}"`);
          }
          if (res.type === 'aptitude' && res.refId && !validAptTopics.has(res.refId)) {
            warnings.push(`${lesson.id}: aptitude topic "${res.refId}" not exact match in DB`);
          }
          if (res.type === 'solutions' && res.refId && !validSolTopics.has(res.refId)) {
            warnings.push(`${lesson.id}: solution topic "${res.refId}" not exact match in DB`);
          }
        }
      }
    }

    for (let d = 1; d <= path.durationDays; d++) {
      if (!days.has(d)) errors.push(`${path.slug}: missing day ${d}`);
    }
    console.log(
      `[PATH ${String(path.seriesNumber).padStart(2, '0')}] ${path.title} — ${path.modules.length} modules, ${days.size}/${path.durationDays} days`
    );
  }

  console.log(`\nSummary: ${ALL_LEARNING_PATHS.length} paths, ${totalModules} modules, ${totalLessons} lessons`);
  console.log(`Linked DSA problems: ${linkedProblems.size}/${refs.problems.length}`);
  console.log(`Linked SQL exercises: ${linkedSql.size}/${SQL_PROBLEMS.length}`);

  if (warnings.length) {
    console.log(`\nWARNINGS (${warnings.length}):`);
    for (const w of warnings.slice(0, 40)) console.log('  WARN:', w);
  }
  if (errors.length) {
    console.error(`\nERRORS (${errors.length}):`);
    for (const e of errors.slice(0, 80)) console.error('  ERR:', e);
    process.exit(1);
  }
  console.log('\nVALIDATION PASSED: 0 ERROR(s)');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
