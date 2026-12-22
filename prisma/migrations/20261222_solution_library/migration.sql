-- Additive migration: Normalized Reference Solution Library (2,478 canonical entries)
CREATE TABLE IF NOT EXISTS "SolutionEntry" (
  "id" TEXT NOT NULL,
  "canonicalKey" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "topic" TEXT NOT NULL,
  "subtopic" TEXT NOT NULL DEFAULT '',
  "languages" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "languageCount" INTEGER NOT NULL DEFAULT 1,
  "primaryRepo" TEXT NOT NULL,
  "sourceCount" INTEGER NOT NULL DEFAULT 1,
  "fingerprint" TEXT NOT NULL,
  "permissionStatus" TEXT NOT NULL DEFAULT 'owner_direct_permission',
  "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SolutionEntry_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "SolutionEntry_canonicalKey_key" ON "SolutionEntry"("canonicalKey");
CREATE INDEX IF NOT EXISTS "SolutionEntry_topic_idx" ON "SolutionEntry"("topic");
CREATE INDEX IF NOT EXISTS "SolutionEntry_languageCount_idx" ON "SolutionEntry"("languageCount");
CREATE INDEX IF NOT EXISTS "SolutionEntry_primaryRepo_idx" ON "SolutionEntry"("primaryRepo");
CREATE INDEX IF NOT EXISTS "SolutionEntry_title_idx" ON "SolutionEntry"("title");

CREATE TABLE IF NOT EXISTS "SolutionVariant" (
  "id" TEXT NOT NULL,
  "entryId" TEXT NOT NULL,
  "language" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  CONSTRAINT "SolutionVariant_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SolutionVariant_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "SolutionEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "SolutionVariant_entryId_language_key" ON "SolutionVariant"("entryId", "language");
CREATE INDEX IF NOT EXISTS "SolutionVariant_language_idx" ON "SolutionVariant"("language");

CREATE TABLE IF NOT EXISTS "SolutionSource" (
  "id" TEXT NOT NULL,
  "entryId" TEXT NOT NULL,
  "sourceId" TEXT,
  "repo" TEXT NOT NULL,
  "owner" TEXT NOT NULL,
  "filePath" TEXT NOT NULL,
  "commitSha" TEXT NOT NULL,
  "language" TEXT NOT NULL,
  CONSTRAINT "SolutionSource_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SolutionSource_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "SolutionEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "SolutionSource_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "ContentSource"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "SolutionSource_entryId_idx" ON "SolutionSource"("entryId");
CREATE INDEX IF NOT EXISTS "SolutionSource_repo_idx" ON "SolutionSource"("repo");
CREATE INDEX IF NOT EXISTS "SolutionSource_sourceId_idx" ON "SolutionSource"("sourceId");
