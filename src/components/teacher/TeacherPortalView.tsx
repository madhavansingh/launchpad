import { useEffect, useState } from 'react';
import { Bell, Calendar, CheckSquare, ClipboardList, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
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

export function TeacherPortalView() {
  const { session, showToast } = useApp();
  const [dash, setDash] = useState<{
    totalBatches: number;
    totalStudents: number;
    pendingSubmissions: number;
    attendanceRate: number;
    batches: BatchSummary[];
  } | null>(null);
  const [activeBatchId, setActiveBatchId] = useState('');
  const [roster, setRoster] = useState<RosterStudent[]>([]);
  const [tab, setTab] = useState<'overview' | 'roster' | 'assign' | 'attendance' | 'announce' | 'classroom' | 'assessments'>('overview');

  const [asgnTitle, setAsgnTitle] = useState('');
  const [asgnDesc, setAsgnDesc] = useState('');
  const [asgnMarks, setAsgnMarks] = useState(100);
  const [attTitle, setAttTitle] = useState('');
  const [attDate, setAttDate] = useState(new Date().toISOString().slice(0, 10));
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [clsTitle, setClsTitle] = useState('');
  const [clsWhen, setClsWhen] = useState('');

  const loadDash = async () => {
    try {
      const d = await apiFetch<typeof dash>('/api/academic/teacher/dashboard');
      setDash(d);
      if (d && d.batches.length > 0 && !activeBatchId) setActiveBatchId(d.batches[0].id);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load teacher dashboard.', 'error');
    }
  };

  useEffect(() => {
    if (session?.user.role === 'teacher' || session?.user.role === 'admin') {
      void loadDash();
    }
  }, [session?.user.id]);

  useEffect(() => {
    if (!activeBatchId) return;
    void apiFetch<{ students: RosterStudent[] }>(`/api/academic/teacher/batches/${activeBatchId}/roster`)
      .then((r) => setRoster(r.students))
      .catch(() => setRoster([]));
  }, [activeBatchId]);

  if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
    return (
      <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-sm text-[#64748B]">
        Teacher or Administrator access is required to view the Teacher Portal.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Teacher Portal</h1>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">
            Manage assigned batches, student rosters, assignments, attendance, announcements, and classroom schedules.
          </p>
        </div>
        {dash && dash.batches.length > 0 && (
          <select
            value={activeBatchId}
            onChange={(e) => setActiveBatchId(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] text-xs font-medium"
          >
            {dash.batches.map((b) => (
              <option key={b.id} value={b.id}>{b.name} (Sem {b.semester})</option>
            ))}
          </select>
        )}
      </div>

      {dash && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Assigned Batches', val: dash.totalBatches, icon: <Users className="w-4 h-4 text-[#635BFF]" /> },
            { label: 'Enrolled Students', val: dash.totalStudents, icon: <Users className="w-4 h-4 text-[#16A34A]" /> },
            { label: 'Pending Submissions', val: dash.pendingSubmissions, icon: <ClipboardList className="w-4 h-4 text-amber-500" /> },
            { label: 'Attendance Rate', val: `${dash.attendanceRate}%`, icon: <CheckSquare className="w-4 h-4 text-[#635BFF]" /> },
          ].map((c) => (
            <div key={c.label} className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B]">
              <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
                <span>{c.label}</span>
                {c.icon}
              </div>
              <div className="font-display text-2xl font-bold mt-2 tabular-nums">{c.val}</div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] w-fit">
        {([
          ['overview', 'Overview'],
          ['roster', 'Roster'],
          ['assign', 'Assignments'],
          ['attendance', 'Attendance'],
          ['announce', 'Announcements'],
          ['classroom', 'Classroom'],
          ['assessments', 'Assessments'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              tab === id ? 'bg-[#635BFF] text-white' : 'text-[#64748B] hover:text-[#111827] dark:hover:text-[#F8FAFC]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'assessments' && (
        <TeacherAssessmentsPanel batches={dash?.batches || []} />
      )}

      {!activeBatchId && tab !== 'assessments' && (
        <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
          No batches are currently assigned to your account. Ask an Admin to create a batch and assign you.
        </div>
      )}

      {activeBatchId && tab === 'roster' && (
        <div className="rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#F8FAFC] dark:bg-[#0B0F19] border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <tr>
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Problems Solved</th>
                <th className="px-4 py-3 font-semibold">Attendance</th>
              </tr>
            </thead>
            <tbody>
              {roster.map((st) => (
                <tr key={st.id} className="border-b last:border-b-0 border-[#E2E8F0] dark:border-[#1E293B]">
                  <td className="px-4 py-3 font-medium">{st.name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{st.email}</td>
                  <td className="px-4 py-3 tabular-nums">{st.solvedProblems}</td>
                  <td className="px-4 py-3 tabular-nums">{st.attendancePercentage}%</td>
                </tr>
              ))}
              {roster.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-[#64748B]">No students enrolled yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeBatchId && tab === 'assign' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/assignments`, {
                method: 'POST',
                body: JSON.stringify({ title: asgnTitle, description: asgnDesc, maxMarks: asgnMarks, status: 'PUBLISHED' }),
              });
              setAsgnTitle('');
              setAsgnDesc('');
              await loadDash();
              showToast('Assignment published to batch.', 'success');
            } catch (err) {
              showToast(err instanceof Error ? err.message : 'Failed to create assignment.', 'error');
            }
          }}
          className="max-w-xl p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3"
        >
          <h3 className="font-display text-sm font-bold">Publish Assignment</h3>
          <input required value={asgnTitle} onChange={(e) => setAsgnTitle(e.target.value)} placeholder="Assignment title" className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <textarea rows={3} value={asgnDesc} onChange={(e) => setAsgnDesc(e.target.value)} placeholder="Instructions..." className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <input type="number" min={1} max={1000} value={asgnMarks} onChange={(e) => setAsgnMarks(Number(e.target.value))} className="w-32 px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold">Publish Assignment</button>
          </div>
        </form>
      )}

      {activeBatchId && tab === 'attendance' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (roster.length === 0) {
              showToast('No students enrolled in this batch.', 'error');
              return;
            }
            try {
              await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/attendance`, {
                method: 'POST',
                body: JSON.stringify({
                  title: attTitle,
                  sessionDate: attDate,
                  records: roster.map((s) => ({ userId: s.id, status: 'PRESENT' })),
                }),
              });
              setAttTitle('');
              await loadDash();
              showToast('Attendance session recorded (all marked PRESENT).', 'success');
            } catch (err) {
              showToast(err instanceof Error ? err.message : 'Failed to save attendance.', 'error');
            }
          }}
          className="max-w-xl p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3"
        >
          <h3 className="font-display text-sm font-bold">Record Attendance Session</h3>
          <input required value={attTitle} onChange={(e) => setAttTitle(e.target.value)} placeholder="Session title (e.g. DSA Lab 1)" className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <input required type="date" value={attDate} onChange={(e) => setAttDate(e.target.value)} className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold">Submit Attendance</button>
          </div>
        </form>
      )}

      {activeBatchId && tab === 'announce' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/announcements`, {
                method: 'POST',
                body: JSON.stringify({ title: annTitle, body: annBody, isPinned: false }),
              });
              setAnnTitle('');
              setAnnBody('');
              showToast('Announcement published.', 'success');
            } catch (err) {
              showToast(err instanceof Error ? err.message : 'Failed to post announcement.', 'error');
            }
          }}
          className="max-w-xl p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 font-display text-sm font-bold">
            <Bell className="w-4 h-4 text-[#635BFF]" />
            <span>Post Batch Announcement</span>
          </div>
          <input required value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="Headline" className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <textarea required rows={3} value={annBody} onChange={(e) => setAnnBody(e.target.value)} placeholder="Announcement details..." className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold">Publish</button>
        </form>
      )}

      {activeBatchId && tab === 'classroom' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              await apiFetch(`/api/academic/teacher/batches/${activeBatchId}/classroom`, {
                method: 'POST',
                body: JSON.stringify({ title: clsTitle, scheduledAt: new Date(clsWhen).toISOString(), durationMin: 60 }),
              });
              setClsTitle('');
              setClsWhen('');
              await loadDash();
              showToast('Classroom session scheduled.', 'success');
            } catch (err) {
              showToast(err instanceof Error ? err.message : 'Failed to schedule session.', 'error');
            }
          }}
          className="max-w-xl p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 font-display text-sm font-bold">
            <Calendar className="w-4 h-4 text-[#635BFF]" />
            <span>Schedule Classroom Session</span>
          </div>
          <input required value={clsTitle} onChange={(e) => setClsTitle(e.target.value)} placeholder="Session topic" className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <input required type="datetime-local" value={clsWhen} onChange={(e) => setClsWhen(e.target.value)} className="px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs" />
          <div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold">Schedule</button>
          </div>
        </form>
      )}
    </div>
  );
}
