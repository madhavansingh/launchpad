import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  RefreshCw,
  RotateCcw,
  SkipForward,
  Sliders,
} from 'lucide-react';
import { useApp, type AppView } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import { DAILY_PROBLEM_TARGETS, DAILY_STUDY_TIMES, dsaLevelLabel } from '../../data/onboardingOptions.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  Input,
  PageContainer,
  PageHeader,
  ProgressBar,
  SectionHeader,
  Select,
  Skeleton,
} from '../ui/index.ts';

type PlanArea = 'DSA' | 'Programming' | 'Core CS' | 'SQL' | 'Aptitude' | 'Placement';
type WeekDay = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'skipped';

interface PlannerTask {
  id: string;
  date: string;
  area: PlanArea;
  title: string;
  minutes: number;
  targetView: 'paths' | 'learn' | 'sheets' | 'roadmaps' | 'practice' | 'sql' | 'placement' | 'assessments';
  status: TaskStatus;
  completedAt?: string | null;
}

interface PlannerState {
  weeklyAreas: PlanArea[];
  restDays: WeekDay[];
  sprintGoal: string;
  sprintStart: string;
  tasks: PlannerTask[];
  updatedAt?: string;
}

const ALL_AREAS: PlanArea[] = ['DSA', 'Programming', 'Core CS', 'SQL', 'Aptitude', 'Placement'];
const ALL_DAYS: WeekDay[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const AREA_VIEW: Record<PlannerTask['area'], PlannerTask['targetView']> = {
  DSA: 'sheets',
  Programming: 'learn',
  'Core CS': 'learn',
  SQL: 'sql',
  Aptitude: 'learn',
  Placement: 'placement',
};

function parseMinutes(label: string): number {
  if (label === '30 minutes') return 30;
  if (label === '1 hour') return 60;
  if (label === '2 hours') return 120;
  if (label === '3 hours') return 180;
  if (label === '4+ hours') return 240;
  return 60;
}

function isoDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayShort(d: Date): WeekDay {
  const names: WeekDay[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return names[d.getDay()];
}

function getMonday(ref: Date): Date {
  const d = new Date(ref);
  const diff = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function buildWeeklyTasks(params: {
  areas: PlanArea[];
  restDays: WeekDay[];
  dailyMinutes: number;
  dsaLevel: string;
  dailyGoal: number;
  existingTasks: PlannerTask[];
  sprintStart: Date;
}): PlannerTask[] {
  const areas: PlanArea[] = params.areas.length > 0 ? params.areas : ['DSA'];
  const isBeginner = params.dsaLevel === 'complete_beginner' || params.dsaLevel === 'beginner';
  const taskLabel = (area: PlanArea): string => {
    if (area === 'DSA') {
      return isBeginner
        ? `Solve ${params.dailyGoal} Easy DSA problem${params.dailyGoal === 1 ? '' : 's'}`
        : params.dsaLevel === 'advanced'
        ? `Solve ${params.dailyGoal} Medium/Hard DSA problem${params.dailyGoal === 1 ? '' : 's'}`
        : `Solve ${params.dailyGoal} Medium DSA problem${params.dailyGoal === 1 ? '' : 's'}`;
    }
    if (area === 'Programming') return 'Study language fundamentals lesson';
    if (area === 'Core CS') return 'Revise one DBMS / OS / CN guide';
    if (area === 'SQL') return 'Complete a SQL Sandbox exercise';
    if (area === 'Aptitude') return 'Drill 10 aptitude questions';
    return 'Review interview & core CS checklist';
  };

  // Preserve completed/skipped tasks cleanly without duplicating them
  const preserved = params.existingTasks.filter((t) => t.status === 'completed' || t.status === 'skipped');
  const preservedDatesAndAreas = new Set(preserved.map((t) => `${t.date}::${t.area}`));

  const generated: PlannerTask[] = [];
  for (let i = 0; i < 7; i++) {
    const dayDate = new Date(params.sprintStart);
    dayDate.setDate(params.sprintStart.getDate() + i);
    const short = dayShort(dayDate);
    if (params.restDays.includes(short)) continue;
    const dateStr = isoDate(dayDate);

    // Pick up to 2 areas per day so scheduled minutes never exceed declared dailyMinutes
    const dayAreas =
      areas.length === 1 || params.dailyMinutes < 45
        ? [areas[i % areas.length]]
        : [areas[i % areas.length], areas[(i + 1) % areas.length]];

    const minutesEach = Math.max(15, Math.floor(params.dailyMinutes / dayAreas.length));
    for (const area of Array.from(new Set(dayAreas))) {
      const key = `${dateStr}::${area}`;
      if (preservedDatesAndAreas.has(key)) continue;
      generated.push({
        id: `pt-${dateStr}-${area.toLowerCase().replace(/\s+/g, '-')}`,
        date: dateStr,
        area,
        title: taskLabel(area),
        minutes: minutesEach,
        targetView: AREA_VIEW[area],
        status: 'pending',
        completedAt: null,
      });
    }
  }

  return [...preserved, ...generated].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

export function PlannerView() {
  const { session, navigate, showToast, setSessionDirect } = useApp();
  const [planner, setPlanner] = useState<PlannerState | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prefsOpen, setPrefsOpen] = useState(false);

  const [weeklyAreas, setWeeklyAreas] = useState<PlanArea[]>(['DSA', 'Core CS', 'SQL']);
  const [restDays, setRestDays] = useState<WeekDay[]>(['Sun']);
  const [sprintGoal, setSprintGoal] = useState('');
  const [dailyStudyTime, setDailyStudyTime] = useState(session?.profile.dailyStudyTime || '1 hour');
  const [dailyGoal, setDailyGoal] = useState<number>(session?.profile.dailyGoal || 2);
  const [adaptiveNote, setAdaptiveNote] = useState<string | null>(null);

  const today = isoDate(new Date());
  const monday = useMemo(() => getMonday(new Date()), []);
  const sprintStart = isoDate(monday);

  const loadPlanner = useCallback(async () => {
    if (!session) return;
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch<{ planner: PlannerState | null }>('/api/planner');
      if (res.planner) {
        setPlanner(res.planner);
        setWeeklyAreas((res.planner.weeklyAreas as PlanArea[]) || ['DSA', 'Core CS', 'SQL']);
        setRestDays((res.planner.restDays as WeekDay[]) || ['Sun']);
        setSprintGoal(res.planner.sprintGoal || '');
      } else {
        // Initialize deterministic defaults from real onboarding profile
        const goalsLower = (session.profile.onboardingGoals || []).map((g) => g.toLowerCase());
        const defaults: PlanArea[] = ['DSA'];
        if (goalsLower.some((g) => g.includes('sql') || g.includes('database'))) defaults.push('SQL');
        if (goalsLower.some((g) => g.includes('core cs'))) defaults.push('Core CS');
        if (goalsLower.some((g) => g.includes('aptitude'))) defaults.push('Aptitude');
        if (goalsLower.some((g) => g.includes('placement') || g.includes('interview'))) defaults.push('Placement');
        if (defaults.length === 1) defaults.push('Programming', 'Core CS');
        setWeeklyAreas(defaults.slice(0, 5));
        setPlanner(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load your planner.');
    } finally {
      setLoading(false);
    }
  }, [session?.user.id]);

  useEffect(() => {
    void loadPlanner();
  }, [loadPlanner]);

  const persistPlanner = async (next: PlannerState, toastMsg?: string) => {
    setSaving(true);
    try {
      const res = await apiFetch<{ planner: PlannerState }>('/api/planner', {
        method: 'PUT',
        body: JSON.stringify(next),
      });
      setPlanner(res.planner);
      if (toastMsg) showToast(toastMsg, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save planner.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerate = async () => {
    if (!session) return;
    const dailyMinutes = parseMinutes(dailyStudyTime);
    // Sync updated study preferences to Profile only if changed
    if (dailyStudyTime !== session.profile.dailyStudyTime || dailyGoal !== session.profile.dailyGoal) {
      try {
        const profRes = await apiFetch<{ session: NonNullable<typeof session> }>('/api/profile', {
          method: 'PUT',
          body: JSON.stringify({ dailyStudyTime, dailyGoal }),
        });
        setSessionDirect(profRes.session);
      } catch {
        // Non-blocking: still generate planner
      }
    }
    const tasks = buildWeeklyTasks({
      areas: weeklyAreas,
      restDays,
      dailyMinutes,
      dsaLevel: session.profile.dsaLevel,
      dailyGoal,
      existingTasks: planner?.tasks || [],
      sprintStart: monday,
    });
    const nextState: PlannerState = {
      weeklyAreas,
      restDays,
      sprintGoal: sprintGoal.trim() || `Stay consistent with ${weeklyAreas.slice(0, 3).join(', ')}`,
      sprintStart,
      tasks,
    };
    setAdaptiveNote(null);
    setPrefsOpen(false);
    await persistPlanner(nextState, 'Weekly study plan generated and saved.');
  };

  const handleTaskAction = async (taskId: string, status: TaskStatus) => {
    if (!planner) return;
    const nextTasks = planner.tasks.map((t) =>
      t.id === taskId
        ? { ...t, status, completedAt: status === 'completed' ? new Date().toISOString() : null }
        : t
    );
    await persistPlanner({ ...planner, tasks: nextTasks });
  };

  const handleReschedule = async (taskId: string, nextDate: string) => {
    if (!planner) return;
    const nextTasks = planner.tasks.map((t) =>
      t.id === taskId ? { ...t, date: nextDate, status: 'pending' as const } : t
    );
    await persistPlanner({ ...planner, tasks: nextTasks }, `Task moved to ${nextDate}.`);
  };

  const handleCarryOverMissed = async () => {
    if (!planner) return;
    const missed = planner.tasks.filter((t) => t.date < today && t.status === 'pending');
    if (missed.length === 0) {
      showToast('No missed pending tasks to carry over.', 'info');
      return;
    }
    const maxMins = parseMinutes(dailyStudyTime);
    const todayMins = planner.tasks
      .filter((t) => t.date === today && t.status !== 'skipped')
      .reduce((acc, t) => acc + t.minutes, 0);
    let room = Math.max(0, maxMins - todayMins);
    let movedCount = 0;

    const nextTasks = planner.tasks.map((t) => {
      if (t.date < today && t.status === 'pending' && room >= t.minutes) {
        room -= t.minutes;
        movedCount += 1;
        return { ...t, date: today };
      }
      return t;
    });

    if (movedCount === 0) {
      setAdaptiveNote(
        `Today already uses ${todayMins}/${maxMins} min. Mark a task done, skip one, or pick another day before carrying over ${missed.length} task(s).`
      );
      return;
    }
    setAdaptiveNote(
      `Carried over ${movedCount} unfinished task${movedCount === 1 ? '' : 's'} into today within your ${maxMins} min budget. Completed tasks were preserved with zero duplicates.`
    );
    await persistPlanner({ ...planner, tasks: nextTasks }, 'Plan adapted for today.');
  };

  if (!session) return null;

  const dailyBudget = parseMinutes(session.profile.dailyStudyTime || dailyStudyTime);
  const allTasks = planner?.tasks || [];
  const todayTasks = allTasks.filter((t) => t.date === today);
  const todayPlannedMin = todayTasks.filter((t) => t.status !== 'skipped').reduce((a, t) => a + t.minutes, 0);
  const todayDoneMin = todayTasks.filter((t) => t.status === 'completed').reduce((a, t) => a + t.minutes, 0);
  const sprintCompleted = allTasks.filter((t) => t.status === 'completed').length;
  const sprintTotalActive = allTasks.filter((t) => t.status !== 'skipped').length;
  const missedCount = allTasks.filter((t) => t.date < today && t.status === 'pending').length;

  const toggleArea = (area: PlanArea) => {
    setWeeklyAreas((prev) =>
      prev.includes(area) ? (prev.length > 1 ? prev.filter((a) => a !== area) : prev) : [...prev, area]
    );
  };

  const toggleRestDay = (day: WeekDay) => {
    setRestDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : prev.length < 5 ? [...prev, day] : prev
    );
  };

  return (
    <PageContainer className="lp-animate-fade-in">
      <PageHeader
        eyebrow="Personal Planner"
        title="Your preparation, planned."
        description={`Built deterministically around your ${dsaLevelLabel(session.profile.dsaLevel)} pace, ${dailyBudget} min/day budget, and active goals.`}
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Sliders className="w-3.5 h-3.5" />}
              onClick={() => setPrefsOpen((v) => !v)}
            >
              {prefsOpen ? 'Hide Settings' : 'Plan Settings'}
            </Button>
            {planner && missedCount > 0 && (
              <Button
                variant="accent-outline"
                size="sm"
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                loading={saving}
                onClick={() => void handleCarryOverMissed()}
              >
                Adapt ({missedCount} missed)
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              loading={saving}
              onClick={() => void handleGenerate()}
            >
              {planner ? 'Regenerate Week' : 'Create Weekly Plan'}
            </Button>
          </>
        }
      />

      {adaptiveNote && (
        <div className="px-4 py-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-accent-border)] bg-[var(--lp-accent-subtle)] text-xs text-[var(--lp-text)]">
          {adaptiveNote}
        </div>
      )}

      {/* Configurable Preferences Panel */}
      {(prefsOpen || !planner) && !loading && (
        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] p-5 space-y-5">
          <SectionHeader
            title="Configure your weekly sprint"
            description="Distribute available study time without exceeding your daily budget."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Select
              label="Daily study availability"
              value={dailyStudyTime}
              onChange={(e) => setDailyStudyTime(e.target.value)}
              options={DAILY_STUDY_TIMES.map((t) => ({ value: t, label: t }))}
            />
            <Select
              label="Daily DSA target"
              value={String(dailyGoal)}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              options={DAILY_PROBLEM_TARGETS.map((n) => ({
                value: String(n),
                label: `${n} problem${n === 1 ? '' : 's'}/day`,
              }))}
            />
            <Input
              label="Weekly sprint objective"
              value={sprintGoal}
              onChange={(e) => setSprintGoal(e.target.value)}
              placeholder="e.g. Finish Arrays & SQL JOINs"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--lp-text-secondary)]">Focus areas</div>
              <div className="flex flex-wrap gap-2">
                {ALL_AREAS.map((area) => {
                  const selected = weeklyAreas.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleArea(area)}
                      className={`px-3 py-1.5 rounded-[var(--lp-radius-md)] border text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                          : 'border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)]'
                      }`}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--lp-text-secondary)]">Rest days</div>
              <div className="flex flex-wrap gap-2">
                {ALL_DAYS.map((day) => {
                  const isRest = restDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      aria-pressed={isRest}
                      onClick={() => toggleRestDay(day)}
                      className={`px-2.5 py-1.5 rounded-[var(--lp-radius-md)] border text-xs font-mono transition-colors ${
                        isRest
                          ? 'border-[var(--lp-border-strong)] bg-[var(--lp-surface-3)] text-[var(--lp-text)]'
                          : 'border-[var(--lp-border)] bg-transparent text-[var(--lp-text-subtle)] hover:text-[var(--lp-text)]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button variant="primary" size="sm" loading={saving} onClick={() => void handleGenerate()}>
              Save &amp; Generate Plan
            </Button>
          </div>
        </section>
      )}

      {loading ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
          <Skeleton className="h-64" />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => void loadPlanner()} />
      ) : !planner ? (
        <EmptyState
          title="No weekly plan generated yet"
          description="Configure your focus areas and rest days above, then generate a realistic schedule capped to your daily study time."
          icon={<CalendarDays className="w-5 h-5" aria-hidden="true" />}
        />
      ) : (
        <>
          {/* Real Sprint Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--lp-divider)] border border-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] overflow-hidden">
            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1">
              <div className="lp-type-meta">Daily Budget</div>
              <div className="font-display text-2xl font-bold tabular-nums">{dailyBudget}m</div>
              <div className="text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
                {todayPlannedMin}m planned today
              </div>
            </div>
            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1.5">
              <div className="lp-type-meta">Today Completed</div>
              <div className="font-display text-2xl font-bold tabular-nums">{todayDoneMin}m</div>
              <ProgressBar value={todayDoneMin} max={todayPlannedMin || 1} size="sm" />
            </div>
            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1.5">
              <div className="lp-type-meta">Weekly Sprint</div>
              <div className="font-display text-2xl font-bold tabular-nums">
                {sprintCompleted}/{sprintTotalActive}
              </div>
              <ProgressBar value={sprintCompleted} max={sprintTotalActive || 1} size="sm" />
            </div>
            <div className="p-4 bg-[var(--lp-surface-1)] space-y-1">
              <div className="lp-type-meta">Rest Days</div>
              <div className="font-mono text-sm font-semibold text-[var(--lp-text)] mt-1">
                {planner.restDays.length > 0 ? planner.restDays.join(', ') : 'None'}
              </div>
              <div className="text-[11px] text-[var(--lp-text-subtle)] truncate">
                {planner.sprintGoal || 'Weekly study sprint'}
              </div>
            </div>
          </div>

          {/* Today's Tasks */}
          <section className="space-y-3">
            <SectionHeader
              title="Today's Schedule"
              description={`${today} · Mark tasks done only when you actually finish them.`}
            />
            {todayTasks.length === 0 ? (
              <div className="p-6 rounded-[var(--lp-radius-lg)] border border-dashed border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-center text-xs text-[var(--lp-text-secondary)]">
                No tasks scheduled for today (rest day or regenerate to refresh this week).
              </div>
            ) : (
              <div className="divide-y divide-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
                {todayTasks.map((task) => (
                  <PlannerTaskRow
                    key={task.id}
                    task={task}
                    busy={saving}
                    onOpen={(v) => navigate(v)}
                    onComplete={() => void handleTaskAction(task.id, task.status === 'completed' ? 'pending' : 'completed')}
                    onSkip={() => void handleTaskAction(task.id, 'skipped')}
                    onReschedule={(d) => void handleReschedule(task.id, d)}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Full Weekly Schedule */}
          <section className="space-y-3">
            <SectionHeader
              title="Weekly Sprint Schedule"
              description={`Week starting ${planner.sprintStart || sprintStart} · Reschedule any pending task across days.`}
            />
            <div className="divide-y divide-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
              {allTasks.map((task) => (
                <PlannerTaskRow
                  key={task.id}
                  task={task}
                  busy={saving}
                  showDate
                  onOpen={(v) => navigate(v)}
                  onComplete={() => void handleTaskAction(task.id, task.status === 'completed' ? 'pending' : 'completed')}
                  onSkip={() => void handleTaskAction(task.id, 'skipped')}
                  onReschedule={(d) => void handleReschedule(task.id, d)}
                />
              ))}
            </div>
          </section>
        </>
      )}
    </PageContainer>
  );
}

function PlannerTaskRow({
  task,
  busy,
  showDate = false,
  onOpen,
  onComplete,
  onSkip,
  onReschedule,
}: {
  task: PlannerTask;
  busy: boolean;
  showDate?: boolean;
  onOpen: (v: AppView) => void;
  onComplete: () => void;
  onSkip: () => void;
  onReschedule: (date: string) => void;
}) {
  const tomorrow = isoDate(new Date(Date.now() + 86_400_000));
  const done = task.status === 'completed';
  const skipped = task.status === 'skipped';

  return (
    <div className="px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-[var(--lp-surface-2)]/50 transition-colors">
      <div className="flex items-start gap-3 min-w-0">
        <button
          type="button"
          disabled={busy}
          aria-label={done ? `Mark ${task.title} pending` : `Mark ${task.title} complete`}
          onClick={onComplete}
          className="mt-0.5 shrink-0 text-[var(--lp-text-muted)] hover:text-[var(--lp-accent)] transition-colors"
        >
          {done ? (
            <CheckCircle2 className="w-4 h-4 text-[var(--lp-success)]" aria-hidden="true" />
          ) : (
            <Circle className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            {showDate && (
              <span className="font-mono text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
                {task.date}
              </span>
            )}
            <Badge tone={done ? 'success' : skipped ? 'neutral' : 'accent'}>{task.area}</Badge>
            <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
              {task.minutes}m
            </span>
          </div>
          <div
            className={`text-sm font-medium ${
              done
                ? 'line-through text-[var(--lp-text-subtle)]'
                : skipped
                ? 'text-[var(--lp-text-muted)] line-through'
                : 'text-[var(--lp-text)]'
            }`}
          >
            {task.title}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
        {!done && !skipped && (
          <>
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<ArrowRight className="w-3 h-3" />}
              onClick={() => onOpen(task.targetView)}
            >
              Start
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={busy}
              leftIcon={<SkipForward className="w-3 h-3" />}
              onClick={onSkip}
            >
              Skip
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={busy}
              onClick={() => onReschedule(tomorrow)}
            >
              Tomorrow
            </Button>
          </>
        )}
        {skipped && (
          <Button variant="ghost" size="sm" disabled={busy} onClick={onComplete}>
            Restore
          </Button>
        )}
        {done && <Badge tone="success">Done</Badge>}
      </div>
    </div>
  );
}
