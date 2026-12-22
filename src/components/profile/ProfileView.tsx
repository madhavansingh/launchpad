import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Bookmark,
  Check,
  Compass,
  FileText,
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
import type { AuthSessionUser, Difficulty, ProgrammingLanguage } from '../../types/launchpad.ts';
import {
  Badge,
  Button,
  ConfirmationDialog,
  EmptyState,
  Input,
  PageContainer,
  PageHeader,
  Select,
  Skeleton,
  Tabs,
} from '../ui/index.ts';

type ProfileTab = 'overview' | 'personal' | 'preferences' | 'saved' | 'security';

interface SavedResources {
  bookmarks: Array<{
    problemId: string;
    slug: string;
    title: string;
    difficulty: Difficulty;
    topicTags: string[];
    createdAt: string;
  }>;
  notes: Array<{
    problemId: string;
    slug: string;
    title: string;
    difficulty: Difficulty;
    content: string;
    updatedAt: string;
  }>;
}

function difficultyTone(d: Difficulty): 'success' | 'warning' | 'danger' {
  if (d === 'Easy') return 'success';
  if (d === 'Medium') return 'warning';
  return 'danger';
}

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

  const [tab, setTab] = useState<ProfileTab>('overview');
  const [logoutOpen, setLogoutOpen] = useState(false);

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

  // Learning Preferences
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

  // Saved Resources
  const [saved, setSaved] = useState<SavedResources | null>(null);
  const [loadingSaved, setLoadingSaved] = useState(false);
  const [earnedCount, setEarnedCount] = useState<number>(session?.achievements.length || 0);

  // Security
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changingPwd, setChangingPwd] = useState(false);

  useEffect(() => {
    setAvatarError(false);
  }, [avatarUrl]);

  useEffect(() => {
    if (!session) return;
    setName(session.user.name);
    setAvatarUrl(session.profile.avatarUrl || FALLBACK_AVATAR);
    setCollege(session.profile.college || '');
    setDegree(session.profile.degree || '');
    setGraduationYear(session.profile.graduationYear || 2027);
    setPreferredLanguage(session.profile.preferredLanguage || 'cpp');
    setDsaLevel(session.profile.dsaLevel || '');
    setDailyGoal(session.profile.dailyGoal || 2);
    setDailyStudyTime(session.profile.dailyStudyTime || '');
    setOnboardingGoals(session.profile.onboardingGoals || []);
    setCareerPath(session.profile.careerPath || '');
    setJobType(session.profile.jobType || '');
    setCompaniesInput((session.profile.targetCompanies || []).join(', '));
    setLearningGoals(session.profile.learningGoals || '');
  }, [session?.user.id]);

  useEffect(() => {
    if (!session) return;
    void apiFetch<{ summary: { earned: number } }>('/api/achievements')
      .then((res) => setEarnedCount(res.summary.earned))
      .catch(() => setEarnedCount(session.achievements.length));
  }, [session?.user.id]);

  useEffect(() => {
    if (tab !== 'saved' || !session) return;
    setLoadingSaved(true);
    void apiFetch<SavedResources>('/api/profile/saved')
      .then(setSaved)
      .catch(() => showToast('Unable to load saved resources.', 'error'))
      .finally(() => setLoadingSaved(false));
  }, [tab, session?.user.id]);

  const solvedCount = useMemo(
    () => problems.filter((p) => userProgress[p.id]?.solved).length,
    [problems, userProgress]
  );

  if (!session) return null;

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

  const resetPersonalForm = () => {
    setName(session.user.name);
    setAvatarUrl(session.profile.avatarUrl || FALLBACK_AVATAR);
    setCollege(session.profile.college || '');
    setDegree(session.profile.degree || '');
    setGraduationYear(session.profile.graduationYear || 2027);
    setShowCustomUrl(false);
  };

  const resetPrefsForm = () => {
    setPreferredLanguage(session.profile.preferredLanguage || 'cpp');
    setDsaLevel(session.profile.dsaLevel || '');
    setDailyGoal(session.profile.dailyGoal || 2);
    setDailyStudyTime(session.profile.dailyStudyTime || '');
    setOnboardingGoals(session.profile.onboardingGoals || []);
    setCareerPath(session.profile.careerPath || '');
    setJobType(session.profile.jobType || '');
    setCompaniesInput((session.profile.targetCompanies || []).join(', '));
    setLearningGoals(session.profile.learningGoals || '');
  };

  const handleSavePersonal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      showToast('Full name must be at least 2 characters.', 'error');
      return;
    }
    if (avatarUrl.trim() && !isValidAvatarUrl(avatarUrl)) {
      showToast('Enter a valid http(s) image URL or choose a preset avatar.', 'error');
      return;
    }
    if (graduationYear < 2000 || graduationYear > 2040) {
      showToast('Graduation year must be between 2000 and 2040.', 'error');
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
      showToast(err instanceof Error ? err.message : 'Failed to save personal info.', 'error');
    } finally {
      setSavingPersonal(false);
    }
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    if (dailyGoal < 1 || dailyGoal > 20) {
      showToast('Daily problem goal must be between 1 and 20.', 'error');
      return;
    }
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
      showToast('Learning preferences updated across your workspace.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save preferences.', 'error');
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast('New password must be at least 6 characters.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('New password confirmation does not match.', 'error');
      return;
    }
    setChangingPwd(true);
    try {
      await apiFetch('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      showToast('Password updated successfully.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update password.', 'error');
    } finally {
      setChangingPwd(false);
    }
  };

  const toggleGoal = (goal: string) => {
    setOnboardingGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Account Centre"
        title="Profile & Settings"
        description="Manage your Launchpad identity, learning preferences, saved problems and notes, and account security."
        actions={
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Compass className="w-3.5 h-3.5" />}
            onClick={() => startProductTour()}
          >
            Product Tour
          </Button>
        }
      />

      {/* Profile Header Strip */}
      <div className="p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={previewAvatar}
            alt={session.user.name}
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="w-16 h-16 rounded-full object-cover border border-[var(--lp-accent-border)] shrink-0"
          />
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-bold text-[var(--lp-text)] truncate">
                {session.user.name}
              </h2>
              <Badge tone="accent">{roleLabel}</Badge>
            </div>
            <div className="text-xs text-[var(--lp-text-subtle)] truncate">{session.user.email}</div>
            <div className="text-xs text-[var(--lp-text-secondary)]">
              {session.profile.college || 'College not set'}
              {session.profile.degree ? ` · ${session.profile.degree}` : ''} · Class of{' '}
              {session.profile.graduationYear}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 border-t lg:border-t-0 pt-4 lg:pt-0 border-[var(--lp-divider)] tabular-nums">
          <div>
            <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Solved</div>
            <div className="font-display text-xl font-semibold text-[var(--lp-text)] mt-0.5">
              {solvedCount}
            </div>
          </div>
          <div>
            <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Streak</div>
            <div className="font-display text-xl font-semibold text-[var(--lp-accent)] mt-0.5 inline-flex items-center gap-1">
              <Flame className="w-4 h-4" aria-hidden="true" />
              {session.profile.currentStreak}d
            </div>
          </div>
          <div>
            <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Bookmarked</div>
            <div className="font-display text-xl font-semibold text-[var(--lp-text)] mt-0.5">
              {userBookmarks.length}
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setTab('personal')}
          >
            Edit Profile
          </Button>
        </div>
      </div>

      <Tabs
        items={[
          { id: 'overview', label: 'Overview', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'personal', label: 'Personal Info' },
          { id: 'preferences', label: 'Learning Preferences', icon: <Sliders className="w-3.5 h-3.5" /> },
          { id: 'saved', label: 'Saved Resources', icon: <Bookmark className="w-3.5 h-3.5" />, count: userBookmarks.length },
          { id: 'security', label: 'Security & Account', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
        ]}
        value={tab}
        onChange={(v) => setTab(v as ProfileTab)}
      />

      {tab === 'overview' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
            <h3 className="lp-type-section-title">Preparation Profile</h3>
            <dl className="grid sm:grid-cols-2 gap-4 text-xs">
              <div>
                <dt className="text-[var(--lp-text-subtle)]">Preferred Language</dt>
                <dd className="font-medium text-[var(--lp-text)] mt-0.5 uppercase font-mono">
                  {session.profile.preferredLanguage}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--lp-text-subtle)]">Experience Level</dt>
                <dd className="font-medium text-[var(--lp-text)] mt-0.5 capitalize">
                  {session.profile.dsaLevel ? session.profile.dsaLevel.replace(/_/g, ' ') : 'Not set'}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--lp-text-subtle)]">Daily Problem Goal</dt>
                <dd className="font-medium text-[var(--lp-text)] mt-0.5 tabular-nums">
                  {session.profile.dailyGoal} problem{session.profile.dailyGoal === 1 ? '' : 's'} / day
                </dd>
              </div>
              <div>
                <dt className="text-[var(--lp-text-subtle)]">Daily Availability</dt>
                <dd className="font-medium text-[var(--lp-text)] mt-0.5">
                  {session.profile.dailyStudyTime || 'Not set'}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--lp-text-subtle)]">Career Direction</dt>
                <dd className="font-medium text-[var(--lp-text)] mt-0.5">
                  {session.profile.careerPath || 'Not set'}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--lp-text-subtle)]">Target Role Type</dt>
                <dd className="font-medium text-[var(--lp-text)] mt-0.5">
                  {session.profile.jobType || 'Not set'}
                </dd>
              </div>
            </dl>
            {session.profile.onboardingGoals.length > 0 && (
              <div className="pt-3 border-t border-[var(--lp-divider)] space-y-2">
                <div className="text-xs text-[var(--lp-text-subtle)]">Active Learning Goals</div>
                <div className="flex flex-wrap gap-1.5">
                  {session.profile.onboardingGoals.map((g) => (
                    <Badge key={g} tone="accent">
                      {g}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            <div className="pt-2">
              <Button variant="secondary" size="sm" onClick={() => setTab('preferences')}>
                Update Preferences
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="lp-type-section-title">Learning Consistency</h3>
                <Badge tone="neutral">Asia/Kolkata</Badge>
              </div>
              <div className="grid grid-cols-3 gap-3 tabular-nums">
                <div className="p-3 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)]">
                  <div className="font-display text-lg font-bold">{solvedCount}</div>
                  <div className="text-[11px] text-[var(--lp-text-subtle)]">Solved</div>
                </div>
                <div className="p-3 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)]">
                  <div className="font-display text-lg font-bold">{session.profile.currentStreak}d</div>
                  <div className="text-[11px] text-[var(--lp-text-subtle)]">Current</div>
                </div>
                <div className="p-3 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)]">
                  <div className="font-display text-lg font-bold">{session.profile.longestStreak}d</div>
                  <div className="text-[11px] text-[var(--lp-text-subtle)]">Best</div>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Award className="w-3.5 h-3.5 text-[var(--lp-accent)]" />}
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                onClick={() => navigate('achievements')}
              >
                Open Achievements ({earnedCount})
              </Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'personal' && (
        <form
          onSubmit={handleSavePersonal}
          className="max-w-2xl p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-5"
        >
          <h3 className="lp-type-section-title">Personal Information</h3>

          <div className="space-y-3">
            <div className="text-xs font-medium text-[var(--lp-text-secondary)]">Profile Avatar</div>
            <div className="flex flex-wrap items-center gap-3">
              <img
                src={previewAvatar}
                alt="Avatar preview"
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-12 h-12 rounded-full object-cover border border-[var(--lp-border-strong)]"
              />
              <div className="flex items-center gap-2">
                {PRESET_AVATARS.map((url) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setAvatarUrl(url)}
                    aria-label="Choose preset avatar"
                    className={`rounded-full p-0.5 border-2 transition-colors ${
                      avatarUrl === url
                        ? 'border-[var(--lp-accent)]'
                        : 'border-transparent hover:border-[var(--lp-border-strong)]'
                    }`}
                  >
                    <img
                      src={url}
                      alt="Preset avatar"
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCustomUrl((v) => !v)}
              >
                {showCustomUrl ? 'Hide URL' : 'Custom URL'}
              </Button>
            </div>
            {showCustomUrl && (
              <Input
                type="url"
                label="Avatar Image URL (https://)"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://example.com/photo.jpg"
                error={avatarError ? 'Image failed to load — showing fallback avatar.' : undefined}
              />
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="College / University"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="e.g. NIT Trichy"
            />
            <Input
              label="Degree / Course"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              placeholder="e.g. B.Tech CSE"
            />
            <Input
              label="Graduation Year"
              type="number"
              min={2000}
              max={2040}
              value={graduationYear}
              onChange={(e) => setGraduationYear(Number(e.target.value))}
            />
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-[var(--lp-divider)]">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={savingPersonal}
              leftIcon={<Save className="w-3.5 h-3.5" />}
            >
              {savingPersonal ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={savingPersonal}
              onClick={resetPersonalForm}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {tab === 'preferences' && (
        <form
          onSubmit={handleSavePreferences}
          className="max-w-3xl p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-5"
        >
          <div className="space-y-0.5">
            <h3 className="lp-type-section-title">Learning Preferences</h3>
            <p className="text-xs text-[var(--lp-text-subtle)]">
              Changes sync immediately to your Dashboard, PrepHub, and Personal Planner.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Select
              label="Preferred Language"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as ProgrammingLanguage)}
              options={PROGRAMMING_LANGUAGES.map((l) => ({ value: l.id, label: l.label }))}
            />
            <Select
              label="Current DSA Level"
              value={dsaLevel}
              onChange={(e) => setDsaLevel(e.target.value)}
              options={[
                { value: '', label: 'Select level' },
                ...DSA_LEVELS.map((l) => ({ value: l.id, label: l.title })),
              ]}
            />
            <Select
              label="Daily Study Availability"
              value={dailyStudyTime}
              onChange={(e) => setDailyStudyTime(e.target.value)}
              options={[
                { value: '', label: 'Select daily time' },
                ...DAILY_STUDY_TIMES.map((t) => ({ value: t, label: t })),
              ]}
            />
            <Input
              label="Daily DSA Problem Goal"
              type="number"
              min={1}
              max={20}
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
            />
            <Select
              label="Career Direction"
              value={careerPath}
              onChange={(e) => setCareerPath(e.target.value)}
              options={[
                { value: '', label: 'Select path' },
                ...CAREER_PATHS.map((cp) => ({ value: cp, label: cp })),
              ]}
            />
            <Select
              label="Preferred Role Type"
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              options={[
                { value: '', label: 'Select job type' },
                ...JOB_TYPES.map((jt) => ({ value: jt, label: jt })),
              ]}
            />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-[var(--lp-text-secondary)]">Learning Goals</div>
            <div className="flex flex-wrap gap-2">
              {ONBOARDING_GOALS.map((g) => {
                const selected = onboardingGoals.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => toggleGoal(g)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--lp-radius-md)] border text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                        : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)]'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3" aria-hidden="true" />}
                    <span>{g}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Input
            label="Target Companies (comma-separated, optional)"
            value={companiesInput}
            onChange={(e) => setCompaniesInput(e.target.value)}
            placeholder="e.g. Atlassian, Microsoft, Infosys"
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[var(--lp-text-secondary)]">
              Personal Goal Note
            </label>
            <textarea
              rows={2}
              value={learningGoals}
              onChange={(e) => setLearningGoals(e.target.value)}
              placeholder="Optional target milestones or reminders..."
              className="w-full p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-sm text-[var(--lp-text)] placeholder:text-[var(--lp-text-muted)] focus:border-[var(--lp-accent)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-[var(--lp-divider)]">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={savingPrefs}
              leftIcon={<Save className="w-3.5 h-3.5" />}
            >
              {savingPrefs ? 'Saving...' : 'Save Preferences'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={savingPrefs}
              onClick={resetPrefsForm}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {tab === 'saved' && (
        <div className="grid lg:grid-cols-2 gap-5 items-start">
          <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
              <h3 className="lp-type-section-title">Bookmarked Problems</h3>
            </div>
            {loadingSaved ? (
              <div className="space-y-2">
                <Skeleton className="h-12" />
                <Skeleton className="h-12" />
              </div>
            ) : !saved || saved.bookmarks.length === 0 ? (
              <EmptyState
                title="No bookmarked problems"
                description="Bookmark problems in DSA Sheets or Practice Arena to keep them here."
                action={
                  <Button variant="secondary" size="sm" onClick={() => navigate('practice')}>
                    Browse Practice Arena
                  </Button>
                }
              />
            ) : (
              <div className="space-y-2">
                {saved.bookmarks.map((b) => (
                  <button
                    key={b.problemId}
                    type="button"
                    onClick={() => navigate('problem', { problemSlug: b.slug })}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-accent)] text-left transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--lp-text)] truncate">{b.title}</div>
                      <div className="text-[11px] text-[var(--lp-text-subtle)] truncate">
                        {b.topicTags.join(' · ')}
                      </div>
                    </div>
                    <Badge tone={difficultyTone(b.difficulty)}>{b.difficulty}</Badge>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
              <h3 className="lp-type-section-title">Personal Problem Notes</h3>
            </div>
            {loadingSaved ? (
              <div className="space-y-2">
                <Skeleton className="h-16" />
                <Skeleton className="h-16" />
              </div>
            ) : !saved || saved.notes.length === 0 ? (
              <EmptyState
                title="No saved notes yet"
                description="Write approach notes inside Problem Studio to review them here."
              />
            ) : (
              <div className="space-y-2">
                {saved.notes.map((n) => (
                  <button
                    key={n.problemId}
                    type="button"
                    onClick={() => navigate('problem', { problemSlug: n.slug })}
                    className="w-full text-left p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-accent)] space-y-1 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--lp-text)] truncate">
                        {n.title}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] shrink-0">
                        {new Date(n.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--lp-text-secondary)] line-clamp-2">
                      {n.content}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'security' && (
        <div className="max-w-2xl space-y-5">
          <div className="p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
            <h3 className="lp-type-section-title">Account &amp; Session</h3>
            <dl className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-3 py-2 border-b border-[var(--lp-divider)]">
                <dt className="text-[var(--lp-text-subtle)]">Account Email</dt>
                <dd className="font-mono text-[var(--lp-text)] truncate">{session.user.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-2 border-b border-[var(--lp-divider)]">
                <dt className="text-[var(--lp-text-subtle)]">Sign-in Method</dt>
                <dd className="font-medium text-[var(--lp-text)]">
                  {hasGoogle && hasPassword
                    ? 'Google & Email/Password'
                    : hasGoogle
                    ? 'Google OAuth'
                    : 'Email & Password'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-2">
                <dt className="text-[var(--lp-text-subtle)]">Session Protection</dt>
                <dd className="text-[var(--lp-success)] font-medium">HttpOnly Cookie · PostgreSQL</dd>
              </div>
            </dl>
          </div>

          <div className="p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
              <h3 className="lp-type-section-title">Change Password</h3>
            </div>
            {hasPassword ? (
              <form onSubmit={handleChangePassword} className="space-y-3">
                <Input
                  type="password"
                  label="Current Password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <Input
                  type="password"
                  label="New Password (min 6 characters)"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Input
                  type="password"
                  label="Confirm New Password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <Button type="submit" variant="secondary" size="sm" loading={changingPwd}>
                  {changingPwd ? 'Updating...' : 'Update Password'}
                </Button>
              </form>
            ) : (
              <p className="text-xs text-[var(--lp-text-subtle)]">
                Your account authenticates through Google Sign-In. Manage your password inside your Google Account settings.
              </p>
            )}
            <p className="text-[11px] text-[var(--lp-text-subtle)] pt-2 border-t border-[var(--lp-divider)]">
              Self-service password reset links are not enabled on this deployment. Contact your college administrator if you lose access.
            </p>
          </div>

          <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-danger)]/30 bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-sm font-semibold text-[var(--lp-text)]">Sign out of Launchpad</div>
              <p className="text-xs text-[var(--lp-text-subtle)]">
                Revokes your server session in PostgreSQL and clears your authentication cookie.
              </p>
            </div>
            <Button
              variant="danger"
              size="sm"
              loading={loggingOut}
              leftIcon={<LogOut className="w-3.5 h-3.5" />}
              onClick={() => setLogoutOpen(true)}
            >
              Log Out
            </Button>
          </div>
        </div>
      )}

      <ConfirmationDialog
        open={logoutOpen}
        title="Sign out of Launchpad?"
        description="Your current session will be revoked on the server. All saved progress, notes, and drafts remain safe."
        confirmLabel="Log Out"
        cancelLabel="Stay Signed In"
        destructive
        loading={loggingOut}
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false);
          void logout();
        }}
      />
    </PageContainer>
  );
}
