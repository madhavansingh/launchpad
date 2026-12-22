import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import express, { type Router } from 'express';
import { z } from 'zod';
import { prisma } from './db.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import {
  attachOptionalAuth,
  type AuthenticatedRequest,
  clearSessionCookie,
  createRateLimiter,
  createSession,
  extractTokenFromRequest,
  hashSecret,
  requireAdmin,
  requireAuth,
  verifySecret,
} from './auth.ts';
import {
  apiCatToDb,
  apiDiffToDb,
  apiLangToDb,
  apiRoleToDb,
  dbCheckQuestion,
  dbDiffToApi,
  dbGetAptitude,
  dbGetCatalog,
  dbGetCurriculum,
  dbGetGuides,
  dbGetQuestions,
  dbGetTopics,
  dbHealthCheck,
  dbLangToApi,
  dbRoleToApi,
} from './prismaRepo.ts';
import { SEED_ROADMAPS } from '../src/data/seedCatalog.ts';
import {
  evaluateUserAchievements,
  todayKolkataDateStr,
  yesterdayKolkataDateStr,
} from './achievementService.ts';
import type { AuthSessionUser, ProgrammingLanguage } from '../src/types/launchpad.ts';

function isSafeAvatarUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/assets/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function todayDateStr(): string {
  return todayKolkataDateStr();
}

function yesterdayDateStr(dateStr: string): string {
  return yesterdayKolkataDateStr(dateStr);
}

async function buildAuthPayload(userId: string): Promise<AuthSessionUser | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true, achievements: true, oauthAccounts: { select: { provider: true } } },
  });
  if (!user) return null;
  const p = user.profile;
  const providers = Array.from(
    new Set([
      ...(user.hasPassword ? ['password'] : []),
      ...user.oauthAccounts.map((a) => a.provider),
    ])
  );
  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: dbRoleToApi(user.role),
      createdAt: user.createdAt.toISOString(),
      hasPassword: user.hasPassword,
      authProviders: providers.length > 0 ? providers : ['password'],
    },
    profile: {
      userId: user.id,
      avatarUrl: p?.avatarUrl || '/src/assets/images/avatar_engineer_ananya_1796432654687.jpg',
      college: p?.college || '',
      degree: p?.degree || '',
      graduationYear: p?.graduationYear || 2027,
      preferredLanguage: dbLangToApi(p?.preferredLanguage || 'CPP'),
      dsaLevel: p?.dsaLevel || '',
      learningGoals: p?.learningGoals || '',
      onboardingGoals: p?.onboardingGoals || [],
      careerPath: p?.careerPath || '',
      jobType: p?.jobType || '',
      dailyStudyTime: p?.dailyStudyTime || '',
      targetCompanies: p?.targetCompanies || [],
      dailyGoal: p?.dailyGoal || 2,
      currentStreak: p?.currentStreak || 0,
      longestStreak: p?.longestStreak || 0,
      lastActiveDate: p?.lastActiveDate ?? null,
      onboardingCompletedAt: p?.onboardingCompletedAt ? p.onboardingCompletedAt.toISOString() : null,
      tourCompletedAt: p?.tourCompletedAt ? p.tourCompletedAt.toISOString() : null,
      checklistDismissedAt: p?.checklistDismissedAt ? p.checklistDismissedAt.toISOString() : null,
      pinnedSubjects: p?.pinnedSubjects || [],
    },
    achievements: user.achievements.map((a) => ({
      id: a.id,
      userId: a.userId,
      code: a.code,
      title: a.title,
      description: a.description,
      unlockedAt: a.unlockedAt.toISOString(),
    })),
    completedPlacementTopics: [],
  };
}

async function recordDbActivity(userId: string, type: string, label: string): Promise<void> {
  const today = todayDateStr();
  const existing = await prisma.userLearningActivity.findUnique({
    where: { userId_date: { userId, date: today } },
  });
  const entry = { type, label, timestamp: new Date().toISOString() };
  if (existing) {
    const actions = Array.isArray(existing.actions) ? [...(existing.actions as unknown[])] : [];
    actions.unshift(entry);
    await prisma.userLearningActivity.update({
      where: { id: existing.id },
      data: { count: existing.count + 1, actions: actions.slice(0, 40) as object },
    });
  } else {
    await prisma.userLearningActivity.create({
      data: {
        id: `act-${userId}-${today}`,
        userId,
        date: today,
        count: 1,
        actions: [entry] as object,
      },
    });
  }
}

async function updateDbStreak(userId: string): Promise<void> {
  const profile = await prisma.profile.findUnique({ where: { userId } });
  if (!profile) return;
  const today = todayDateStr();
  if (profile.lastActiveDate === today) return;
  const yest = yesterdayDateStr(today);
  const nextStreak = profile.lastActiveDate === yest ? profile.currentStreak + 1 : 1;
  await prisma.profile.update({
    where: { userId },
    data: {
      currentStreak: nextStreak,
      longestStreak: Math.max(profile.longestStreak, nextStreak),
      lastActiveDate: today,
    },
  });
}

function getDailyChallenge(problemIds: string[]) {
  const today = todayDateStr();
  let hash = 0;
  for (let i = 0; i < today.length; i++) hash = (hash * 31 + today.charCodeAt(i)) >>> 0;
  const problemId = problemIds.length > 0 ? problemIds[hash % problemIds.length] : '';
  return { id: `dc-${today}`, date: today, problemId, bonusPoints: 50 };
}

