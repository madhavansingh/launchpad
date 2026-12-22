import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  GraduationCap,
  Rocket,
  Target,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  CAREER_PATHS,
  DAILY_PROBLEM_TARGETS,
  DAILY_STUDY_TIMES,
  DSA_LEVELS,
  JOB_TYPES,
  ONBOARDING_GOALS,
  PROGRAMMING_LANGUAGES,
  dsaLevelLabel,
} from '../../data/onboardingOptions.ts';
import { Badge, Button, Input, ProgressBar, Select } from '../ui/index.ts';
import type { AuthSessionUser, ProgrammingLanguage } from '../../types/launchpad.ts';

const TOTAL_STEPS = 5;

const STEP_LABELS = ['About You', 'DSA Level', 'Goals', 'Career', 'Routine'];

export function OnboardingView() {
  const { session, setSessionDirect, startProductTour, navigate, showToast } = useApp();

  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [hasFailedOnce, setHasFailedOnce] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Step 1 — About You
  const [name, setName] = useState(session?.user.name || '');
  const [college, setCollege] = useState(session?.profile.college || '');
  const [degree, setDegree] = useState(session?.profile.degree || '');
  const [graduationYear, setGraduationYear] = useState<number>(session?.profile.graduationYear || 2027);

  // Step 2 — DSA Experience
  const [dsaLevel, setDsaLevel] = useState<string>(session?.profile.dsaLevel || '');

  // Step 3 — Learning Goals
  const [goals, setGoals] = useState<string[]>(session?.profile.onboardingGoals || []);

  // Step 4 — Career Direction
  const [careerPath, setCareerPath] = useState<string>(session?.profile.careerPath || '');
  const [companiesInput, setCompaniesInput] = useState<string>(
    (session?.profile.targetCompanies || []).join(', ')
  );
  const [jobType, setJobType] = useState<string>(session?.profile.jobType || '');

  // Step 5 — Learning Routine
  const [dailyStudyTime, setDailyStudyTime] = useState<string>(
    session?.profile.dailyStudyTime || '1 hour'
  );
  const [preferredLanguage, setPreferredLanguage] = useState<ProgrammingLanguage>(
    session?.profile.preferredLanguage || 'cpp'
  );
  const [dailyGoal, setDailyGoal] = useState<number>(session?.profile.dailyGoal || 2);

  if (!session) return null;

  const toggleGoal = (goal: string) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const validateStep = (): boolean => {
    setError(null);
    if (step === 1 && name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return false;
    }
    if (step === 2 && !dsaLevel) {
      setError('Please select your current DSA experience level to continue.');
      return false;
    }
    if (step === 3 && goals.length === 0) {
      setError('Select at least one goal so we can tailor your dashboard.');
      return false;
    }
    if (step === 4 && !careerPath) {
      setError('Please choose a career direction (or "Not decided yet").');
      return false;
    }
    if (step === 5 && !dailyStudyTime) {
      setError('Please choose your daily study availability.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleFinish = async () => {
    if (submitting) return;
    if (!validateStep()) return;
    setSubmitting(true);
    setError(null);
    setSessionExpired(false);
    try {
      const targetCompanies = companiesInput
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean)
        .slice(0, 15);
      const safeGradYear =
        Number.isFinite(graduationYear) && graduationYear >= 2000 && graduationYear <= 2040
          ? graduationYear
          : 2027;
      const res = await apiFetch<{ session: AuthSessionUser }>(
        '/api/onboarding/complete',
        {
          method: 'POST',
          body: JSON.stringify({
            name: name.trim(),
            college: college.trim(),
            degree: degree.trim(),
            graduationYear: safeGradYear,
            dsaLevel,
            onboardingGoals: goals,
            careerPath,
            targetCompanies,
            jobType,
            dailyStudyTime,
            preferredLanguage,
            dailyGoal,
          }),
        },
        20_000
      );
      setSessionDirect(res.session);
      setHasFailedOnce(false);
      setCompleted(true);
      showToast('Your Launchpad setup is saved.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save onboarding answers.';
      setHasFailedOnce(true);
      if (/authentication required|sign in/i.test(msg)) {
        setSessionExpired(true);
      }
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const langLabel =
    PROGRAMMING_LANGUAGES.find((l) => l.id === preferredLanguage)?.label || 'C++';

  // Personalized Welcome Screen after server persistence
  if (completed) {
    return (
      <div className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-text)] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl rounded-[var(--lp-radius-xl)] bg-[var(--lp-surface-1)] border border-[var(--lp-border)] p-8 sm:p-10 space-y-6 lp-animate-scale-in">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-[var(--lp-radius-lg)] bg-[var(--lp-accent-subtle)] border border-[var(--lp-accent-border)] text-[var(--lp-accent)] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="lp-type-eyebrow text-[var(--lp-accent)]">Setup Complete</div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Welcome to Launchpad.
              </h1>
            </div>
          </div>

          <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
            Your learning journey is ready. Let&apos;s take a quick look around.
          </p>

          <div className="rounded-[var(--lp-radius-lg)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-[var(--lp-text-subtle)]">DSA Level</div>
                <div className="font-semibold text-[var(--lp-text)] mt-0.5">
                  {dsaLevelLabel(dsaLevel)}
                </div>
              </div>
              <div>
                <div className="text-[var(--lp-text-subtle)]">Language</div>
                <div className="font-semibold text-[var(--lp-text)] mt-0.5">{langLabel}</div>
              </div>
              <div>
                <div className="text-[var(--lp-text-subtle)]">Daily Study Target</div>
                <div className="font-semibold text-[var(--lp-text)] mt-0.5 tabular-nums">
                  {dailyStudyTime} · {dailyGoal} problem{dailyGoal === 1 ? '' : 's'}/day
                </div>
              </div>
              <div>
                <div className="text-[var(--lp-text-subtle)]">Career Direction</div>
                <div className="font-semibold text-[var(--lp-text)] mt-0.5 truncate">
                  {careerPath}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--lp-divider)]">
              {goals.map((g) => (
                <Badge key={g} tone="accent">
                  {g}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <Button
              variant="primary"
              size="lg"
              className="flex-1 justify-center"
              leftIcon={<Compass className="w-4 h-4" />}
              onClick={() => startProductTour()}
            >
              Take Product Tour
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="flex-1 justify-center"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate('dashboard')}
            >
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-text)] flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-2xl space-y-6">
        {/* Top Progress Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-[var(--lp-radius-md)] bg-[var(--lp-accent-subtle)] border border-[var(--lp-accent-border)] text-[var(--lp-accent)] flex items-center justify-center">
                <Rocket className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <div className="font-display text-sm font-bold leading-none">Launchpad Setup</div>
                <div className="text-[11px] text-[var(--lp-text-subtle)] mt-1 tabular-nums">
                  Step {step} of {TOTAL_STEPS} · {STEP_LABELS[step - 1]}
                </div>
              </div>
            </div>
            <span className="font-mono text-xs text-[var(--lp-accent)] tabular-nums">
              {Math.round((step / TOTAL_STEPS) * 100)}%
            </span>
          </div>

          <ProgressBar value={step} max={TOTAL_STEPS} size="sm" />

          <div className="hidden sm:grid grid-cols-5 gap-2">
            {STEP_LABELS.map((label, idx) => {
              const stepNum = idx + 1;
              const isCurrent = stepNum === step;
              const isDone = stepNum < step;
              return (
                <div
                  key={label}
                  className={`text-[11px] font-medium flex items-center gap-1.5 ${
                    isCurrent
                      ? 'text-[var(--lp-accent)]'
                      : isDone
                      ? 'text-[var(--lp-text-secondary)]'
                      : 'text-[var(--lp-text-muted)]'
                  }`}
                >
                  <span className="font-mono text-[10px]">0{stepNum}</span>
                  <span className="truncate">{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wizard Surface */}
        <div
          key={step}
          className="rounded-[var(--lp-radius-xl)] bg-[var(--lp-surface-1)] border border-[var(--lp-border)] p-6 sm:p-8 space-y-6 lp-animate-fade-in"
        >
          {error && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-[var(--lp-radius-md)] bg-[var(--lp-danger-subtle)] border border-[var(--lp-danger-border)] text-xs text-[var(--lp-danger)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <span>{error}</span>
              {sessionExpired && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => navigate('auth', { authMode: 'login' })}
                >
                  Sign In Again
                </Button>
              )}
            </div>
          )}

          {/* STEP 1 — About You */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 lp-type-eyebrow text-[var(--lp-accent)]">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>About You</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Let&apos;s get to know you.
                </h1>
                <p className="text-sm text-[var(--lp-text-secondary)]">
                  We pre-filled your name. Add your college details if you&apos;d like.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    id="onb-name"
                    label="Full Name *"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    id="onb-college"
                    label="College / University"
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. NIT Trichy, VIT Vellore"
                  />
                </div>
                <Input
                  id="onb-degree"
                  label="Degree / Course"
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="e.g. B.Tech CSE, MCA"
                />
                <Input
                  id="onb-year"
                  label="Graduation Year"
                  type="number"
                  min={2020}
                  max={2035}
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(Number(e.target.value))}
                  className="tabular-nums"
                />
              </div>
            </div>
          )}

          {/* STEP 2 — DSA Experience */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 lp-type-eyebrow text-[var(--lp-accent)]">
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>DSA Experience</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Where are you in your coding journey?
                </h1>
                <p className="text-sm text-[var(--lp-text-secondary)]">
                  This shapes your recommended starting path and daily difficulty mix.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3" role="radiogroup" aria-label="DSA experience level">
                {DSA_LEVELS.map((lvl) => {
                  const selected = dsaLevel === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setDsaLevel(lvl.id)}
                      className={`p-4 rounded-[var(--lp-radius-lg)] border text-left transition-colors ${
                        selected
                          ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)]'
                          : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)]/60 hover:border-[var(--lp-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--lp-text)]">{lvl.title}</span>
                        {selected && (
                          <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs text-[var(--lp-text-secondary)] mt-1.5 leading-relaxed">
                        {lvl.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3 — Learning Goals */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 lp-type-eyebrow text-[var(--lp-accent)]">
                  <Target className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Learning Goals</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  What do you want to achieve?
                </h1>
                <p className="text-sm text-[var(--lp-text-secondary)]">
                  Choose every goal that applies right now.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {ONBOARDING_GOALS.map((goal) => {
                  const selected = goals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleGoal(goal)}
                      className={`px-3.5 py-3 rounded-[var(--lp-radius-md)] border text-left text-xs sm:text-[13px] font-medium flex items-center gap-2.5 transition-colors ${
                        selected
                          ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-text)]'
                          : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)]/50 text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-[var(--lp-radius-sm)] flex items-center justify-center shrink-0 border transition-colors ${
                          selected
                            ? 'bg-[var(--lp-accent)] border-[var(--lp-accent)] text-[var(--lp-accent-ink)]'
                            : 'border-[var(--lp-border-strong)]'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3" />}
                      </span>
                      <span>{goal}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4 — Career Direction */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 lp-type-eyebrow text-[var(--lp-accent)]">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Career Direction</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  What kind of career are you preparing for?
                </h1>
                <p className="text-sm text-[var(--lp-text-secondary)]">
                  Select a target direction. Companies and job type are optional.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5" role="radiogroup" aria-label="Career direction">
                {CAREER_PATHS.map((cp) => {
                  const selected = careerPath === cp;
                  return (
                    <button
                      key={cp}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setCareerPath(cp)}
                      className={`px-3.5 py-3 rounded-[var(--lp-radius-md)] border text-left text-sm font-medium flex items-center justify-between gap-2 transition-colors ${
                        selected
                          ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-text)]'
                          : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)]/50 text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                      }`}
                    >
                      <span>{cp}</span>
                      {selected && (
                        <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <Input
                  id="onb-companies"
                  label="Target companies (optional)"
                  type="text"
                  value={companiesInput}
                  onChange={(e) => setCompaniesInput(e.target.value)}
                  placeholder="e.g. Microsoft, Atlassian, TCS"
                />
                <Select
                  id="onb-jobtype"
                  label="Preferred job type (optional)"
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  options={[
                    { value: '', label: 'Select job type' },
                    ...JOB_TYPES.map((jt) => ({ value: jt, label: jt })),
                  ]}
                />
              </div>
            </div>
          )}

          {/* STEP 5 — Learning Routine */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 lp-type-eyebrow text-[var(--lp-accent)]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Learning Routine</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Build a routine you can actually follow.
                </h1>
                <p className="text-sm text-[var(--lp-text-secondary)]">
                  You can adjust these anytime inside Profile &amp; Settings.
                </p>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                  Daily study availability
                </span>
                <div className="flex flex-wrap gap-2">
                  {DAILY_STUDY_TIMES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={dailyStudyTime === t}
                      onClick={() => setDailyStudyTime(t)}
                      className={`px-3.5 py-2 rounded-[var(--lp-radius-md)] border text-xs font-semibold transition-colors ${
                        dailyStudyTime === t
                          ? 'border-[var(--lp-accent)] bg-[var(--lp-accent)] text-[var(--lp-accent-ink)]'
                          : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                    Preferred language
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PROGRAMMING_LANGUAGES.map((lang) => (
                      <button
                        key={lang.id}
                        type="button"
                        aria-pressed={preferredLanguage === lang.id}
                        onClick={() => setPreferredLanguage(lang.id)}
                        className={`px-3 py-2 rounded-[var(--lp-radius-md)] border text-xs font-semibold transition-colors ${
                          preferredLanguage === lang.id
                            ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                            : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                    Daily DSA goal
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {DAILY_PROBLEM_TARGETS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={dailyGoal === n}
                        onClick={() => setDailyGoal(n)}
                        className={`px-3 py-2 rounded-[var(--lp-radius-md)] border text-xs font-semibold tabular-nums transition-colors ${
                          dailyGoal === n
                            ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                            : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:border-[var(--lp-border-strong)] hover:text-[var(--lp-text)]'
                        }`}
                      >
                        {n} problem{n === 1 ? '' : 's'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[var(--lp-radius-lg)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] p-4 space-y-1.5">
                <div className="text-xs font-semibold text-[var(--lp-text)]">Personalized Summary</div>
                <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed tabular-nums">
                  {dsaLevelLabel(dsaLevel)} · {careerPath || 'Exploring'} · {dailyStudyTime}/day ·{' '}
                  {dailyGoal} problem{dailyGoal === 1 ? '' : 's'}/day in {langLabel} ({goals.length}{' '}
                  goal{goals.length === 1 ? '' : 's'} selected)
                </p>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--lp-divider)]">
            <Button
              variant="secondary"
              size="sm"
              disabled={step === 1 || submitting}
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              onClick={() => {
                setError(null);
                setStep((s) => Math.max(1, s - 1));
              }}
            >
              Back
            </Button>

            {step < TOTAL_STEPS ? (
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={handleNext}
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                loading={submitting}
                rightIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                onClick={() => void handleFinish()}
              >
                {submitting
                  ? 'Saving setup...'
                  : hasFailedOnce
                  ? 'Retry Save'
                  : 'Complete Setup'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
