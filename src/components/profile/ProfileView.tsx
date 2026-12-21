import React, { useEffect, useState } from 'react';
import {
  Award,
  Bookmark,
  Check,
  Compass,
  Flame,
  Lock,
  LogOut,
  Save,
  ShieldCheck,
  Sliders,
  User,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  CAREER_PATHS,
  DAILY_STUDY_TIMES,
  DSA_LEVELS,
  FALLBACK_AVATAR,
  JOB_TYPES,
  ONBOARDING_GOALS,
  PRESET_AVATARS,
  PROGRAMMING_LANGUAGES,
  isValidAvatarUrl,
} from '../../data/onboardingOptions.ts';
import type { AuthSessionUser, ProgrammingLanguage } from '../../types/launchpad.ts';

export function ProfileView() {
  const {
    session,
    setSessionDirect,
    problems,
    userProgress,
    userBookmarks,
    navigate,
    showToast,
    startProductTour,
    logout,
    loggingOut,
  } = useApp();

  // Personal Information
  const [name, setName] = useState(session?.user.name || '');
  const [avatarUrl, setAvatarUrl] = useState(session?.profile.avatarUrl || FALLBACK_AVATAR);
  const [avatarError, setAvatarError] = useState(false);
  const [showCustomUrl, setShowCustomUrl] = useState(false);
  const [college, setCollege] = useState(session?.profile.college || '');
  const [degree, setDegree] = useState(session?.profile.degree || '');
  const [graduationYear, setGraduationYear] = useState<number>(
    session?.profile.graduationYear || 2027
  );

  // Learning Preferences (synchronized with Onboarding)
  const [preferredLanguage, setPreferredLanguage] = useState<ProgrammingLanguage>(
    session?.profile.preferredLanguage || 'cpp'
  );
  const [dsaLevel, setDsaLevel] = useState(session?.profile.dsaLevel || '');
  const [dailyGoal, setDailyGoal] = useState<number>(session?.profile.dailyGoal || 2);
  const [dailyStudyTime, setDailyStudyTime] = useState(session?.profile.dailyStudyTime || '');
  const [onboardingGoals, setOnboardingGoals] = useState<string[]>(
    session?.profile.onboardingGoals || []
  );
  const [careerPath, setCareerPath] = useState(session?.profile.careerPath || '');
  const [jobType, setJobType] = useState(session?.profile.jobType || '');
  const [companiesInput, setCompaniesInput] = useState(
    (session?.profile.targetCompanies || []).join(', ')
  );
  const [learningGoals, setLearningGoals] = useState(session?.profile.learningGoals || '');

  const [savingPersonal, setSavingPersonal] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);

  // Security
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changingPwd, setChangingPwd] = useState(false);

  useEffect(() => {
    setAvatarError(false);
  }, [avatarUrl]);

  if (!session) return null;

  const solvedProblems = problems.filter((p) => userProgress[p.id]?.solved);
  const bookmarkedProblems = problems.filter((p) => userBookmarks.includes(p.id));
  const providers = session.user.authProviders || ['password'];
  const hasGoogle = providers.includes('google');
  const hasPassword = session.user.hasPassword !== false;
  const roleLabel =
    session.user.role === 'admin'
      ? 'Administrator'
      : session.user.role === 'teacher'
      ? 'Teacher'
      : 'Student';

  const previewAvatar =
    !avatarError && isValidAvatarUrl(avatarUrl) ? avatarUrl : FALLBACK_AVATAR;

  const toggleGoal = (goal: string) => {
    setOnboardingGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handleSavePersonal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (avatarUrl.trim() && !isValidAvatarUrl(avatarUrl)) {
      showToast('Please enter a valid http(s) image URL or pick a preset avatar.', 'error');
      return;
    }
    setSavingPersonal(true);
    try {
      const res = await apiFetch<{ session: AuthSessionUser }>('/api/profile', {
        method: 'PUT',
        body: JSON.stringify({
          name: name.trim(),
          avatarUrl: avatarUrl.trim() || FALLBACK_AVATAR,
          college: college.trim(),
          degree: degree.trim(),
          graduationYear,
        }),
      });
      setSessionDirect(res.session);
      showToast('Personal information saved.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update personal info.', 'error');
    } finally {
      setSavingPersonal(false);
    }
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPrefs(true);
    try {
      const targetCompanies = companiesInput
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean)
        .slice(0, 15);
      const summaryNotes = learningGoals.trim() || onboardingGoals.join(', ').slice(0, 400);
      const res = await apiFetch<{ session: AuthSessionUser }>('/api/profile', {
        method: 'PUT',
        body: JSON.stringify({
          preferredLanguage,
          dsaLevel,
          dailyGoal,
          dailyStudyTime,
          onboardingGoals,
          careerPath,
          jobType,
          targetCompanies,
          learningGoals: summaryNotes,
        }),
      });
      setSessionDirect(res.session);
      showToast('Learning preferences saved.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update preferences.', 'error');
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangingPwd(true);
    try {
      await apiFetch('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      showToast('Password changed successfully.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to change password.', 'error');
    } finally {
      setChangingPwd(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Profile &amp; Settings</h1>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">
            Manage your profile, learning preferences, progress, and account security.
          </p>
        </div>
        <button
          type="button"
          onClick={() => startProductTour()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] hover:border-[#635BFF] text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <Compass className="w-4 h-4 text-[#635BFF]" />
          <span>Take Product Tour</span>
        </button>
      </div>

      {/* 1. Profile Overview Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={previewAvatar}
            alt={session.user.name}
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#635BFF]/25 shrink-0"
          />
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-bold truncate">{session.user.name}</h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#635BFF]/10 text-[#635BFF] dark:bg-[#635BFF]/20 dark:text-[#A5A0FF]">
                {roleLabel}
              </span>
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
              {session.user.email}
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              {session.profile.college || 'College not set'}
              {session.profile.degree ? ` · ${session.profile.degree}` : ''} · Class of{' '}
              {session.profile.graduationYear}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:flex items-center gap-6 tabular-nums border-t lg:border-t-0 pt-4 lg:pt-0 border-[#E2E8F0] dark:border-[#1E293B]">
          <div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Solved</div>
            <div className="font-display text-2xl font-bold">{solvedProblems.length}</div>
          </div>
          <div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Streak</div>
            <div className="font-display text-2xl font-bold inline-flex items-center gap-1">
              <Flame className="w-5 h-5 text-amber-500" />
              <span>{session.profile.currentStreak}d</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Badges</div>
            <div className="font-display text-2xl font-bold">{session.achievements.length}</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Personal Info + Learning Preferences */}
        <div className="lg:col-span-7 space-y-6">
          {/* 2. Personal Information */}
          <form
            onSubmit={handleSavePersonal}
            className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-5"
          >
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <User className="w-4 h-4 text-[#635BFF]" />
              <span>Personal Information</span>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                Profile Avatar
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src={previewAvatar}
                  alt="Current preview"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="w-12 h-12 rounded-full object-cover border border-[#CBD5E1] dark:border-[#334155]"
                />
                <div className="flex items-center gap-2">
                  {PRESET_AVATARS.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setAvatarUrl(url)}
                      className={`rounded-full p-0.5 border-2 transition-colors ${
                        avatarUrl === url ? 'border-[#635BFF]' : 'border-transparent hover:border-[#CBD5E1]'
                      }`}
                    >
                      <img
                        src={url}
                        alt="Avatar option"
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowCustomUrl((v) => !v)}
                  className="text-xs font-medium text-[#635BFF] hover:underline ml-auto"
                >
                  {showCustomUrl ? 'Hide custom URL' : 'Use custom URL'}
                </button>
              </div>
              {showCustomUrl && (
                <div className="space-y-1">
                  <input
                    type="url"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs"
                  />
                  {avatarError && (
                    <p className="text-[11px] text-amber-600 dark:text-amber-400">
                      Image could not be loaded — showing fallback avatar.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  College / University
                </label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. NIT Trichy"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Degree / Course
                </label>
                <input
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="e.g. B.Tech CSE"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Graduation Year
                </label>
                <input
                  type="number"
                  min={2000}
                  max={2035}
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm tabular-nums"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingPersonal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{savingPersonal ? 'Saving...' : 'Save Personal Info'}</span>
            </button>
          </form>

          {/* 3. Learning Preferences */}
          <form
            onSubmit={handleSavePreferences}
            className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-5"
          >
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <Sliders className="w-4 h-4 text-[#635BFF]" />
              <span>Learning Preferences</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Preferred Language
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as ProgrammingLanguage)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                >
                  {PROGRAMMING_LANGUAGES.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Current DSA Level
                </label>
                <select
                  value={dsaLevel}
                  onChange={(e) => setDsaLevel(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                >
                  <option value="">Select level</option>
                  {DSA_LEVELS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Daily Study Availability
                </label>
                <select
                  value={dailyStudyTime}
                  onChange={(e) => setDailyStudyTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                >
                  <option value="">Select daily time</option>
                  {DAILY_STUDY_TIMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Daily Problem Goal
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Career Interest
                </label>
                <select
                  value={careerPath}
                  onChange={(e) => setCareerPath(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
                >
                  <option value="">Select path</option>
                  {CAREER_PATHS.map((cp) => (
                    <option key={cp} value={cp}>
                      {cp}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Preferred Job Type
                </label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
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

            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-2">
                Learning Goals
              </label>
              <div className="flex flex-wrap gap-2">
                {ONBOARDING_GOALS.map((g) => {
                  const selected = onboardingGoals.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => toggleGoal(g)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A5A0FF]'
                          : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8] hover:border-[#635BFF]/50'
                      }`}
                    >
                      {selected && <Check className="w-3 h-3" />}
                      <span>{g}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">
                Target Companies (comma-separated, optional)
              </label>
              <input
                type="text"
                value={companiesInput}
                onChange={(e) => setCompaniesInput(e.target.value)}
                placeholder="Google, Microsoft, Amazon"
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">
                Personal Goal Note
              </label>
              <textarea
                rows={2}
                value={learningGoals}
                onChange={(e) => setLearningGoals(e.target.value)}
                placeholder="Any specific placement notes or milestones..."
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={savingPrefs}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{savingPrefs ? 'Saving...' : 'Save Preferences'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Progress + Achievements + Bookmarks + Account & Security */}
        <div className="lg:col-span-5 space-y-6">
          {/* 4. Learning Progress Summary */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-4">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <Award className="w-4 h-4 text-[#635BFF]" />
              <span>Learning Progress</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center tabular-nums">
              <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                <div className="font-display text-lg font-bold">{solvedProblems.length}</div>
                <div className="text-[11px] text-[#64748B]">Solved</div>
              </div>
              <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                <div className="font-display text-lg font-bold">{session.profile.currentStreak}d</div>
                <div className="text-[11px] text-[#64748B]">Current</div>
              </div>
              <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                <div className="font-display text-lg font-bold">{session.profile.longestStreak}d</div>
                <div className="text-[11px] text-[#64748B]">Best Streak</div>
              </div>
            </div>

            {session.achievements.length === 0 ? (
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Solve problems and build streaks to unlock achievement badges.
              </p>
            ) : (
              <div className="space-y-2">
                {session.achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]"
                  >
                    <div className="text-xs font-semibold">{ach.title}</div>
                    <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                      {ach.description}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <Bookmark className="w-4 h-4 text-[#635BFF]" />
              <span>Bookmarked Questions ({bookmarkedProblems.length})</span>
            </div>
            {bookmarkedProblems.length === 0 ? (
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                No bookmarked problems yet. Bookmark questions from DSA Sheets or Practice to save them here.
              </p>
            ) : (
              <div className="space-y-1.5">
                {bookmarkedProblems.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigate('problem', { problemSlug: p.slug })}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#0B0F19] hover:border-[#635BFF] border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-medium"
                  >
                    <span className="truncate">{p.title}</span>
                    <span className="text-[#64748B] shrink-0 ml-2">{p.difficulty}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 5. Account & Security */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-4">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <ShieldCheck className="w-4 h-4 text-[#635BFF]" />
              <span>Account &amp; Security</span>
            </div>

            <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#64748B]">Email</span>
                <span className="font-medium truncate">{session.user.email}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#64748B]">Sign-in method</span>
                <span className="font-medium">
                  {hasGoogle && hasPassword
                    ? 'Google & Email/Password'
                    : hasGoogle
                    ? 'Google Account'
                    : 'Email & Password'}
                </span>
              </div>
            </div>

            {hasPassword ? (
              <form onSubmit={handleChangePassword} className="space-y-3 pt-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#334155] dark:text-[#CBD5E1]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Change Password</span>
                </div>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Current password"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password (min 6 chars)"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs"
                />
                <button
                  type="submit"
                  disabled={changingPwd}
                  className="px-4 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#635BFF] text-xs font-semibold disabled:opacity-60"
                >
                  {changingPwd ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            ) : (
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Your account is secured via Google Sign-In. Password changes are managed directly in your Google Account.
              </p>
            )}

            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <button
                type="button"
                disabled={loggingOut}
                onClick={() => void logout()}
                className="w-full py-2.5 px-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" />
                <span>{loggingOut ? 'Signing out...' : 'Log Out of Launchpad'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
