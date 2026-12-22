import React, { useEffect, useState } from 'react';
import {
  Bell,
  Calendar,
  CheckSquare,
  ClipboardList,
  ExternalLink,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  Input,
  Modal,
  PageContainer,
  PageHeader,
  Select,
  Skeleton,
  Tabs,
} from '../ui/index.ts';
import { TeacherAssessmentsPanel } from './TeacherAssessmentsPanel.tsx';

interface BatchSummary {
  id: string;
  name: string;
  year: number;
  semester: number;
  status: string;
  _count: { enrollments: number; assignments: number; attendanceSessions: number };
}

interface RosterStudent {
  id: string;
  name: string;
  email: string;
  college: string;
  solvedProblems: number;
  attendancePercentage: number;
}

interface TeacherAssignment {
  id: string;
  title: string;
  description: string;
  maxMarks: number;
  status: string;
  dueAt: string | null;
  _count: { submissions: number };
}

interface SubmissionRow {
  id: string;
  content: string;
  status: string;
  marks: number | null;
  feedback: string;
  submittedAt: string;
  user: { id: string; name: string; email: string };
}

interface AttendanceHistoryRow {
  id: string;
  title: string;
  sessionDate: string;
  total: number;
  present: number;
  absent: number;
}

interface BatchAnnouncement {
  id: string;
  title: string;
  body: string;
  isPinned: boolean;
  createdAt: string;
  _count: { reads: number };
}

interface BatchClassSession {
  id: string;
  title: string;
  description: string;
  scheduledAt: string;
  durationMin: number;
  meetingInfo: string;
}

type AttendanceMark = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';

