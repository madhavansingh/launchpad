import React, { useState } from 'react';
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
  Sparkles,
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
import type { AuthSessionUser, ProgrammingLanguage } from '../../types/launchpad.ts';

const TOTAL_STEPS = 5;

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

  // Step 2 — Current DSA Level
  const [dsaLevel, setDsaLevel] = useState<string>(session?.profile.dsaLevel || '');

  // Step 3 — Main Goals (multi-select)
  const [goals, setGoals] = useState<string[]>(session?.profile.onboardingGoals || []);

  // Step 4 — Career Targets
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
      setError('Please select your current DSA level to continue.');
      return false;
    }
    if (step === 3 && goals.length === 0) {
      setError('Select at least one goal so we can personalize your experience.');
      return false;
    }
    if (step === 4 && !careerPath) {
      setError('Please pick a preferred career path (or "Not decided yet").');
      return false;
    }
    if (step === 5 && !dailyStudyTime) {
      setError('Please choose how much time you can study daily.');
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
      showToast('Your personalized Launchpad plan is ready!', 'success');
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

  // Welcome Screen after completing the 5 questions
  if (completed) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F19] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm p-8 sm:p-10 text-center space-y-6">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#635BFF]/10 text-[#635BFF] flex items-center justify-center">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
              Welcome to Launchpad, {name.trim().split(' ')[0]}!
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8] max-w-lg mx-auto">
              Your personalized journey to becoming placement-ready starts here.
            </p>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] p-5 text-left space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#635BFF]">
              Your Personalized Plan Summary
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[#64748B] dark:text-[#94A3B8]">Current level:</span>{' '}
                <span className="font-semibold">{dsaLevelLabel(dsaLevel)}</span>
              </div>
              <div>
                <span className="text-[#64748B] dark:text-[#94A3B8]">Career path:</span>{' '}
                <span className="font-semibold">{careerPath}</span>
              </div>
              <div>
                <span className="text-[#64748B] dark:text-[#94A3B8]">Daily routine:</span>{' '}
                <span className="font-semibold">
                  {dailyStudyTime} · {dailyGoal} problem{dailyGoal === 1 ? '' : 's'}/day
                </span>
              </div>
              <div>
                <span className="text-[#64748B] dark:text-[#94A3B8]">Language:</span>{' '}
                <span className="font-semibold uppercase">{preferredLanguage === 'cpp' ? 'C++' : preferredLanguage}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {goals.map((g) => (
                <span
                  key={g}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#635BFF]/10 text-[#635BFF] dark:bg-[#635BFF]/20 dark:text-[#A5A0FF]"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startProductTour()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#635BFF] hover:bg-[#5249F5] text-white text-sm font-semibold transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Start Guided Tour</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF] text-sm font-medium transition-colors"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F19] flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-2xl space-y-6">
        {/* Brand Header & Progress */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#635BFF] text-white flex items-center justify-center">
              <Rocket className="w-4 h-4" />
            </span>
            <div>
              <div className="font-display text-base font-bold leading-none">Launchpad</div>
              <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                Quick Setup · Step {step} of {TOTAL_STEPS}
              </div>
            </div>
          </div>
          <span className="font-mono text-xs font-semibold text-[#635BFF]">{progressPct}%</span>
        </div>

        <div className="h-1.5 rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
          <div
            className="h-full bg-[#635BFF] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Wizard Card */}
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm p-6 sm:p-8 space-y-6">
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <span>{error}</span>
              {sessionExpired && (
                <button
                  type="button"
                  onClick={() => navigate('auth', { authMode: 'login' })}
                  className="px-3 py-1 rounded-lg bg-rose-600 text-white font-semibold shrink-0 hover:bg-rose-700"
                >
                  Sign In Again
                </button>
              )}
            </div>
          )}

          {/* STEP 1 — About You */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                  <GraduationCap className="w-4 h-4" />
                  <span>About You</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Let&apos;s get to know you!
                </h1>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                  We&apos;ve pre-filled what we already know. Add your college details if you&apos;d like.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    College / University
                  </label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. NIT Trichy, VIT Vellore"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Current Degree / Course
                  </label>
                  <input
                    type="text"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    placeholder="e.g. B.Tech CSE, MCA"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Graduation Year
                  </label>
                  <input
                    type="number"
                    min={2020}
                    max={2035}
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm tabular-nums"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — Your Current DSA Level */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                  <Code2 className="w-4 h-4" />
                  <span>Experience Level</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Where are you in your coding journey?
                </h1>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                  We&apos;ll recommend the right starting point for your practice.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {DSA_LEVELS.map((lvl) => {
                  const selected = dsaLevel === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setDsaLevel(lvl.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selected
                          ? 'border-[#635BFF] bg-[#635BFF]/8 dark:bg-[#635BFF]/15 ring-1 ring-[#635BFF]'
                          : 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">{lvl.title}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-[#635BFF]" />}
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1.5">
                        {lvl.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3 — Your Main Goals */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                  <Target className="w-4 h-4" />
                  <span>Your Goals</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  What do you want to achieve with Launchpad?
                </h1>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                  Select as many goals as you like.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {ONBOARDING_GOALS.map((goal) => {
                  const selected = goals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleGoal(goal)}
                      className={`px-4 py-3 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center gap-2.5 transition-all ${
                        selected
                          ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A5A0FF]'
                          : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#334155] dark:text-[#CBD5E1] hover:border-[#635BFF]/50'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          selected
                            ? 'bg-[#635BFF] border-[#635BFF] text-white'
                            : 'border-[#CBD5E1] dark:border-[#475569]'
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

          {/* STEP 4 — Your Career Targets */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                  <Compass className="w-4 h-4" />
                  <span>Career Direction</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Where do you want to go?
                </h1>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                  Pick a career direction and optional target companies.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {CAREER_PATHS.map((cp) => {
                  const selected = careerPath === cp;
                  return (
                    <button
                      key={cp}
                      type="button"
                      onClick={() => setCareerPath(cp)}
                      className={`px-4 py-3 rounded-xl border text-left text-sm font-medium flex items-center justify-between transition-all ${
                        selected
                          ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A5A0FF]'
                          : 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]/50'
                      }`}
                    >
                      <span>{cp}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-[#635BFF]" />}
                    </button>
                  );
                })}
              </div>
              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Target Companies <span className="text-[#94A3B8]">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={companiesInput}
                    onChange={(e) => setCompaniesInput(e.target.value)}
                    placeholder="e.g. Microsoft, Atlassian, TCS"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Preferred Job Type <span className="text-[#94A3B8]">(optional)</span>
                  </label>
                  <select
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                  >
                    <option value="">Select job type</option>
                    {JOB_TYPES.map((jt) => (
                      <option key={jt} value={jt}>
                        {jt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5 — Your Learning Routine */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF]">
                  <Clock className="w-4 h-4" />
                  <span>Daily Routine</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Let&apos;s build your learning routine.
                </h1>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                  Consistency beats intensity. You can change these anytime in Profile &amp; Settings.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-2">
                  How much time can you study daily?
                </label>
                <div className="flex flex-wrap gap-2">
                  {DAILY_STUDY_TIMES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setDailyStudyTime(t)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                        dailyStudyTime === t
                          ? 'border-[#635BFF] bg-[#635BFF] text-white'
                          : 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-2">
                    Preferred Programming Language
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {PROGRAMMING_LANGUAGES.map((lang) => (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() => setPreferredLanguage(lang.id)}
                        className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                          preferredLanguage === lang.id
                            ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A5A0FF]'
                            : 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-2">
                    Daily DSA Problem Target
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {DAILY_PROBLEM_TARGETS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setDailyGoal(n)}
                        className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                          dailyGoal === n
                            ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A5A0FF]'
                            : 'border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF]'
                        }`}
                      >
                        {n} problem{n === 1 ? '' : 's'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] p-4 text-xs space-y-1">
                <div className="font-semibold text-[#111827] dark:text-[#F8FAFC]">Quick Summary</div>
                <p className="text-[#64748B] dark:text-[#94A3B8]">
                  {dsaLevelLabel(dsaLevel)} · {careerPath || 'Exploring paths'} · {dailyStudyTime}/day ·{' '}
                  {dailyGoal} problem{dailyGoal === 1 ? '' : 's'}/day in{' '}
                  {PROGRAMMING_LANGUAGES.find((l) => l.id === preferredLanguage)?.label} ({goals.length}{' '}
                  goal{goals.length === 1 ? '' : 's'} selected)
                </p>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B]">
            <button
              type="button"
              disabled={step === 1 || submitting}
              onClick={() => {
                setError(null);
                setStep((s) => Math.max(1, s - 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleFinish()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold transition-colors disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? 'Saving your preferences...'
                    : hasFailedOnce
                    ? 'Retry Save'
                    : 'Finish Setup'}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
