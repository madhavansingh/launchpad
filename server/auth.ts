import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type { NextFunction, Request, Response } from 'express';
import { prisma } from './db.ts';
import { dbRoleToApi } from './prismaRepo.ts';
import type { User } from '../src/types/launchpad.ts';

const SESSION_COOKIE_NAME = 'launchpad_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 14; // 14 days
const IS_PROD = process.env.NODE_ENV === 'production';

function resolveSessionSecret(): string {
  const fromEnv = (process.env.SESSION_SECRET || '').trim();
  if (fromEnv.length >= 16) return fromEnv;
  if (IS_PROD) {
    throw new Error(
      'CONFIGURATION ERROR: SESSION_SECRET environment variable (min 16 chars) is required in production.'
    );
  }
  const secretFile = path.resolve(process.cwd(), 'data', '.session-secret');
  try {
    if (fs.existsSync(secretFile)) {
      const saved = fs.readFileSync(secretFile, 'utf-8').trim();
      if (saved.length >= 32) return saved;
    }
    fs.mkdirSync(path.dirname(secretFile), { recursive: true });
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(secretFile, generated, { encoding: 'utf-8', mode: 0o600 });
    return generated;
  } catch {
    return crypto.createHash('sha256').update(process.cwd()).digest('hex');
  }
}

const RUNTIME_SECRET = resolveSessionSecret();

// Simple sliding-window in-memory rate limiter for auth & code execution endpoints
const rateBuckets = new Map<string, number[]>();

export function createRateLimiter(name: string, maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = (req.ip || req.socket.remoteAddress || 'unknown').toString();
    const key = `${name}:${ip}`;
    const now = Date.now();
    const recent = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
    if (recent.length >= maxRequests) {
      res.status(429).json({ error: 'Too many requests. Please slow down and try again shortly.' });
      return;
    }
    recent.push(now);
    rateBuckets.set(key, recent);
    next();
  };
}

export interface AuthenticatedRequest extends Request {
  authUser?: User;
  authSessionId?: string;
}

export function hashSecret(secret: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(secret, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifySecret(secret: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(secret, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

export function hashToken(rawToken: string): string {
  return crypto.createHmac('sha256', RUNTIME_SECRET).update(rawToken).digest('hex');
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  }
  return out;
}

export async function createSession(userId: string, res: Response): Promise<string> {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);

  // Prune expired sessions and persist new session in Supabase PostgreSQL
  await prisma.session.deleteMany({ where: { expiresAt: { lt: now } } });
  await prisma.session.create({
    data: {
      id: `sess-${crypto.randomUUID()}`,
      userId,
      tokenHash: hashToken(rawToken),
      expiresAt,
      createdAt: now,
    },
  });

  const cookieFlags = IS_PROD
    ? 'HttpOnly; Secure; SameSite=None'
    : 'HttpOnly; SameSite=Lax';
  res.append(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(rawToken)}; Path=/; Max-Age=${Math.floor(
      SESSION_TTL_MS / 1000
    )}; ${cookieFlags}`
  );

  return rawToken;
}

export async function clearSessionCookie(res: Response, rawToken?: string): Promise<void> {
  if (rawToken) {
    await prisma.session.deleteMany({ where: { tokenHash: hashToken(rawToken) } });
  }
  const cookieFlags = IS_PROD
    ? 'HttpOnly; Secure; SameSite=None'
    : 'HttpOnly; SameSite=Lax';
  res.append('Set-Cookie', `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; ${cookieFlags}`);
}

export function extractTokenFromRequest(req: Request): { token: string | null; viaCookie: boolean } {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice('Bearer '.length).trim();
    if (token) return { token, viaCookie: false };
  }
  const cookies = parseCookies(req.headers.cookie);
  if (cookies[SESSION_COOKIE_NAME]) {
    return { token: cookies[SESSION_COOKIE_NAME], viaCookie: true };
  }
  return { token: null, viaCookie: false };
}

function passesMutationCsrfCheck(req: Request): boolean {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return true;
  if (req.headers['x-requested-with'] === 'Launchpad') return true;
  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '') as string;
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      return originHost === host;
    } catch {
      return false;
    }
  }
  return false;
}

export async function resolveSessionUser(
  req: Request
): Promise<{ user: User; sessionId: string; rawToken: string; viaCookie: boolean } | null> {
  const { token, viaCookie } = extractTokenFromRequest(req);
  if (!token) return null;

  const tHash = hashToken(token);
  const now = new Date();
  const session = await prisma.session.findFirst({
    where: { tokenHash: tHash, expiresAt: { gt: now } },
    include: { user: true },
  });
  if (!session || !session.user || !session.user.isActive) return null;

  const user: User = {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: dbRoleToApi(session.user.role),
    createdAt: session.user.createdAt.toISOString(),
  };

  return { user, sessionId: session.id, rawToken: token, viaCookie };
}

export async function attachOptionalAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const resolved = await resolveSessionUser(req);
    if (resolved) {
      req.authUser = resolved.user;
      req.authSessionId = resolved.sessionId;
    }
    next();
  } catch (err) {
    next(err);
  }
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const resolved = await resolveSessionUser(req);
    if (!resolved) {
      res.status(401).json({ error: 'Authentication required. Please sign in to continue.' });
      return;
    }
    if (resolved.viaCookie && !passesMutationCsrfCheck(req)) {
      res.status(403).json({ error: 'Forbidden: cross-origin state mutation rejected.' });
      return;
    }
    req.authUser = resolved.user;
    req.authSessionId = resolved.sessionId;
    next();
  } catch (err) {
    next(err);
  }
}

export function requireTeacherOrAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  if (!req.authUser) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  if (req.authUser.role !== 'teacher' && req.authUser.role !== 'admin') {
    res.status(403).json({ error: 'Teacher or administrator privileges required.' });
    return;
  }
  next();
}

export function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  if (!req.authUser) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  if (req.authUser.role !== 'admin') {
    res.status(403).json({ error: 'Administrator privileges required.' });
    return;
  }
  next();
}
