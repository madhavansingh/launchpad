import 'dotenv/config';
import assert from 'node:assert/strict';
import express from 'express';
import { createApiRouter } from '../server/routes.ts';
import { createGoogleAuthRouter } from '../server/googleAuthRoutes.ts';
import { prisma } from '../server/db.ts';

async function main() {
  const app = express();
  app.use(express.json());
  app.use('/api/auth', createGoogleAuthRouter());
  app.use('/api', createApiRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;

  const testEmail = `auth2-test-${Date.now()}@launchpad.local`;
  const testPassword = 'StrongPassword!99';
  let passed = 0;

  const check = async (name: string, fn: () => Promise<void>) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  // Save original Google env vars so we can test fail-closed AND state-mismatch safely
  const origClientId = process.env.GOOGLE_CLIENT_ID;
  const origClientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const origRedirectUri = process.env.GOOGLE_REDIRECT_URI;

  try {
    await check('GET /api/auth/google/status returns { configured: false } when unset', async () => {
      delete process.env.GOOGLE_CLIENT_ID;
      delete process.env.GOOGLE_CLIENT_SECRET;
      delete process.env.GOOGLE_REDIRECT_URI;
      const res = await fetch(`${base}/api/auth/google/status`);
      assert.equal(res.status, 200);
      const data = (await res.json()) as Record<string, unknown>;
      assert.equal(data.configured, false);
      assert.equal('clientSecret' in data, false);
      assert.equal('GOOGLE_CLIENT_SECRET' in data, false);
    });

    await check('GET /api/auth/google fails closed to google_not_configured when unset', async () => {
      const res = await fetch(`${base}/api/auth/google`, { redirect: 'manual' });
      assert.equal(res.status, 302);
      const location = res.headers.get('location') || '';
      assert.equal(location, '/?auth_error=google_not_configured');
    });

    await check('GET /api/auth/google/callback rejects missing/mismatched state', async () => {
      process.env.GOOGLE_CLIENT_ID = 'test-client-id.apps.googleusercontent.com';
      process.env.GOOGLE_CLIENT_SECRET = 'test-secret-not-real';
      process.env.GOOGLE_REDIRECT_URI = `${base}/api/auth/google/callback`;

      const resMissing = await fetch(`${base}/api/auth/google/callback?code=fake&state=wrong`, {
        redirect: 'manual',
      });
      assert.equal(resMissing.status, 302);
      assert.equal(resMissing.headers.get('location'), '/?auth_error=google_state_mismatch');

      const resCancel = await fetch(`${base}/api/auth/google/callback?error=access_denied`, {
        redirect: 'manual',
      });
      assert.equal(resCancel.status, 302);
      assert.equal(resCancel.headers.get('location'), '/?auth_error=google_cancelled');

      const resInit = await fetch(`${base}/api/auth/google`, { redirect: 'manual' });
      assert.equal(resInit.status, 302);
      const authLoc = resInit.headers.get('location') || '';
      assert.match(authLoc, /^https:\/\/accounts\.google\.com\/o\/oauth2\/v2\/auth\?/);
      assert.match(authLoc, /code_challenge_method=S256/);
      assert.match(authLoc, /scope=openid%20email%20profile/);
      const txCookie = resInit.headers.get('set-cookie') || '';
      assert.match(txCookie, /launchpad_oauth_tx=/);
      assert.match(txCookie, /HttpOnly/i);

      // Restore unset state
      delete process.env.GOOGLE_CLIENT_ID;
      delete process.env.GOOGLE_CLIENT_SECRET;
      delete process.env.GOOGLE_REDIRECT_URI;
    });

    let token = '';
    let userId = '';

    await check('POST /api/auth/register creates STUDENT and ignores privileged role injection', async () => {
      const res = await fetch(`${base}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Auth2 Test User',
          email: `  ${testEmail.toUpperCase()}  `,
          password: testPassword,
          role: 'admin',
        }),
      });
      assert.equal(res.status, 201);
      const data = (await res.json()) as {
        token: string;
        recoveryKey: string;
        session: { user: { id: string; email: string; role: string } };
      };
      assert.ok(data.token);
      assert.ok(data.recoveryKey);
      assert.equal(data.session.user.email, testEmail);
      assert.equal(data.session.user.role, 'student');
      token = data.token;
      userId = data.session.user.id;
    });

    await check('POST /api/auth/register rejects duplicate email (409)', async () => {
      const res = await fetch(`${base}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Duplicate User',
          email: testEmail,
          password: testPassword,
        }),
      });
      assert.equal(res.status, 409);
    });

    await check('POST /api/auth/login rejects wrong password with 401', async () => {
      const res = await fetch(`${base}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: testEmail, password: 'WrongPassword!1' }),
      });
      assert.equal(res.status, 401);
    });

    await check('POST /api/auth/login succeeds with normalized email and issues HttpOnly cookie', async () => {
      const res = await fetch(`${base}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: `  ${testEmail.toUpperCase()} `, password: testPassword }),
      });
      assert.equal(res.status, 200);
      const setCookie = res.headers.get('set-cookie') || '';
      assert.match(setCookie, /HttpOnly/i);
      const data = (await res.json()) as { token: string; session: { user: { role: string } } };
      assert.ok(data.token);
      assert.equal(data.session.user.role, 'student');
      token = data.token;
    });

    await check('GET /api/auth/me returns active session from PostgreSQL', async () => {
      const res = await fetch(`${base}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      assert.equal(res.status, 200);
      const data = (await res.json()) as { session: { user: { id: string; email: string } } | null };
      assert.ok(data.session);
      assert.equal(data.session?.user.id, userId);
      assert.equal(data.session?.user.email, testEmail);
    });

    await check('POST /api/auth/logout revokes session in PostgreSQL', async () => {
      const outRes = await fetch(`${base}/api/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      assert.equal(outRes.status, 200);

      const meRes = await fetch(`${base}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      assert.equal(meRes.status, 200);
      const data = (await meRes.json()) as { session: unknown };
      assert.equal(data.session, null);
    });

    console.log(`\nALL ${passed} AUTH 2.0 TESTS PASSED`);
  } finally {
    if (origClientId !== undefined) process.env.GOOGLE_CLIENT_ID = origClientId;
    else delete process.env.GOOGLE_CLIENT_ID;
    if (origClientSecret !== undefined) process.env.GOOGLE_CLIENT_SECRET = origClientSecret;
    else delete process.env.GOOGLE_CLIENT_SECRET;
    if (origRedirectUri !== undefined) process.env.GOOGLE_REDIRECT_URI = origRedirectUri;
    else delete process.env.GOOGLE_REDIRECT_URI;

    await prisma.user.deleteMany({ where: { email: testEmail } }).catch(() => {});
    await prisma.$disconnect();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
