import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import type {
  AuthSessionUser,
  ContentStatus,
  Difficulty,
  Subject,
  SubjectCategory,
} from '../../types/launchpad.ts';
import {
  Badge,
  Button,
  ConfirmationDialog,
  EmptyState,
  Input,
  PageContainer,
  PageHeader,
  SearchInput,
  Select,
  Skeleton,
  Tabs,
} from '../ui/index.ts';
import { AdminAcademicsTab } from './AdminAcademicsTab.tsx';
import { AdminPathsTab } from './AdminPathsTab.tsx';

interface AdminAnalytics {
  totalUsers: number;
  students: number;
  teachers: number;
  admins: number;
  publishedSubjects: number;
  publishedLessons: number;
  inReviewLessons: number;
  questions: number;
  assessments: number;
  totalProblems: number;
  totalSheets: number;
  totalRoadmaps: number;
  totalSolves: number;
  blogsPublished: number;
  blogsInReview: number;
}

interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
  isActive: boolean;
  college: string;
  streak: number;
  solvedCount: number;
  createdAt: string;
}

interface QueueLesson {
  id: string;
  title: string;
  summary: string;
  origin: 'ORIGINAL_LAUNCHPAD' | 'OPEN_LICENSED' | 'AI_DRAFT';
  status: ContentStatus;
  version: number;
  updatedAt: string;
  module: { title: string; subject: { id: string; title: string } };
  source: { name: string; license: string; attribution: string } | null;
}

interface AdminBlogRow {
  id: string;
  title: string;
  category: string;
  status: ContentStatus;
  featured: boolean;
  updatedAt: string;
  author: { name: string; email: string };
}

interface AdminAssessmentRow {
  id: string;
  title: string;
  batchId: string | null;
  durationMinutes: number;
  resultsPublished: boolean;
  status: ContentStatus;
  createdAt: string;
  _count: { attempts: number; sections: number };
}

interface AuditLogRow {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata: Record<string, unknown>;
  createdAt: string;
  actor: { name: string; email: string; role: string };
}

type AdminTab =
  | 'overview'
  | 'content'
  | 'paths'
  | 'problems'
  | 'sheets'
  | 'academics'
  | 'assessments'
  | 'blogs'
  | 'users'
  | 'audit';

