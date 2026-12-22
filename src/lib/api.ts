let inMemoryToken: string | null = null;

export function setMemoryToken(token: string | null): void {
  inMemoryToken = token;
}

export function getMemoryToken(): string | null {
  return inMemoryToken;
}

function resolveApiBase(): string {
  // On Vercel deployments, always use relative same-origin /api/* so the vercel.json rewrite proxy
  // keeps launchpad_session and launchpad_oauth_tx as first-party HttpOnly; Secure; SameSite=Lax cookies.
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.vercel.app')) {
    return '';
  }
  return (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
}

const API_BASE = resolveApiBase();

export function resolveApiUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `${API_BASE}${url.startsWith('/') ? url : `/${url}`}`;
}

export async function apiFetch<T>(url: string, options: RequestInit = {}, timeoutMs = 25_000): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body && typeof options.body === 'string') {
    headers.set('Content-Type', 'application/json');
  }
  headers.set('X-Requested-With', 'Launchpad');
  if (inMemoryToken) {
    headers.set('Authorization', `Bearer ${inMemoryToken}`);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(resolveApiUrl(url), {
      ...options,
      headers,
      credentials: 'include',
      signal: options.signal ?? controller.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('The server took too long to respond. Please try again in a moment.');
    }
    throw new Error('Unable to reach the Launchpad server. Please check your connection and try again.');
  } finally {
    clearTimeout(timer);
  }

  const text = await res.text();
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      data = { error: text };
    }
  }

  if (!res.ok) {
    const errMsg = typeof data.error === 'string' ? data.error : `Request failed (${res.status})`;
    throw new Error(errMsg);
  }

  return data as T;
}
