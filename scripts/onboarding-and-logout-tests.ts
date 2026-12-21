import 'dotenv/config';
import assert from 'node:assert/strict';
import express from 'express';
import { createApiRouter } from '../server/routes.ts';
import { prisma } from '../server/db.ts';

async function main() {
  const app = express();
  app.use(express.json());
  app.use('/api', createApiRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;
  const testEmail = `onboard-test-${Date.now()}@launchpad.local`;
  let passed = 0;

  const check = async (name: string, fn: () => Promise<void>) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  try {
    await check('Unauthenticated POST /api/onboarding/complete returns 401', async () => {
      const r = await fetch(`${base}/api/onboarding/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      assert.equal(r.status, 401);
    });

    let token = '';
    let cookie = '';

    await check('New student registration starts with null onboardingCompletedAt & tourCompletedAt', async () => {
      const r = await fetch(`${base}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Onboard Student',
          email: testEmail,
          password: 'TestPassword!123',
        }),
      });
      assert.equal(r.status, 201);
      cookie = (r.headers.get('set-cookie') || '').split(';')[0];
      const data = (await r.json()) as {
        token: string;
        session: {
          user: { role: string; hasPassword: boolean };
          profile: { onboardingCompletedAt: string | null; tourCompletedAt: string | null };
        };
      };
      token = data.token;
      assert.equal(data.session.user.role, 'student');
      assert.equal(data.session.user.hasPassword, true);
      assert.equal(data.session.profile.onboardingCompletedAt, null);
      assert.equal(data.session.profile.tourCompletedAt, null);
    });

    await check('POST /api/onboarding/complete persists all 5 steps and ignores role injection', async () => {
      const r = await fetch(`${base}/api/onboarding/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: 'Onboard Student Updated',
          college: 'NIT Test',
          degree: 'B.Tech CSE',
          graduationYear: 2028,
          dsaLevel: 'beginner',
          onboardingGoals: ['Crack campus placements', 'Improve SQL and database knowledge'],
          careerPath: 'Software Development Engineer',
          targetCompanies: ['Atlassian', 'Microsoft'],
          jobType: 'Internship',
          dailyStudyTime: '2 hours',
          preferredLanguage: 'python',
          dailyGoal: 3,
          role: 'admin',
        }),
      });
      assert.equal(r.status, 200);
      const data = (await r.json()) as {
        session: {
          user: { name: string; role: string };
          profile: {
            college: string;
            degree: string;
            dsaLevel: string;
            onboardingGoals: string[];
            careerPath: string;
            dailyStudyTime: string;
            preferredLanguage: string;
            dailyGoal: number;
            onboardingCompletedAt: string | null;
          };
        };
      };
      assert.equal(data.session.user.name, 'Onboard Student Updated');
      assert.equal(data.session.user.role, 'student');
      assert.equal(data.session.profile.college, 'NIT Test');
      assert.equal(data.session.profile.degree, 'B.Tech CSE');
      assert.equal(data.session.profile.dsaLevel, 'beginner');
      assert.equal(data.session.profile.onboardingGoals.length, 2);
      assert.equal(data.session.profile.careerPath, 'Software Development Engineer');
      assert.equal(data.session.profile.dailyStudyTime, '2 hours');
      assert.equal(data.session.profile.preferredLanguage, 'python');
      assert.equal(data.session.profile.dailyGoal, 3);
      assert.ok(data.session.profile.onboardingCompletedAt);
    });

    await check('POST /api/profile/tour-complete persists tourCompletedAt in Supabase', async () => {
      const r = await fetch(`${base}/api/profile/tour-complete`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      assert.equal(r.status, 200);
      const data = (await r.json()) as { session: { profile: { tourCompletedAt: string | null } } };
      assert.ok(data.session.profile.tourCompletedAt);
    });

    await check('POST /api/profile/checklist-dismiss toggles cleanly', async () => {
      const r1 = await fetch(`${base}/api/profile/checklist-dismiss`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ dismissed: true }),
      });
      assert.equal(r1.status, 200);
      const d1 = (await r1.json()) as { session: { profile: { checklistDismissedAt: string | null } } };
      assert.ok(d1.session.profile.checklistDismissedAt);

      const r2 = await fetch(`${base}/api/profile/checklist-dismiss`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ dismissed: false }),
      });
      assert.equal(r2.status, 200);
      const d2 = (await r2.json()) as { session: { profile: { checklistDismissedAt: string | null } } };
      assert.equal(d2.session.profile.checklistDismissedAt, null);
    });

    await check('PUT /api/profile updates synced learning preferences', async () => {
      const r = await fetch(`${base}/api/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          degree: 'M.Tech AI',
          dsaLevel: 'intermediate',
          dailyStudyTime: '3 hours',
          onboardingGoals: ['Become strong in DSA'],
        }),
      });
      assert.equal(r.status, 200);
      const d = (await r.json()) as {
        session: { profile: { degree: string; dsaLevel: string; dailyStudyTime: string; onboardingGoals: string[] } };
      };
      assert.equal(d.session.profile.degree, 'M.Tech AI');
      assert.equal(d.session.profile.dsaLevel, 'intermediate');
      assert.equal(d.session.profile.dailyStudyTime, '3 hours');
      assert.deepEqual(d.session.profile.onboardingGoals, ['Become strong in DSA']);
    });

    await check('POST /api/auth/logout revokes session for both Bearer and Cookie', async () => {
      const outRes = await fetch(`${base}/api/auth/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Cookie: cookie,
          'X-Requested-With': 'Launchpad',
        },
      });
      assert.equal(outRes.status, 200);
      const meBearer = (await (
        await fetch(`${base}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      ).json()) as { session: unknown };
      const meCookie = (await (
        await fetch(`${base}/api/auth/me`, { headers: { Cookie: cookie } })
      ).json()) as { session: unknown };
      assert.equal(meBearer.session, null);
      assert.equal(meCookie.session, null);
    });

    console.log(`\nALL ${passed} ONBOARDING & LOGOUT TESTS PASSED`);
  } finally {
    await prisma.user.deleteMany({ where: { email: testEmail } }).catch(() => {});
    await prisma.$disconnect();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
