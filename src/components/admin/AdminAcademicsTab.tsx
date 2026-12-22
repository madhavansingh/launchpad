import React, { useEffect, useState } from 'react';
import { Building2, GraduationCap, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import { Badge, Button, Input, Select } from '../ui/index.ts';

interface Dept {
  id: string;
  name: string;
  code: string;
}

interface TeacherRow {
  id: string;
  name: string;
  email: string;
  department: string;
  batches: Array<{ id: string; name: string }>;
}

interface BatchRow {
  id: string;
  name: string;
  year: number;
  semester: number;
  capacity: number;
  status: string;
  department: Dept | null;
  teachers: Array<{ teacher: { id: string; name: string; email: string } }>;
  _count: { enrollments: number; assignments: number };
}

export function AdminAcademicsTab() {
  const { showToast } = useApp();
  const [depts, setDepts] = useState<Dept[]>([]);
  const [teachers, setTeachers] = useState<TeacherRow[]>([]);
  const [batches, setBatches] = useState<BatchRow[]>([]);

  const [deptName, setDeptName] = useState('');
  const [deptCode, setDeptCode] = useState('');

  const [batchName, setBatchName] = useState('');
  const [batchDept, setBatchDept] = useState('');
  const [batchYear, setBatchYear] = useState(2026);
  const [batchSem, setBatchSem] = useState(5);

  const [assignBatchId, setAssignBatchId] = useState('');
  const [assignTeacherId, setAssignTeacherId] = useState('');

  const [enrollBatchId, setEnrollBatchId] = useState('');
  const [enrollUserId, setEnrollUserId] = useState('');

  const load = async () => {
    try {
      const [d, t] = await Promise.all([
        apiFetch<{ departments: Dept[] }>('/api/academic/admin/departments'),
        apiFetch<{ teachers: TeacherRow[] }>('/api/academic/admin/teachers'),
      ]);
      const b = await apiFetch<{ batches: BatchRow[] }>('/api/academic/admin/batches');
      setDepts(d.departments);
      setTeachers(t.teachers);
      setBatches(b.batches);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load academic records.', 'error');
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-4 items-start">
        <form
          onSubmit={async (e: React.FormEvent) => {
            e.preventDefault();
            try {
              await apiFetch('/api/academic/admin/departments', {
                method: 'POST',
                body: JSON.stringify({ name: deptName.trim(), code: deptCode.trim() }),
              });
              setDeptName('');
              setDeptCode('');
              await load();
              showToast('Department saved.', 'success');
            } catch (err) {
              showToast(err instanceof Error ? err.message : 'Failed to save department.', 'error');
            }
          }}
          className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Building2 className="w-4 h-4 text-[var(--lp-accent)]" />
            Add / Update Department
          </div>
          <Input
            label="Department Name"
            required
            value={deptName}
            onChange={(e) => setDeptName(e.target.value)}
            placeholder="Computer Science & Engineering"
          />
          <Input
            label="Code"
            required
            value={deptCode}
            onChange={(e) => setDeptCode(e.target.value)}
            placeholder="CSE"
          />
          <Button type="submit" variant="primary" size="sm">
            Save Department
          </Button>
        </form>

        <form
          onSubmit={async (e: React.FormEvent) => {
            e.preventDefault();
            try {
              await apiFetch('/api/academic/admin/batches', {
                method: 'POST',
                body: JSON.stringify({
                  name: batchName.trim(),
                  departmentId: batchDept || undefined,
                  year: batchYear,
                  semester: batchSem,
                }),
              });
              setBatchName('');
              await load();
              showToast('Batch created.', 'success');
            } catch (err) {
              showToast(err instanceof Error ? err.message : 'Failed to create batch.', 'error');
            }
          }}
          className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            <GraduationCap className="w-4 h-4 text-[var(--lp-accent)]" />
            Create Batch
          </div>
          <Input
            label="Batch Name"
            required
            value={batchName}
            onChange={(e) => setBatchName(e.target.value)}
            placeholder="CSE-A Placement 2026"
          />
          <Select
            label="Department"
            value={batchDept}
            onChange={(e) => setBatchDept(e.target.value)}
            options={[
              { value: '', label: 'None / General' },
              ...depts.map((d) => ({ value: d.id, label: `${d.name} (${d.code})` })),
            ]}
          />
          <div className="grid grid-cols-2 gap-2">
            <Input
              label="Year"
              type="number"
              value={batchYear}
              onChange={(e) => setBatchYear(Number(e.target.value))}
            />
            <Input
              label="Semester"
              type="number"
              min={1}
              max={8}
              value={batchSem}
              onChange={(e) => setBatchSem(Number(e.target.value))}
            />
          </div>
          <Button type="submit" variant="primary" size="sm">
            Create Batch
          </Button>
        </form>

        <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Users className="w-4 h-4 text-[var(--lp-accent)]" />
            Assign &amp; Enroll
          </div>
          <div className="space-y-2 pb-3 border-b border-[var(--lp-divider)]">
            <Select
              label="Batch (Teacher)"
              value={assignBatchId}
              onChange={(e) => setAssignBatchId(e.target.value)}
              options={[
                { value: '', label: 'Select batch' },
                ...batches.map((b) => ({ value: b.id, label: b.name })),
              ]}
            />
            <Select
              label="Teacher"
              value={assignTeacherId}
              onChange={(e) => setAssignTeacherId(e.target.value)}
              options={[
                { value: '', label: 'Select teacher' },
                ...teachers.map((t) => ({ value: t.id, label: `${t.name} (${t.email})` })),
              ]}
            />
            <Button
              variant="secondary"
              size="sm"
              disabled={!assignBatchId || !assignTeacherId}
              onClick={async () => {
                try {
                  await apiFetch(`/api/academic/admin/batches/${assignBatchId}/teachers`, {
                    method: 'POST',
                    body: JSON.stringify({ teacherId: assignTeacherId }),
                  });
                  await load();
                  showToast('Teacher assigned to batch.', 'success');
                } catch (err) {
                  showToast(err instanceof Error ? err.message : 'Assignment failed.', 'error');
                }
              }}
            >
              Assign Teacher
            </Button>
          </div>
          <div className="space-y-2">
            <Select
              label="Batch (Student)"
              value={enrollBatchId}
              onChange={(e) => setEnrollBatchId(e.target.value)}
              options={[
                { value: '', label: 'Select batch' },
                ...batches.map((b) => ({ value: b.id, label: b.name })),
              ]}
            />
            <Input
              label="Student User ID"
              value={enrollUserId}
              onChange={(e) => setEnrollUserId(e.target.value)}
              placeholder="usr-..."
            />
            <Button
              variant="secondary"
              size="sm"
              disabled={!enrollBatchId || !enrollUserId.trim()}
              onClick={async () => {
                try {
                  await apiFetch(`/api/academic/admin/batches/${enrollBatchId}/enroll`, {
                    method: 'POST',
                    body: JSON.stringify({ userId: enrollUserId.trim() }),
                  });
                  setEnrollUserId('');
                  await load();
                  showToast('Student enrolled in batch.', 'success');
                } catch (err) {
                  showToast(err instanceof Error ? err.message : 'Enrollment failed.', 'error');
                }
              }}
            >
              Enroll Student
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--lp-divider)] text-xs font-semibold">
          Active Batches ({batches.length}) · Departments ({depts.length}) · Teachers ({teachers.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="bg-[var(--lp-surface-2)] border-b border-[var(--lp-border)] text-[var(--lp-text-subtle)] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-2.5">Batch</th>
                <th className="px-4 py-2.5">Department</th>
                <th className="px-4 py-2.5">Teachers</th>
                <th className="px-4 py-2.5 text-right">Students</th>
                <th className="px-4 py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--lp-divider)]">
              {batches.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-3 font-medium">
                    {b.name}
                    <div className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                      {b.year} · Sem {b.semester}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[var(--lp-text-subtle)]">
                    {b.department?.code || '—'}
                  </td>
                  <td className="px-4 py-3 text-[var(--lp-text-secondary)]">
                    {b.teachers.length > 0
                      ? b.teachers.map((t) => t.teacher.name).join(', ')
                      : 'Unassigned'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums">
                    {b._count.enrollments} / {b.capacity}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Badge tone={b.status === 'ACTIVE' ? 'success' : 'neutral'}>
                      {b.status}
                    </Badge>
                  </td>
                </tr>
              ))}
              {batches.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-[var(--lp-text-subtle)]">
                    No batches created yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
