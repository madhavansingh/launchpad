import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Code2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Rocket,
  User,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch, resolveApiUrl } from '../../lib/api.ts';

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  google_not_configured: 'Google Sign-In is not configured yet. Please sign in with email and password.',
  google_cancelled: 'Google sign-in was cancelled. No account was created.',
  google_email_unverified: 'Your Google email address must be verified before signing in.',
  google_state_mismatch: 'Sign-in session expired or failed verification. Please try again.',
  google_invalid_token: 'Unable to verify your Google identity token. Please try again.',
  google_auth_failed: 'Google authentication failed. Please try again or use email/password.',
  google_session_unavailable:
    'Google verified your account, but your browser could not store the cross-site session. Please try again or sign in with email and password.',
  account_disabled: 'This account has been deactivated. Contact your administrator.',
};

function getPasswordStrength(pw: string): { label: string; score: number; color: string } {
  if (!pw) return { label: '', score: 0, color: 'bg-[#E2E8F0]' };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { label: 'Weak', score: 1, color: 'bg-rose-500' };
  if (score === 2) return { label: 'Fair', score: 2, color: 'bg-amber-500' };
  if (score === 3) return { label: 'Good', score: 3, color: 'bg-sky-500' };
  return { label: 'Strong', score: 4, color: 'bg-[#16A34A]' };
}

