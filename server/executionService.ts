import type { ProgrammingLanguage } from '../src/types/launchpad.ts';

// Pinned Judge0 CE 1.13.1 language IDs (no floating tags)
export const JUDGE0_LANGUAGES: Record<
  ProgrammingLanguage,
  { id: number; label: string; version: string }
> = {
  cpp: { id: 54, label: 'C++ (GCC 9.2.0)', version: '9.2.0' },
  java: { id: 62, label: 'Java (OpenJDK 13.0.1)', version: '13.0.1' },
  python: { id: 71, label: 'Python (3.8.1)', version: '3.8.1' },
  javascript: { id: 63, label: 'JavaScript (Node.js 12.14.0)', version: '12.14.0' },
};

export interface SandboxExecutionResult {
  ok: boolean;
  verdict:
    | 'ACCEPTED'
    | 'WRONG_ANSWER'
    | 'COMPILATION_ERROR'
    | 'RUNTIME_ERROR'
    | 'TIME_LIMIT_EXCEEDED'
    | 'MEMORY_LIMIT_EXCEEDED'
    | 'INTERNAL_ERROR';
  stdout: string;
  stderr: string;
  compileOutput: string;
  statusDescription: string;
  timeMs: number | null;
  memoryKb: number | null;
}

export function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export function outputsMatch(actual: string, expected: string): boolean {
  const a = normalizeOutput(actual);
  const e = normalizeOutput(expected);
  if (a === e) return true;
  // Numeric tolerance for floating-point outputs
  const fa = Number(a);
  const fe = Number(e);
  if (a !== '' && e !== '' && Number.isFinite(fa) && Number.isFinite(fe)) {
    return Math.abs(fa - fe) <= 1e-6;
  }
  return false;
}

export async function executeInIsolatedSandbox(params: {
  language: ProgrammingLanguage;
  sourceCode: string;
  stdin?: string;
  cpuTimeLimitSec?: number;
  memoryLimitKb?: number;
}): Promise<SandboxExecutionResult> {
  const baseUrl = (process.env.JUDGE0_API_URL || '').trim().replace(/\/+$/, '');
  if (!baseUrl) {
    return {
      ok: false,
      verdict: 'INTERNAL_ERROR',
      stdout: '',
      stderr: '',
      compileOutput: '',
      statusDescription:
        'SANDBOX_UNAVAILABLE: Configure a dedicated isolated JUDGE0_API_URL (see infra/judge0/docker-compose.yml). Untrusted code is never executed inside Express.',
      timeMs: null,
      memoryKb: null,
    };
  }

  const apiKey = (process.env.JUDGE0_API_KEY || '').trim();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (apiKey) {
    headers['X-RapidAPI-Key'] = apiKey;
    headers['X-Auth-Token'] = apiKey;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14_000);
  try {
    const res = await fetch(`${baseUrl}/submissions?base64_encoded=false&wait=true`, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        language_id: JUDGE0_LANGUAGES[params.language].id,
        source_code: params.sourceCode,
        stdin: params.stdin || '',
        cpu_time_limit: Math.min(10, Math.max(1, params.cpuTimeLimitSec || 2)),
        memory_limit: Math.min(512_000, Math.max(16_000, params.memoryLimitKb || 128_000)),
      }),
    });
    clearTimeout(timer);
    if (!res.ok) {
      return {
        ok: false,
        verdict: 'INTERNAL_ERROR',
        stdout: '',
        stderr: '',
        compileOutput: '',
        statusDescription: `Isolated execution server returned HTTP ${res.status}.`,
        timeMs: null,
        memoryKb: null,
      };
    }
    const data = (await res.json()) as {
      stdout?: string | null;
      stderr?: string | null;
      compile_output?: string | null;
      status?: { id?: number; description?: string };
      time?: string | null;
      memory?: number | null;
    };
    const sid = data.status?.id || 0;
    let verdict: SandboxExecutionResult['verdict'] = 'ACCEPTED';
    if (sid === 6) verdict = 'COMPILATION_ERROR';
    else if (sid === 5) verdict = 'TIME_LIMIT_EXCEEDED';
    else if (sid >= 7 && sid <= 12) verdict = 'RUNTIME_ERROR';
    else if (sid >= 13) verdict = 'INTERNAL_ERROR';

    return {
      ok: sid === 3,
      verdict,
      stdout: data.stdout || '',
      stderr: data.stderr || '',
      compileOutput: data.compile_output || '',
      statusDescription: data.status?.description || 'Completed',
      timeMs: data.time ? Math.round(Number(data.time) * 1000) : null,
      memoryKb: data.memory ?? null,
    };
  } catch (err) {
    clearTimeout(timer);
    return {
      ok: false,
      verdict: err instanceof Error && err.name === 'AbortError' ? 'TIME_LIMIT_EXCEEDED' : 'INTERNAL_ERROR',
      stdout: '',
      stderr: '',
      compileOutput: '',
      statusDescription: 'Unable to reach isolated execution server.',
      timeMs: null,
      memoryKb: null,
    };
  }
}
