-- Additive migration: Persist user-pinned dashboard subjects
ALTER TABLE "Profile"
ADD COLUMN IF NOT EXISTS "pinnedSubjects" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
