import crypto from 'crypto';
import express, { type Router, type Request, type Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import { prisma } from './db.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import { createRateLimiter, createSession, hashSecret } from './auth.ts';

const OAUTH_TX_COOKIE = 'launchpad_oauth_tx';
const OAUTH_TX_TTL_SEC = 600; // 10 minutes
const OAUTH_EXCHANGE_TTL_MS = 60_000; // 60 seconds, single-use
const IS_PROD = process.env.NODE_ENV === 'production';

// Single-use short-lived exchange codes for cross-site browsers (e.g. Safari ITP / blocked 3P cookies)
// Keyed by SHA-256 hash of the opaque code; never stores or logs raw codes in URL logs.
const pendingExchanges = new Map<string, { rawToken: string; userId: string; expiresAt: number }>();

function hashExchangeCode(code: string): string {
  return crypto.createHash('sha256').update(code).digest('hex');
}

function storeExchangeCode(rawToken: string, userId: string): string {
  const now = Date.now();
  for (const [k, v] of pendingExchanges.entries()) {
    if (v.expiresAt <= now) pendingExchanges.delete(k);
  }
  const code = base64Url(crypto.randomBytes(24));
  pendingExchanges.set(hashExchangeCode(code), {
    rawToken,
    userId,
    expiresAt: now + OAUTH_EXCHANGE_TTL_MS,
  });
  return code;
}

function consumeExchangeCode(code: string): { rawToken: string; userId: string } | null {
  const key = hashExchangeCode(code);
  const entry = pendingExchanges.get(key);
  pendingExchanges.delete(key); // strictly single-use
  if (!entry || entry.expiresAt <= Date.now()) return null;
  return { rawToken: entry.rawToken, userId: entry.userId };
}

function logOAuth(step: string, meta: Record<string, string | number | boolean | undefined> = {}): void {
  console.info('[oauth:google]', JSON.stringify({ step, ...meta }));
}

function getGoogleConfig() {
  const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
  const redirectUri = (process.env.GOOGLE_REDIRECT_URI || '').trim();
  const appOrigin = (process.env.APP_URL || (IS_PROD ? process.env.CORS_ORIGIN?.split(',')[0] : '') || '')
    .trim()
    .replace(/\/+$/, '');
  return {
    configured: Boolean(clientId && clientSecret && redirectUri),
    clientId,
    clientSecret,
    redirectUri,
    appOrigin,
  };
}

function redirectWithError(res: Response, appOrigin: string, code: string): void {
  const base = appOrigin || '';
  res.redirect(302, `${base}/?auth_error=${encodeURIComponent(code)}`);
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function base64Url(buf: Buffer): string {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

function setTxCookie(res: Response, payload: { state: string; nonce: string; verifier: string }): void {
  const raw = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const flags = IS_PROD ? 'HttpOnly; Secure; SameSite=Lax' : 'HttpOnly; SameSite=Lax';
  res.append('Set-Cookie', `${OAUTH_TX_COOKIE}=${raw}; Path=/api/auth/google; Max-Age=${OAUTH_TX_TTL_SEC}; ${flags}`);
}

function clearTxCookie(res: Response): void {
  const flags = IS_PROD ? 'HttpOnly; Secure; SameSite=Lax' : 'HttpOnly; SameSite=Lax';
  res.append('Set-Cookie', `${OAUTH_TX_COOKIE}=; Path=/api/auth/google; Max-Age=0; ${flags}`);
}

export function createGoogleAuthRouter(): Router {
  const router = wrapAsyncRouter(express.Router());
  const limiter = createRateLimiter('google_oauth', 25, 60_000);

  // Safe public status check (never exposes client secret)
  router.get('/google/status', (_req, res) => {
    const cfg = getGoogleConfig();
    res.json({ configured: cfg.configured });
  });

  // Initiate Google OAuth 2.0 Authorization Code Flow + PKCE
  router.get('/google', limiter, (_req: Request, res: Response) => {
    const cfg = getGoogleConfig();
    if (!cfg.configured) {
      redirectWithError(res, cfg.appOrigin, 'google_not_configured');
      return;
    }

    const state = base64Url(crypto.randomBytes(24));
    const nonce = base64Url(crypto.randomBytes(24));
    const verifier = base64Url(crypto.randomBytes(32));
    const challenge = base64Url(crypto.createHash('sha256').update(verifier).digest());

    setTxCookie(res, { state, nonce, verifier });

    const client = new OAuth2Client(cfg.clientId, cfg.clientSecret, cfg.redirectUri);
    const authUrl = client.generateAuthUrl({
      access_type: 'online', // Identity only; do NOT request offline refresh tokens
      scope: ['openid', 'email', 'profile'],
      state,
      code_challenge: challenge,
      code_challenge_method: 'S256' as never,
      nonce,
      prompt: 'select_account',
    });

    res.redirect(302, authUrl);
  });

  // Single-use exchange for cross-site browsers where third-party cookies may be blocked (e.g. Safari ITP)
  router.post('/google/exchange', limiter, (req: Request, res: Response) => {
    const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
    if (!code) {
      logOAuth('exchange_rejected', { reason: 'missing_code' });
      res.status(400).json({ error: 'Missing OAuth exchange code.' });
      return;
    }
    const consumed = consumeExchangeCode(code);
    if (!consumed) {
      logOAuth('exchange_rejected', { reason: 'invalid_or_expired' });
      res.status(401).json({ error: 'OAuth exchange code is invalid or expired.' });
      return;
    }
    logOAuth('exchange_succeeded', { userId: consumed.userId });
    res.json({ token: consumed.rawToken });
  });

  // Google OAuth 2.0 Callback
  router.get('/google/callback', limiter, async (req: Request, res: Response) => {
    const cfg = getGoogleConfig();
    if (!cfg.configured) {
      logOAuth('callback_rejected', { reason: 'not_configured' });
      redirectWithError(res, cfg.appOrigin, 'google_not_configured');
      return;
    }

    const oauthError = String(req.query.error || '').trim();
    if (oauthError) {
      clearTxCookie(res);
      const errCode = oauthError === 'access_denied' ? 'google_cancelled' : 'google_auth_failed';
      logOAuth('callback_oauth_error', { error: errCode });
      redirectWithError(res, cfg.appOrigin, errCode);
      return;
    }

    const code = String(req.query.code || '').trim();
    const returnedState = String(req.query.state || '').trim();
    const cookies = parseCookies(req.headers.cookie);
    const rawTx = cookies[OAUTH_TX_COOKIE];
    clearTxCookie(res);

    logOAuth('callback_received', {
      hasCode: Boolean(code),
      hasState: Boolean(returnedState),
      hasTxCookie: Boolean(rawTx),
    });

    if (!code || !returnedState || !rawTx) {
      logOAuth('state_validation_failed', { reason: 'missing_params_or_tx_cookie' });
      redirectWithError(res, cfg.appOrigin, 'google_state_mismatch');
      return;
    }

    let tx: { state: string; nonce: string; verifier: string };
    try {
      tx = JSON.parse(Buffer.from(rawTx, 'base64url').toString('utf-8')) as typeof tx;
    } catch {
      logOAuth('state_validation_failed', { reason: 'corrupt_tx_cookie' });
      redirectWithError(res, cfg.appOrigin, 'google_state_mismatch');
      return;
    }

    if (!tx.state || !safeEqual(tx.state, returnedState)) {
      logOAuth('state_validation_failed', { reason: 'state_mismatch' });
      redirectWithError(res, cfg.appOrigin, 'google_state_mismatch');
      return;
    }
    logOAuth('state_validation_passed');

    try {
      const client = new OAuth2Client(cfg.clientId, cfg.clientSecret, cfg.redirectUri);
      const { tokens } = await client.getToken({
        code,
        codeVerifier: tx.verifier,
        redirect_uri: cfg.redirectUri,
      });

      if (!tokens.id_token) {
        logOAuth('token_exchange_failed', { reason: 'missing_id_token' });
        redirectWithError(res, cfg.appOrigin, 'google_invalid_token');
        return;
      }
      logOAuth('token_exchange_succeeded');

      const ticket = await client.verifyIdToken({
        idToken: tokens.id_token,
        audience: cfg.clientId,
      });
      const payload = ticket.getPayload();
      if (!payload || !payload.sub || !payload.email) {
        logOAuth('id_token_verification_failed', { reason: 'missing_claims' });
        redirectWithError(res, cfg.appOrigin, 'google_invalid_token');
        return;
      }
      if (!payload.nonce || !safeEqual(payload.nonce, tx.nonce)) {
        logOAuth('id_token_verification_failed', { reason: 'nonce_mismatch' });
        redirectWithError(res, cfg.appOrigin, 'google_state_mismatch');
        return;
      }
      if (payload.email_verified !== true) {
        logOAuth('id_token_verification_failed', { reason: 'email_unverified' });
        redirectWithError(res, cfg.appOrigin, 'google_email_unverified');
        return;
      }
      logOAuth('id_token_verification_succeeded');

      const googleSub = payload.sub;
      const email = payload.email.toLowerCase().trim();
      const displayName = (payload.name || email.split('@')[0] || 'Student').trim().slice(0, 80);
      const picture = typeof payload.picture === 'string' && payload.picture.startsWith('https://')
        ? payload.picture
        : '/src/assets/images/avatar_engineer_ananya_1796432654687.jpg';

      // Atomic identity resolution & account linking (Cases 1, 2, 3)
      const user = await prisma.$transaction(async (txDb) => {
        const existingLink = await txDb.oAuthAccount.findUnique({
          where: { provider_providerAccountId: { provider: 'google', providerAccountId: googleSub } },
          include: { user: true },
        });
        if (existingLink) {
          // Case 2: Existing Google-linked account — preserve role & profile
          return existingLink.user;
        }

        const existingEmailUser = await txDb.user.findUnique({ where: { email } });
        if (existingEmailUser) {
          // Case 3: Link verified Google identity to existing account — NEVER alter role
          await txDb.oAuthAccount.create({
            data: {
              id: `oa-${crypto.randomUUID()}`,
              userId: existingEmailUser.id,
              provider: 'google',
              providerAccountId: googleSub,
              providerEmail: email,
            },
          });
          return existingEmailUser;
        }

        // Case 1: New Google user -> STUDENT role by default
        const newUserId = `usr-${crypto.randomUUID()}`;
        const created = await txDb.user.create({
          data: {
            id: newUserId,
            email,
            name: displayName,
            role: 'STUDENT',
            hasPassword: false,
            passwordHash: hashSecret(crypto.randomBytes(32).toString('hex')),
            recoveryKeyHash: hashSecret(crypto.randomBytes(24).toString('hex')),
            profile: {
              create: {
                avatarUrl: picture,
                college: '',
                graduationYear: 2027,
                preferredLanguage: 'CPP',
                learningGoals: 'Build strong DSA & Core CS fundamentals for campus placements.',
                targetCompanies: [],
                dailyGoal: 2,
              },
            },
            oauthAccounts: {
              create: {
                id: `oa-${crypto.randomUUID()}`,
                provider: 'google',
                providerAccountId: googleSub,
                providerEmail: email,
              },
            },
          },
        });
        return created;
      });

      if (!user.isActive) {
        logOAuth('login_rejected', { reason: 'account_disabled', userId: user.id });
        redirectWithError(res, cfg.appOrigin, 'account_disabled');
        return;
      }

      logOAuth('user_resolved', { userId: user.id, role: user.role });

      // Issue standard Launchpad Prisma Session cookie + single-use opaque exchange code
      const rawSessionToken = await createSession(user.id, res);
      const exchangeCode = storeExchangeCode(rawSessionToken, user.id);

      logOAuth('session_created_and_cookie_issued', {
        userId: user.id,
        cookieFlags: IS_PROD ? 'HttpOnly; Secure; SameSite=Lax' : 'HttpOnly; SameSite=Lax',
      });

      const targetBase = cfg.appOrigin || '';
      logOAuth('final_redirect', { destination: `${targetBase}/?auth_success=google` });
      res.redirect(302, `${targetBase}/?auth_success=google&auth_code=${encodeURIComponent(exchangeCode)}`);
    } catch (err) {
      logOAuth('callback_exception', {
        message: err instanceof Error ? err.message : 'unknown_error',
      });
      redirectWithError(res, cfg.appOrigin, 'google_auth_failed');
    }
  });

  return router;
}
