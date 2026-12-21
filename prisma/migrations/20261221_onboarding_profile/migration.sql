-- Additive migration: onboarding, product tour, checklist, and auth method metadata
ALTER TABLE "User"
  ADD COLUMN IF NOT EXISTS "hasPassword" BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE "Profile"
  ADD COLUMN IF NOT EXISTS "degree" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "dsaLevel" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "onboardingGoals" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN IF NOT EXISTS "careerPath" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "jobType" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "dailyStudyTime" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "onboardingCompletedAt" TIMESTAMP(3),
  ADD COLUMN IF NOT EXISTS "tourCompletedAt" TIMESTAMP(3),
  ADD COLUMN IF NOT EXISTS "checklistDismissedAt" TIMESTAMP(3);

-- Backfill existing accounts so legacy users go straight to their dashboard without repeating onboarding
UPDATE "Profile"
SET
  "onboardingCompletedAt" = COALESCE("onboardingCompletedAt", NOW()),
  "tourCompletedAt" = COALESCE("tourCompletedAt", NOW())
WHERE "onboardingCompletedAt" IS NULL;