export function AdminView() {
  const { session, setSessionDirect, sheets, problems, roadmaps, refreshAll, showToast } = useApp();

  const [adminStatus, setAdminStatus] = useState<{ hasAdmin: boolean; envConfigured: boolean } | null>(
    null
  );
  const [passcode, setPasscode] = useState('');
  const [claiming, setClaiming] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);

  // Content Studio
  const [adminSubjects, setAdminSubjects] = useState<Subject[]>([]);
  const [queueLessons, setQueueLessons] = useState<QueueLesson[]>([]);
  const [loadingContent, setLoadingContent] = useState(false);
  const [queueFilter, setQueueFilter] = useState('IN_REVIEW');
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});
  const [newSubjTitle, setNewSubjTitle] = useState('');
  const [newSubjCategory, setNewSubjCategory] = useState<SubjectCategory>('Core CS');
  const [newSubjDesc, setNewSubjDesc] = useState('');
  const [lessonSubjectId, setLessonSubjectId] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonSummary, setLessonSummary] = useState('');
  const [lessonContent, setLessonContent] = useState('');

  // Problems CRUD
  const [probTitle, setProbTitle] = useState('');
  const [probDifficulty, setProbDifficulty] = useState<Difficulty>('Medium');
  const [probTopics, setProbTopics] = useState('Arrays, Dynamic Programming');
  const [probStatement, setProbStatement] = useState('');
  const [probSheetId, setProbSheetId] = useState('');
  const [probTopicId, setProbTopicId] = useState('');

  // Sheets & Topics CRUD
  const [sheetTitle, setSheetTitle] = useState('');
  const [sheetDesc, setSheetDesc] = useState('');
  const [sheetHours, setSheetHours] = useState(40);
  const [topicSheetId, setTopicSheetId] = useState('sheet-launchpad-core');
  const [topicTitle, setTopicTitle] = useState('');

  // Users paginated
  const [usersData, setUsersData] = useState<{ total: number; page: number; totalPages: number; users: AdminUserRow[] } | null>(null);
  const [userSearch, setUserSearch] = useState('');
  const [debouncedUserSearch, setDebouncedUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('ALL');
  const [userPage, setUserPage] = useState(1);

  // Blogs moderation
  const [adminBlogs, setAdminBlogs] = useState<AdminBlogRow[]>([]);

  // Assessments oversight
  const [adminAssessments, setAdminAssessments] = useState<AdminAssessmentRow[]>([]);

  // Audit logs
  const [auditData, setAuditData] = useState<{ total: number; page: number; totalPages: number; logs: AuditLogRow[] } | null>(null);
  const [auditPage, setAuditPage] = useState(1);

  // Confirmation modal for destructive / sensitive ops
  const [confirmState, setConfirmState] = useState<{
    title: string;
    description: string;
    confirmLabel: string;
    destructive?: boolean;
    onConfirm: () => Promise<void>;
  } | null>(null);

  useEffect(() => {
    void apiFetch<{ hasAdmin: boolean; envConfigured: boolean }>('/api/auth/admin-status')
      .then(setAdminStatus)
      .catch(() => setAdminStatus(null));
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedUserSearch(userSearch);
      setUserPage(1);
    }, 240);
    return () => clearTimeout(t);
  }, [userSearch]);

  const loadAnalytics = async () => {
    setLoadingOverview(true);
    try {
      const data = await apiFetch<AdminAnalytics>('/api/admin/analytics');
      setAnalytics(data);
    } catch {
      // handled by RBAC gate
    } finally {
      setLoadingOverview(false);
    }
  };

  const loadContent = async () => {
    setLoadingContent(true);
    try {
      const [curr, q] = await Promise.all([
        apiFetch<{ subjects: Subject[] }>('/api/admin/curriculum'),
        apiFetch<{ lessons: QueueLesson[] }>(`/api/admin/content-queue?status=${queueFilter}`),
      ]);
      setAdminSubjects(curr.subjects);
      setQueueLessons(q.lessons);
      if (curr.subjects.length > 0 && !lessonSubjectId) setLessonSubjectId(curr.subjects[0].id);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load content studio.', 'error');
    } finally {
      setLoadingContent(false);
    }
  };

  const loadUsers = async () => {
    try {
      const params = new URLSearchParams({
        q: debouncedUserSearch,
        role: userRoleFilter,
        page: String(userPage),
        limit: '15',
      });
      const res = await apiFetch<NonNullable<typeof usersData>>(`/api/admin/users?${params.toString()}`);
      setUsersData(res);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load users.', 'error');
    }
  };

  const loadBlogs = async () => {
    try {
      const res = await apiFetch<{ posts: AdminBlogRow[] }>('/api/admin/blogs');
      setAdminBlogs(res.posts);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load blogs queue.', 'error');
    }
  };

  const loadAssessments = async () => {
    try {
      const res = await apiFetch<{ assessments: AdminAssessmentRow[] }>('/api/admin/assessments');
      setAdminAssessments(res.assessments);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load assessments.', 'error');
    }
  };

  const loadAudit = async () => {
    try {
      const res = await apiFetch<NonNullable<typeof auditData>>(
        `/api/admin/audit-logs?page=${auditPage}&limit=20`
      );
      setAuditData(res);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load audit logs.', 'error');
    }
  };

  useEffect(() => {
    if (session?.user.role !== 'admin') return;
    if (tab === 'overview') void loadAnalytics();
    if (tab === 'content') void loadContent();
    if (tab === 'users') void loadUsers();
    if (tab === 'blogs') void loadBlogs();
    if (tab === 'assessments') void loadAssessments();
    if (tab === 'audit') void loadAudit();
  }, [session?.user.role, tab, queueFilter, debouncedUserSearch, userRoleFilter, userPage, auditPage]);

  const handleClaimAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setClaiming(true);
    try {
      const res = await apiFetch<{ session: AuthSessionUser }>('/api/auth/claim-admin', {
        method: 'POST',
        body: JSON.stringify({ passcode }),
      });
      setSessionDirect(res.session);
      setPasscode('');
      showToast('Admin access granted.', 'success');
      void loadAnalytics();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Admin verification failed.', 'error');
    } finally {
      setClaiming(false);
    }
  };

  if (!session) return null;

  if (session.user.role !== 'admin') {
    const envReady = Boolean(adminStatus?.envConfigured);
    return (
      <PageContainer width="narrow">
        <div className="max-w-md mx-auto py-8">
          <div className="p-6 sm:p-8 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
            <div className="flex items-center gap-2 text-[var(--lp-accent)]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <h1 className="lp-type-page-title">Admin Verification</h1>
            </div>
            <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
              {envReady
                ? 'Enter the server-configured administrator passcode to unlock the Admin Console.'
                : 'Administrator elevation is disabled because no server passcode is configured.'}
            </p>
            {envReady && (
              <form onSubmit={handleClaimAdmin} className="space-y-3">
                <Input
                  type="password"
                  label="Administrator Passcode"
                  required
                  minLength={4}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                />
                <Button type="submit" variant="primary" size="sm" loading={claiming} className="w-full">
                  Unlock Admin Console
                </Button>
              </form>
            )}
          </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer width="full">
      <PageHeader
        eyebrow="Administration"
        title="Admin Console"
        description="Manage platform content, provenance review queues, problems, sheets, batches, users, blogs, assessments, and audit logs."
      />

      <Tabs
        items={[
          { id: 'overview', label: 'Overview' },
          { id: 'content', label: 'Content', count: analytics?.inReviewLessons || undefined },
          { id: 'paths', label: 'Paths' },
          { id: 'problems', label: 'Problems', count: problems.length },
          { id: 'sheets', label: 'Sheets' },
          { id: 'academics', label: 'Academics' },
          { id: 'assessments', label: 'Exams' },
          { id: 'blogs', label: 'Blogs', count: analytics?.blogsInReview || undefined },
          { id: 'users', label: 'Users', count: analytics?.totalUsers || undefined },
          { id: 'audit', label: 'Audit' },
        ]}
        value={tab}
        onChange={(v) => setTab(v as AdminTab)}
      />

      {tab === 'overview' && (
        loadingOverview && !analytics ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
        ) : analytics ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { label: 'Total Users', val: analytics.totalUsers, meta: `${analytics.students} student${analytics.students === 1 ? '' : 's'} · ${analytics.teachers} teacher${analytics.teachers === 1 ? '' : 's'} · ${analytics.admins} admin${analytics.admins === 1 ? '' : 's'}` },
              { label: 'Published Courses', val: analytics.publishedSubjects, meta: `${analytics.publishedLessons} published lesson${analytics.publishedLessons === 1 ? '' : 's'}` },
              { label: 'Awaiting Review', val: analytics.inReviewLessons + analytics.blogsInReview, meta: `${analytics.inReviewLessons} lesson${analytics.inReviewLessons === 1 ? '' : 's'} · ${analytics.blogsInReview} blog${analytics.blogsInReview === 1 ? '' : 's'}` },
              { label: 'Published Questions', val: analytics.questions, meta: `${analytics.totalProblems} complete coding problems` },
              { label: 'Assessments', val: analytics.assessments, meta: 'Templates in PostgreSQL' },
              { label: 'DSA Sheets', val: analytics.totalSheets, meta: `${analytics.totalRoadmaps} curated roadmaps` },
              { label: 'Logged Solves', val: analytics.totalSolves, meta: 'Across all student accounts' },
              { label: 'Published Blogs', val: analytics.blogsPublished, meta: `${analytics.blogsInReview} awaiting review` },
            ].map((card) => (
              <div
                key={card.label}
                className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]"
              >
                <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">{card.label}</div>
                <div className="font-display text-2xl font-semibold tabular-nums mt-1">
                  {card.val.toLocaleString()}
                </div>
                <div className="text-[11px] text-[var(--lp-text-subtle)] mt-1">{card.meta}</div>
              </div>
            ))}
          </div>
        ) : null
      )}

      {tab === 'content' && (
        <div className="space-y-6">
          {/* Provenance Review Queue */}
          <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="lp-type-section-title">Content Review Queue</h2>
                <p className="text-xs text-[var(--lp-text-subtle)]">
                  Inspect provenance and approve or send back before publishing.
                </p>
              </div>
              <div className="w-40">
                <Select
                  aria-label="Filter content queue status"
                  value={queueFilter}
                  onChange={(e) => setQueueFilter(e.target.value)}
                  options={[
                    { value: 'IN_REVIEW', label: 'In Review' },
                    { value: 'DRAFT', label: 'Draft' },
                    { value: 'PUBLISHED', label: 'Published' },
                    { value: 'ARCHIVED', label: 'Archived' },
                  ]}
                />
              </div>
            </div>

            {loadingContent ? (
              <div className="space-y-2">
                <Skeleton className="h-20" />
                <Skeleton className="h-20" />
              </div>
            ) : queueLessons.length === 0 ? (
              <EmptyState title="Queue is clear" description={`No lessons in ${queueFilter}.`} />
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {queueLessons.map((les) => (
                  <div
                    key={les.id}
                    className="p-4 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] space-y-2.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="accent">{les.origin}</Badge>
                        <Badge tone={les.status === 'PUBLISHED' ? 'success' : 'warning'}>
                          {les.status}
                        </Badge>
                        <span className="text-[var(--lp-text-subtle)]">
                          {les.module.subject.title} · v{les.version}
                        </span>
                      </div>
                      {les.source && (
                        <span className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                          {les.source.name} ({les.source.license})
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-sm text-[var(--lp-text)]">{les.title}</div>
                    <p className="text-[var(--lp-text-secondary)]">{les.summary}</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        value={reviewNotes[les.id] || ''}
                        onChange={(e) =>
                          setReviewNotes((prev) => ({ ...prev, [les.id]: e.target.value }))
                        }
                        placeholder="Optional review reason / note..."
                        className="flex-1 h-8 px-2.5 rounded-[var(--lp-radius-sm)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
                      />
                      <div className="flex gap-1.5 shrink-0">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={async () => {
                            try {
                              await apiFetch(`/api/admin/curriculum/lessons/${les.id}/review`, {
                                method: 'POST',
                                body: JSON.stringify({
                                  status: 'PUBLISHED',
                                  notes: reviewNotes[les.id] || '',
                                }),
                              });
                              await loadContent();
                              showToast('Lesson approved & published.', 'success');
                            } catch (err) {
                              showToast(err instanceof Error ? err.message : 'Review failed.', 'error');
                            }
                          }}
                        >
                          Publish
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={async () => {
                            try {
                              await apiFetch(`/api/admin/curriculum/lessons/${les.id}/review`, {
                                method: 'POST',
                                body: JSON.stringify({
                                  status: 'DRAFT',
                                  notes: reviewNotes[les.id] || '',
                                }),
                              });
                              await loadContent();
                              showToast('Returned to DRAFT.', 'info');
                            } catch (err) {
                              showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
                            }
                          }}
                        >
                          Send to Draft
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Subject & Lesson Forms */}
          <div className="grid lg:grid-cols-2 gap-5 items-start">
            <form
              onSubmit={async (e: React.FormEvent) => {
                e.preventDefault();
                try {
                  await apiFetch('/api/admin/curriculum/subjects', {
                    method: 'POST',
                    body: JSON.stringify({
                      title: newSubjTitle.trim(),
                      category: newSubjCategory,
                      description: newSubjDesc.trim(),
                      status: 'DRAFT',
                    }),
                  });
                  setNewSubjTitle('');
                  setNewSubjDesc('');
                  await loadContent();
                  showToast('Subject created as DRAFT.', 'success');
                } catch (err) {
                  showToast(err instanceof Error ? err.message : 'Failed to create subject.', 'error');
                }
              }}
              className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
            >
              <h3 className="lp-type-section-title">Add Subject (Draft)</h3>
              <Input
                label="Title"
                required
                value={newSubjTitle}
                onChange={(e) => setNewSubjTitle(e.target.value)}
              />
              <Select
                label="Category"
                value={newSubjCategory}
                onChange={(e) => setNewSubjCategory(e.target.value as SubjectCategory)}
                options={(['DSA', 'Languages', 'Core CS', 'SQL', 'Aptitude', 'Placement'] as const).map(
                  (c) => ({ value: c, label: c })
                )}
              />
              <Input
                label="Description"
                required
                value={newSubjDesc}
                onChange={(e) => setNewSubjDesc(e.target.value)}
              />
              <Button type="submit" variant="primary" size="sm">
                Create Subject
              </Button>
            </form>

            <form
              onSubmit={async (e: React.FormEvent) => {
                e.preventDefault();
                try {
                  await apiFetch('/api/admin/curriculum/lessons', {
                    method: 'POST',
                    body: JSON.stringify({
                      subjectId: lessonSubjectId,
                      title: lessonTitle.trim(),
                      summary: lessonSummary.trim(),
                      content: lessonContent.trim(),
                      status: 'DRAFT',
                    }),
                  });
                  setLessonTitle('');
                  setLessonSummary('');
                  setLessonContent('');
                  await loadContent();
                  showToast('Lesson created as DRAFT.', 'success');
                } catch (err) {
                  showToast(err instanceof Error ? err.message : 'Failed to create lesson.', 'error');
                }
              }}
              className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
            >
              <h3 className="lp-type-section-title">Add Lesson (Draft)</h3>
              <Select
                label="Subject"
                value={lessonSubjectId}
                onChange={(e) => setLessonSubjectId(e.target.value)}
                options={adminSubjects.map((s) => ({ value: s.id, label: s.title }))}
              />
              <Input
                label="Lesson Title"
                required
                value={lessonTitle}
                onChange={(e) => setLessonTitle(e.target.value)}
              />
              <Input
                label="Summary"
                required
                value={lessonSummary}
                onChange={(e) => setLessonSummary(e.target.value)}
              />
              <textarea
                required
                rows={3}
                value={lessonContent}
                onChange={(e) => setLessonContent(e.target.value)}
                placeholder="Original lesson content (Markdown)..."
                className="w-full p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
              />
              <Button type="submit" variant="primary" size="sm">
                Create Draft Lesson
              </Button>
            </form>
          </div>
        </div>
      )}

      {tab === 'problems' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={async (e: React.FormEvent) => {
              e.preventDefault();
              try {
                await apiFetch('/api/admin/problems', {
                  method: 'POST',
                  body: JSON.stringify({
                    title: probTitle.trim(),
                    difficulty: probDifficulty,
                    platform: 'Launchpad',
                    topicTags: probTopics.split(',').map((s) => s.trim()).filter(Boolean),
                    statement: probStatement.trim(),
                    sheetId: probSheetId || undefined,
                    topicId: probTopicId || undefined,
                  }),
                });
                setProbTitle('');
                setProbStatement('');
                await refreshAll();
                showToast('Original Launchpad problem added.', 'success');
              } catch (err) {
                showToast(err instanceof Error ? err.message : 'Failed to create problem.', 'error');
              }
            }}
            className="lg:col-span-5 p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
          >
            <h2 className="lp-type-section-title flex items-center gap-2">
              <Plus className="w-4 h-4 text-[var(--lp-accent)]" />
              Add Complete Problem
            </h2>
            <Input
              label="Title"
              required
              value={probTitle}
              onChange={(e) => setProbTitle(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Difficulty"
                value={probDifficulty}
                onChange={(e) => setProbDifficulty(e.target.value as Difficulty)}
                options={[
                  { value: 'Easy', label: 'Easy' },
                  { value: 'Medium', label: 'Medium' },
                  { value: 'Hard', label: 'Hard' },
                ]}
              />
              <Input
                label="Topics (comma)"
                value={probTopics}
                onChange={(e) => setProbTopics(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Sheet (Optional)"
                value={probSheetId}
                onChange={(e) => {
                  setProbSheetId(e.target.value);
                  setProbTopicId('');
                }}
                options={[
                  { value: '', label: 'None' },
                  ...sheets.map((s) => ({ value: s.id, label: s.title })),
                ]}
              />
              <Input
                label="Topic ID (Optional)"
                value={probTopicId}
                onChange={(e) => setProbTopicId(e.target.value)}
                disabled={!probSheetId}
                placeholder="top-..."
              />
            </div>
            <textarea
              required
              minLength={10}
              rows={4}
              value={probStatement}
              onChange={(e) => setProbStatement(e.target.value)}
              placeholder="Complete independent problem statement..."
              className="w-full p-3 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] text-xs text-[var(--lp-text)] focus:border-[var(--lp-accent)] focus:outline-none"
            />
            <Button type="submit" variant="primary" size="sm">
              Publish Problem
            </Button>
          </form>

          <div className="lg:col-span-7 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
            <div className="px-4 py-3 border-b border-[var(--lp-divider)] text-xs font-semibold">
              Catalog Problems ({problems.length})
            </div>
            <div className="divide-y divide-[var(--lp-divider)] max-h-[540px] overflow-y-auto">
              {problems.map((p) => (
                <div key={p.id} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-semibold text-[var(--lp-text)] truncate">{p.title}</div>
                    <div className="text-[var(--lp-text-subtle)] truncate">
                      {p.difficulty} · {p.topicTags.join(', ')}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Delete ${p.title}`}
                    className="text-[var(--lp-danger)]"
                    onClick={() =>
                      setConfirmState({
                        title: `Delete "${p.title}"?`,
                        description: 'This permanently deletes the problem and its test cases from Supabase.',
                        confirmLabel: 'Delete Problem',
                        destructive: true,
                        onConfirm: async () => {
                          await apiFetch(`/api/admin/problems/${p.id}`, { method: 'DELETE' });
                          await refreshAll();
                          showToast('Problem deleted.', 'info');
                        },
                      })
                    }
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'sheets' && (
        <div className="grid md:grid-cols-2 gap-5 items-start">
          <div className="space-y-4">
            <form
              onSubmit={async (e: React.FormEvent) => {
                e.preventDefault();
                try {
                  await apiFetch('/api/admin/sheets', {
                    method: 'POST',
                    body: JSON.stringify({
                      title: sheetTitle.trim(),
                      description: sheetDesc.trim(),
                      estimatedHours: sheetHours,
                    }),
                  });
                  setSheetTitle('');
                  setSheetDesc('');
                  await refreshAll();
                  showToast('Official sheet created.', 'success');
                } catch (err) {
                  showToast(err instanceof Error ? err.message : 'Failed to create sheet.', 'error');
                }
              }}
              className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
            >
              <h3 className="lp-type-section-title">Create Official DSA Sheet</h3>
              <Input
                label="Title"
                required
                value={sheetTitle}
                onChange={(e) => setSheetTitle(e.target.value)}
              />
              <Input
                label="Description"
                required
                value={sheetDesc}
                onChange={(e) => setSheetDesc(e.target.value)}
              />
              <Input
                label="Estimated Hours"
                type="number"
                min={1}
                value={sheetHours}
                onChange={(e) => setSheetHours(Number(e.target.value))}
              />
              <Button type="submit" variant="primary" size="sm">
                Create Sheet
              </Button>
            </form>

            <form
              onSubmit={async (e: React.FormEvent) => {
                e.preventDefault();
                try {
                  await apiFetch('/api/admin/topics', {
                    method: 'POST',
                    body: JSON.stringify({ sheetId: topicSheetId, title: topicTitle.trim() }),
                  });
                  setTopicTitle('');
                  await refreshAll();
                  showToast('Topic added.', 'success');
                } catch (err) {
                  showToast(err instanceof Error ? err.message : 'Failed to add topic.', 'error');
                }
              }}
              className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3"
            >
              <h3 className="lp-type-section-title">Add Topic to Sheet</h3>
              <Select
                label="Sheet"
                value={topicSheetId}
                onChange={(e) => setTopicSheetId(e.target.value)}
                options={sheets.map((s) => ({ value: s.id, label: s.title }))}
              />
              <Input
                label="Topic Title"
                required
                value={topicTitle}
                onChange={(e) => setTopicTitle(e.target.value)}
              />
              <Button type="submit" variant="secondary" size="sm">
                Add Topic
              </Button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3">
              <h3 className="lp-type-section-title">Existing Sheets ({sheets.length})</h3>
              <div className="divide-y divide-[var(--lp-divider)]">
                {sheets.map((s) => (
                  <div key={s.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-semibold">{s.title}</div>
                      <div className="text-[var(--lp-text-subtle)]">{s.category}</div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[var(--lp-danger)]"
                      onClick={() =>
                        setConfirmState({
                          title: `Delete sheet "${s.title}"?`,
                          description: 'This removes the sheet and its topic mappings.',
                          confirmLabel: 'Delete Sheet',
                          destructive: true,
                          onConfirm: async () => {
                            await apiFetch(`/api/admin/sheets/${s.id}`, { method: 'DELETE' });
                            await refreshAll();
                            showToast('Sheet deleted.', 'info');
                          },
                        })
                      }
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="lp-type-section-title">Curated Roadmaps ({roadmaps.length})</h3>
                <Badge tone="neutral">Read-only source</Badge>
              </div>
              <p className="text-xs text-[var(--lp-text-subtle)]">
                Roadmaps are currently maintained in version-controlled curriculum source (`src/data/seedCatalog.ts`). Runtime creation/deletion is intentionally disabled to avoid silent loss on redeploy.
              </p>
              <div className="divide-y divide-[var(--lp-divider)] text-xs">
                {roadmaps.map((rm) => (
                  <div key={rm.id} className="py-2 flex items-center justify-between gap-2">
                    <span className="font-medium">{rm.title}</span>
                    <span className="font-mono text-[var(--lp-text-subtle)]">
                      {rm.modules.length} modules
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'academics' && <AdminAcademicsTab />}
      {tab === 'paths' && <AdminPathsTab />}

      {tab === 'assessments' && (
        <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead className="bg-[var(--lp-surface-2)] border-b border-[var(--lp-border)] text-[var(--lp-text-subtle)] font-mono uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Assessment</th>
                  <th className="px-4 py-3">Duration</th>
                  <th className="px-4 py-3">Attempts</th>
                  <th className="px-4 py-3">Results</th>
                  <th className="px-4 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--lp-divider)]">
                {adminAssessments.map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3 font-medium">
                      {t.title}
                      <div className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                        {t.batchId || 'College-wide'}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums">{t.durationMinutes}m</td>
                    <td className="px-4 py-3 font-mono tabular-nums">{t._count.attempts}</td>
                    <td className="px-4 py-3">
                      <Badge tone={t.resultsPublished ? 'success' : 'warning'}>
                        {t.resultsPublished ? 'Published' : 'Hidden'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Badge tone={t.status === 'PUBLISHED' ? 'success' : 'neutral'}>
                        {t.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
                {adminAssessments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-[var(--lp-text-subtle)]">
                      No assessment templates found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'blogs' && (
        <div className="space-y-3">
          {adminBlogs.length === 0 ? (
            <EmptyState title="No blog posts yet" description="Drafts and community submissions appear here." />
          ) : (
            adminBlogs.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      tone={
                        b.status === 'PUBLISHED'
                          ? 'success'
                          : b.status === 'IN_REVIEW'
                          ? 'warning'
                          : 'neutral'
                      }
                    >
                      {b.status}
                    </Badge>
                    {b.featured && <Badge tone="accent">Featured</Badge>}
                    <span className="text-[var(--lp-text-subtle)]">{b.category}</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--lp-text)]">{b.title}</div>
                  <div className="text-[var(--lp-text-subtle)]">
                    By {b.author.name} ({b.author.email})
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {b.status !== 'PUBLISHED' && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={async () => {
                        await apiFetch(`/api/admin/blogs/${b.id}/status`, {
                          method: 'PATCH',
                          body: JSON.stringify({ status: 'PUBLISHED' }),
                        });
                        await loadBlogs();
                        showToast('Article published.', 'success');
                      }}
                    >
                      Publish
                    </Button>
                  )}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={async () => {
                      await apiFetch(`/api/admin/blogs/${b.id}/status`, {
                        method: 'PATCH',
                        body: JSON.stringify({ status: b.status, featured: !b.featured }),
                      });
                      await loadBlogs();
                    }}
                  >
                    {b.featured ? 'Unfeature' : 'Feature'}
                  </Button>
                  {b.status === 'PUBLISHED' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={async () => {
                        await apiFetch(`/api/admin/blogs/${b.id}/status`, {
                          method: 'PATCH',
                          body: JSON.stringify({ status: 'ARCHIVED' }),
                        });
                        await loadBlogs();
                        showToast('Article archived.', 'info');
                      }}
                    >
                      Archive
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <SearchInput
              value={userSearch}
              onValueChange={setUserSearch}
              placeholder="Search name or email..."
              className="sm:w-72"
            />
            <div className="w-40">
              <Select
                aria-label="Filter users by role"
                value={userRoleFilter}
                onChange={(e) => {
                  setUserRoleFilter(e.target.value);
                  setUserPage(1);
                }}
                options={[
                  { value: 'ALL', label: 'All Roles' },
                  { value: 'STUDENT', label: 'Students' },
                  { value: 'TEACHER', label: 'Teachers' },
                  { value: 'ADMIN', label: 'Admins' },
                ]}
              />
            </div>
            {usersData && (
              <span className="ml-auto text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums">
                {usersData.total} accounts
              </span>
            )}
          </div>

          <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-[var(--lp-surface-2)] border-b border-[var(--lp-border)] text-[var(--lp-text-subtle)] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">User</th>
                    <th className="px-4 py-3 hidden md:table-cell">College</th>
                    <th className="px-4 py-3 text-right">Solved</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lp-divider)]">
                  {(usersData?.users || []).map((u) => (
                    <tr key={u.id}>
                      <td className="px-4 py-3">
                        <div className="font-medium text-[var(--lp-text)]">{u.name}</div>
                        <div className="text-[11px] text-[var(--lp-text-subtle)]">{u.email}</div>
                      </td>
                      <td className="px-4 py-3 text-[var(--lp-text-subtle)] hidden md:table-cell">
                        {u.college || '—'}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums">
                        {u.solvedCount}
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={u.isActive ? 'success' : 'danger'}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="w-28">
                          <Select
                            aria-label={`Role for ${u.email}`}
                            value={u.role}
                            onChange={(e) => {
                              const nextRole = e.target.value as 'student' | 'teacher' | 'admin';
                              setConfirmState({
                                title: `Change role for ${u.name}?`,
                                description: `Update ${u.email} from ${u.role.toUpperCase()} to ${nextRole.toUpperCase()}.`,
                                confirmLabel: 'Update Role',
                                onConfirm: async () => {
                                  await apiFetch(`/api/admin/users/${u.id}/role`, {
                                    method: 'PATCH',
                                    body: JSON.stringify({ role: nextRole }),
                                  });
                                  await loadUsers();
                                  showToast('Role updated and audited.', 'success');
                                },
                              });
                            }}
                            options={[
                              { value: 'student', label: 'Student' },
                              { value: 'teacher', label: 'Teacher' },
                              { value: 'admin', label: 'Admin' },
                            ]}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={u.id === session.user.id}
                          onClick={() =>
                            setConfirmState({
                              title: u.isActive ? `Deactivate ${u.name}?` : `Reactivate ${u.name}?`,
                              description: u.isActive
                                ? 'All active sessions for this user will be immediately revoked.'
                                : 'This account will be permitted to sign in again.',
                              confirmLabel: u.isActive ? 'Deactivate' : 'Reactivate',
                              destructive: u.isActive,
                              onConfirm: async () => {
                                await apiFetch(`/api/admin/users/${u.id}/status`, {
                                  method: 'PATCH',
                                  body: JSON.stringify({ isActive: !u.isActive }),
                                });
                                await loadUsers();
                                showToast('Account status updated.', 'success');
                              },
                            })
                          }
                        >
                          {u.isActive ? 'Deactivate' : 'Reactivate'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {usersData && usersData.totalPages > 1 && (
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[var(--lp-text-subtle)]">
                Page {usersData.page} of {usersData.totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={userPage <= 1}
                  leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                  onClick={() => setUserPage((p) => Math.max(1, p - 1))}
                >
                  Prev
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={userPage >= usersData.totalPages}
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  onClick={() => setUserPage((p) => Math.min(usersData.totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'audit' && (
        <div className="space-y-4">
          <div className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-[var(--lp-surface-2)] border-b border-[var(--lp-border)] text-[var(--lp-text-subtle)] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">Actor</th>
                    <th className="px-4 py-3">Action</th>
                    <th className="px-4 py-3">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lp-divider)]">
                  {(auditData?.logs || []).map((l) => (
                    <tr key={l.id}>
                      <td className="px-4 py-3 font-mono text-[var(--lp-text-subtle)] whitespace-nowrap">
                        {new Date(l.createdAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-[var(--lp-text)]">{l.actor.name}</div>
                        <div className="text-[11px] text-[var(--lp-text-subtle)]">{l.actor.role}</div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone="neutral">{l.action}</Badge>
                      </td>
                      <td className="px-4 py-3 font-mono text-[var(--lp-text-subtle)]">
                        {l.entityType} · {l.entityId}
                      </td>
                    </tr>
                  ))}
                  {(!auditData || auditData.logs.length === 0) && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-[var(--lp-text-subtle)]">
                        No audit entries recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          {auditData && auditData.totalPages > 1 && (
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[var(--lp-text-subtle)]">
                Page {auditData.page} of {auditData.totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={auditPage <= 1}
                  onClick={() => setAuditPage((p) => Math.max(1, p - 1))}
                >
                  Prev
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={auditPage >= auditData.totalPages}
                  onClick={() => setAuditPage((p) => Math.min(auditData.totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(confirmState)}
        title={confirmState?.title || ''}
        description={confirmState?.description || ''}
        confirmLabel={confirmState?.confirmLabel || 'Confirm'}
        destructive={confirmState?.destructive}
        onClose={() => setConfirmState(null)}
        onConfirm={async () => {
          if (!confirmState) return;
          try {
            await confirmState.onConfirm();
          } catch (err) {
            showToast(err instanceof Error ? err.message : 'Action failed.', 'error');
          } finally {
            setConfirmState(null);
          }
        }}
      />
    </PageContainer>
  );
}
