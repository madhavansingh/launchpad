import { useEffect, useState } from 'react';
import { Bell, Calendar, CheckCircle2, ClipboardList } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';

export function AcademicsView() {
  const { session, showToast } = useApp();
  const [tab, setTab] = useState<'assignments' | 'attendance' | 'announcements' | 'classroom'>('assignments');
  const [assignments, setAssignments] = useState<
    Array<{
      id: string;
      title: string;
      description: string;
      maxMarks: number;
      batch: { name: string };
      mySubmission: { status: string; marks: number | null; feedback: string } | null;
    }>
  >([]);
  const [attendance, setAttendance] = useState<{
    summary: { total: number; attended: number; absent: number; late: number; percentage: number };
    records: Array<{ id: string; status: string; session: { title: string; sessionDate: string; batch: { name: string } } }>;
  } | null>(null);
  const [announcements, setAnnouncements] = useState<
    Array<{ id: string; title: string; body: string; isPinned: boolean; isRead: boolean; batch: { name: string } | null }>
  >([]);
  const [sessions, setSessions] = useState<
    Array<{ id: string; title: string; scheduledAt: string; durationMin: number; batch: { name: string } }>
  >([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const loadAll = async () => {
    if (!session) return;
    const [a, att, ann, cls] = await Promise.all([
      apiFetch<{ assignments: typeof assignments }>('/api/academic/student/assignments'),
      apiFetch<NonNullable<typeof attendance>>('/api/academic/student/attendance'),
      apiFetch<{ announcements: typeof announcements }>('/api/academic/student/announcements'),
      apiFetch<{ sessions: typeof sessions }>('/api/academic/student/classroom'),
    ]);
    setAssignments(a.assignments);
    setAttendance(att);
    setAnnouncements(ann.announcements);
    setSessions(cls.sessions);
  };

  useEffect(() => {
    void loadAll().catch(() => showToast('Unable to load academic records.', 'error'));
  }, [session?.user.id]);

  if (!session) {
    return (
      <div className="p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-sm text-[#64748B]">
        Sign in to view your enrolled batches, assignments, attendance, and announcements.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">My Academics</h1>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">
          View batch assignments, submit work, check attendance percentages, read announcements, and view your classroom schedule.
        </p>
      </div>

      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] w-fit">
        {([
          ['assignments', `Assignments (${assignments.length})`],
          ['attendance', `Attendance (${attendance?.summary.percentage ?? 0}%)`],
          ['announcements', `Announcements (${announcements.length})`],
          ['classroom', `Classroom (${sessions.length})`],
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

      {tab === 'assignments' && (
        <div className="space-y-3">
          {assignments.map((a) => (
            <div key={a.id} className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#635BFF]">
                  <ClipboardList className="w-3.5 h-3.5" />
                  {a.batch.name} · Max {a.maxMarks} marks
                </span>
                <span className="px-2 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B]">
                  {a.mySubmission ? a.mySubmission.status : 'PENDING'}
                </span>
              </div>
              <div className="font-display font-bold text-sm">{a.title}</div>
              {a.description && <p className="text-xs text-[#64748B]">{a.description}</p>}
              {a.mySubmission?.status === 'GRADED' && (
                <div className="p-3 rounded-lg bg-[#16A34A]/10 text-xs text-[#16A34A]">
                  Score: {a.mySubmission.marks} / {a.maxMarks}
                  {a.mySubmission.feedback ? ` · Feedback: ${a.mySubmission.feedback}` : ''}
                </div>
              )}
              <div className="flex gap-2">
                <input
                  value={drafts[a.id] || ''}
                  onChange={(e) => setDrafts((p) => ({ ...p, [a.id]: e.target.value }))}
                  placeholder="Enter submission answer or solution..."
                  className="flex-1 px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-xs"
                />
                <button
                  type="button"
                  onClick={async () => {
                    const content = (drafts[a.id] || '').trim();
                    if (!content) return;
                    await apiFetch(`/api/academic/student/assignments/${a.id}/submit`, {
                      method: 'POST',
                      body: JSON.stringify({ content }),
                    });
                    setDrafts((p) => ({ ...p, [a.id]: '' }));
                    await loadAll();
                    showToast('Assignment submitted.', 'success');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#635BFF] text-white text-xs font-semibold"
                >
                  Submit
                </button>
              </div>
            </div>
          ))}
          {assignments.length === 0 && (
            <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
              No published assignments yet.
            </div>
          )}
        </div>
      )}

      {tab === 'attendance' && attendance && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-4 gap-4">
            {[
              ['Total Classes', attendance.summary.total],
              ['Attended', attendance.summary.attended],
              ['Absent', attendance.summary.absent],
              ['Percentage', `${attendance.summary.percentage}%`],
            ].map(([label, val]) => (
              <div key={String(label)} className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B]">
                <div className="text-xs text-[#64748B]">{label}</div>
                <div className="font-display text-2xl font-bold mt-1 tabular-nums">{val}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {attendance.records.map((r) => (
              <div key={r.id} className="p-3 rounded-lg bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-xs">
                <span>
                  {r.session.batch.name} · <strong>{r.session.title}</strong> ({r.session.sessionDate})
                </span>
                <span className={r.status === 'PRESENT' || r.status === 'LATE' ? 'text-[#16A34A] font-semibold' : 'text-rose-500 font-semibold'}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'announcements' && (
        <div className="space-y-3">
          {announcements.map((a) => (
            <div key={a.id} className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#635BFF]">
                  <Bell className="w-3.5 h-3.5" />
                  {a.batch?.name || 'College-wide'}
                </span>
                {a.isRead ? (
                  <span className="inline-flex items-center gap-1 text-[#16A34A]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Read
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={async () => {
                      await apiFetch(`/api/academic/student/announcements/${a.id}/read`, { method: 'POST' });
                      await loadAll();
                    }}
                    className="text-[#635BFF] font-semibold hover:underline"
                  >
                    Mark as Read
                  </button>
                )}
              </div>
              <div className="font-display font-bold text-sm">{a.title}</div>
              <p className="text-xs text-[#64748B]">{a.body}</p>
            </div>
          ))}
          {announcements.length === 0 && (
            <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
              No announcements posted yet.
            </div>
          )}
        </div>
      )}

      {tab === 'classroom' && (
        <div className="space-y-3">
          {sessions.map((s) => (
            <div key={s.id} className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-xs">
              <div>
                <div className="font-display font-bold text-sm">{s.title}</div>
                <div className="text-[#64748B] mt-0.5">{s.batch.name} · {s.durationMin} min</div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[#635BFF] font-medium">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(s.scheduledAt).toLocaleString()}
              </div>
            </div>
          ))}
          {sessions.length === 0 && (
            <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#64748B]">
              No classroom sessions scheduled yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
