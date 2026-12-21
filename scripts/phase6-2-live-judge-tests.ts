import 'dotenv/config';
import assert from 'node:assert/strict';
import { executeInIsolatedSandbox, JUDGE0_LANGUAGES } from '../server/executionService.ts';

async function main() {
  const baseUrl = (process.env.JUDGE0_API_URL || '').trim();
  if (!baseUrl) {
    console.log(
      JSON.stringify(
        {
          status: 'BLOCKED_NO_JUDGE0_API_URL',
          message:
            'JUDGE0_API_URL is not configured in .env. Deploy infra/judge0/docker-compose.yml on a dedicated Linux VM (see infra/judge0/bootstrap-vm.sh), set JUDGE0_API_URL and JUDGE0_API_KEY in .env, then re-run this script.',
          configuredLanguages: Object.keys(JUDGE0_LANGUAGES),
        },
        null,
        2
      )
    );
    process.exit(2);
  }

  let passed = 0;
  const check = async (name: string, fn: () => Promise<void>) => {
    await fn();
    passed++;
    console.log(`PASS: ${name}`);
  };

  await check('Python ACCEPTED with stdin/stdout', async () => {
    const r = await executeInIsolatedSandbox({
      language: 'python',
      sourceCode: 'a, b = map(int, input().split())\nprint(a + b)',
      stdin: '7 5\n',
    });
    assert.equal(r.verdict, 'ACCEPTED');
    assert.equal(r.stdout.trim(), '12');
  });

  await check('C++ ACCEPTED with stdin/stdout', async () => {
    const r = await executeInIsolatedSandbox({
      language: 'cpp',
      sourceCode: '#include <iostream>\nint main(){int a,b; std::cin>>a>>b; std::cout<<a+b; return 0;}',
      stdin: '10 25\n',
    });
    assert.equal(r.verdict, 'ACCEPTED');
    assert.equal(r.stdout.trim(), '35');
  });

  await check('Java ACCEPTED with stdin/stdout', async () => {
    const r = await executeInIsolatedSandbox({
      language: 'java',
      sourceCode:
        'import java.util.*; public class Main { public static void main(String[] a){ Scanner s=new Scanner(System.in); System.out.print(s.nextInt()+s.nextInt()); } }',
      stdin: '3 4\n',
    });
    assert.equal(r.verdict, 'ACCEPTED');
    assert.equal(r.stdout.trim(), '7');
  });

  await check('C++ COMPILATION_ERROR detected', async () => {
    const r = await executeInIsolatedSandbox({
      language: 'cpp',
      sourceCode: 'int main() { broken syntax }',
    });
    assert.equal(r.verdict, 'COMPILATION_ERROR');
  });

  await check('Python RUNTIME_ERROR detected', async () => {
    const r = await executeInIsolatedSandbox({
      language: 'python',
      sourceCode: 'print(1 / 0)',
    });
    assert.equal(r.verdict, 'RUNTIME_ERROR');
  });

  await check('Python infinite loop triggers TIME_LIMIT_EXCEEDED', async () => {
    const r = await executeInIsolatedSandbox({
      language: 'python',
      sourceCode: 'while True:\n    pass',
      cpuTimeLimitSec: 1,
    });
    assert.equal(r.verdict, 'TIME_LIMIT_EXCEEDED');
  });

  console.log(`\nALL ${passed} LIVE JUDGE0 EXECUTION TESTS PASSED.`);
}

main().catch((err) => {
  console.error('LIVE JUDGE0 TEST FAILED:', err);
  process.exit(1);
});
