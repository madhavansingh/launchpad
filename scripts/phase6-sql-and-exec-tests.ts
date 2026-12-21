import assert from 'node:assert/strict';
import express from 'express';
import { createExecutionAndSqlRouter } from '../server/executionRoutes.ts';
import { SQL_PROBLEMS } from '../server/sqlSandbox.ts';
import { outputsMatch } from '../server/executionService.ts';

async function main() {
  const app = express();
  app.use(express.json());
  app.use('/api', createExecutionAndSqlRouter());

  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;
  let passed = 0;

  const check = async (name: string, fn: () => Promise<void> | void) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  try {
    await check('outputsMatch handles whitespace & floating-point tolerance', () => {
      assert.equal(outputsMatch('1 2 3  \r\n', '1 2 3\n'), true);
      assert.equal(outputsMatch('3.1415926', '3.1415927'), true);
      assert.equal(outputsMatch('42', '43'), false);
    });

    await check('GET /api/execution/languages returns pinned runtimes', async () => {
      const d = (await (await fetch(`${base}/api/execution/languages`)).json()) as { languages: unknown[] };
      assert.equal(d.languages.length, 4);
    });

    await check('POST /api/execution/run & /submit require authentication (401)', async () => {
      const r1 = await fetch(`${base}/api/execution/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: 'python', sourceCode: 'print(1)' }),
      });
      const r2 = await fetch(`${base}/api/execution/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId: 'lp-prob-pair-sum', language: 'python', sourceCode: 'print(1)' }),
      });
      assert.equal(r1.status, 401);
      assert.equal(r2.status, 401);
    });

    await check('GET /api/sql/problems strips referenceQuery server-side', async () => {
      const d = (await (await fetch(`${base}/api/sql/problems`)).json()) as { problems: Array<Record<string, unknown>> };
      assert.equal(d.problems.length, 6);
      assert.equal('referenceQuery' in d.problems[0], false);
    });

    await check('All 6 SQL problems grade ACCEPTED with their exact queries in WASM sandbox', async () => {
      for (const prob of SQL_PROBLEMS) {
        const r = await fetch(`${base}/api/sql/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ problemId: prob.id, query: prob.referenceQuery }),
        });
        assert.equal(r.status, 200);
        const d = (await r.json()) as { verdict: string; passed: boolean };
        assert.equal(d.verdict, 'ACCEPTED', `Failed on ${prob.id}`);
        assert.equal(d.passed, true);
      }
    });

    await check('SQL sandbox rejects wrong query (WRONG_ANSWER) & forbidden directives (400)', async () => {
      const wrong = (await (await fetch(`${base}/api/sql/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId: 'sql-high-cgpa', query: 'SELECT name FROM students;' }),
      })).json()) as { verdict: string };
      assert.equal(wrong.verdict, 'WRONG_ANSWER');

      const bad = await fetch(`${base}/api/sql/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId: 'sql-high-cgpa', query: 'PRAGMA table_info(students);' }),
      });
      assert.equal(bad.status, 400);

      for (const hostile of [
        'SELECT * FROM students; DROP TABLE students;',
        'DELETE FROM students WHERE id = 1;',
        'INSERT INTO students VALUES (9, "X", "CSE", 10);',
        'UPDATE students SET cgpa = 10;',
        '/* bypass */ DROP TABLE students;',
      ]) {
        const res = await fetch(`${base}/api/sql/execute`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ problemId: 'sql-high-cgpa', query: hostile }),
        });
        assert.equal(res.status, 400, `Expected 400 for hostile SQL: ${hostile}`);
      }
    });
  } finally {
    server.close();
  }

  console.log(`\nALL ${passed} PHASE 6 SQL & EXECUTION TESTS PASSED.`);
}

main().catch((err) => {
  console.error('PHASE 6 TEST FAILED:', err);
  process.exit(1);
});
