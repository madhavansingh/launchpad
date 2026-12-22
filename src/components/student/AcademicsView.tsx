import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Send,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  PageContainer,
  PageHeader,
  Skeleton,
  Tabs,
} from '../ui/index.ts';

interface EnrolledBatch {
  id: string;
  name: string;
  year: number;
  semester: number;
  department: { name: string; code: string } | null;
  teachers: Array<{ teacher: { name: string; email: string } }>;
}

interface StudentAssignment {
  id: string;
  title: string;
  description: string;
  maxMarks: number;
  dueAt: string | null;
  batch: { id: string; name: string };
  mySubmission: {
    id: string;
    content: string;
    status: string;
    marks: number | null;
    feedback: string;
    submittedAt: string;
  } | null;
}

interface AttendanceResponse {
  summary: { total: number; attended: number; absent: number; late: number; percentage: number };
  records: Array<{
    id: string;
    status: string;
    session: { title: string; sessionDate: string; batch: { id: string; name: string } };
  }>;
}

interface StudentAnnouncement {
  id: string;
  title: string;
  body: string;
  isPinned: boolean;
  isRead: boolean;
  createdAt: string;
  batch: { name: string } | null;
}

interface StudentClassSession {
  id: string;
  title: string;
  description: string;
  scheduledAt: string;
  durationMin: number;
  meetingInfo: string;
  status: string;
  batch: { name: string };
}

