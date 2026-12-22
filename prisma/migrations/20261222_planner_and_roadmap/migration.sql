-- Additive migration: Roadmap module progress & Personal Planner state
CREATE TABLE IF NOT EXISTS "UserRoadmapModuleProgress" (
  "userId" TEXT NOT NULL,
  "roadmapId" TEXT NOT NULL,
  "moduleId" TEXT NOT NULL,
  "completed" BOOLEAN NOT NULL DEFAULT true,
  "completedAt" TIMESTAMP(3),
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "UserRoadmapModuleProgress_pkey" PRIMARY KEY ("userId", "roadmapId", "moduleId"),
  CONSTRAINT "UserRoadmapModuleProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "UserRoadmapModuleProgress_userId_roadmapId_idx" ON "UserRoadmapModuleProgress"("userId", "roadmapId");

CREATE TABLE IF NOT EXISTS "StudyPlanner" (
  "userId" TEXT NOT NULL,
  "weeklyAreas" TEXT[] NOT NULL DEFAULT ARRAY['DSA', 'Core CS', 'SQL']::TEXT[],
  "restDays" TEXT[] NOT NULL DEFAULT ARRAY['Sun']::TEXT[],
  "sprintGoal" TEXT NOT NULL DEFAULT '',
  "sprintStart" TEXT NOT NULL DEFAULT '',
  "tasks" JSONB NOT NULL DEFAULT '[]'::JSONB,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "StudyPlanner_pkey" PRIMARY KEY ("userId"),
  CONSTRAINT "StudyPlanner_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
