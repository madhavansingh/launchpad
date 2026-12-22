import React, { useEffect, useState } from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import { apiFetch } from '../../lib/api.ts';
import { useApp } from '../../context/AppContext.tsx';
import type { ContentStatus } from '../../types/launchpad.ts';
import { Badge, Button, Input, Select, Skeleton } from '../ui/index.ts';

interface AdminPathRow {
  id: string;
  slug: string;
  seriesNumber: number;
  title: string;
  category: string;
  level: string;
  durationDays: number;
  estimatedHours: number;
  status: ContentStatus;
  featured: boolean;
  moduleCount: number;
  lessonCount: number;
  enrollmentCount: number;
  updatedAt: string;
}

export function AdminPathsTab() {
  const { navigate, showToast } = useApp();
  const [paths, setPaths] = useState<AdminPathRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('DSA & Problem Solving');
  const [level, setLevel] = useState('Beginner to Intermediate');
  const [durationDays, setDurationDays] = useState(30);
  const [estimatedHours, setEstimatedHours] = useState(30);
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ paths: AdminPathRow[] }>('/api/admin/paths');
      setPaths(res.paths || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load learning paths.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const updateStatus = async (id: string, status: ContentStatus) => {
    try {
      await apiFetch(`/api/admin/paths/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      await load();
      showToast(`Path status updated to ${status}.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Status update failed.', 'error');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch('/api/admin/paths', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          slug: slug.trim().toLowerCase(),
          category,
          level,
          durationDays: Number(durationDays),
          estimatedHours: Number(estimatedHours),
          description: description.trim(),
        }),
      });
      setTitle('');
      setSlug('');
      setDescription('');
      await load();
      showToast('Draft learning path created.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to create learning path.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="lp-type-section-title">Guided Learning Paths ({paths.length})</h2>
            <p className="text-xs text-[var(--lp-text-secondary)]">
              Manage publication status and monitor enrollments across structured series. Empty courses cannot be published.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => void load()}>
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="border-b border-[var(--lp-divider)] text-[var(--lp-text-subtle)] uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2 pr-3">Series</th>
                  <th className="py-2 pr-3">Category</th>
                  <th className="py-2 pr-3">Duration</th>
                  <th className="py-2 pr-3">Content</th>
                  <th className="py-2 pr-3">Enrollments</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--lp-divider)]">
                {paths.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2.5 pr-3 font-medium text-[var(--lp-text)]">
                      {p.seriesNumber > 0 ? `#${String(p.seriesNumber).padStart(2, '0')} ` : ''}
                      {p.title}
                    </td>
                    <td className="py-2.5 pr-3 text-[var(--lp-text-secondary)]">{p.category}</td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums text-[var(--lp-text-subtle)]">
                      {p.durationDays}d · {p.estimatedHours}h
                    </td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums text-[var(--lp-text-subtle)]">
                      {p.moduleCount}m / {p.lessonCount}l
                    </td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums text-[var(--lp-text)]">
                      {p.enrollmentCount}
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge
                        tone={
                          p.status === 'PUBLISHED'
                            ? 'success'
                            : p.status === 'IN_REVIEW'
                            ? 'warning'
                            : 'neutral'
                        }
                      >
                        {p.status}
                      </Badge>
                    </td>
                    <td className="py-2.5 text-right whitespace-nowrap space-x-1.5">
                      <select
                        aria-label={`Status for ${p.title}`}
                        value={p.status}
                        onChange={(e) => void updateStatus(p.id, e.target.value as ContentStatus)}
                        className="h-7 px-2 rounded-[var(--lp-radius-sm)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-[11px] text-[var(--lp-text)]"
                      >
                        <option value="DRAFT">DRAFT</option>
                        <option value="IN_REVIEW">IN_REVIEW</option>
                        <option value="PUBLISHED">PUBLISHED</option>
                        <option value="ARCHIVED">ARCHIVED</option>
                      </select>
                      <Button
                        variant="ghost"
                        size="sm"
                        rightIcon={<ExternalLink className="w-3 h-3" />}
                        onClick={() => navigate('paths', { pathSlug: p.slug })}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <form
        onSubmit={handleCreate}
        className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3 max-w-2xl"
      >
        <h3 className="lp-type-section-title">Create Draft Learning Path</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <Input
            label="Course Title"
            required
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (!slug) {
                setSlug(
                  e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)/g, '')
                );
              }
            }}
          />
          <Input
            label="URL Slug"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="java-for-placements"
          />
          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: 'Core Placement', label: 'Core Placement' },
              { value: 'DSA & Problem Solving', label: 'DSA & Problem Solving' },
              { value: 'SQL & Databases', label: 'SQL & Databases' },
              { value: 'Programming', label: 'Programming' },
              { value: 'AI & ML', label: 'AI & ML' },
              { value: 'Core CS', label: 'Core CS' },
              { value: 'Aptitude', label: 'Aptitude' },
              { value: 'Web Dev', label: 'Web Dev' },
              { value: 'Career & Interviews', label: 'Career & Interviews' },
              { value: 'Projects', label: 'Projects' },
            ]}
          />
          <Input label="Level" required value={level} onChange={(e) => setLevel(e.target.value)} />
          <Input
            label="Duration (days)"
            type="number"
            min={1}
            max={365}
            required
            value={durationDays}
            onChange={(e) => setDurationDays(Number(e.target.value))}
          />
          <Input
            label="Estimated Hours"
            type="number"
            min={1}
            max={500}
            required
            value={estimatedHours}
            onChange={(e) => setEstimatedHours(Number(e.target.value))}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-[var(--lp-text-secondary)]">Description</label>
          <textarea
            required
            minLength={10}
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] p-2.5 text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
            placeholder="Concise overview of who this course is for and what learners will build."
          />
        </div>
        <Button type="submit" variant="primary" size="sm" loading={saving} leftIcon={<Plus className="w-3.5 h-3.5" />}>
          Create Draft Path
        </Button>
      </form>
    </div>
  );
}