export function AuthView() {
  const { authMode, navigate, login, register } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>(authMode);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleConfigured, setGoogleConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    void apiFetch<{ configured: boolean }>('/api/auth/google/status')
      .then((res) => setGoogleConfigured(res.configured))
      .catch(() => setGoogleConfigured(false));

    const params = new URLSearchParams(window.location.search);
    const errCode = params.get('auth_error');
    if (errCode) {
      setError(AUTH_ERROR_MESSAGES[errCode] || 'Authentication could not be completed.');
      params.delete('auth_error');
      const nextSearch = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`);
    }
  }, []);

  const pwStrength = getPasswordStrength(password);

  const handleGoogleAuth = () => {
    setError(null);
    if (googleConfigured === false) {
      setError(AUTH_ERROR_MESSAGES.google_not_configured);
      return;
    }
    setGoogleLoading(true);
    window.location.href = resolveApiUrl('/api/auth/google');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || googleLoading) return;
    setError(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'register') {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(cleanEmail, password);
      } else {
        await register({
          name: name.trim(),
          email: cleanEmail,
          password,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#F8FAFC] dark:bg-[#0B0F19]">
      {/* Left Branding Panel (Desktop Split Screen) */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between p-10 xl:p-12 bg-[#0F172A] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="inline-flex items-center gap-2.5 text-left"
          >
            <span className="w-8 h-8 rounded-lg bg-[#635BFF] text-white flex items-center justify-center">
              <Rocket className="w-4 h-4" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">Launchpad</span>
          </button>
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/10 text-slate-200">
            Campus Placement Platform
          </span>
        </div>

        <div className="relative z-10 space-y-8 my-auto py-8">
          <div className="space-y-3">
            <h1 className="font-display text-3xl xl:text-4xl font-bold leading-tight tracking-tight">
              Your structured path from fundamentals to placement readiness.
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              One independent workspace for DSA practice, Core CS mastery, interactive SQL drills,
              and campus assessments.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: <Code2 className="w-4 h-4 text-[#A5B4FC]" />,
                title: 'Master DSA and programming',
                desc: 'Practice across C++, Java, and Python with built-in editorials and hints.',
              },
              {
                icon: <BookOpen className="w-4 h-4 text-[#A5B4FC]" />,
                title: 'Learn core computer science',
                desc: 'Structured notes for DBMS, OS, Computer Networks, OOP, and SQL sandbox.',
              },
              {
                icon: <Briefcase className="w-4 h-4 text-[#A5B4FC]" />,
                title: 'Prepare for placements',
                desc: 'Track assignments, attendance, aptitude drills, and timed mock assessments.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{item.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Subtle product visual */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-2.5 max-w-sm">
            <div className="flex items-center justify-between text-[11px] text-slate-300">
              <span className="font-mono">launchpad / workspace</span>
              <span className="text-emerald-400 font-medium">Synced</span>
            </div>
            <div className="space-y-2">
              {['Arrays & Hashing', 'SQL Window Functions', 'OS Scheduling'].map((lbl, idx) => (
                <div key={lbl} className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>{lbl}</span>
                    <span>{idx === 0 ? 'In Progress' : idx === 1 ? 'Sandbox Ready' : 'Core Track'}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#635BFF] rounded-full"
                      style={{ width: idx === 0 ? '72%' : idx === 1 ? '55%' : '40%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400">
          Launchpad Independent Educational Platform
        </div>
      </aside>

      {/* Right Authentication Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-4 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-[440px] mx-auto">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-[#F8FAFC] mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Launchpad</span>
          </button>

          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5 lg:hidden">
              <span className="w-7 h-7 rounded-md bg-[#635BFF] text-white flex items-center justify-center">
                <Rocket className="w-4 h-4" />
              </span>
              <span className="font-display text-lg font-bold">Launchpad</span>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
                {mode === 'login' ? 'Welcome back' : 'Create your student account'}
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8] mt-1">
                {mode === 'login'
                  ? 'Sign in to continue your DSA sheets, courses, and assessments.'
                  : 'Start learning with your own persistent Launchpad workspace.'}
              </p>
            </div>

            {/* Mode Switcher — Sign In and Create Account */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
              {(
                [
                  ['login', 'Sign In'],
                  ['register', 'Create Account'],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    setError(null);
                  }}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    mode === m
                      ? 'bg-white dark:bg-[#111827] text-[#111827] dark:text-[#F8FAFC] shadow-xs'
                      : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Official Google Sign-In Button */}
            <button
              type="button"
              disabled={googleLoading || loading}
              onClick={handleGoogleAuth}
              className="w-full py-2.5 px-4 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0B0F19] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] text-sm font-medium text-[#111827] dark:text-[#F8FAFC] flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60"
            >
              <GoogleGIcon />
              <span>{googleLoading ? 'Redirecting to Google...' : 'Continue with Google'}</span>
            </button>
            {googleConfigured === false && (
              <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] text-center -mt-3">
                Google OAuth awaits server credentials (<code className="font-mono">GOOGLE_CLIENT_ID</code>). Email/password is active.
              </p>
            )}

            {error && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Asha Verma"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm focus:outline-none focus:ring-2 focus:ring-[#635BFF]/40"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@college.edu"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm focus:outline-none focus:ring-2 focus:ring-[#635BFF]/40"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="auth-password" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-9 pr-10 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm focus:outline-none focus:ring-2 focus:ring-[#635BFF]/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-2.5 text-[#94A3B8] hover:text-[#334155] dark:hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {mode === 'register' && password && (
                  <div className="mt-1.5 space-y-1">
                    <div className="grid grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((lvl) => (
                        <div
                          key={lvl}
                          className={`h-1 rounded-full ${pwStrength.score >= lvl ? pwStrength.color : 'bg-[#E2E8F0] dark:bg-[#1E293B]'}`}
                        />
                      ))}
                    </div>
                    <div className="text-[11px] text-[#64748B]">Strength: {pwStrength.label}</div>
                  </div>
                )}
              </div>

              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-confirm" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Confirm Password
                  </label>
                  <input
                    id="auth-confirm"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm focus:outline-none focus:ring-2 focus:ring-[#635BFF]/40"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#635BFF] hover:bg-[#5249F5] text-white text-sm font-semibold transition-colors disabled:opacity-60 mt-1"
              >
                {loading
                  ? mode === 'login'
                    ? 'Signing in...'
                    : 'Creating account...'
                  : mode === 'login'
                  ? 'Sign In'
                  : 'Create Student Account'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