export function createApiRouter(): Router {
  const router = wrapAsyncRouter(express.Router());
  router.use(attachOptionalAuth);

  const authLimiter = createRateLimiter('auth', 20, 60_000);
  const executeLimiter = createRateLimiter('execute', 15, 60_000);

  // --- HEALTH ---
  router.get('/health', async (_req, res) => {
    try {
      const db = await dbHealthCheck();
      res.json({ status: 'ok', persistence: 'supabase-postgresql', db, timestamp: new Date().toISOString() });
    } catch {
      res.status(503).json({ status: 'degraded', persistence: 'supabase-postgresql', error: 'Database unreachable.' });
    }
  });

  // --- AUTH (100% Supabase PostgreSQL via Prisma) ---
  router.post('/auth/register', authLimiter, async (req, res) => {
    try {
      const schema = z.object({
        name: z.string().trim().min(2, 'Full name must be at least 2 characters.').max(80),
        email: z.string().trim().email('Please enter a valid email address.').max(160),
        password: z.string().min(6, 'Password must be at least 6 characters.').max(128),
        college: z.string().trim().max(120).optional(),
        graduationYear: z.number().int().min(2000).max(2040).optional(),
        preferredLanguage: z.enum(['javascript', 'python', 'cpp', 'java']).optional(),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid registration data.' });
        return;
      }
      const email = parsed.data.email.toLowerCase();
      const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
      if (existing) {
        res.status(409).json({
          error: 'An account with this email already exists. Please sign in instead.',
        });
        return;
      }
      const userId = `usr-${crypto.randomUUID()}`;
      const created = await prisma.user.create({
        data: {
          id: userId,
          email,
          name: parsed.data.name,
          role: 'STUDENT',
          hasPassword: true,
          passwordHash: hashSecret(parsed.data.password),
          // Populate legacy non-nullable column with an unrecoverable random hash (recovery-key flow removed)
          recoveryKeyHash: hashSecret(crypto.randomBytes(24).toString('hex')),
          profile: {
            create: {
              avatarUrl: '/src/assets/images/avatar_engineer_ananya_1796432654687.jpg',
              college: parsed.data.college || '',
              graduationYear: parsed.data.graduationYear || 2027,
              preferredLanguage: apiLangToDb(parsed.data.preferredLanguage),
              learningGoals: 'Build strong DSA & Core CS fundamentals for campus placements.',
              targetCompanies: [],
              dailyGoal: 2,
            },
          },
        },
        include: { profile: true },
      });

      let token: string;
      try {
        token = await createSession(created.id, res);
      } catch (sessErr) {
        console.error('POST /api/auth/register session error:', sessErr instanceof Error ? sessErr.message : sessErr);
        res.status(503).json({
          error: 'Your account was created, but we could not start your session. Please sign in with your email and password.',
        });
        return;
      }

      const p = created.profile;
      const session: AuthSessionUser = {
        user: {
          id: created.id,
          email: created.email,
          name: created.name,
          role: dbRoleToApi(created.role),
          createdAt: created.createdAt.toISOString(),
          hasPassword: true,
          authProviders: ['password'],
        },
        profile: {
          userId: created.id,
          avatarUrl: p?.avatarUrl || '/src/assets/images/avatar_engineer_ananya_1796432654687.jpg',
          college: p?.college || '',
          degree: p?.degree || '',
          graduationYear: p?.graduationYear || 2027,
          preferredLanguage: dbLangToApi(p?.preferredLanguage || 'CPP'),
          dsaLevel: p?.dsaLevel || '',
          learningGoals: p?.learningGoals || '',
          onboardingGoals: p?.onboardingGoals || [],
          careerPath: p?.careerPath || '',
          jobType: p?.jobType || '',
          dailyStudyTime: p?.dailyStudyTime || '',
          targetCompanies: p?.targetCompanies || [],
          dailyGoal: p?.dailyGoal || 2,
          currentStreak: p?.currentStreak || 0,
          longestStreak: p?.longestStreak || 0,
          lastActiveDate: p?.lastActiveDate ?? null,
          onboardingCompletedAt: null,
          tourCompletedAt: null,
          checklistDismissedAt: null,
        },
        achievements: [],
        completedPlacementTopics: [],
      };
      res.status(201).json({ session, token });
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'P2002') {
        res.status(409).json({
          error: 'An account with this email already exists. Please sign in instead.',
        });
        return;
      }
      if (code === 'P1001' || code === 'P1002') {
        res.status(503).json({
          error: 'Database temporarily unavailable. Please try again in a moment.',
        });
        return;
      }
      console.error('POST /api/auth/register failed:', err instanceof Error ? err.message : err);
      res.status(500).json({ error: 'Unable to create your account right now. Please try again.' });
    }
  });

  router.post('/auth/login', authLimiter, async (req, res) => {
    const schema = z.object({
      email: z.string().trim().email(),
      password: z.string().min(1),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
    if (!user || !user.isActive || !verifySecret(parsed.data.password, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }
    const token = await createSession(user.id, res);
    const session = await buildAuthPayload(user.id);
    res.json({ session, token });
  });

  router.post('/auth/logout', async (req, res) => {
    try {
      const tokens = new Set<string>();
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const bearer = authHeader.slice('Bearer '.length).trim();
        if (bearer) tokens.add(bearer);
      }
      const { token: extracted } = extractTokenFromRequest(req);
      if (extracted) tokens.add(extracted);
      const rawCookies = req.headers.cookie || '';
      for (const part of rawCookies.split(';')) {
        const idx = part.indexOf('=');
        if (idx > 0 && part.slice(0, idx).trim() === 'launchpad_session') {
          const val = decodeURIComponent(part.slice(idx + 1).trim());
          if (val) tokens.add(val);
        }
      }
      const tokenList = Array.from(tokens);
      if (tokenList.length === 0) {
        await clearSessionCookie(res);
      } else {
        for (const t of tokenList) {
          await clearSessionCookie(res, t);
        }
      }
      res.json({ ok: true });
    } catch (err) {
      console.error('POST /api/auth/logout failed:', err instanceof Error ? err.message : err);
      res.status(500).json({ error: 'Unable to revoke session cleanly. Please try again.' });
    }
  });

  router.get('/auth/me', async (req: AuthenticatedRequest, res) => {
    if (!req.authUser) {
      res.json({ session: null });
      return;
    }
    const session = await buildAuthPayload(req.authUser.id);
    res.json({ session });
  });

  router.post('/auth/change-password', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({ currentPassword: z.string().min(1), newPassword: z.string().min(6).max(128) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Current password and new password (min 6 chars) required.' });
      return;
    }
    const user = await prisma.user.findUnique({ where: { id: req.authUser!.id } });
    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    if (!user.hasPassword) {
      res.status(400).json({ error: 'This account uses Google Sign-In and does not have a local password.' });
      return;
    }
    if (!verifySecret(parsed.data.currentPassword, user.passwordHash)) {
      res.status(403).json({ error: 'Current password is incorrect.' });
      return;
    }
    await prisma.user.update({ where: { id: user.id }, data: { passwordHash: hashSecret(parsed.data.newPassword) } });
    res.json({ ok: true });
  });

  router.get('/auth/admin-status', async (_req, res) => {
    const hasAdmin = (await prisma.user.count({ where: { role: 'ADMIN' } })) > 0;
    res.json({ hasAdmin, envConfigured: Boolean((process.env.ADMIN_PASSCODE || '').trim()) });
  });

  router.post('/auth/claim-admin', authLimiter, requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({ passcode: z.string().min(4).max(128) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Passcode must be at least 4 characters.' });
      return;
    }
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (!envPasscode) {
      res.status(403).json({ error: 'ADMIN_PASSCODE must be configured on the server to claim admin access.' });
      return;
    }
    const a = Buffer.from(parsed.data.passcode);
    const b = Buffer.from(envPasscode);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      res.status(403).json({ error: 'Invalid admin passcode.' });
      return;
    }
    await prisma.user.update({ where: { id: req.authUser!.id }, data: { role: 'ADMIN' } });
    try {
      await prisma.auditLog.create({
        data: {
          id: `aud-${crypto.randomUUID()}`,
          actorId: req.authUser!.id,
          action: 'CLAIM_ADMIN',
          entityType: 'User',
          entityId: req.authUser!.id,
          metadata: {},
        },
      });
    } catch {
      // non-fatal audit log write
    }
    res.json({ session: await buildAuthPayload(req.authUser!.id) });
  });

  // --- PROFILE & ONBOARDING ---
  router.put('/profile', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      name: z.string().trim().min(2).max(80).optional(),
      avatarUrl: z.string().trim().max(300).optional(),
      college: z.string().trim().max(120).optional(),
      degree: z.string().trim().max(120).optional(),
      graduationYear: z.number().int().min(2000).max(2040).optional(),
      preferredLanguage: z.enum(['javascript', 'python', 'cpp', 'java']).optional(),
      dsaLevel: z.string().trim().max(40).optional(),
      learningGoals: z.string().trim().max(400).optional(),
      onboardingGoals: z.array(z.string().trim().max(80)).max(15).optional(),
      careerPath: z.string().trim().max(80).optional(),
      jobType: z.string().trim().max(80).optional(),
      dailyStudyTime: z.string().trim().max(40).optional(),
      dailyGoal: z.number().int().min(1).max(20).optional(),
      targetCompanies: z.array(z.string().trim().max(60)).max(20).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid profile update payload.' });
      return;
    }
    if (parsed.data.avatarUrl !== undefined && !isSafeAvatarUrl(parsed.data.avatarUrl)) {
      res.status(400).json({ error: 'Avatar URL must be an http(s) link or approved local asset.' });
      return;
    }
    const userId = req.authUser!.id;
    if (parsed.data.name) {
      await prisma.user.update({ where: { id: userId }, data: { name: parsed.data.name } });
    }
    await prisma.profile.upsert({
      where: { userId },
      update: {
        ...(parsed.data.avatarUrl !== undefined ? { avatarUrl: parsed.data.avatarUrl } : {}),
        ...(parsed.data.college !== undefined ? { college: parsed.data.college } : {}),
        ...(parsed.data.degree !== undefined ? { degree: parsed.data.degree } : {}),
        ...(parsed.data.graduationYear !== undefined ? { graduationYear: parsed.data.graduationYear } : {}),
        ...(parsed.data.preferredLanguage ? { preferredLanguage: apiLangToDb(parsed.data.preferredLanguage) } : {}),
        ...(parsed.data.dsaLevel !== undefined ? { dsaLevel: parsed.data.dsaLevel } : {}),
        ...(parsed.data.learningGoals !== undefined ? { learningGoals: parsed.data.learningGoals } : {}),
        ...(parsed.data.onboardingGoals !== undefined ? { onboardingGoals: parsed.data.onboardingGoals } : {}),
        ...(parsed.data.careerPath !== undefined ? { careerPath: parsed.data.careerPath } : {}),
        ...(parsed.data.jobType !== undefined ? { jobType: parsed.data.jobType } : {}),
        ...(parsed.data.dailyStudyTime !== undefined ? { dailyStudyTime: parsed.data.dailyStudyTime } : {}),
        ...(parsed.data.dailyGoal !== undefined ? { dailyGoal: parsed.data.dailyGoal } : {}),
        ...(parsed.data.targetCompanies ? { targetCompanies: parsed.data.targetCompanies } : {}),
      },
      create: {
        userId,
        avatarUrl: parsed.data.avatarUrl || '',
        college: parsed.data.college || '',
        degree: parsed.data.degree || '',
        graduationYear: parsed.data.graduationYear || 2027,
        preferredLanguage: apiLangToDb(parsed.data.preferredLanguage),
        dsaLevel: parsed.data.dsaLevel || '',
        learningGoals: parsed.data.learningGoals || '',
        onboardingGoals: parsed.data.onboardingGoals || [],
        careerPath: parsed.data.careerPath || '',
        jobType: parsed.data.jobType || '',
        dailyStudyTime: parsed.data.dailyStudyTime || '',
        dailyGoal: parsed.data.dailyGoal || 2,
        targetCompanies: parsed.data.targetCompanies || [],
      },
    });
    res.json({ session: await buildAuthPayload(userId) });
  });

  router.post('/onboarding/complete', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const schema = z.object({
        name: z.string().trim().min(2).max(80),
        college: z.string().trim().max(120).optional().default(''),
        degree: z.string().trim().max(120).optional().default(''),
        graduationYear: z.number().int().min(2000).max(2040).optional().default(2027),
        dsaLevel: z.enum(['complete_beginner', 'beginner', 'intermediate', 'advanced']),
        onboardingGoals: z.array(z.string().trim().min(1).max(80)).min(1).max(12),
        careerPath: z.string().trim().min(1).max(80),
        targetCompanies: z.array(z.string().trim().max(60)).max(20).optional().default([]),
        jobType: z.string().trim().max(80).optional().default(''),
        dailyStudyTime: z.string().trim().min(1).max(40),
        preferredLanguage: z.enum(['javascript', 'python', 'cpp', 'java']),
        dailyGoal: z.number().int().min(1).max(20),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: parsed.error.issues[0]?.message || 'Please complete all required onboarding steps.' });
        return;
      }
      const userId = req.authUser!.id;
      const summaryGoals = parsed.data.onboardingGoals.join(', ');
      const profileData = {
        college: parsed.data.college,
        degree: parsed.data.degree,
        graduationYear: parsed.data.graduationYear,
        dsaLevel: parsed.data.dsaLevel,
        onboardingGoals: parsed.data.onboardingGoals,
        learningGoals: summaryGoals.slice(0, 400),
        careerPath: parsed.data.careerPath,
        targetCompanies: parsed.data.targetCompanies,
        jobType: parsed.data.jobType,
        dailyStudyTime: parsed.data.dailyStudyTime,
        preferredLanguage: apiLangToDb(parsed.data.preferredLanguage),
        dailyGoal: parsed.data.dailyGoal,
        onboardingCompletedAt: new Date(),
      };
      // Single atomic nested write returning updated user + profile (avoids extra round-trips)
      const updated = await prisma.user.update({
        where: { id: userId },
        data: {
          name: parsed.data.name, // Never alter role
          profile: {
            upsert: {
              update: profileData,
              create: profileData,
            },
          },
        },
        include: {
          profile: true,
          achievements: true,
          oauthAccounts: { select: { provider: true } },
        },
      });
      const p = updated.profile;
      const providers = Array.from(
        new Set([
          ...(updated.hasPassword ? ['password'] : []),
          ...updated.oauthAccounts.map((a) => a.provider),
        ])
      );
      const session: AuthSessionUser = {
        user: {
          id: updated.id,
          email: updated.email,
          name: updated.name,
          role: dbRoleToApi(updated.role),
          createdAt: updated.createdAt.toISOString(),
          hasPassword: updated.hasPassword,
          authProviders: providers.length > 0 ? providers : ['password'],
        },
        profile: {
          userId: updated.id,
          avatarUrl: p?.avatarUrl || '/src/assets/images/avatar_engineer_ananya_1796432654687.jpg',
          college: p?.college || '',
          degree: p?.degree || '',
          graduationYear: p?.graduationYear || 2027,
          preferredLanguage: dbLangToApi(p?.preferredLanguage || 'CPP'),
          dsaLevel: p?.dsaLevel || '',
          learningGoals: p?.learningGoals || '',
          onboardingGoals: p?.onboardingGoals || [],
          careerPath: p?.careerPath || '',
          jobType: p?.jobType || '',
          dailyStudyTime: p?.dailyStudyTime || '',
          targetCompanies: p?.targetCompanies || [],
          dailyGoal: p?.dailyGoal || 2,
          currentStreak: p?.currentStreak || 0,
          longestStreak: p?.longestStreak || 0,
          lastActiveDate: p?.lastActiveDate ?? null,
          onboardingCompletedAt: p?.onboardingCompletedAt ? p.onboardingCompletedAt.toISOString() : null,
          tourCompletedAt: p?.tourCompletedAt ? p.tourCompletedAt.toISOString() : null,
          checklistDismissedAt: p?.checklistDismissedAt ? p.checklistDismissedAt.toISOString() : null,
          pinnedSubjects: p?.pinnedSubjects || [],
        },
        achievements: updated.achievements.map((a) => ({
          id: a.id,
          userId: a.userId,
          code: a.code,
          title: a.title,
          description: a.description,
          unlockedAt: a.unlockedAt.toISOString(),
        })),
        completedPlacementTopics: [],
      };
      res.json({ session });
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      console.error('POST /api/onboarding/complete failed:', err instanceof Error ? err.message : err);
      if (code === 'P1001' || code === 'P1002' || code === 'P2028') {
        res.status(503).json({ error: 'Database temporarily unavailable. Please retry saving your setup.' });
        return;
      }
      res.status(500).json({ error: 'Unable to save your preferences right now. Please try again.' });
    }
  });

  router.post('/profile/tour-complete', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.authUser!.id;
      await prisma.profile.upsert({
        where: { userId },
        update: { tourCompletedAt: new Date() },
        create: { userId, tourCompletedAt: new Date() },
      });
      res.json({ session: await buildAuthPayload(userId) });
    } catch (err) {
      console.error('POST /api/profile/tour-complete failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Unable to update tour status right now.' });
    }
  });

  router.post('/profile/checklist-dismiss', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const schema = z.object({ dismissed: z.boolean() });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Invalid checklist request.' });
        return;
      }
      const userId = req.authUser!.id;
      await prisma.profile.upsert({
        where: { userId },
        update: { checklistDismissedAt: parsed.data.dismissed ? new Date() : null },
        create: { userId, checklistDismissedAt: parsed.data.dismissed ? new Date() : null },
      });
      res.json({ session: await buildAuthPayload(userId) });
    } catch (err) {
      console.error('POST /api/profile/checklist-dismiss failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Unable to update checklist status right now.' });
    }
  });

  router.put('/profile/pins', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const schema = z.object({
        pinnedSubjects: z.array(z.string().trim().min(1).max(80)).max(8),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Invalid pinned subjects payload.' });
        return;
      }
      const userId = req.authUser!.id;
      const requested = Array.from(new Set(parsed.data.pinnedSubjects));
      let validIds: string[] = [];
      if (requested.length > 0) {
        const found = await prisma.subject.findMany({
          where: { id: { in: requested }, status: 'PUBLISHED' },
          select: { id: true },
        });
        const validSet = new Set(found.map((s) => s.id));
        validIds = requested.filter((id) => validSet.has(id));
      }
      await prisma.profile.upsert({
        where: { userId },
        update: { pinnedSubjects: validIds },
        create: { userId, pinnedSubjects: validIds },
      });
      res.json({ pinnedSubjects: validIds, session: await buildAuthPayload(userId) });
    } catch (err) {
      console.error('PUT /api/profile/pins failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Unable to update pinned subjects right now.' });
    }
  });

  // --- PUBLIC LANDING OVERVIEW (Cached 5 min, zero user data, low pooler concurrency) ---
  let publicOverviewCache: { expiresAt: number; payload: object } | null = null;
  router.get('/public/overview', async (_req, res) => {
    try {
      const nowMs = Date.now();
      if (publicOverviewCache && publicOverviewCache.expiresAt > nowMs) {
        res.json(publicOverviewCache.payload);
        return;
      }
      const dbCatToApi = (cat: string): string => {
        if (cat === 'CORE_CS') return 'Core CS';
        if (cat === 'LANGUAGES') return 'Languages';
        if (cat === 'SQL') return 'SQL';
        if (cat === 'APTITUDE') return 'Aptitude';
        if (cat === 'PLACEMENT') return 'Placement';
        return 'DSA';
      };
      // Batch max 2 concurrent Prisma queries to protect Supabase Session Pooler (pool_size: 15)
      const [subjectsRaw, publishedLessons] = await Promise.all([
        prisma.subject.findMany({
          where: { status: 'PUBLISHED' },
          select: {
            id: true,
            slug: true,
            title: true,
            category: true,
            level: true,
            estimatedHours: true,
            modules: {
              select: {
                lessons: {
                  where: { status: 'PUBLISHED', origin: 'ORIGINAL_LAUNCHPAD' },
                  select: { id: true },
                },
              },
            },
          },
          orderBy: { title: 'asc' },
        }),
        prisma.lesson.count({ where: { status: 'PUBLISHED', origin: 'ORIGINAL_LAUNCHPAD' } }),
      ]);
      const [guidesCount, practiceQuestionsCount] = await Promise.all([
        prisma.lesson.count({ where: { status: 'PUBLISHED', origin: 'OPEN_LICENSED' } }),
        prisma.question.count({ where: { status: 'PUBLISHED', NOT: { questionType: 'APTITUDE_QA' } } }),
      ]);
      const [aptitudeCount, solutionsCount] = await Promise.all([
        prisma.question.count({ where: { status: 'PUBLISHED', questionType: 'APTITUDE_QA' } }),
        prisma.solutionEntry.count({ where: { status: 'PUBLISHED' } }),
      ]);
      const [multiLangSolutionsCount, sheetsCount] = await Promise.all([
        prisma.solutionEntry.count({ where: { status: 'PUBLISHED', languageCount: { gte: 2 } } }),
        prisma.sheet.count({ where: { category: 'Official' } }),
      ]);
      const [problemsCount, sampleProblemsRaw] = await Promise.all([
        prisma.problem.count(),
        prisma.problem.findMany({
          select: { slug: true, title: true, difficulty: true, topicTags: true },
          take: 6,
          orderBy: { id: 'asc' },
        }),
      ]);

      const payload = {
        publishedSubjects: subjectsRaw.length,
        publishedLessons,
        guidesCount,
        practiceQuestionsCount,
        aptitudeCount,
        solutionsCount,
        multiLangSolutionsCount,
        problemsCount,
        sheetsCount,
        roadmapsCount: SEED_ROADMAPS.length,
        subjects: subjectsRaw.map((s) => ({
          id: s.id,
          slug: s.slug,
          title: s.title,
          category: dbCatToApi(s.category),
          level: s.level,
          estimatedHours: s.estimatedHours,
          lessonCount: s.modules.reduce((acc, m) => acc + m.lessons.length, 0),
        })),
        sampleProblems: sampleProblemsRaw.map((p) => ({
          slug: p.slug,
          title: p.title,
          difficulty: dbDiffToApi(p.difficulty),
          topicTags: p.topicTags,
        })),
      };
      publicOverviewCache = { expiresAt: nowMs + 5 * 60_000, payload };
      res.json(payload);
    } catch (err) {
      console.error('GET /api/public/overview failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Unable to load platform overview right now.' });
    }
  });

  // --- CATALOG & PROBLEMS ---
  router.get('/catalog', async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.authUser?.id;
      const dbCatalog = await dbGetCatalog(userId);
      const visibleSheets = dbCatalog.sheets.filter((s) => s.category === 'Official' || (userId && s.ownerId === userId));
      const visibleSheetIds = new Set(visibleSheets.map((s) => s.id));
      const visibleTopics = dbCatalog.topics.filter((t) => visibleSheetIds.has(t.sheetId));
      res.json({
        sheets: visibleSheets,
        topics: visibleTopics,
        problems: dbCatalog.problems,
        roadmaps: SEED_ROADMAPS,
        dailyChallenge: getDailyChallenge(dbCatalog.problems.map((p) => p.id)),
        userProgress: dbCatalog.userProgress,
        userBookmarks: dbCatalog.userBookmarks,
        userNotes: dbCatalog.userNotes,
        userRoadmapProgress: dbCatalog.userRoadmapProgress,
      });
    } catch (err) {
      console.error('GET /api/catalog failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Database temporarily unavailable. Please retry.' });
    }
  });

  router.get('/problems/:slug', async (req: AuthenticatedRequest, res) => {
    const problem = await prisma.problem.findUnique({
      where: { slug: req.params.slug },
      include: { examples: true, sheetMappings: true },
    });
    if (!problem) {
      res.status(404).json({ error: 'Problem not found.' });
      return;
    }
    res.json({
      problem: {
        ...problem,
        difficulty: dbDiffToApi(problem.difficulty),
        relatedProblemSlugs: [],
        resources: {
          id: `res-${problem.id}`,
          problemId: problem.id,
          problemUrl: '',
          isVerifiedProblemUrl: false,
          videoUrl: '',
          isVerifiedVideoUrl: false,
          editorialUrl: '',
          isVerifiedEditorialUrl: false,
          editorialMarkdown: problem.editorialMarkdown,
          timeComplexity: problem.timeComplexity,
          spaceComplexity: problem.spaceComplexity,
        },
      },
    });
  });

  // --- DASHBOARD (100% Supabase PostgreSQL, pooler-safe lean queries) ---
  router.get('/dashboard', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.authUser!.id;
      const dbCatToApi = (cat: string): string => {
        if (cat === 'CORE_CS') return 'Core CS';
        if (cat === 'LANGUAGES') return 'Languages';
        if (cat === 'SQL') return 'SQL';
        if (cat === 'APTITUDE') return 'Aptitude';
        if (cat === 'PLACEMENT') return 'Placement';
        return 'DSA';
      };

      // Keep concurrency <= 2 per batch so Supabase Session Pooler (pool_size: 15) stays healthy
      const [profile, problems] = await Promise.all([
        prisma.profile.findUnique({
          where: { userId },
          select: {
            currentStreak: true,
            longestStreak: true,
            dsaLevel: true,
            onboardingGoals: true,
            careerPath: true,
            pinnedSubjects: true,
          },
        }),
        prisma.problem.findMany({
          select: { id: true, slug: true, title: true, difficulty: true, topicTags: true },
          orderBy: { id: 'asc' },
        }),
      ]);
      const [progs, activities] = await Promise.all([
        prisma.userProblemProgress.findMany({
          where: { userId },
          select: { problemId: true, solved: true },
        }),
        prisma.userLearningActivity.findMany({
          where: { userId },
          select: { date: true, count: true, actions: true },
        }),
      ]);
      const [achievements, lessonProgs] = await Promise.all([
        prisma.userAchievement.findMany({ where: { userId } }),
        prisma.userLessonProgress.findMany({
          where: { userId, completed: true },
          select: {
            lessonId: true,
            completedAt: true,
            lesson: { select: { module: { select: { subjectId: true } } } },
          },
          orderBy: { completedAt: 'desc' },
        }),
      ]);
      const subjectsRaw = await prisma.subject.findMany({
        where: { status: 'PUBLISHED' },
        select: {
          id: true,
          slug: true,
          title: true,
          category: true,
          level: true,
          estimatedHours: true,
          modules: {
            orderBy: { orderIndex: 'asc' },
            select: {
              lessons: {
                where: { status: 'PUBLISHED', origin: 'ORIGINAL_LAUNCHPAD' },
                orderBy: { orderIndex: 'asc' },
                select: { id: true, title: true },
              },
            },
          },
        },
        orderBy: { title: 'asc' },
      });

      const solvedSet = new Set(progs.filter((p) => p.solved).map((p) => p.problemId));
      const difficultyBreakdown = {
        Easy: { solved: 0, total: 0 },
        Medium: { solved: 0, total: 0 },
        Hard: { solved: 0, total: 0 },
      };
      const topicMap = new Map<string, { solved: number; total: number }>();
      for (const prob of problems) {
        const d = dbDiffToApi(prob.difficulty);
        difficultyBreakdown[d].total += 1;
        if (solvedSet.has(prob.id)) difficultyBreakdown[d].solved += 1;
        const t = prob.topicTags[0] || 'General';
        const cur = topicMap.get(t) || { solved: 0, total: 0 };
        cur.total += 1;
        if (solvedSet.has(prob.id)) cur.solved += 1;
        topicMap.set(t, cur);
      }

      const actByDate = new Map(activities.map((a) => [a.date, a.count]));
      const now = new Date();
      const heatmap: Array<{ date: string; count: number }> = [];
      for (let i = 139; i >= 0; i--) {
        const d = new Date(now);
        d.setUTCDate(d.getUTCDate() - i);
        const ds = d.toISOString().slice(0, 10);
        heatmap.push({ date: ds, count: actByDate.get(ds) || 0 });
      }
      const last7 = heatmap.slice(-7);
      const weeklyChart = last7.map((h) => ({
        day: new Date(`${h.date}T00:00:00.000Z`).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
        date: h.date,
        solved: h.count,
      }));
      const studyDaysThisWeek = last7.filter((h) => h.count > 0).length;
      const todayStr = todayDateStr();
      const todayActionsCount = actByDate.get(todayStr) || 0;

      // Real lesson completion & Continue Learning calculation
      const completedLessonIds = new Set(lessonProgs.map((lp) => lp.lessonId));
      let totalPublishedLessons = 0;
      let completedLessonsCount = 0;
      const subjectsSummary = subjectsRaw.map((s) => {
        const lessons = s.modules.flatMap((m) => m.lessons);
        const lessonCount = lessons.length;
        const completedCount = lessons.filter((l) => completedLessonIds.has(l.id)).length;
        totalPublishedLessons += lessonCount;
        completedLessonsCount += completedCount;
        return {
          id: s.id,
          slug: s.slug,
          title: s.title,
          category: dbCatToApi(s.category),
          level: s.level,
          estimatedHours: s.estimatedHours,
          lessonCount,
          completedCount,
        };
      });

      let continueLesson: {
        subjectId: string;
        subjectTitle: string;
        lessonId: string;
        lessonTitle: string;
        completedCount: number;
        totalCount: number;
      } | null = null;
      if (lessonProgs.length > 0) {
        const latestSubjectId = lessonProgs[0].lesson.module.subjectId;
        const subj = subjectsRaw.find((s) => s.id === latestSubjectId);
        if (subj) {
          const allLessons = subj.modules.flatMap((m) => m.lessons);
          const nextUnfinished = allLessons.find((l) => !completedLessonIds.has(l.id)) || allLessons[0];
          if (nextUnfinished) {
            continueLesson = {
              subjectId: subj.id,
              subjectTitle: subj.title,
              lessonId: nextUnfinished.id,
              lessonTitle: nextUnfinished.title,
              completedCount: allLessons.filter((l) => completedLessonIds.has(l.id)).length,
              totalCount: allLessons.length,
            };
          }
        }
      }

      // Deterministic recommended problem based on DSA level & unsolved status
      const dsaLevel = profile?.dsaLevel || '';
      const isBeginner = dsaLevel === 'complete_beginner' || dsaLevel === 'beginner';
      const preferredDiff = isBeginner ? 'Easy' : dsaLevel === 'advanced' ? 'Hard' : 'Medium';
      const unsolved = problems.filter((p) => !solvedSet.has(p.id));
      const matchedRec =
        unsolved.find((p) => dbDiffToApi(p.difficulty) === preferredDiff) ||
        unsolved[0] ||
        problems[0] ||
        null;
      const recommendedProblem = matchedRec
        ? {
            id: matchedRec.id,
            slug: matchedRec.slug,
            title: matchedRec.title,
            difficulty: dbDiffToApi(matchedRec.difficulty),
            topicTags: matchedRec.topicTags,
            reason:
              unsolved.length === 0
                ? 'All current problems solved — revisit for mastery'
                : isBeginner
                ? 'Matched to your Beginner pace'
                : dsaLevel === 'advanced'
                ? 'Selected to stretch your algorithmic depth'
                : 'Next unsolved problem for steady progression',
          }
        : null;

      // Sort recent activity newest-first
      const recentActivity = activities
        .flatMap((a) =>
          Array.isArray(a.actions)
            ? (a.actions as Array<{ type: string; label: string; timestamp: string }>)
            : []
        )
        .filter((item) => item && typeof item.timestamp === 'string')
        .sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1))
        .slice(0, 8);

      const dc = getDailyChallenge(problems.map((p) => p.id));
      const dcProb = problems.find((p) => p.id === dc.problemId) || problems[0] || null;
      res.json({
        totalProblems: problems.length,
        solvedCount: solvedSet.size,
        completionPercentage: problems.length > 0 ? Math.round((solvedSet.size / problems.length) * 100) : 0,
        difficultyBreakdown,
        currentStreak: profile?.currentStreak || 0,
        longestStreak: profile?.longestStreak || 0,
        heatmap,
        weeklyChart,
        topicCompletion: Array.from(topicMap.entries())
          .map(([topic, c]) => ({ topic, solved: c.solved, total: c.total, percentage: c.total ? Math.round((c.solved / c.total) * 100) : 0 }))
          .slice(0, 8),
        recentActivity,
        continueRoadmap: null,
        recentProblems: [],
        dailyChallengeProblem: dcProb ? { ...dcProb, difficulty: dbDiffToApi(dcProb.difficulty) } : null,
        achievements: achievements.map((a) => ({ ...a, unlockedAt: a.unlockedAt.toISOString() })),
        completedLessonsCount,
        totalPublishedLessons,
        studyDaysThisWeek,
        todayActionsCount,
        pinnedSubjects: profile?.pinnedSubjects || [],
        subjectsSummary,
        continueLesson,
        recommendedProblem,
      });
    } catch (err) {
      console.error('GET /api/dashboard failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Unable to load dashboard analytics right now. Please retry.' });
    }
  });

  // --- STUDENT PROGRESS, BOOKMARKS & NOTES (100% Supabase PostgreSQL) ---
  router.post('/progress/problem', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      problemId: z.string().min(1),
      solved: z.boolean().optional(),
      incrementAttempt: z.boolean().optional(),
      language: z.enum(['javascript', 'python', 'cpp', 'java']).optional(),
      code: z.string().max(30000).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid progress payload.' });
      return;
    }
    const userId = req.authUser!.id;
    const problem = await prisma.problem.findUnique({ where: { id: parsed.data.problemId } });
    if (!problem) {
      res.status(404).json({ error: 'Problem not found.' });
      return;
    }
    const existing = await prisma.userProblemProgress.findUnique({
      where: { userId_problemId: { userId, problemId: problem.id } },
    });
    const nextSolved = parsed.data.solved !== undefined ? parsed.data.solved : existing?.solved || false;
    const nextAttempts = (existing?.attempts || 0) + (parsed.data.incrementAttempt ? 1 : 0);
    const updated = await prisma.userProblemProgress.upsert({
      where: { userId_problemId: { userId, problemId: problem.id } },
      update: {
        solved: nextSolved,
        attempts: nextAttempts,
        ...(parsed.data.language ? { lastLanguage: apiLangToDb(parsed.data.language) } : {}),
        ...(parsed.data.code !== undefined ? { lastCode: parsed.data.code } : {}),
        solvedAt: nextSolved ? existing?.solvedAt || new Date() : null,
      },
      create: {
        userId,
        problemId: problem.id,
        solved: nextSolved,
        attempts: nextAttempts,
        lastLanguage: apiLangToDb(parsed.data.language),
        lastCode: parsed.data.code ?? null,
        solvedAt: nextSolved ? new Date() : null,
      },
    });
    if (nextSolved && !existing?.solved) {
      await updateDbStreak(userId);
      await recordDbActivity(userId, 'solved', `Solved ${problem.title}`);
    }
    res.json({
      progress: {
        userId: updated.userId,
        problemId: updated.problemId,
        solved: updated.solved,
        attempts: updated.attempts,
        lastLanguage: dbLangToApi(updated.lastLanguage),
        lastCode: updated.lastCode ?? undefined,
        solvedAt: updated.solvedAt?.toISOString() ?? null,
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  });

  router.post('/bookmarks/toggle', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({ problemId: z.string().min(1) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid bookmark payload.' });
      return;
    }
    const userId = req.authUser!.id;
    const existing = await prisma.userBookmark.findUnique({
      where: { userId_problemId: { userId, problemId: parsed.data.problemId } },
    });
    let bookmarked = false;
    if (existing) {
      await prisma.userBookmark.delete({ where: { userId_problemId: { userId, problemId: parsed.data.problemId } } });
    } else {
      await prisma.userBookmark.create({ data: { userId, problemId: parsed.data.problemId } });
      bookmarked = true;
    }
    const all = await prisma.userBookmark.findMany({ where: { userId } });
    res.json({ bookmarked, bookmarks: all.map((b) => b.problemId) });
  });

  router.put('/notes/:problemId', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({ content: z.string().max(15000) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid note payload.' });
      return;
    }
    const userId = req.authUser!.id;
    const note = await prisma.problemNote.upsert({
      where: { userId_problemId: { userId, problemId: req.params.problemId } },
      update: { content: parsed.data.content },
      create: { userId, problemId: req.params.problemId, content: parsed.data.content },
    });
    res.json({ note: { ...note, updatedAt: note.updatedAt.toISOString() } });
  });

  router.delete('/notes/:problemId', requireAuth, async (req: AuthenticatedRequest, res) => {
    await prisma.problemNote.deleteMany({
      where: { userId: req.authUser!.id, problemId: req.params.problemId },
    });
    res.json({ ok: true });
  });

  // --- CODE EXECUTION PROXY (Authenticated + Rate-Limited) ---
  const executeSchema = z.object({
    language: z.enum(['javascript', 'python', 'cpp', 'java']),
    sourceCode: z.string().min(1).max(30000),
    stdin: z.string().max(10000).optional(),
  });

  router.post('/execute', requireAuth, executeLimiter, async (req, res) => {
    const parsed = executeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid code execution payload.' });
      return;
    }
    const langMap: Record<ProgrammingLanguage, number> = { javascript: 63, python: 71, cpp: 54, java: 62 };
    const baseUrl = (process.env.JUDGE0_API_URL || 'https://ce.judge0.com').replace(/\/+$/, '');
    const apiKey = (process.env.JUDGE0_API_KEY || '').trim();
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (apiKey) {
      headers['X-RapidAPI-Key'] = apiKey;
      headers['X-Auth-Token'] = apiKey;
    }
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 14000);
    try {
      const response = await fetch(`${baseUrl}/submissions?base64_encoded=false&wait=true`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          language_id: langMap[parsed.data.language],
          source_code: parsed.data.sourceCode,
          stdin: parsed.data.stdin || '',
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!response.ok) {
        res.status(502).json({ error: `Judge0 sandbox returned HTTP ${response.status}.` });
        return;
      }
      const data = (await response.json()) as Record<string, unknown>;
      res.json({
        stdout: data.stdout || '',
        stderr: data.stderr || '',
        compileOutput: data.compile_output || '',
        statusDescription: (data.status as { description?: string } | undefined)?.description || 'Completed',
        time: data.time ?? null,
        memory: data.memory ?? null,
      });
    } catch {
      clearTimeout(timeoutId);
      res.status(503).json({ error: 'Unable to reach Judge0 sandbox service.' });
    }
  });

  // --- CURRICULUM & LIBRARY (100% Supabase PostgreSQL) ---
  router.get('/curriculum', attachOptionalAuth, async (req: AuthenticatedRequest, res) => {
    const data = await dbGetCurriculum(req.authUser?.id, false);
    res.json({ subjects: data.subjects, completedLessons: data.completedLessons, quizAttempts: [] });
  });

  router.post('/curriculum/lesson-progress', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      subjectId: z.string().min(1),
      lessonId: z.string().min(1),
      completed: z.boolean(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid lesson progress payload.' });
      return;
    }
    const userId = req.authUser!.id;
    await prisma.userLessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId: parsed.data.lessonId } },
      update: { completed: parsed.data.completed, completedAt: parsed.data.completed ? new Date() : null },
      create: { userId, lessonId: parsed.data.lessonId, completed: parsed.data.completed, completedAt: parsed.data.completed ? new Date() : null },
    });
    if (parsed.data.completed) {
      const lesson = await prisma.lesson.findUnique({
        where: { id: parsed.data.lessonId },
        select: { title: true },
      });
      await recordDbActivity(
        userId,
        'lesson',
        `Completed lesson: ${lesson?.title || parsed.data.lessonId}`
      );
    }
    const completedLessons = (await prisma.userLessonProgress.findMany({ where: { userId, completed: true } })).map((l) => l.lessonId);
    res.json({ ok: true, completedLessons });
  });

  router.post('/curriculum/quiz-attempt', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      subjectId: z.string().min(1),
      quizId: z.string().min(1),
      selectedIndex: z.number().int().min(0).max(10),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid quiz attempt payload.' });
      return;
    }
    const result = await dbCheckQuestion(parsed.data.quizId, parsed.data.selectedIndex);
    if (!result) {
      res.status(404).json({ error: 'Quiz question not found.' });
      return;
    }
    const attempt = await prisma.userQuizAttempt.create({
      data: {
        id: `qa-${crypto.randomUUID()}`,
        userId: req.authUser!.id,
        questionId: parsed.data.quizId,
        selectedIndex: parsed.data.selectedIndex,
        correct: result.correct,
      },
    });
    res.json({ ok: true, ...result, attempt: { ...attempt, attemptedAt: attempt.attemptedAt.toISOString() } });
  });

  // --- ROADMAP MODULE PROGRESS (100% Supabase PostgreSQL) ---
  router.post('/progress/roadmap', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      roadmapId: z.string().trim().min(1).max(80),
      moduleId: z.string().trim().min(1).max(80),
      completed: z.boolean(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid roadmap progress payload.' });
      return;
    }
    const rm = SEED_ROADMAPS.find((r) => r.id === parsed.data.roadmapId);
    const mod = rm?.modules.find((m) => m.id === parsed.data.moduleId);
    if (!rm || !mod) {
      res.status(404).json({ error: 'Roadmap or module not found.' });
      return;
    }
    const userId = req.authUser!.id;
    await prisma.userRoadmapModuleProgress.upsert({
      where: {
        userId_roadmapId_moduleId: {
          userId,
          roadmapId: rm.id,
          moduleId: mod.id,
        },
      },
      update: {
        completed: parsed.data.completed,
        completedAt: parsed.data.completed ? new Date() : null,
      },
      create: {
        userId,
        roadmapId: rm.id,
        moduleId: mod.id,
        completed: parsed.data.completed,
        completedAt: parsed.data.completed ? new Date() : null,
      },
    });
    if (parsed.data.completed) {
      await updateDbStreak(userId);
      await recordDbActivity(userId, 'roadmap', `Completed module: ${mod.title}`);
    }
    const rows = await prisma.userRoadmapModuleProgress.findMany({
      where: { userId, roadmapId: rm.id, completed: true },
      select: { moduleId: true },
    });
    res.json({
      completedModuleIds: rows.map((r) => r.moduleId),
      session: await buildAuthPayload(userId),
    });
  });

  // --- CUSTOM DSA SHEETS (Ownership-enforced Supabase PostgreSQL CRUD) ---
  router.get('/sheets/custom', requireAuth, async (req: AuthenticatedRequest, res) => {
    const userId = req.authUser!.id;
    const sheets = await prisma.sheet.findMany({
      where: { ownerId: userId, category: 'Custom' },
      include: {
        topics: { orderBy: { orderIndex: 'asc' } },
        mappings: { select: { problemId: true, topicId: true, orderIndex: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ sheets });
  });

  router.get('/sheets/custom/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    const userId = req.authUser!.id;
    const sheet = await prisma.sheet.findUnique({
      where: { id: req.params.id },
      include: {
        topics: { orderBy: { orderIndex: 'asc' } },
        mappings: {
          orderBy: { orderIndex: 'asc' },
          include: { problem: { select: { id: true, slug: true, title: true, difficulty: true, topicTags: true } } },
        },
      },
    });
    if (!sheet || sheet.category !== 'Custom') {
      res.status(404).json({ error: 'Custom sheet not found.' });
      return;
    }
    if (sheet.ownerId !== userId) {
      res.status(403).json({ error: 'You do not have permission to view this sheet.' });
      return;
    }
    res.json({ sheet });
  });

  router.post('/sheets/custom', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      title: z.string().trim().min(2).max(100),
      description: z.string().trim().max(400).optional().default(''),
      problemIds: z.array(z.string().trim().min(1)).max(100).optional().default([]),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid custom sheet payload.' });
      return;
    }
    const userId = req.authUser!.id;
    const uniqueProblemIds = Array.from(new Set(parsed.data.problemIds));
    const validProblems =
      uniqueProblemIds.length > 0
        ? await prisma.problem.findMany({
            where: { id: { in: uniqueProblemIds } },
            select: { id: true },
          })
        : [];
    const validIds = validProblems.map((p) => p.id);
    const sheetId = `sheet-custom-${crypto.randomUUID().slice(0, 8)}`;
    const topicId = `topic-${sheetId}-1`;
    const slugBase = parsed.data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'custom-sheet';
    const slug = `${slugBase}-${sheetId.slice(-6)}`;

    const created = await prisma.$transaction(async (tx) => {
      const sheet = await tx.sheet.create({
        data: {
          id: sheetId,
          slug,
          title: parsed.data.title,
          description: parsed.data.description || 'Personal curated DSA problem list.',
          category: 'Custom',
          ownerId: userId, // Never trust client-supplied ownerId
          estimatedHours: Math.max(2, validIds.length * 1),
          featured: false,
        },
      });
      await tx.sheetTopic.create({
        data: {
          id: topicId,
          sheetId: sheet.id,
          title: 'Selected Problems',
          orderIndex: 1,
          description: 'Problems curated in this personal sheet.',
        },
      });
      if (validIds.length > 0) {
        await tx.problemTopic.createMany({
          data: validIds.map((problemId, index) => ({
            problemId,
            sheetId: sheet.id,
            topicId,
            orderIndex: index + 1,
          })),
          skipDuplicates: true,
        });
      }
      return sheet;
    });

    res.status(201).json({
      sheet: {
        ...created,
        category: 'Custom' as const,
        createdAt: created.createdAt.toISOString(),
      },
    });
  });

  router.patch('/sheets/custom/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      title: z.string().trim().min(2).max(100).optional(),
      description: z.string().trim().max(400).optional(),
      addProblemId: z.string().trim().min(1).optional(),
      removeProblemId: z.string().trim().min(1).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid sheet update payload.' });
      return;
    }
    const userId = req.authUser!.id;
    const sheet = await prisma.sheet.findUnique({
      where: { id: req.params.id },
      include: { topics: { orderBy: { orderIndex: 'asc' } } },
    });
    if (!sheet || sheet.category !== 'Custom') {
      res.status(404).json({ error: 'Custom sheet not found.' });
      return;
    }
    if (sheet.ownerId !== userId) {
      res.status(403).json({ error: 'You do not have permission to edit this sheet.' });
      return;
    }

    await prisma.$transaction(async (tx) => {
      if (parsed.data.title !== undefined || parsed.data.description !== undefined) {
        await tx.sheet.update({
          where: { id: sheet.id },
          data: {
            ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
            ...(parsed.data.description !== undefined ? { description: parsed.data.description } : {}),
          },
        });
      }
      if (parsed.data.addProblemId) {
        const problem = await tx.problem.findUnique({
          where: { id: parsed.data.addProblemId },
          select: { id: true },
        });
        if (!problem) {
          throw Object.assign(new Error('Problem not found.'), { statusCode: 404 });
        }
        let defaultTopicId = sheet.topics[0]?.id;
        if (!defaultTopicId) {
          const createdTopic = await tx.sheetTopic.create({
            data: {
              id: `topic-${sheet.id}-1`,
              sheetId: sheet.id,
              title: 'Selected Problems',
              orderIndex: 1,
            },
          });
          defaultTopicId = createdTopic.id;
        }
        const existingCount = await tx.problemTopic.count({ where: { sheetId: sheet.id } });
        await tx.problemTopic.upsert({
          where: {
            problemId_sheetId_topicId: {
              problemId: problem.id,
              sheetId: sheet.id,
              topicId: defaultTopicId,
            },
          },
          update: {},
          create: {
            problemId: problem.id,
            sheetId: sheet.id,
            topicId: defaultTopicId,
            orderIndex: existingCount + 1,
          },
        });
      }
      if (parsed.data.removeProblemId) {
        await tx.problemTopic.deleteMany({
          where: { sheetId: sheet.id, problemId: parsed.data.removeProblemId },
        });
      }
    }).catch((err: unknown) => {
      const statusCode = (err as { statusCode?: number })?.statusCode;
      if (statusCode === 404) {
        res.status(404).json({ error: 'Problem not found.' });
        return null;
      }
      throw err;
    });

    if (res.headersSent) return;
    const updated = await prisma.sheet.findUnique({ where: { id: sheet.id } });
    res.json({
      sheet: updated
        ? { ...updated, category: 'Custom' as const, createdAt: updated.createdAt.toISOString() }
        : null,
    });
  });

  router.delete('/sheets/custom/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    const userId = req.authUser!.id;
    const sheet = await prisma.sheet.findUnique({ where: { id: req.params.id } });
    if (!sheet || sheet.category !== 'Custom') {
      res.status(404).json({ error: 'Custom sheet not found.' });
      return;
    }
    if (sheet.ownerId !== userId) {
      res.status(403).json({ error: 'You do not have permission to delete this sheet.' });
      return;
    }
    await prisma.sheet.delete({ where: { id: sheet.id } });
    res.json({ ok: true });
  });

  // --- PERSONAL PLANNER (Deterministic, Ownership-enforced Supabase Persistence) ---
  const plannerTaskSchema = z.object({
    id: z.string().trim().min(1).max(80),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    area: z.enum(['DSA', 'Programming', 'Core CS', 'SQL', 'Aptitude', 'Placement']),
    title: z.string().trim().min(1).max(140),
    minutes: z.number().int().min(10).max(240),
    targetView: z.enum(['paths', 'learn', 'sheets', 'roadmaps', 'practice', 'sql', 'placement', 'assessments']),
    status: z.enum(['pending', 'in_progress', 'completed', 'skipped']),
    completedAt: z.string().nullable().optional(),
  });

  router.get('/planner', requireAuth, async (req: AuthenticatedRequest, res) => {
    const userId = req.authUser!.id;
    const planner = await prisma.studyPlanner.findUnique({ where: { userId } });
    if (!planner) {
      res.json({ planner: null });
      return;
    }
    res.json({
      planner: {
        userId: planner.userId,
        weeklyAreas: planner.weeklyAreas,
        restDays: planner.restDays,
        sprintGoal: planner.sprintGoal,
        sprintStart: planner.sprintStart,
        tasks: Array.isArray(planner.tasks) ? planner.tasks : [],
        updatedAt: planner.updatedAt.toISOString(),
      },
    });
  });

  router.put('/planner', requireAuth, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      weeklyAreas: z
        .array(z.enum(['DSA', 'Programming', 'Core CS', 'SQL', 'Aptitude', 'Placement']))
        .min(1)
        .max(6),
      restDays: z.array(z.enum(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])).max(5),
      sprintGoal: z.string().trim().max(160).optional().default(''),
      sprintStart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().default(''),
      tasks: z.array(plannerTaskSchema).max(100),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid planner payload.' });
      return;
    }
    const userId = req.authUser!.id;
    // Deduplicate tasks by ID to guarantee idempotent persistence
    const seen = new Set<string>();
    const dedupedTasks = parsed.data.tasks.filter((t) => {
      if (seen.has(t.id)) return false;
      seen.add(t.id);
      return true;
    });

    const saved = await prisma.studyPlanner.upsert({
      where: { userId },
      update: {
        weeklyAreas: parsed.data.weeklyAreas,
        restDays: parsed.data.restDays,
        sprintGoal: parsed.data.sprintGoal,
        sprintStart: parsed.data.sprintStart,
        tasks: dedupedTasks as unknown as object,
      },
      create: {
        userId,
        weeklyAreas: parsed.data.weeklyAreas,
        restDays: parsed.data.restDays,
        sprintGoal: parsed.data.sprintGoal,
        sprintStart: parsed.data.sprintStart,
        tasks: dedupedTasks as unknown as object,
      },
    });
    res.json({
      planner: {
        userId: saved.userId,
        weeklyAreas: saved.weeklyAreas,
        restDays: saved.restDays,
        sprintGoal: saved.sprintGoal,
        sprintStart: saved.sprintStart,
        tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
        updatedAt: saved.updatedAt.toISOString(),
      },
    });
  });

  // --- ACHIEVEMENTS & SAVED RESOURCES ---
  router.get('/achievements', requireAuth, async (req: AuthenticatedRequest, res) => {
    const result = await evaluateUserAchievements(req.authUser!.id);
    res.json(result);
  });

  router.get('/profile/saved', requireAuth, async (req: AuthenticatedRequest, res) => {
    const userId = req.authUser!.id;
    const [bookmarks, notes] = await Promise.all([
      prisma.userBookmark.findMany({
        where: { userId },
        include: {
          problem: {
            select: { id: true, slug: true, title: true, difficulty: true, topicTags: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.problemNote.findMany({
        where: { userId },
        include: {
          problem: {
            select: { id: true, slug: true, title: true, difficulty: true },
          },
        },
        orderBy: { updatedAt: 'desc' },
      }),
    ]);

    res.json({
      bookmarks: bookmarks.map((b) => ({
        problemId: b.problemId,
        slug: b.problem.slug,
        title: b.problem.title,
        difficulty: dbDiffToApi(b.problem.difficulty),
        topicTags: b.problem.topicTags,
        createdAt: b.createdAt.toISOString(),
      })),
      notes: notes
        .filter((n) => n.content.trim().length > 0)
        .map((n) => ({
          problemId: n.problemId,
          slug: n.problem.slug,
          title: n.problem.title,
          difficulty: dbDiffToApi(n.problem.difficulty),
          content: n.content,
          updatedAt: n.updatedAt.toISOString(),
        })),
    });
  });

  // --- ADMIN ANALYTICS, USERS & CONTENT STUDIO (100% Supabase PostgreSQL) ---
  router.get('/admin/analytics', requireAuth, requireAdmin, async (_req, res) => {
    const [totalUsers, students] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: 'STUDENT' } }),
    ]);
    const [teachers, admins] = await Promise.all([
      prisma.user.count({ where: { role: 'TEACHER' } }),
      prisma.user.count({ where: { role: 'ADMIN' } }),
    ]);
    const [publishedSubjects, publishedLessons] = await Promise.all([
      prisma.subject.count({ where: { status: 'PUBLISHED' } }),
      prisma.lesson.count({ where: { status: 'PUBLISHED' } }),
    ]);
    const [inReviewLessons, questions] = await Promise.all([
      prisma.lesson.count({ where: { status: 'IN_REVIEW' } }),
      prisma.question.count({ where: { status: 'PUBLISHED' } }),
    ]);
    const [assessments, totalProblems] = await Promise.all([
      prisma.testTemplate.count(),
      prisma.problem.count(),
    ]);
    const [totalSheets, totalSolves] = await Promise.all([
      prisma.sheet.count(),
      prisma.userProblemProgress.count({ where: { solved: true } }),
    ]);
    const [blogsPublished, blogsInReview] = await Promise.all([
      prisma.blogPost.count({ where: { status: 'PUBLISHED' } }),
      prisma.blogPost.count({ where: { status: 'IN_REVIEW' } }),
    ]);

    res.json({
      totalUsers,
      students,
      teachers,
      admins,
      publishedSubjects,
      publishedLessons,
      inReviewLessons,
      questions,
      assessments,
      totalProblems,
      totalSheets,
      totalRoadmaps: SEED_ROADMAPS.length,
      totalSolves,
      blogsPublished,
      blogsInReview,
    });
  });

  router.get('/admin/curriculum', requireAuth, requireAdmin, async (_req, res) => {
    const data = await dbGetCurriculum(undefined, true);
    res.json({ subjects: data.subjects });
  });

  router.post('/admin/curriculum/subjects', requireAuth, requireAdmin, async (req, res) => {
    const schema = z.object({
      title: z.string().min(2).max(120),
      category: z.enum(['DSA', 'Languages', 'Core CS', 'SQL', 'Aptitude', 'Placement']),
      description: z.string().min(5).max(600),
      level: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Beginner'),
      estimatedHours: z.number().int().min(1).max(400).default(10),
      status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid subject payload.' });
      return;
    }
    const id = `subj-${crypto.randomUUID().slice(0, 8)}`;
    const slug = `${parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${id.slice(-4)}`;
    const subject = await prisma.subject.create({
      data: {
        id,
        slug,
        title: parsed.data.title,
        category: apiCatToDb(parsed.data.category),
        description: parsed.data.description,
        level: parsed.data.level,
        estimatedHours: parsed.data.estimatedHours,
        status: parsed.data.status,
        modules: {
          create: { id: `mod-${crypto.randomUUID().slice(0, 8)}`, title: 'Core Module', orderIndex: 1, description: `Foundational lessons for ${parsed.data.title}.` },
        },
      },
      include: { modules: true },
    });
    res.status(201).json({ subject });
  });

  router.patch('/admin/curriculum/subjects/:id/status', requireAuth, requireAdmin, async (req, res) => {
    const schema = z.object({ status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }
    const subject = await prisma.subject.update({
      where: { id: req.params.id },
      data: { status: parsed.data.status, version: { increment: 1 } },
    });
    res.json({ subject });
  });

  router.post('/admin/curriculum/lessons', requireAuth, requireAdmin, async (req, res) => {
    const schema = z.object({
      subjectId: z.string().min(1),
      moduleId: z.string().optional(),
      title: z.string().min(2).max(160),
      summary: z.string().min(2).max(300),
      content: z.string().min(10).max(10000),
      estimatedMinutes: z.number().int().min(1).max(240).default(15),
      status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid lesson payload.' });
      return;
    }
    const mod =
      (parsed.data.moduleId ? await prisma.module.findUnique({ where: { id: parsed.data.moduleId } }) : null) ||
      (await prisma.module.findFirst({ where: { subjectId: parsed.data.subjectId }, orderBy: { orderIndex: 'asc' } }));
    if (!mod) {
      res.status(404).json({ error: 'Target module not found.' });
      return;
    }
    const count = await prisma.lesson.count({ where: { moduleId: mod.id } });
    const lesson = await prisma.lesson.create({
      data: {
        id: `les-${crypto.randomUUID().slice(0, 8)}`,
        moduleId: mod.id,
        sourceId: 'src-launchpad',
        title: parsed.data.title,
        orderIndex: count + 1,
        estimatedMinutes: parsed.data.estimatedMinutes,
        summary: parsed.data.summary,
        content: parsed.data.content,
        keyTakeaways: [],
        origin: 'ORIGINAL_LAUNCHPAD',
        status: parsed.data.status,
      },
    });
    res.status(201).json({ lesson });
  });

  router.patch('/admin/curriculum/lessons/:id/status', requireAuth, requireAdmin, async (req, res) => {
    const schema = z.object({ status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }
    const lesson = await prisma.lesson.update({
      where: { id: req.params.id },
      data: { status: parsed.data.status, version: { increment: 1 } },
    });
    res.json({ lesson });
  });

  // --- LIBRARY READ APIS (100% Supabase PostgreSQL) ---
  router.get('/library/aptitude', async (req, res) => {
    res.json(
      await dbGetAptitude({
        q: String(req.query.q || ''),
        category: String(req.query.category || 'All'),
        difficulty: String(req.query.difficulty || 'All'),
        page: Number(req.query.page) || 1,
        limit: Number(req.query.limit) || 10,
      })
    );
  });

  router.get('/library/guides', async (req, res) => {
    res.json(
      await dbGetGuides({
        q: String(req.query.q || ''),
        subjectId: String(req.query.subjectId || 'All'),
        page: Number(req.query.page) || 1,
        limit: Number(req.query.limit) || 60,
      })
    );
  });

  router.get('/library/topics', async (req, res) => {
    res.json(await dbGetTopics(String(req.query.subjectId || 'All')));
  });

  router.get('/library/questions', async (req, res) => {
    res.json(
      await dbGetQuestions({
        subjectId: String(req.query.subjectId || 'All'),
        difficulty: String(req.query.difficulty || 'All'),
        q: String(req.query.q || ''),
      })
    );
  });

  router.post('/library/questions/check', async (req, res) => {
    const schema = z.object({ contentId: z.string().min(1), selectedIndex: z.number().int().min(0).max(10) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid answer payload.' });
      return;
    }
    const result = await dbCheckQuestion(parsed.data.contentId, parsed.data.selectedIndex);
    if (!result) {
      res.status(404).json({ error: 'Question not found.' });
      return;
    }
    res.json(result);
  });

  router.get('/library/report', (_req, res) => {
    const p = path.resolve(process.cwd(), 'data', 'import-reports', 'phase3-final-cutover-report.json');
    if (!fs.existsSync(p)) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }
    res.json(JSON.parse(fs.readFileSync(p, 'utf-8')));
  });

  // --- AUTHORIZED SOLUTION LIBRARY (100% Supabase PostgreSQL via Prisma — zero local JSON dependency) ---
  let solMetaCache: { topics: string[]; repos: string[]; allTotal: number; multiLanguageTotal: number; ts: number } | null = null;

  router.get('/library/solutions', async (req, res) => {
    try {
      const q = String(req.query.q || '').trim();
      const topic = String(req.query.topic || 'All');
      const lang = String(req.query.language || 'All').toLowerCase();
      const repo = String(req.query.repo || 'All');
      const multiOnly = String(req.query.multiOnly || 'false') === 'true';
      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(60, Math.max(1, Number(req.query.limit) || 25));

      const where: Record<string, unknown> = { status: 'PUBLISHED' };
      if (topic !== 'All') where.topic = topic;
      if (lang !== 'all') where.languages = { has: lang };
      if (multiOnly) where.languageCount = { gte: 2 };
      if (repo !== 'All') where.sources = { some: { repo } };
      if (q) {
        where.OR = [
          { title: { contains: q, mode: 'insensitive' } },
          { topic: { contains: q, mode: 'insensitive' } },
        ];
      }

      const now = Date.now();
      if (!solMetaCache || now - solMetaCache.ts > 300_000) {
        const [allTotal, multiLanguageTotal, topicGroups, repoGroups] = await Promise.all([
          prisma.solutionEntry.count({ where: { status: 'PUBLISHED' } }),
          prisma.solutionEntry.count({ where: { status: 'PUBLISHED', languageCount: { gte: 2 } } }),
          prisma.solutionEntry.groupBy({ by: ['topic'], where: { status: 'PUBLISHED' } }),
          prisma.solutionSource.groupBy({ by: ['repo'] }),
        ]);
        solMetaCache = {
          allTotal,
          multiLanguageTotal,
          topics: topicGroups.map((t) => t.topic).sort(),
          repos: repoGroups.map((r) => r.repo).sort(),
          ts: now,
        };
      }

      const total = await prisma.solutionEntry.count({ where });
      const totalPages = Math.max(1, Math.ceil(total / limit));
      const safePage = Math.min(page, totalPages);

      const items = await prisma.solutionEntry.findMany({
        where,
        orderBy: [{ sourceCount: 'desc' }, { title: 'asc' }],
        skip: (safePage - 1) * limit,
        take: limit,
        select: {
          canonicalKey: true,
          title: true,
          topic: true,
          languages: true,
          sourceCount: true,
          primaryRepo: true,
        },
      });

      res.json({
        available: solMetaCache.allTotal > 0,
        allTotal: solMetaCache.allTotal,
        multiLanguageTotal: solMetaCache.multiLanguageTotal,
        total,
        page: safePage,
        totalPages,
        topics: solMetaCache.topics,
        repos: solMetaCache.repos,
        items,
      });
    } catch (err) {
      console.error('GET /api/library/solutions failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Solution Library is temporarily unavailable.' });
    }
  });

  router.get('/library/solutions/:key', async (req, res) => {
    try {
      const entry = await prisma.solutionEntry.findUnique({
        where: { canonicalKey: req.params.key },
        include: {
          variants: { select: { language: true, code: true } },
          sources: {
            select: { repo: true, owner: true, filePath: true, commitSha: true, language: true },
          },
        },
      });
      if (!entry) {
        res.status(404).json({ error: 'Solution entry not found.' });
        return;
      }
      const solutions: Record<string, string> = {};
      for (const v of entry.variants) solutions[v.language] = v.code;
      res.json({
        canonicalKey: entry.canonicalKey,
        title: entry.title,
        topic: entry.topic,
        solutions,
        sources: entry.sources,
        permissionStatus: entry.permissionStatus,
      });
    } catch (err) {
      console.error('GET /api/library/solutions/:key failed:', err instanceof Error ? err.message : err);
      res.status(503).json({ error: 'Unable to load solution details right now.' });
    }
  });

  return router;
}