function isHttpUrl(val: string): boolean {
  try {
    const u = new URL(val.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export function AcademicsView() {
  const { session, showToast } = useApp();
  const [tab, setTab] = useState<'overview' | 'assignments' | 'attendance' | 'announcements' | 'classroom'>(
    'overview'
  );
  const [batches, setBatches] = useState<EnrolledBatch[]>([]);
  const [assignments, setAssignments] = useState<StudentAssignment[]>([]);
  const [attendance, setAttendance] = useState<AttendanceResponse | null>(null);
  const [announcements, setAnnouncements] = useState<StudentAnnouncement[]>([]);
  const [sessions, setSessions] = useState<StudentClassSession[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAll = async () => {
    if (!session) return;
    setLoading(true);
    setError(null);
    try {
      // Paired fetches (concurrency <= 2) to stay gentle on Supabase pooler
      const [b, a] = await Promise.all([
        apiFetch<{ batches: EnrolledBatch[] }>('/api/academic/student/batches'),
        apiFetch<{ assignments: StudentAssignment[] }>('/api/academic/student/assignments'),
      ]);
      const [att, ann] = await Promise.all([
        apiFetch<AttendanceResponse>('/api/academic/student/attendance'),
        apiFetch<{ announcements: StudentAnnouncement[] }>('/api/academic/student/announcements'),
      ]);
      const cls = await apiFetch<{ sessions: StudentClassSession[] }>('/api/academic/student/classroom');
      setBatches(b.batches);
      setAssignments(a.assignments);
      setAttendance(att);
      setAnnouncements(ann.announcements);
      setSessions(cls.sessions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load academic records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session) void loadAll();
  }, [session?.user.id]);

  const groupedAssignments = useMemo(() => {
    const now = Date.now();
    const pending: StudentAssignment[] = [];
    const overdue: StudentAssignment[] = [];
    const submitted: StudentAssignment[] = [];
    const graded: StudentAssignment[] = [];

    for (const a of assignments) {
      if (a.mySubmission?.status === 'GRADED') graded.push(a);
      else if (a.mySubmission) submitted.push(a);
      else if (a.dueAt && new Date(a.dueAt).getTime() < now) overdue.push(a);
      else pending.push(a);
    }
    return { pending, overdue, submitted, graded };
  }, [assignments]);

  const unreadCount = useMemo(
    () => announcements.filter((a) => !a.isRead).length,
    [announcements]
  );

  if (!session) return null;

  const submitWork = async (a: StudentAssignment) => {
    const content = (drafts[a.id] || '').trim();
    if (!content) {
      showToast('Enter your submission text or link before submitting.', 'error');
      return;
    }
    setSubmittingId(a.id);
    try {
      await apiFetch(`/api/academic/student/assignments/${a.id}/submit`, {
        method: 'POST',
        body: JSON.stringify({ content }),
      });
      setDrafts((p) => ({ ...p, [a.id]: '' }));
      await loadAll();
      showToast('Assignment submitted.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Submission failed.', 'error');
    } finally {
      setSubmittingId(null);
    }
  };

  const markRead = async (id: string) => {
    try {
      await apiFetch(`/api/academic/student/announcements/${id}/read`, { method: 'POST' });
      setAnnouncements((prev) => prev.map((a) => (a.id === id ? { ...a, isRead: true } : a)));
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not update read state.', 'error');
    }
  };

  const renderAssignmentCard = (a: StudentAssignment) => {
    const isGraded = a.mySubmission?.status === 'GRADED';
    const isOverdue = !a.mySubmission && a.dueAt && new Date(a.dueAt).getTime() < Date.now();
    const statusTone = isGraded
      ? 'success'
      : a.mySubmission
      ? 'accent'
      : isOverdue
      ? 'danger'
      : 'warning';
    const statusLabel = isGraded
      ? 'Graded'
      : a.mySubmission
      ? a.mySubmission.status
      : isOverdue
      ? 'Overdue'
      : 'Pending';

    return (
      <div
        key={a.id}
        className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lp-text-subtle)]">
            <span className="font-mono text-[var(--lp-accent)]">{a.batch.name}</span>
            <span>·</span>
            <span className="tabular-nums">Max {a.maxMarks} marks</span>
            {a.dueAt && (
              <>
                <span>·</span>
                <span>Due {new Date(a.dueAt).toLocaleString()}</span>
              </>
            )}
          </div>
          <Badge tone={statusTone}>{statusLabel}</Badge>
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[var(--lp-text)]">{a.title}</h3>
          {a.description && (
            <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed whitespace-pre-line">
              {a.description}
            </p>
          )}
        </div>

        {isGraded && a.mySubmission && (
          <div className="p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-success)]/30 bg-[var(--lp-success)]/10 text-xs space-y-1">
            <div className="font-semibold text-[var(--lp-success)] tabular-nums">
              Marks: {a.mySubmission.marks ?? '—'} / {a.maxMarks}
            </div>
            {a.mySubmission.feedback && (
              <p className="text-[var(--lp-text-secondary)]">{a.mySubmission.feedback}</p>
            )}
          </div>
        )}

        {!isGraded && (
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <input
              value={drafts[a.id] ?? ''}
              onChange={(e) => setDrafts((p) => ({ ...p, [a.id]: e.target.value }))}
              placeholder={
                a.mySubmission
                  ? 'Submit an updated answer...'
                  : 'Enter your solution, explanation, or repository link...'
              }
              aria-label={`Submission for ${a.title}`}
              className="flex-1 h-9 px-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text)] placeholder:text-[var(--lp-text-muted)] focus:border-[var(--lp-accent)] focus:outline-none"
            />
            <Button
              variant="primary"
              size="sm"
              loading={submittingId === a.id}
              leftIcon={<Send className="w-3.5 h-3.5" />}
              onClick={() => void submitWork(a)}
            >
              {a.mySubmission ? 'Update' : 'Submit'}
            </Button>
          </div>
        )}
      </div>
    );
  };

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Academics"
        title="My Academics"
        description="View your enrolled batch, assignments, attendance records, announcements, and classroom sessions."
      />

      {loading ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
          <Skeleton className="h-52" />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => void loadAll()} />
      ) : (
        <>
          <Tabs
            items={[
              { id: 'overview', label: 'Overview' },
              {
                id: 'assignments',
                label: 'Assignments',
                count: assignments.length,
              },
              {
                id: 'attendance',
                label: 'Attendance',
                count: attendance?.summary.total || undefined,
              },
              {
                id: 'announcements',
                label: 'Announcements',
                count: unreadCount || undefined,
              },
              {
                id: 'classroom',
                label: 'Classroom',
                count: sessions.length || undefined,
              },
            ]}
            value={tab}
            onChange={(v) => setTab(v as typeof tab)}
          />

          {tab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                  <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Enrolled Batches</div>
                  <div className="font-display text-2xl font-semibold tabular-nums mt-1">
                    {batches.length}
                  </div>
                </div>
                <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                  <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Pending Tasks</div>
                  <div className="font-display text-2xl font-semibold text-[var(--lp-warning)] tabular-nums mt-1">
                    {groupedAssignments.pending.length + groupedAssignments.overdue.length}
                  </div>
                </div>
                <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                  <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Attendance</div>
                  <div className="font-display text-2xl font-semibold tabular-nums mt-1">
                    {attendance && attendance.summary.total > 0
                      ? `${attendance.summary.percentage}%`
                      : '—'}
                  </div>
                  <div className="text-[11px] text-[var(--lp-text-subtle)] mt-0.5">
                    {attendance && attendance.summary.total > 0
                      ? `${attendance.summary.attended} / ${attendance.summary.total} sessions`
                      : 'No sessions recorded'}
                  </div>
                </div>
                <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                  <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Unread Notices</div>
                  <div className="font-display text-2xl font-semibold text-[var(--lp-accent)] tabular-nums mt-1">
                    {unreadCount}
                  </div>
                </div>
              </div>

              {batches.length === 0 ? (
                <EmptyState
                  title="Not enrolled in a batch yet"
                  description="Once your college administrator enrolls you into a department batch, your classes, attendance, and assignments will appear here."
                  icon={<GraduationCap className="w-5 h-5" aria-hidden="true" />}
                />
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {batches.map((b) => (
                    <div
                      key={b.id}
                      className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone="accent">
                          {b.department ? `${b.department.code} · Sem ${b.semester}` : `Sem ${b.semester}`}
                        </Badge>
                        <span className="text-xs font-mono text-[var(--lp-text-subtle)]">
                          {b.year}
                        </span>
                      </div>
                      <h3 className="lp-type-section-title">{b.name}</h3>
                      {b.department && (
                        <div className="text-xs text-[var(--lp-text-subtle)]">
                          {b.department.name}
                        </div>
                      )}
                      {b.teachers.length > 0 && (
                        <div className="pt-2 border-t border-[var(--lp-divider)] flex items-start gap-2 text-xs text-[var(--lp-text-secondary)]">
                          <Users className="w-3.5 h-3.5 text-[var(--lp-text-muted)] shrink-0 mt-0.5" />
                          <span>
                            Faculty: {b.teachers.map((t) => t.teacher.name).join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'assignments' && (
            <div className="space-y-6">
              {assignments.length === 0 ? (
                <EmptyState
                  title="No published assignments"
                  description="Assignments published for your enrolled batches appear here."
                  icon={<ClipboardList className="w-5 h-5" aria-hidden="true" />}
                />
              ) : (
                <>
                  {groupedAssignments.overdue.length > 0 && (
                    <section className="space-y-3">
                      <h3 className="lp-type-eyebrow text-[var(--lp-danger)]">
                        Overdue ({groupedAssignments.overdue.length})
                      </h3>
                      {groupedAssignments.overdue.map(renderAssignmentCard)}
                    </section>
                  )}
                  {groupedAssignments.pending.length > 0 && (
                    <section className="space-y-3">
                      <h3 className="lp-type-eyebrow text-[var(--lp-warning)]">
                        Pending ({groupedAssignments.pending.length})
                      </h3>
                      {groupedAssignments.pending.map(renderAssignmentCard)}
                    </section>
                  )}
                  {groupedAssignments.submitted.length > 0 && (
                    <section className="space-y-3">
                      <h3 className="lp-type-eyebrow text-[var(--lp-accent)]">
                        Submitted ({groupedAssignments.submitted.length})
                      </h3>
                      {groupedAssignments.submitted.map(renderAssignmentCard)}
                    </section>
                  )}
                  {groupedAssignments.graded.length > 0 && (
                    <section className="space-y-3">
                      <h3 className="lp-type-eyebrow text-[var(--lp-success)]">
                        Graded ({groupedAssignments.graded.length})
                      </h3>
                      {groupedAssignments.graded.map(renderAssignmentCard)}
                    </section>
                  )}
                </>
              )}
            </div>
          )}

          {tab === 'attendance' && (
            <div className="space-y-4">
              {!attendance || attendance.summary.total === 0 ? (
                <EmptyState
                  title="No attendance records yet"
                  description="Attendance sessions marked by your assigned faculty will appear here."
                />
              ) : (
                <>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                      <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Total Sessions</div>
                      <div className="font-display text-2xl font-semibold tabular-nums mt-1">
                        {attendance.summary.total}
                      </div>
                    </div>
                    <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                      <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Attended</div>
                      <div className="font-display text-2xl font-semibold text-[var(--lp-success)] tabular-nums mt-1">
                        {attendance.summary.attended}
                      </div>
                    </div>
                    <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                      <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Absent</div>
                      <div className="font-display text-2xl font-semibold text-[var(--lp-danger)] tabular-nums mt-1">
                        {attendance.summary.absent}
                      </div>
                    </div>
                    <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                      <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Percentage</div>
                      <div className="font-display text-2xl font-semibold text-[var(--lp-accent)] tabular-nums mt-1">
                        {attendance.summary.percentage}%
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[var(--lp-text-subtle)] font-mono uppercase tracking-wider">
                            <th className="py-2.5 px-4">Date</th>
                            <th className="py-2.5 px-4">Session</th>
                            <th className="py-2.5 px-4">Batch</th>
                            <th className="py-2.5 px-4 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--lp-divider)]">
                          {attendance.records.map((r) => (
                            <tr key={r.id}>
                              <td className="py-3 px-4 font-mono tabular-nums text-[var(--lp-text-secondary)]">
                                {r.session.sessionDate}
                              </td>
                              <td className="py-3 px-4 font-medium text-[var(--lp-text)]">
                                {r.session.title}
                              </td>
                              <td className="py-3 px-4 text-[var(--lp-text-subtle)]">
                                {r.session.batch.name}
                              </td>
                              <td className="py-3 px-4 text-right">
                                <Badge
                                  tone={
                                    r.status === 'PRESENT' || r.status === 'LATE'
                                      ? 'success'
                                      : r.status === 'EXCUSED'
                                      ? 'neutral'
                                      : 'danger'
                                  }
                                >
                                  {r.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {tab === 'announcements' && (
            <div className="space-y-3">
              {announcements.length === 0 ? (
                <EmptyState
                  title="No announcements posted"
                  description="Faculty and college-wide updates appear here."
                  icon={<Bell className="w-5 h-5" aria-hidden="true" />}
                />
              ) : (
                announcements.map((a) => (
                  <div
                    key={a.id}
                    className={`p-5 rounded-[var(--lp-radius-lg)] border bg-[var(--lp-surface-1)] space-y-2 ${
                      a.isRead ? 'border-[var(--lp-border)]' : 'border-[var(--lp-accent-border)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={a.isPinned ? 'accent' : 'neutral'}>
                          {a.batch?.name || 'College-wide'}
                        </Badge>
                        {a.isPinned && <Badge tone="accent">Pinned</Badge>}
                        <span className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                          {new Date(a.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {a.isRead ? (
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--lp-success)]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Read
                        </span>
                      ) : (
                        <Button variant="ghost" size="sm" onClick={() => void markRead(a.id)}>
                          Mark as Read
                        </Button>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--lp-text)]">{a.title}</h3>
                    <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed whitespace-pre-line">
                      {a.body}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'classroom' && (
            <div className="space-y-3">
              {sessions.length === 0 ? (
                <EmptyState
                  title="No classroom sessions scheduled"
                  description="Upcoming classes for your enrolled batches appear here."
                  icon={<Calendar className="w-5 h-5" aria-hidden="true" />}
                />
              ) : (
                sessions.map((s) => {
                  const joinable = isHttpUrl(s.meetingInfo);
                  return (
                    <div
                      key={s.id}
                      className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="neutral">{s.batch.name}</Badge>
                          <span className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                            {s.durationMin} min
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-[var(--lp-text)]">{s.title}</h3>
                        {s.description && (
                          <p className="text-xs text-[var(--lp-text-secondary)]">{s.description}</p>
                        )}
                        {!joinable && s.meetingInfo && (
                          <div className="text-xs text-[var(--lp-text-subtle)]">
                            Location / info: {s.meetingInfo}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col sm:items-end gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--lp-accent)]">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {new Date(s.scheduledAt).toLocaleString()}
                        </span>
                        {joinable && (
                          <a
                            href={s.meetingInfo.trim()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-accent)] text-xs font-medium text-[var(--lp-text)] transition-colors"
                          >
                            Join Session
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </>
      )}
    </PageContainer>
  );
}
