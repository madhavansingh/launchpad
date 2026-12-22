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
import { sanitizeReturnPath, useApp } from '../../context/AppContext.tsx';
import { apiFetch, resolveApiUrl } from '../../lib/api.ts';
import { Button, Input, SegmentedControl } from '../ui/index.ts';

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
    'Google verified your account, but your browser could not store the session. Please try again or sign in with email and password.',
  account_disabled: 'This account has been deactivated. Contact your administrator.',
};

function getPasswordStrength(pw: string): { label: string; score: number; toneClass: string } {
  if (!pw) return { label: '', score: 0, toneClass: 'bg-[var(--lp-surface-3)]' };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { label: 'Weak', score: 1, toneClass: 'bg-[var(--lp-danger)]' };
  if (score === 2) return { label: 'Fair', score: 2, toneClass: 'bg-[var(--lp-warning)]' };
  if (score === 3) return { label: 'Good', score: 3, toneClass: 'bg-[var(--lp-accent)]' };
  return { label: 'Strong', score: 4, toneClass: 'bg-[var(--lp-success)]' };
}

function normalizeAuthError(err: unknown): string {
  const msg = err instanceof Error ? err.message : 'Authentication failed.';
  if (/unable to reach|took too long|network/i.test(msg)) {
    return 'Unable to reach the Launchpad server right now. Check your connection and try again.';
  }
  if (/401|invalid email or password|invalid credentials/i.test(msg)) {
    return 'Invalid email address or password. Please check and try again.';
  }
  if (/503|database temporarily unavailable/i.test(msg)) {
    return 'The service is temporarily busy. Please wait a moment and try again.';
  }
  return msg;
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
    if (loading || googleLoading) return;
    setError(null);
    if (googleConfigured === false) {
      setError(AUTH_ERROR_MESSAGES.google_not_configured);
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const nextRaw = params.get('next');
    const safeNext = sanitizeReturnPath(nextRaw);
    if (safeNext) {
      try {
        window.sessionStorage.setItem('launchpad_return_to', safeNext);
      } catch {
        // ignore storage errors
      }
    } else if (nextRaw) {
      params.delete('next');
      const nextSearch = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`);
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
      if (name.trim().length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    } else if (!password) {
      setError('Please enter your password.');
      return;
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
      setError(normalizeAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[var(--lp-bg)] text-[var(--lp-text)]">
      {/* Left Minimal Editorial Panel (Desktop Split Layout) */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between p-10 xl:p-14 bg-[var(--lp-sidebar)] border-r border-[var(--lp-divider)]">
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="inline-flex items-center gap-2.5 text-left w-fit"
        >
          <span className="w-7 h-7 rounded-[var(--lp-radius-md)] bg-[var(--lp-accent-subtle)] border border-[var(--lp-accent-border)] text-[var(--lp-accent)] flex items-center justify-center">
            <Rocket className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight">Launchpad</span>
        </button>

        <div className="space-y-8 max-w-md">
          <div className="space-y-3">
            <div className="lp-type-eyebrow text-[var(--lp-accent)]">Campus Placement Workspace</div>
            <h1 className="font-display text-3xl font-bold tracking-tight leading-tight">
              A focused home for serious preparation.
            </h1>
            <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
              Continue your DSA sheets, structured courses, SQL sandbox drills, and placement
              assessments in one persistent account.
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-[var(--lp-divider)]">
            {[
              { icon: Code2, label: 'DSA sheets, hints, notes & reference solutions' },
              { icon: BookOpen, label: 'Independent courses, guides & aptitude bank' },
              { icon: Briefcase, label: 'Core CS revision & campus assessment tracking' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 text-xs text-[var(--lp-text-secondary)]">
                  <Icon className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-xs text-[var(--lp-text-subtle)]">
          Launchpad · Independent Educational Platform
        </div>
      </aside>

      {/* Right Authentication Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-4 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-[420px] mx-auto space-y-5 lp-animate-fade-in">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Launchpad</span>
          </button>

          <div className="rounded-[var(--lp-radius-xl)] bg-[var(--lp-surface-1)] border border-[var(--lp-border)] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5 lg:hidden">
              <span className="w-7 h-7 rounded-[var(--lp-radius-md)] bg-[var(--lp-accent-subtle)] border border-[var(--lp-accent-border)] text-[var(--lp-accent)] flex items-center justify-center">
                <Rocket className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-display text-[15px] font-bold">Launchpad</span>
            </div>

            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold tracking-tight">
                {mode === 'login' ? 'Sign in to Launchpad' : 'Create your account'}
              </h2>
              <p className="text-xs text-[var(--lp-text-secondary)]">
                {mode === 'login'
                  ? 'Pick up right where you left off across sheets, courses, and progress.'
                  : 'Quick signup — you will personalize your goals right after creating your account.'}
              </p>
            </div>

            {/* Strictly two tabs: Sign In & Create Account */}
            <SegmentedControl
              ariaLabel="Authentication mode"
              size="md"
              className="w-full grid grid-cols-2"
              value={mode}
              onChange={(next) => {
                setMode(next);
                setError(null);
              }}
              items={[
                { id: 'login', label: 'Sign In' },
                { id: 'register', label: 'Create Account' },
              ]}
            />

            {/* Google OAuth Button — uses same-origin /api/auth/google */}
            <Button
              variant="secondary"
              size="lg"
              className="w-full justify-center"
              loading={googleLoading}
              disabled={loading}
              onClick={handleGoogleAuth}
              leftIcon={<GoogleGIcon />}
            >
              {googleLoading ? 'Redirecting to Google...' : 'Continue with Google'}
            </Button>

            {googleConfigured === false && (
              <p className="text-[11px] text-[var(--lp-text-subtle)] text-center -mt-2">
                Google Sign-In is not configured on this server. Use email and password below.
              </p>
            )}

            {error && (
              <div
                role="alert"
                className="px-3.5 py-2.5 rounded-[var(--lp-radius-md)] bg-[var(--lp-danger-subtle)] border border-[var(--lp-danger-border)] text-xs text-[var(--lp-danger)] leading-relaxed"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              {mode === 'register' && (
                <Input
                  id="auth-name"
                  label="Full Name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Asha Verma"
                  leftIcon={<User className="w-4 h-4" />}
                />
              )}

              <Input
                id="auth-email"
                label="Email Address"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@college.edu"
                leftIcon={<Mail className="w-4 h-4" />}
              />

              <div className="space-y-1.5">
                <Input
                  id="auth-password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  leftIcon={<Lock className="w-4 h-4" />}
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="p-1 text-[var(--lp-text-muted)] hover:text-[var(--lp-text)] transition-colors rounded-[var(--lp-radius-sm)]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  }
                />
                {mode === 'register' && password && (
                  <div className="space-y-1 pt-0.5">
                    <div className="grid grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((lvl) => (
                        <div
                          key={lvl}
                          className={`h-1 rounded-full transition-colors ${
                            pwStrength.score >= lvl ? pwStrength.toneClass : 'bg-[var(--lp-surface-3)]'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-[11px] text-[var(--lp-text-subtle)]">
                      Password strength: <span className="font-medium text-[var(--lp-text-secondary)]">{pwStrength.label}</span>
                    </div>
                  </div>
                )}
              </div>

              {mode === 'register' && (
                <Input
                  id="auth-confirm"
                  label="Confirm Password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  leftIcon={<Lock className="w-4 h-4" />}
                />
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full justify-center mt-1"
                loading={loading}
                disabled={googleLoading}
              >
                {loading
                  ? mode === 'login'
                    ? 'Signing in...'
                    : 'Creating account...'
                  : mode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
