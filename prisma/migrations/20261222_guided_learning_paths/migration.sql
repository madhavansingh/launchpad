-- Additive migration: Guided Learning Paths, Modules, Lessons, Enrollments, and Lesson Progress
-- Does not alter, reset, or drop any existing tables or student records.

CREATE TABLE IF NOT EXISTS "LearningPath" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "seriesNumber" INTEGER NOT NULL DEFAULT 0,
    "title" TEXT NOT NULL,
    "shortTitle" TEXT NOT NULL DEFAULT '',
    "category" TEXT NOT NULL,
    "badge" TEXT,
    "description" TEXT NOT NULL,
    "overview" TEXT NOT NULL,
    "durationDays" INTEGER NOT NULL DEFAULT 30,
    "estimatedHours" INTEGER NOT NULL DEFAULT 30,
    "level" TEXT NOT NULL,
    "language" TEXT NOT NULL DEFAULT 'Multi-language',
    "isDayByDay" BOOLEAN NOT NULL DEFAULT false,
    "prerequisites" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "learningObjectives" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "expectedOutcomes" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "completionCriteria" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "targetRoles" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "targetGoals" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "recommendedOrder" INTEGER NOT NULL DEFAULT 100,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LearningPath_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "PathModule" (
    "id" TEXT NOT NULL,
    "pathId" TEXT NOT NULL,
    "orderIndex" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "dayRange" TEXT NOT NULL DEFAULT '',
    "summary" TEXT NOT NULL DEFAULT '',
    "estimatedMinutes" INTEGER NOT NULL DEFAULT 180,
    "assessmentNote" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "PathModule_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "PathLesson" (
    "id" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "orderIndex" INTEGER NOT NULL,
    "dayNumber" INTEGER,
    "title" TEXT NOT NULL,
    "lessonType" TEXT NOT NULL DEFAULT 'LESSON',
    "estimatedMinutes" INTEGER NOT NULL DEFAULT 45,
    "objective" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "keyConcepts" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "examples" JSONB NOT NULL DEFAULT '[]',
    "practiceTask" TEXT NOT NULL,
    "commonMistakes" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "quickRevision" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "completionTask" TEXT NOT NULL,
    "sandboxNote" TEXT,
    "resources" JSONB NOT NULL DEFAULT '[]',
    "refLessonId" TEXT,
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PathLesson_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "PathEnrollment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "pathId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "enrolledAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastAccessedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastLessonId" TEXT,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "PathEnrollment_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "PathLessonProgress" (
    "userId" TEXT NOT NULL,
    "pathId" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "completed" BOOLEAN NOT NULL DEFAULT true,
    "completedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PathLessonProgress_pkey" PRIMARY KEY ("userId","lessonId")
);

CREATE UNIQUE INDEX IF NOT EXISTS "LearningPath_slug_key" ON "LearningPath"("slug");
CREATE INDEX IF NOT EXISTS "LearningPath_status_recommendedOrder_idx" ON "LearningPath"("status", "recommendedOrder");
CREATE INDEX IF NOT EXISTS "LearningPath_category_idx" ON "LearningPath"("category");

CREATE INDEX IF NOT EXISTS "PathModule_pathId_orderIndex_idx" ON "PathModule"("pathId", "orderIndex");

CREATE INDEX IF NOT EXISTS "PathLesson_moduleId_orderIndex_idx" ON "PathLesson"("moduleId", "orderIndex");
CREATE INDEX IF NOT EXISTS "PathLesson_moduleId_dayNumber_idx" ON "PathLesson"("moduleId", "dayNumber");
CREATE INDEX IF NOT EXISTS "PathLesson_status_idx" ON "PathLesson"("status");

CREATE UNIQUE INDEX IF NOT EXISTS "PathEnrollment_userId_pathId_key" ON "PathEnrollment"("userId", "pathId");
CREATE INDEX IF NOT EXISTS "PathEnrollment_userId_status_idx" ON "PathEnrollment"("userId", "status");
CREATE INDEX IF NOT EXISTS "PathEnrollment_pathId_idx" ON "PathEnrollment"("pathId");

CREATE INDEX IF NOT EXISTS "PathLessonProgress_userId_pathId_idx" ON "PathLessonProgress"("userId", "pathId");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'PathModule_pathId_fkey') THEN
        ALTER TABLE "PathModule" ADD CONSTRAINT "PathModule_pathId_fkey"
        FOREIGN KEY ("pathId") REFERENCES "LearningPath"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'PathLesson_moduleId_fkey') THEN
        ALTER TABLE "PathLesson" ADD CONSTRAINT "PathLesson_moduleId_fkey"
        FOREIGN KEY ("moduleId") REFERENCES "PathModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'PathEnrollment_userId_fkey') THEN
        ALTER TABLE "PathEnrollment" ADD CONSTRAINT "PathEnrollment_userId_fkey"
        FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'PathEnrollment_pathId_fkey') THEN
        ALTER TABLE "PathEnrollment" ADD CONSTRAINT "PathEnrollment_pathId_fkey"
        FOREIGN KEY ("pathId") REFERENCES "LearningPath"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'PathLessonProgress_userId_fkey') THEN
        ALTER TABLE "PathLessonProgress" ADD CONSTRAINT "PathLessonProgress_userId_fkey"
        FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'PathLessonProgress_lessonId_fkey') THEN
        ALTER TABLE "PathLessonProgress" ADD CONSTRAINT "PathLessonProgress_lessonId_fkey"
        FOREIGN KEY ("lessonId") REFERENCES "PathLesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
END $$;