function isHttpUrl(val: string): boolean {
  try {
    const u = new URL(val.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export function TeacherPortalView() {
  const { session, showToast } = useApp();
  const [dash, setDash] = useState<{
    totalBatches: number;
    totalStudents: number;
    pendingSubmissions: number;
    attendanceRate: number;
    upcomingSessions: Array<{ id: string; title: string; scheduledAt: string; durationMin: number }>;
    batches: BatchSummary[];
  } | null>(null);
  const [loadingDash, setLoadingDash] = useState(true);
  const [dashError, setDashError] = useState<string | null>(null);

  const [activeBatchId, setActiveBatchId] = useState('');
  const [tab, setTab] = useState<
    'overview' | 'roster' | 'assign' | 'attendance' | 'announce' | 'classroom' | 'assessments'
  >('overview');

  const [roster, setRoster] = useState<RosterStudent[]>([]);
  const [assignments, setAssignments] = useState<TeacherAssignment[]>([]);
  const [attHistory, setAttHistory] = useState<AttendanceHistoryRow[]>([]);
  const [announcements, setAnnouncements] = useState<BatchAnnouncement[]>([]);
  const [classSessions, setClassSessions] = useState<BatchClassSession[]>([]);

  // Forms
  const [asgnTitle, setAsgnTitle] = useState('');
  const [asgnDesc, setAsgnDesc] = useState('');
  const [asgnMarks, setAsgnMarks] = useState(100);
  const [asgnDue, setAsgnDue] = useState('');
  const [savingAsgn, setSavingAsgn] = useState(false);

  // Grading modal
  const [gradingTarget, setGradingTarget] = useState<TeacherAssignment | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionRow[]>([]);
  const [gradeDrafts, setGradeDrafts] = useState<Record<string, { marks: string; feedback: string }>>({});
  const [gradingSubId, setGradingSubId] = useState<string | null>(null);

  // Attendance
  const [attTitle, setAttTitle] = useState('');
  const [attDate, setAttDate] = useState(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });
  const [attMarks, setAttMarks] = useState<Record<string, AttendanceMark>>({});
  const [savingAtt, setSavingAtt] = useState(false);

  // Announcements
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annPinned, setAnnPinned] = useState(false);
  const [savingAnn, setSavingAnn] = useState(false);

  // Classroom
  const [clsTitle, setClsTitle] = useState('');
  const [clsDesc, setClsDesc] = useState('');
  const [clsWhen, setClsWhen] = useState('');
  const [clsDuration, setClsDuration] = useState(60);
  const [clsLink, setClsLink] = useState('');
  const [savingCls, setSavingCls] = useState(false);

  const loadDash = async () => {
    setLoadingDash(true);
    setDashError(null);
    try {
      const d = await apiFetch<NonNullable<typeof dash>>('/api/academic/teacher/dashboard');
      setDash(d);
      if (d.batches.length > 0 && !activeBatchId) setActiveBatchId(d.batches[0].id);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Unable to load teacher dashboard.');
    } finally {
      setLoadingDash(false);
    }
  };

  useEffect(() => {
    if (session?.user.role === 'teacher' || session?.user.role === 'admin') {
      void loadDash();
    }
  }, [session?.user.id]);

  const loadBatchDetails = async (batchId: string) => {
    if (!batchId) return;
    const [r, a] = await Promise.all([
      apiFetch<{ students: RosterStudent[] }>(`/api/academic/teacher/batches/${batchId}/roster`),
      apiFetch<{ assignments: TeacherAssignment[] }>(`/api/academic/teacher/batches/${batchId}/assignments`),
    ]);
    const [att, ann] = await Promise.all([
      apiFetch<{ sessions: AttendanceHistoryRow[] }>(`/api/academic/teacher/batches/${batchId}/attendance`),
      apiFetch<{ announcements: BatchAnnouncement[] }>(`/api/academic/teacher/batches/${batchId}/announcements`),
    ]);
    const cls = await apiFetch<{ sessions: BatchClassSession[] }>(
      `/api/academic/teacher/batches/${batchId}/classroom`
    );
    setRoster(r.students);
    setAssignments(a.assignments);
    setAttHistory(att.sessions);
    setAnnouncements(ann.announcements);
    setClassSessions(cls.sessions);
    const defaultMarks: Record<string, AttendanceMark> = {};
    for (const s of r.students) defaultMarks[s.id] = 'PRESENT';
    setAttMarks(defaultMarks);
  };

  useEffect(() => {
    if (!activeBatchId) return;
    void loadBatchDetails(activeBatchId).catch((err) =>
      showToast(err instanceof Error ? err.message : 'Unable to load batch data.', 'error')
    );
  }, [activeBatchId]);

  if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
    return (
      <PageContainer>
        <ErrorState
          title="Faculty access required"
          message="Teacher or Administrator permissions are required to view the Teacher Portal."
        />
      </PageContainer>
    );
  }

  const openSubmissions = async (asgn: TeacherAssignment) => {
    setGradingTarget(asgn);
    try {
      const res = await apiFetch<{ submissions: SubmissionRow[] }>(
        `/api/academic/teacher/assignments/${asgn.id}/submissions`
      );
      setSubmissions(res.submissions);
      const drafts: Record<string, { marks: string; feedback: string }> = {};
      for (const s of res.submissions) {
        drafts[s.id] = {
          marks: s.marks !== null ? String(s.marks) : '',
          feedback: s.feedback || '',
        };
      }
      setGradeDrafts(drafts);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not load submissions.', 'error');
      setGradingTarget(null);
    }
  };

  const saveGrade = async (sub: SubmissionRow) => {
    if (!gradingTarget) return;
    const draft = gradeDrafts[sub.id];
    const marksNum = Number(draft?.marks);
    if (!Number.isFinite(marksNum) || marksNum < 0 || marksNum > gradingTarget.maxMarks) {
      showToast(`Marks must be between 0 and ${gradingTarget.maxMarks}.`, 'error');
      return;
    }
    setGradingSubId(sub.id);
    try {
      await apiFetch(`/api/academic/teacher/submissions/${sub.id}/grade`, {
        method: 'PATCH',
        body: JSON.stringify({
          marks: Math.round(marksNum),
          feedback: (draft?.feedback || '').trim(),
        }),
      });
      setSubmissions((prev) =>
        prev.map((row) =>
          row.id === sub.id
            ? { ...row, status: 'GRADED', marks: Math.round(marksNum), feedback: draft?.feedback || '' }
            : row
        )
      );
      void loadDash();
      showToast(`Graded ${sub.user.name}.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Grading failed.', 'error');
    } finally {
      setGradingSubId(null);
    }
  };

  const handleBulkMark = (status: AttendanceMark) => {
    const next: Record<string, AttendanceMark> = {};
    for (const st of roster) next[st.id] = status;
    setAttMarks(next);
  };

  return (
    <PageContainer width="full">
      <PageHeader
        eyebrow="Faculty Workspace"
        title="Teacher Portal"
        description="Manage assigned batches, rosters, assignments, grading, attendance sessions, announcements, classes, and assessments."
        actions={
          dash && dash.batches.length > 0 ? (
            <div className="w-60">
              <Select
                aria-label="Select assigned batch"
                value={activeBatchId}
                onChange={(e) => setActiveBatchId(e.target.value)}
                options={dash.batches.map((b) => ({
                  value: b.id,
                  label: `${b.name} (Sem ${b.semester})`,
                }))}
              />
            </div>
          ) : undefined
        }
      />

      {loadingDash ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : dashError ? (
        <ErrorState message={dashError} onRetry={() => void loadDash()} />
      ) : (
        <>
          {dash && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: 'Assigned Batches', val: dash.totalBatches, icon: Users },
                { label: 'Enrolled Students', val: dash.totalStudents, icon: Users },
                { label: 'Pending Reviews', val: dash.pendingSubmissions, icon: ClipboardList },
                { label: 'Attendance Rate', val: dash.totalBatches > 0 ? `${dash.attendanceRate}%` : '—', icon: CheckSquare },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.label}
                    className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="lp-type-eyebrow text-[var(--lp-text-subtle)]">{c.label}</span>
                      <Icon className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
                    </div>
                    <div className="font-display text-2xl font-semibold tabular-nums mt-1.5">
                      {c.val}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <Tabs
            items={[
              { id: 'overview', label: 'Overview' },
              { id: 'roster', label: 'Roster', count: roster.length || undefined },
              { id: 'assign', label: 'Assignments', count: assignments.length || undefined },
              { id: 'attendance', label: 'Attendance' },
              { id: 'announce', label: 'Announcements' },
              { id: 'classroom', label: 'Classroom' },
              { id: 'assessments', label: 'Assessments' },
            ]}
            value={tab}
            onChange={(v) => setTab(v as typeof tab)}
          />

          {tab === 'assessments' && (
            <TeacherAssessmentsPanel batches={dash?.batches || []} />
          )}

          {!activeBatchId && tab !== 'assessments' && (
            <EmptyState
              title="No batches assigned yet"
              description="Ask an Administrator to create a department batch and assign your teacher account."
              icon={<Users className="w-5 h-5" aria-hidden="true" />}
            />
          )}

          {activeBatchId && tab === 'overview' && dash && (
            <div className="grid lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="lp-type-section-title">Assigned Batches</h2>
                {dash.batches.map((b) => (
                  <div
                    key={b.id}
                    className={`p-4 rounded-[var(--lp-radius-lg)] border bg-[var(--lp-surface-1)] flex flex-wrap items-center justify-between gap-3 ${
                      b.id === activeBatchId
                        ? 'border-[var(--lp-accent)]'
                        : 'border-[var(--lp-border)]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="text-sm font-semibold text-[var(--lp-text)]">{b.name}</div>
                      <div className="text-xs text-[var(--lp-text-subtle)] font-mono tabular-nums">
                        {b.year} · Sem {b.semester} · {b._count.enrollments} students ·{' '}
                        {b._count.assignments} assignments
                      </div>
                    </div>
                    <Button
                      variant={b.id === activeBatchId ? 'accent-outline' : 'secondary'}
                      size="sm"
                      onClick={() => setActiveBatchId(b.id)}
                    >
                      {b.id === activeBatchId ? 'Selected' : 'Switch'}
                    </Button>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-5 space-y-3">
                <h2 className="lp-type-section-title">Upcoming Classes</h2>
                {dash.upcomingSessions.length === 0 ? (
                  <EmptyState
                    title="No upcoming sessions"
                    description="Schedule a class under the Classroom tab."
                    icon={<Calendar className="w-4 h-4" aria-hidden="true" />}
                  />
                ) : (
                  dash.upcomingSessions.map((s) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-1"
                    >
                      <div className="text-sm font-semibold">{s.title}</div>
                      <div className="text-xs font-mono text-[var(--lp-accent)]">
                        {new Date(s.scheduledAt).toLocaleString()} · {s.durationMin}m
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeBatchId && tab === 'roster' && (
            <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-[var(--lp-surface-2)] border-b border-[var(--lp-border)] text-[var(--lp-text-subtle)] font-mono uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3 hidden md:table-cell">College</th>
                      <th className="px-4 py-3 text-right">Solved</th>
                      <th className="px-4 py-3 text-right">Attendance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--lp-divider)]">
                    {roster.map((st) => (
                      <tr key={st.id} className="hover:bg-[var(--lp-surface-2)]/50">
                        <td className="px-4 py-3 font-medium text-[var(--lp-text)]">{st.name}</td>
                        <td className="px-4 py-3 text-[var(--lp-text-subtle)]">{st.email}</td>
                        <td className="px-4 py-3 text-[var(--lp-text-subtle)] hidden md:table-cell">
                          {st.college || '—'}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums">
                          {st.solvedProblems}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums">
                          {st.attendancePercentage}%
                        </td>
                      </tr>
                    ))}
                    {roster.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-[var(--lp-text-subtle)]">
                          No students enrolled in this batch yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeBatchId && tab === 'assign' && (
            <div className="grid lg:grid-cols-12 gap-5 items-start">
              <form
                onSubmit={async (e: React.FormEvent) => {
                  e.preventDefault();
                  setSavingAsgn(true);
                  try {
                    await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/assignments`, {
                      method: 'POST',
                      body: JSON.stringify({
                        title: asgnTitle.trim(),
                        description: asgnDesc.trim(),
                        maxMarks: asgnMarks,
                        status: 'PUBLISHED',
                        ...(asgnDue ? { dueAt: new Date(asgnDue).toISOString() } : {}),
                      }),
                    });
                    setAsgnTitle('');
                    setAsgnDesc('');
                    setAsgnDue('');
                    await Promise.all([loadDash(), loadBatchDetails(activeBatchId)]);
                    showToast('Assignment published to batch.', 'success');
                  } catch (err) {
                    showToast(err instanceof Error ? err.message : 'Failed to create assignment.', 'error');
                  } finally {
                    setSavingAsgn(false);
                  }
                }}
                className="lg:col-span-5 p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4"
              >
                <h3 className="lp-type-section-title">Publish Assignment</h3>
                <Input
                  label="Assignment Title"
                  required
                  value={asgnTitle}
                  onChange={(e) => setAsgnTitle(e.target.value)}
                  placeholder="e.g. Arrays & Two Pointers Lab"
                />
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                    Instructions
                  </label>
                  <textarea
                    rows={3}
                    value={asgnDesc}
                    onChange={(e) => setAsgnDesc(e.target.value)}
                    placeholder="Submission expectations and rubric..."
                    className="w-full p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="Max Marks"
                    type="number"
                    min={1}
                    max={1000}
                    value={asgnMarks}
                    onChange={(e) => setAsgnMarks(Number(e.target.value))}
                  />
                  <Input
                    label="Due Date (Optional)"
                    type="datetime-local"
                    value={asgnDue}
                    onChange={(e) => setAsgnDue(e.target.value)}
                  />
                </div>
                <Button type="submit" variant="primary" size="sm" loading={savingAsgn}>
                  Publish Assignment
                </Button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h3 className="lp-type-section-title">Batch Assignments ({assignments.length})</h3>
                {assignments.length === 0 ? (
                  <EmptyState title="No assignments yet" description="Create one using the form." />
                ) : (
                  assignments.map((a) => (
                    <div
                      key={a.id}
                      className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone={a.status === 'PUBLISHED' ? 'success' : 'neutral'}>
                            {a.status}
                          </Badge>
                          <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                            Max {a.maxMarks} · {a._count.submissions} submission
                            {a._count.submissions === 1 ? '' : 's'}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-[var(--lp-text)]">{a.title}</div>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => void openSubmissions(a)}
                      >
                        Review &amp; Grade
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeBatchId && tab === 'attendance' && (
            <div className="grid lg:grid-cols-12 gap-5 items-start">
              <form
                onSubmit={async (e: React.FormEvent) => {
                  e.preventDefault();
                  if (roster.length === 0) {
                    showToast('No students enrolled in this batch.', 'error');
                    return;
                  }
                  setSavingAtt(true);
                  try {
                    await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/attendance`, {
                      method: 'POST',
                      body: JSON.stringify({
                        title: attTitle.trim(),
                        sessionDate: attDate,
                        records: roster.map((s) => ({
                          userId: s.id,
                          status: attMarks[s.id] || 'PRESENT',
                        })),
                      }),
                    });
                    setAttTitle('');
                    await Promise.all([loadDash(), loadBatchDetails(activeBatchId)]);
                    showToast('Attendance session saved transactionally.', 'success');
                  } catch (err) {
                    showToast(err instanceof Error ? err.message : 'Failed to save attendance.', 'error');
                  } finally {
                    setSavingAtt(false);
                  }
                }}
                className="lg:col-span-7 p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="lp-type-section-title">Record Attendance Session</h3>
                  <div className="flex gap-1.5">
                    <Button variant="ghost" size="sm" onClick={() => handleBulkMark('PRESENT')}>
                      All Present
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleBulkMark('ABSENT')}>
                      All Absent
                    </Button>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Input
                    label="Session Title"
                    required
                    value={attTitle}
                    onChange={(e) => setAttTitle(e.target.value)}
                    placeholder="e.g. DSA Lab 04"
                  />
                  <Input
                    label="Session Date"
                    type="date"
                    required
                    value={attDate}
                    onChange={(e) => setAttDate(e.target.value)}
                  />
                </div>

                {roster.length === 0 ? (
                  <p className="text-xs text-[var(--lp-text-subtle)]">
                    Enroll students before marking attendance.
                  </p>
                ) : (
                  <div className="divide-y divide-[var(--lp-divider)] rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] max-h-80 overflow-y-auto">
                    {roster.map((st) => {
                      const current = attMarks[st.id] || 'PRESENT';
                      return (
                        <div
                          key={st.id}
                          className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-medium text-[var(--lp-text)]">{st.name}</div>
                            <div className="text-[11px] text-[var(--lp-text-subtle)]">{st.email}</div>
                          </div>
                          <div className="w-32 shrink-0">
                            <Select
                              aria-label={`Attendance status for ${st.name}`}
                              value={current}
                              onChange={(e) =>
                                setAttMarks((prev) => ({
                                  ...prev,
                                  [st.id]: e.target.value as AttendanceMark,
                                }))
                              }
                              options={[
                                { value: 'PRESENT', label: 'Present' },
                                { value: 'ABSENT', label: 'Absent' },
                                { value: 'LATE', label: 'Late' },
                                { value: 'EXCUSED', label: 'Excused' },
                              ]}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <Button type="submit" variant="primary" size="sm" loading={savingAtt}>
                  Save Attendance
                </Button>
              </form>

              <div className="lg:col-span-5 space-y-3">
                <h3 className="lp-type-section-title">Recent Sessions ({attHistory.length})</h3>
                {attHistory.length === 0 ? (
                  <EmptyState title="No sessions recorded" description="Past attendance sessions appear here." />
                ) : (
                  attHistory.map((s) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-semibold truncate">{s.title}</div>
                        <div className="font-mono text-[var(--lp-text-subtle)]">{s.sessionDate}</div>
                      </div>
                      <Badge tone="neutral">
                        {s.present}/{s.total} present
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeBatchId && tab === 'announce' && (
            <div className="grid lg:grid-cols-12 gap-5 items-start">
              <form
                onSubmit={async (e: React.FormEvent) => {
                  e.preventDefault();
                  setSavingAnn(true);
                  try {
                    await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/announcements`, {
                      method: 'POST',
                      body: JSON.stringify({
                        title: annTitle.trim(),
                        body: annBody.trim(),
                        isPinned: annPinned,
                      }),
                    });
                    setAnnTitle('');
                    setAnnBody('');
                    setAnnPinned(false);
                    await loadBatchDetails(activeBatchId);
                    showToast('Announcement published.', 'success');
                  } catch (err) {
                    showToast(err instanceof Error ? err.message : 'Failed to post announcement.', 'error');
                  } finally {
                    setSavingAnn(false);
                  }
                }}
                className="lg:col-span-5 p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4"
              >
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
                  <h3 className="lp-type-section-title">Post Batch Announcement</h3>
                </div>
                <Input
                  label="Headline"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                />
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                    Details
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={annBody}
                    onChange={(e) => setAnnBody(e.target.value)}
                    className="w-full p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs text-[var(--lp-text-secondary)]">
                  <input
                    type="checkbox"
                    checked={annPinned}
                    onChange={(e) => setAnnPinned(e.target.checked)}
                  />
                  Pin to top of student announcements
                </label>
                <Button type="submit" variant="primary" size="sm" loading={savingAnn}>
                  Publish Announcement
                </Button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h3 className="lp-type-section-title">Published Notices ({announcements.length})</h3>
                {announcements.length === 0 ? (
                  <EmptyState title="No announcements yet" description="Posted updates appear here." />
                ) : (
                  announcements.map((a) => (
                    <div
                      key={a.id}
                      className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <div className="flex items-center gap-2">
                          {a.isPinned && <Badge tone="accent">Pinned</Badge>}
                          <span className="font-mono text-[var(--lp-text-subtle)]">
                            {new Date(a.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <span className="font-mono text-[var(--lp-text-subtle)]">
                          {a._count.reads} read
                        </span>
                      </div>
                      <div className="text-sm font-semibold">{a.title}</div>
                      <p className="text-xs text-[var(--lp-text-secondary)] whitespace-pre-line">{a.body}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeBatchId && tab === 'classroom' && (
            <div className="grid lg:grid-cols-12 gap-5 items-start">
              <form
                onSubmit={async (e: React.FormEvent) => {
                  e.preventDefault();
                  setSavingCls(true);
                  try {
                    await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/classroom`, {
                      method: 'POST',
                      body: JSON.stringify({
                        title: clsTitle.trim(),
                        description: clsDesc.trim(),
                        scheduledAt: new Date(clsWhen).toISOString(),
                        durationMin: clsDuration,
                        meetingInfo: clsLink.trim(),
                      }),
                    });
                    setClsTitle('');
                    setClsDesc('');
                    setClsWhen('');
                    setClsLink('');
                    await Promise.all([loadDash(), loadBatchDetails(activeBatchId)]);
                    showToast('Classroom session scheduled.', 'success');
                  } catch (err) {
                    showToast(err instanceof Error ? err.message : 'Failed to schedule session.', 'error');
                  } finally {
                    setSavingCls(false);
                  }
                }}
                className="lg:col-span-5 p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--lp-accent)]" aria-hidden="true" />
                  <h3 className="lp-type-section-title">Schedule Classroom Session</h3>
                </div>
                <Input
                  label="Session Topic"
                  required
                  value={clsTitle}
                  onChange={(e) => setClsTitle(e.target.value)}
                />
                <Input
                  label="Description (Optional)"
                  value={clsDesc}
                  onChange={(e) => setClsDesc(e.target.value)}
                />
                <div className="grid sm:grid-cols-2 gap-3">
                  <Input
                    label="Date & Time"
                    type="datetime-local"
                    required
                    value={clsWhen}
                    onChange={(e) => setClsWhen(e.target.value)}
                  />
                  <Input
                    label="Duration (minutes)"
                    type="number"
                    min={10}
                    max={480}
                    value={clsDuration}
                    onChange={(e) => setClsDuration(Number(e.target.value))}
                  />
                </div>
                <Input
                  label="Meeting URL or Room (Optional)"
                  value={clsLink}
                  onChange={(e) => setClsLink(e.target.value)}
                  placeholder="https://... or Room 302"
                />
                <Button type="submit" variant="primary" size="sm" loading={savingCls}>
                  Schedule Session
                </Button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h3 className="lp-type-section-title">Scheduled Sessions ({classSessions.length})</h3>
                {classSessions.length === 0 ? (
                  <EmptyState title="No sessions scheduled" description="Create a session on the left." />
                ) : (
                  classSessions.map((s) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-sm font-semibold">{s.title}</div>
                        <div className="font-mono text-[var(--lp-accent)]">
                          {new Date(s.scheduledAt).toLocaleString()} · {s.durationMin}m
                        </div>
                        {s.meetingInfo && (
                          <div className="text-[var(--lp-text-subtle)] truncate">
                            {isHttpUrl(s.meetingInfo) ? (
                              <a
                                href={s.meetingInfo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-[var(--lp-accent)]"
                              >
                                {s.meetingInfo}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              s.meetingInfo
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* Submission Review & Grading Modal */}
      <Modal
        open={Boolean(gradingTarget)}
        onClose={() => setGradingTarget(null)}
        title={`Submissions — ${gradingTarget?.title || ''}`}
        description={`Max marks: ${gradingTarget?.maxMarks ?? 0}`}
        size="lg"
      >
        {submissions.length === 0 ? (
          <EmptyState title="No submissions yet" description="Student submissions appear here once submitted." />
        ) : (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {submissions.map((sub) => {
              const draft = gradeDrafts[sub.id] || { marks: '', feedback: '' };
              return (
                <div
                  key={sub.id}
                  className="p-4 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-[var(--lp-text)]">{sub.user.name}</span>{' '}
                      <span className="text-[var(--lp-text-subtle)]">({sub.user.email})</span>
                    </div>
                    <Badge tone={sub.status === 'GRADED' ? 'success' : 'accent'}>
                      {sub.status}
                    </Badge>
                  </div>
                  <pre className="p-3 rounded-[var(--lp-radius-sm)] bg-[var(--lp-surface-1)] border border-[var(--lp-divider)] whitespace-pre-wrap font-mono text-[11px] text-[var(--lp-text-secondary)]">
                    {sub.content}
                  </pre>
                  <div className="flex flex-col sm:flex-row gap-2 items-end">
                    <div className="w-28 shrink-0">
                      <Input
                        label="Marks"
                        type="number"
                        min={0}
                        max={gradingTarget?.maxMarks ?? 100}
                        value={draft.marks}
                        onChange={(e) =>
                          setGradeDrafts((prev) => ({
                            ...prev,
                            [sub.id]: { ...draft, marks: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="flex-1 w-full">
                      <Input
                        label="Feedback"
                        value={draft.feedback}
                        onChange={(e) =>
                          setGradeDrafts((prev) => ({
                            ...prev,
                            [sub.id]: { ...draft, feedback: e.target.value },
                          }))
                        }
                        placeholder="Constructive review notes..."
                      />
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      loading={gradingSubId === sub.id}
                      onClick={() => void saveGrade(sub)}
                    >
                      Save Grade
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Modal>
    </PageContainer>
  );
}
