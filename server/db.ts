import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

function buildPooledUrl(): string | undefined {
  const raw = process.env.DATABASE_URL;
  if (!raw) return undefined;
  // Supabase Session Pooler enforces pool_size=15; Prisma's CPU-based default (e.g. 17 on 8-core M2)
  // triggers EMAXCONNSESSION errors during concurrent bursts unless capped explicitly.
  if (raw.includes('pooler.supabase.com') && !raw.includes('connection_limit=')) {
    const sep = raw.includes('?') ? '&' : '?';
    return `${raw}${sep}connection_limit=5&pool_timeout=20`;
  }
  return raw;
}

const datasourceUrl = buildPooledUrl();
const globalForPrisma = globalThis as unknown as { launchpadPrisma?: PrismaClient };

export const prisma: PrismaClient =
  globalForPrisma.launchpadPrisma ??
  new PrismaClient({
    ...(datasourceUrl ? { datasourceUrl } : {}),
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.launchpadPrisma = prisma;
}
