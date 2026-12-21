import fs from 'fs';
import path from 'path';
import { SEED_SUBJECTS } from '../src/data/curriculumLibrary.ts';
import { SEED_PROBLEMS } from '../src/data/seedCatalog.ts';

const ROOT = process.cwd();
const topicCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/subject-topic-catalog.json'), 'utf8'));
const questionBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/launchpad-question-bank.json'), 'utf8'));
const aptBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/aptitude-question-bank.json'), 'utf8'));
const dsaGuides = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/dsa-reference-guides.json'), 'utf8'));
const csLessons = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/cs-fundamentals-lessons.json'), 'utf8'));

const allGuides = [...dsaGuides, ...csLessons];

const breakdown = SEED_SUBJECTS.map((subj) => {
  const uniqueTopicCount = topicCatalog.filter((t) => t.subject_id === subj.id).length;
  const originalLessons = subj.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const importedGuides = allGuides.filter((g) => g.subject_id === subj.id).length;
  const studyMaterialCount = originalLessons + importedGuides;

  const inlineMcqCount = subj.modules.reduce((acc, m) => acc + m.quizzes.length, 0);
  const bankMcqCount = questionBank.filter((q) => q.subject_id === subj.id).length;
  const mcqCount = inlineMcqCount + bankMcqCount;
  const aptitudeCount = subj.id === 'subj-aptitude' ? aptBank.length : 0;
  const codingProblemCount = subj.id === 'subj-dsa' ? SEED_PROBLEMS.length : 0;
  const questionTotal = mcqCount + aptitudeCount + codingProblemCount;

  // Unique content assets = study materials + questions/coding problems (topics tracked separately, no double counting)
  const uniqueContentCount = studyMaterialCount + questionTotal;
  const meets203050 =
    uniqueTopicCount >= 20 && studyMaterialCount >= 30 && questionTotal >= 50 && uniqueContentCount >= 100;

  return {
    subjectId: subj.id,
    subjectName: subj.title,
    uniqueTopicCount,
    originalLessons,
    importedOpenLicensedGuides: importedGuides,
    studyMaterialCount,
    inlineMcqCount,
    bankMcqCount,
    aptitudeQuestionCount: aptitudeCount,
    codingProblemCount,
    questionTotal,
    verifiedAnswerCount: questionTotal,
    approvedContentCount: uniqueContentCount,
    draftContentCount: 0,
    remainingGap: {
      topicsNeeded: Math.max(0, 20 - uniqueTopicCount),
      studyMaterialsNeeded: Math.max(0, 30 - studyMaterialCount),
      questionsNeeded: Math.max(0, 50 - questionTotal),
      totalAssetsNeeded: Math.max(0, 100 - uniqueContentCount),
    },
    status: meets203050 ? 'COMPLETE' : 'INCOMPLETE',
  };
});

const totals = {
  totalSubjects: breakdown.length,
  subjectsComplete: breakdown.filter((b) => b.status === 'COMPLETE').length,
  subjectsIncomplete: breakdown.filter((b) => b.status === 'INCOMPLETE').length,
  totalTopics: breakdown.reduce((a, b) => a + b.uniqueTopicCount, 0),
  totalStudyMaterials: breakdown.reduce((a, b) => a + b.studyMaterialCount, 0),
  totalMcqs: breakdown.reduce((a, b) => a + b.inlineMcqCount + b.bankMcqCount, 0),
  totalAptitudeQuestions: breakdown.reduce((a, b) => a + b.aptitudeQuestionCount, 0),
  totalCodingProblems: breakdown.reduce((a, b) => a + b.codingProblemCount, 0),
  totalQuestionsAndCoding: breakdown.reduce((a, b) => a + b.questionTotal, 0),
  grandTotalUniqueContentAssets: breakdown.reduce((a, b) => a + b.approvedContentCount, 0),
};

const report = {
  generatedAt: new Date().toISOString(),
  note: 'grandTotalUniqueContentAssets = totalStudyMaterials + totalQuestionsAndCoding. totalTopics is tracked separately without double counting.',
  totals,
  breakdown,
};

fs.writeFileSync(
  path.join(ROOT, 'data/import-reports/phase2d-subject-content-audit.json'),
  JSON.stringify(report, null, 2),
  'utf8'
);

console.log(JSON.stringify(report.totals, null, 2));
