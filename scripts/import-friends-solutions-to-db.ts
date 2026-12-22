import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { prisma } from '../server/db.ts';

interface RawEntry {
  canonicalKey: string;
  title: string;
  topic: string;
  solutions: Record<string, string>;
  sources: Array<{ repo: string; owner: string; filePath: string; commitSha: string; language: string }>;
  fingerprint: string;
}

const REPO_TO_SOURCE_ID: Record<string, string> = {
  'shubhanshurav/Interview-Preparation-Notes': 'src-friend-shubhanshurav-interview',
  'kishanrajput23/Java-DSA-Bootcamp': 'src-friend-kishanrajput23-java-dsa',
  'SakshamAgrwl/GFG-DSA-Problem-Solutions': 'src-friend-sakshamagrwl-gfg-dsa',
  'Arora-Sir/TUFHub': 'src-friend-arora-sir-tufhub',
  'naidu199/DSA': 'src-friend-naidu199-dsa',
  'abhiXsliet/Solved-DSA-Problems': 'src-friend-abhixsliet-solved-dsa',
};

function makeEntryId(canonicalKey: string): string {
  const hash = crypto.createHash('sha1').update(canonicalKey).digest('hex').slice(0, 16);
  return `sol-${hash}`;
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const file = path.resolve(process.cwd(), 'data/normalized/friends/normalized-dsa-problems.json');
  if (!fs.existsSync(file)) {
    throw new Error(`Normalized dataset not found at ${file}`);
  }
  const raw = JSON.parse(fs.readFileSync(file, 'utf-8')) as RawEntry[];

  const entries: Array<{
    id: string;
    canonicalKey: string;
    title: string;
    topic: string;
    subtopic: string;
    languages: string[];
    languageCount: number;
    primaryRepo: string;
    sourceCount: number;
    fingerprint: string;
    permissionStatus: string;
    status: 'PUBLISHED';
  }> = [];

  const variants: Array<{ id: string; entryId: string; language: string; code: string }> = [];
  const sources: Array<{
    id: string;
    entryId: string;
    sourceId: string | null;
    repo: string;
    owner: string;
    filePath: string;
    commitSha: string;
    language: string;
  }> = [];

  const seenKeys = new Set<string>();
  const langCounts: Record<string, number> = {};
  let multiCount = 0;
  let totalBytes = 0;

  for (const item of raw) {
    if (!item.canonicalKey || !item.title || seenKeys.has(item.canonicalKey)) continue;
    const langs = Object.keys(item.solutions || {}).filter((l) => Boolean(item.solutions[l]?.trim())).sort();
    if (langs.length === 0) continue;

    seenKeys.add(item.canonicalKey);
    const id = makeEntryId(item.canonicalKey);
    if (langs.length > 1) multiCount++;
    for (const l of langs) {
      langCounts[l] = (langCounts[l] || 0) + 1;
      const code = item.solutions[l];
      totalBytes += Buffer.byteLength(code, 'utf-8');
      variants.push({ id: `${id}:${l}`, entryId: id, language: l, code });
    }
    const itemSources = item.sources || [];
    for (let i = 0; i < itemSources.length; i++) {
      const s = itemSources[i];
      sources.push({
        id: `${id}:s${i}`,
        entryId: id,
        sourceId: REPO_TO_SOURCE_ID[s.repo] || null,
        repo: s.repo,
        owner: s.owner,
        filePath: s.filePath,
        commitSha: s.commitSha,
        language: s.language,
      });
    }
    entries.push({
      id,
      canonicalKey: item.canonicalKey,
      title: item.title,
      topic: item.topic || 'General DSA',
      subtopic: '',
      languages: langs,
      languageCount: langs.length,
      primaryRepo: itemSources[0]?.repo || 'Unknown',
      sourceCount: itemSources.length,
      fingerprint: item.fingerprint || '',
      permissionStatus: 'owner_direct_permission',
      status: 'PUBLISHED',
    });
  }

  const preview = {
    mode: dryRun ? 'DRY_RUN' : 'LIVE_IMPORT',
    entriesToImport: entries.length,
    variantsToImport: variants.length,
    sourcesToImport: sources.length,
    multiLanguageEntries: multiCount,
    languageCounts: langCounts,
    estimatedCodePayloadMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
  };

  console.log('PREVIEW:', JSON.stringify(preview, null, 2));
  if (dryRun) {
    await prisma.$disconnect();
    return;
  }

  // Batched idempotent inserts (skipDuplicates guarantees re-runs create ZERO duplicates)
  const ENTRY_BATCH = 200;
  const VARIANT_BATCH = 100;
  const SOURCE_BATCH = 300;

  let insertedEntries = 0;
  for (const batch of chunk(entries, ENTRY_BATCH)) {
    const r = await prisma.solutionEntry.createMany({ data: batch, skipDuplicates: true });
    insertedEntries += r.count;
  }
  let insertedVariants = 0;
  for (const batch of chunk(variants, VARIANT_BATCH)) {
    const r = await prisma.solutionVariant.createMany({ data: batch, skipDuplicates: true });
    insertedVariants += r.count;
  }
  let insertedSources = 0;
  for (const batch of chunk(sources, SOURCE_BATCH)) {
    const r = await prisma.solutionSource.createMany({ data: batch, skipDuplicates: true });
    insertedSources += r.count;
  }

  const dbSummary = {
    insertedThisRun: { entries: insertedEntries, variants: insertedVariants, sources: insertedSources },
    dbTotals: {
      entries: await prisma.solutionEntry.count(),
      multiLanguageEntries: await prisma.solutionEntry.count({ where: { languageCount: { gte: 2 } } }),
      variants: await prisma.solutionVariant.count(),
      cppVariants: await prisma.solutionVariant.count({ where: { language: 'cpp' } }),
      javaVariants: await prisma.solutionVariant.count({ where: { language: 'java' } }),
      pythonVariants: await prisma.solutionVariant.count({ where: { language: 'python' } }),
      sources: await prisma.solutionSource.count(),
    },
  };

  console.log('RESULT:', JSON.stringify(dbSummary, null, 2));
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
