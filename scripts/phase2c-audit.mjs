import fs from 'fs';
import path from 'path';
import { SEED_SUBJECTS } from '../src/data/curriculumLibrary.ts';
import { SEED_PROBLEMS, SEED_TOPICS } from '../src/data/seedCatalog.ts';

const ROOT = process.cwd();
const aptBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/aptitude-question-bank.json'), 'utf8'));
const dsaGuides = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/dsa-reference-guides.json'), 'utf8'));
const csLessons = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/cs-fundamentals-lessons.json'), 'utf8'));

const allGuides = [...dsaGuides, ...csLessons];

const audit = SEED_SUBJECTS.map((subj) => {
  const originalLessons = subj.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const originalMcqs = subj.modules.reduce((acc, m) => acc + m.quizzes.length, 0);
  const importedGuides = allGuides.filter((g) => g.subject_id === subj.id).length;
  const importedApt = subj.id === 'subj-aptitude' ? aptBank.length : 0;
  const codingProblems = subj.id === 'subj-dsa' ? SEED_PROBLEMS.length : 0;
  const topicCount = subj.id === 'subj-dsa' ? SEED_TOPICS.filter((t) => t.sheetId === 'sheet-launchpad-core').length : subj.modules.length;

  const totalStudyMaterials = originalLessons + importedGuides;
  const totalQuestions = originalMcqs + importedApt + codingProblems;
  const totalAssets = totalStudyMaterials + totalQuestions;

  const meetsMinimum =
    topicCount >= 20 && totalStudyMaterials >= 30 && totalQuestions >= 50 && totalAssets >= 100;

  return {
    subjectId: subj.id,
    subjectName: subj.title,
    category: subj.category,
    uniqueTopicCount: topicCount,
    originalLessons,
    importedOpenLicensedGuides: importedGuides,
    totalStudyMaterials,
    originalMcqs,
    importedAptitudeQuestions: importedApt,
    codingProblems,
    totalQuestionsAndExercises: totalQuestions,
    approvedContentTotal: totalAssets,
    draftContentTotal: 0,
    licenseStatus: importedGuides > 0 || importedApt > 0 ? 'VERIFIED_MIT_AND_ORIGINAL' : 'ORIGINAL_LAUNCHPAD_ONLY',
    remainingFor100Target: {
      topicsNeeded: Math.max(0, 20 - topicCount),
      studyMaterialsNeeded: Math.max(0, 30 - totalStudyMaterials),
      questionsNeeded: Math.max(0, 50 - totalQuestions),
      totalItemsNeeded: Math.max(0, 100 - totalAssets),
    },
    status: meetsMinimum ? 'COMPLETE' : 'INCOMPLETE',
  };
});

const summary = {
  generatedAt: new Date().toISOString(),
  totalSubjects: audit.length,
  subjectsComplete: audit.filter((a) => a.status === 'COMPLETE').length,
  subjectsIncomplete: audit.filter((a) => a.status === 'INCOMPLETE').length,
  grandTotalVerifiedAssets: audit.reduce((a, b) => a + b.approvedContentTotal, 0),
  breakdown: audit,
};

fs.mkdirSync(path.join(ROOT, 'data/import-reports'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'data/import-reports/phase2c-subject-content-audit.json'),
  JSON.stringify(summary, null, 2),
  'utf8'
);

console.log(JSON.stringify(summary, null, 2));
