import { useEffect, useState } from 'react';
import { Award, BookOpen, CheckCircle2, ClipboardCheck, Code2, Flame, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  EmptyState,
  ErrorState,
  PageContainer,
  PageHeader,
  ProgressBar,
  Skeleton,
  Tabs,
} from '../ui/index.ts';

type GroupId = 'all' | 'consistency' | 'problems' | 'learning' | 'assessments';

interface AchievementRow {
  code: string;
  group: Exclude<GroupId, 'all'>;
  title: string;
  description: string;
  criteria: string;
  current: number;
  target: number;
  state: 'EARNED' | 'IN_PROGRESS' | 'LOCKED';
  unlockedAt: string | null;
}

interface AchievementsResponse {
  timezone: string;
  summary: {
    earned: number;
    inProgress: number;
    locked: number;
    total: number;
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: string | null;
    solvedProblems: number;
    completedLessons: number;
    completedCourses: number;
    activeDays: number;
  };
  achievements: AchievementRow[];
}

const GROUP_LABELS: Record<Exclude<GroupId, 'all'>, string> = {
  consistency: 'Consistency',
  problems: 'Problem Solving',
  learning: 'Learning & Courses',
  assessments: 'Assessments',
};

function groupIcon(group: Exclude<GroupId, 'all'>) {
  switch (group) {
    case 'consistency':
      return <Flame className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />;
    case 'problems':
      return <Code2 className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />;
    case 'learning':
      return <BookOpen className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />;
    case 'assessments':
      return <ClipboardCheck className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />;
  }
}

export function AchievementsView() {
  const { session } = useApp();
  const [data, setData] = useState<AchievementsResponse | null>(null);
  const [group, setGroup] = useState<GroupId>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    setError(null);
    void apiFetch<AchievementsResponse>('/api/achievements')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load achievements.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (session) load();
  }, [session?.user.id]);

  if (!session) return null;

  const visible = data
    ? data.achievements.filter((a) => group === 'all' || a.group === group)
    : [];

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Milestones"
        title="Your progress, recognized."
        description="Deterministic milestones calculated server-side from your real Launchpad activity. Streaks follow Asia/Kolkata calendar dates."
        actions={data ? <Badge tone="neutral">Timezone: {data.timezone}</Badge> : undefined}
      />

      {loading ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-36" />
            ))}
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : !data ? (
        <EmptyState title="No achievement data available" description="Try reloading later." />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
              <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Earned</div>
              <div className="font-display text-2xl font-semibold text-[var(--lp-success)] tabular-nums mt-1">
                {data.summary.earned}{' '}
                <span className="text-sm font-normal text-[var(--lp-text-subtle)]">
                  / {data.summary.total}
                </span>
              </div>
            </div>
            <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
              <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Current Streak</div>
              <div className="font-display text-2xl font-semibold text-[var(--lp-accent)] tabular-nums mt-1">
                {data.summary.currentStreak}d
              </div>
              <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5">
                Best: {data.summary.longestStreak}d · {data.summary.activeDays} active day
                {data.summary.activeDays === 1 ? '' : 's'}
              </div>
            </div>
            <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
              <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">In Progress</div>
              <div className="font-display text-2xl font-semibold tabular-nums mt-1">
                {data.summary.inProgress}
              </div>
            </div>
            <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
              <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Courses Completed</div>
              <div className="font-display text-2xl font-semibold tabular-nums mt-1">
                {data.summary.completedCourses}
              </div>
              <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5">
                {data.summary.completedLessons} lessons · {data.summary.solvedProblems} solved
              </div>
            </div>
          </div>

          <Tabs
            items={[
              { id: 'all', label: 'All Milestones', count: data.achievements.length },
              {
                id: 'consistency',
                label: 'Consistency',
                count: data.achievements.filter((a) => a.group === 'consistency').length,
              },
              {
                id: 'problems',
                label: 'Problem Solving',
                count: data.achievements.filter((a) => a.group === 'problems').length,
              },
              {
                id: 'learning',
                label: 'Learning',
                count: data.achievements.filter((a) => a.group === 'learning').length,
              },
              {
                id: 'assessments',
                label: 'Assessments',
                count: data.achievements.filter((a) => a.group === 'assessments').length,
              },
            ]}
            value={group}
            onChange={(v) => setGroup(v as GroupId)}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((ach) => {
              const tone =
                ach.state === 'EARNED'
                  ? 'success'
                  : ach.state === 'IN_PROGRESS'
                  ? 'accent'
                  : 'neutral';
              const statusLabel =
                ach.state === 'EARNED'
                  ? 'Earned'
                  : ach.state === 'IN_PROGRESS'
                  ? 'In Progress'
                  : 'Locked';
              return (
                <div
                  key={ach.code}
                  className={`p-5 rounded-[var(--lp-radius-lg)] border flex flex-col justify-between gap-4 ${
                    ach.state === 'EARNED'
                      ? 'border-[var(--lp-success)]/35 bg-[var(--lp-surface-1)]'
                      : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--lp-text-subtle)]">
                        {groupIcon(ach.group)}
                        {GROUP_LABELS[ach.group]}
                      </span>
                      <Badge tone={tone}>
                        {ach.state === 'EARNED' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : ach.state === 'LOCKED' ? (
                          <Lock className="w-3 h-3" />
                        ) : (
                          <Award className="w-3 h-3" />
                        )}
                        {statusLabel}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-[var(--lp-text)]">{ach.title}</h3>
                      <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[var(--lp-divider)]">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--lp-text-subtle)]">
                      <span>{ach.criteria}</span>
                      <span className="font-mono tabular-nums shrink-0">
                        {ach.current} / {ach.target}
                      </span>
                    </div>
                    <ProgressBar value={ach.current} max={Math.max(1, ach.target)} />
                    {ach.unlockedAt && (
                      <div className="text-[11px] font-mono text-[var(--lp-success)]">
                        Unlocked {new Date(ach.unlockedAt).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </PageContainer>
  );
}
