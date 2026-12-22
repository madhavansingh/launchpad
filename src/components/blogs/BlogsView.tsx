import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Newspaper,
  PenLine,
  Send,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import {
  Badge,
  Button,
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FilterBar,
  Input,
  PageContainer,
  PageHeader,
  SearchInput,
  Select,
  SimpleMarkdown,
  Skeleton,
  Tabs,
} from '../ui/index.ts';

interface BlogSummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  readingTimeMin: number;
  featured: boolean;
  publishedAt: string | null;
  createdAt: string;
  author: { id: string; name: string; role: string };
}

interface BlogDetail extends BlogSummary {
  content: string;
  status: 'DRAFT' | 'IN_REVIEW' | 'PUBLISHED' | 'ARCHIVED';
  authorId: string;
  updatedAt: string;
}

interface BlogListResponse {
  categories: string[];
  total: number;
  page: number;
  totalPages: number;
  posts: BlogSummary[];
}

const DEFAULT_CATEGORIES = [
  'Data Structures and Algorithms',
  'Programming',
  'Computer Science',
  'SQL and Databases',
  'Interview Preparation',
  'Campus Placements',
  'Development',
  'Learning Strategies',
];

function extractHeadings(markdown: string): string[] {
  return markdown
    .split('\n')
    .map((l) => l.match(/^#{1,3}\s+(.+)$/)?.[1]?.trim())
    .filter((h): h is string => Boolean(h))
    .slice(0, 12);
}

export function BlogsView() {
  const { session, navigate, showToast } = useApp();
  const [tab, setTab] = useState<'browse' | 'write' | 'mine'>('browse');

  // Browse state
  const [data, setData] = useState<BlogListResponse | null>(null);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Reader state
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [article, setArticle] = useState<BlogDetail | null>(null);
  const [related, setRelated] = useState<Array<{ id: string; slug: string; title: string; summary: string; readingTimeMin: number }>>([]);
  const [loadingArticle, setLoadingArticle] = useState(false);

  // Authoring state
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [blogCategory, setBlogCategory] = useState(DEFAULT_CATEGORIES[0]);
  const [tagsInput, setTagsInput] = useState('');
  const [content, setContent] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);

  // My drafts
  const [myPosts, setMyPosts] = useState<BlogDetail[]>([]);
  const [loadingMine, setLoadingMine] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BlogDetail | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 240);
    return () => clearTimeout(t);
  }, [query]);

  const loadList = () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({
      category,
      q: debouncedQuery,
      page: String(page),
      limit: '12',
    });
    void apiFetch<BlogListResponse>(`/api/blogs?${params.toString()}`)
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load articles.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (tab === 'browse' && !activeSlug) loadList();
  }, [tab, activeSlug, category, debouncedQuery, page]);

  useEffect(() => {
    if (tab !== 'mine' || !session) return;
    setLoadingMine(true);
    void apiFetch<{ posts: BlogDetail[] }>('/api/blogs/mine')
      .then((res) => setMyPosts(res.posts))
      .catch(() => showToast('Unable to load your drafts.', 'error'))
      .finally(() => setLoadingMine(false));
  }, [tab, session?.user.id]);

  const openArticle = (slug: string) => {
    setActiveSlug(slug);
    setLoadingArticle(true);
    setArticle(null);
    void apiFetch<{ post: BlogDetail; related: typeof related }>(`/api/blogs/${encodeURIComponent(slug)}`)
      .then((res) => {
        setArticle(res.post);
        setRelated(res.related);
      })
      .catch((err) => {
        showToast(err instanceof Error ? err.message : 'Article could not be loaded.', 'error');
        setActiveSlug(null);
      })
      .finally(() => setLoadingArticle(false));
  };

  const handleSavePost = async (status: 'DRAFT' | 'IN_REVIEW' | 'PUBLISHED') => {
    if (!session) {
      navigate('auth', { authMode: 'login' });
      return;
    }
    setSaving(true);
    try {
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 8);
      await apiFetch('/api/blogs', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          summary: summary.trim(),
          content: content.trim(),
          category: blogCategory,
          tags,
          status,
        }),
      });
      setTitle('');
      setSummary('');
      setTagsInput('');
      setContent('');
      setPreviewMode(false);
      showToast(
        status === 'PUBLISHED'
          ? 'Article published.'
          : status === 'IN_REVIEW'
          ? 'Submitted for administrator review.'
          : 'Draft saved.',
        'success'
      );
      setTab(status === 'PUBLISHED' ? 'browse' : 'mine');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not save article.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiFetch(`/api/blogs/${deleteTarget.id}`, { method: 'DELETE' });
      setMyPosts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      showToast('Article deleted.', 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed.', 'error');
    } finally {
      setDeleteTarget(null);
    }
  };

  const categories = data?.categories || DEFAULT_CATEGORIES;
  const featured = !debouncedQuery && category === 'All' && page === 1
    ? data?.posts.find((p) => p.featured) || null
    : null;
  const regularPosts = featured ? data!.posts.filter((p) => p.id !== featured.id) : data?.posts || [];
  const toc = useMemo(() => (article ? extractHeadings(article.content) : []), [article]);

  // Article Reader View
  if (activeSlug) {
    return (
      <PageContainer width="default">
        <button
          type="button"
          onClick={() => {
            setActiveSlug(null);
            setArticle(null);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lp-text-subtle)] hover:text-[var(--lp-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Articles</span>
        </button>

        {loadingArticle ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-64" />
          </div>
        ) : article ? (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <article className="lg:col-span-9 p-6 sm:p-8 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-6 min-w-0">
              <div className="space-y-3 border-b border-[var(--lp-divider)] pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="accent">{article.category}</Badge>
                  {article.status !== 'PUBLISHED' && (
                    <Badge tone="warning">{article.status.replace('_', ' ')}</Badge>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--lp-text-subtle)]">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {article.readingTimeMin} min read
                  </span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--lp-text)] leading-tight">
                  {article.title}
                </h1>
                <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                  {article.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lp-text-subtle)]">
                  <span>By {article.author.name}</span>
                  <span>·</span>
                  <span>
                    {article.publishedAt
                      ? new Date(article.publishedAt).toLocaleDateString()
                      : 'Draft'}
                  </span>
                  {article.tags.length > 0 && (
                    <>
                      <span>·</span>
                      <span className="font-mono">{article.tags.join(', ')}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="prose-like">
                <SimpleMarkdown content={article.content} />
              </div>
            </article>

            <aside className="lg:col-span-3 space-y-4">
              {toc.length >= 2 && (
                <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-2">
                  <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Contents</div>
                  <ul className="space-y-1.5 text-xs text-[var(--lp-text-secondary)]">
                    {toc.map((heading, idx) => (
                      <li key={idx} className="truncate">
                        {heading}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {related.length > 0 && (
                <div className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-3">
                  <div className="lp-type-eyebrow text-[var(--lp-text-subtle)]">Related Articles</div>
                  <div className="space-y-2">
                    {related.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => openArticle(r.slug)}
                        className="w-full text-left p-2.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] hover:border-[var(--lp-accent)] transition-colors space-y-1"
                      >
                        <div className="text-xs font-semibold text-[var(--lp-text)] line-clamp-2">
                          {r.title}
                        </div>
                        <div className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                          {r.readingTimeMin} min read
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        ) : null}
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Community"
        title="Ideas worth exploring."
        description="Technical articles, placement guides, and deep dives authored inside Launchpad. Community submissions enter admin review before publishing."
        actions={
          session ? (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<PenLine className="w-3.5 h-3.5" />}
              onClick={() => setTab('write')}
            >
              Write Article
            </Button>
          ) : undefined
        }
      />

      <Tabs
        items={[
          { id: 'browse', label: 'Published Articles', count: data?.total },
          ...(session
            ? [
                { id: 'write', label: 'Write & Submit' },
                { id: 'mine', label: 'My Drafts & Submissions', count: myPosts.length || undefined },
              ]
            : []),
        ]}
        value={tab}
        onChange={(v) => setTab(v as 'browse' | 'write' | 'mine')}
      />

      {tab === 'browse' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-[var(--lp-radius-md)] border text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  category === cat
                    ? 'border-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] text-[var(--lp-accent)]'
                    : 'border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <FilterBar>
            <SearchInput
              value={query}
              onValueChange={setQuery}
              placeholder="Search articles or tags..."
              className="sm:w-72"
            />
          </FilterBar>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-44" />
              ))}
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={loadList} />
          ) : !data || data.posts.length === 0 ? (
            <EmptyState
              title={category === 'All' ? 'No published articles yet' : `No articles in ${category}`}
              description={
                session
                  ? 'Write a technical article and submit it for administrator review to contribute the first post.'
                  : 'Published community and faculty articles will appear here once reviewed and approved.'
              }
              icon={<Newspaper className="w-5 h-5" aria-hidden="true" />}
              action={
                session ? (
                  <Button variant="primary" size="sm" onClick={() => setTab('write')}>
                    Write First Draft
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              {featured && (
                <button
                  type="button"
                  onClick={() => openArticle(featured.slug)}
                  className="w-full text-left p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-accent-border)] bg-[var(--lp-surface-1)] hover:bg-[var(--lp-surface-2)] transition-colors space-y-2.5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="accent">Featured</Badge>
                    <Badge tone="neutral">{featured.category}</Badge>
                    <span className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                      {featured.readingTimeMin} min read
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[var(--lp-text)]">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-[var(--lp-text-secondary)] max-w-3xl">
                    {featured.summary}
                  </p>
                  <div className="text-xs text-[var(--lp-text-subtle)]">
                    By {featured.author.name} ·{' '}
                    {featured.publishedAt ? new Date(featured.publishedAt).toLocaleDateString() : ''}
                  </div>
                </button>
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {regularPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => openArticle(post.slug)}
                    className="text-left p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone="neutral">{post.category}</Badge>
                        <span className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                          {post.readingTimeMin}m
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-[var(--lp-text)] leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[var(--lp-text-secondary)] line-clamp-3 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>
                    <div className="text-[11px] text-[var(--lp-text-subtle)] pt-3 border-t border-[var(--lp-divider)]">
                      {post.author.name} ·{' '}
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ''}
                    </div>
                  </button>
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <span className="text-xs font-mono text-[var(--lp-text-subtle)]">
                    Page {data.page} of {data.totalPages}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={page <= 1}
                      leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Prev
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={page >= data.totalPages}
                      rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                      onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {tab === 'write' && session && (
        <div className="max-w-3xl p-5 sm:p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="lp-type-section-title">Compose Article</h3>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPreviewMode((v) => !v)}
            >
              {previewMode ? 'Edit Markdown' : 'Preview'}
            </Button>
          </div>

          {previewMode ? (
            <div className="p-5 rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-surface-2)] min-h-[260px] space-y-3">
              <h2 className="font-display text-xl font-bold text-[var(--lp-text)]">
                {title || 'Untitled article'}
              </h2>
              <p className="text-xs text-[var(--lp-text-subtle)]">{summary}</p>
              <SimpleMarkdown content={content || '_Nothing written yet._'} />
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. How B-Tree Indexes Speed Up Range Queries"
              />
              <Input
                label="Summary"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Concise 1–2 sentence abstract shown in the article list"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <Select
                  label="Category"
                  value={blogCategory}
                  onChange={(e) => setBlogCategory(e.target.value)}
                  options={DEFAULT_CATEGORIES.map((c) => ({ value: c, label: c }))}
                />
                <Input
                  label="Tags (comma-separated)"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="sql, indexing, dbms"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[var(--lp-text-secondary)]">
                  Article Content (Markdown safely rendered — HTML/scripts are escaped)
                </label>
                <textarea
                  rows={12}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="## Overview&#10;&#10;Write your explanation, examples, and ```code blocks```..."
                  className="w-full p-3.5 rounded-[var(--lp-radius-md)] border border-[var(--lp-border)] bg-[var(--lp-surface-2)] font-mono text-xs text-[var(--lp-text)] placeholder:text-[var(--lp-text-muted)] focus:border-[var(--lp-accent)] focus:outline-none leading-relaxed"
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--lp-divider)]">
            <Button
              variant="secondary"
              size="sm"
              loading={saving}
              onClick={() => void handleSavePost('DRAFT')}
            >
              Save Draft
            </Button>
            <Button
              variant="primary"
              size="sm"
              loading={saving}
              leftIcon={<Send className="w-3.5 h-3.5" />}
              onClick={() =>
                void handleSavePost(session.user.role === 'admin' ? 'PUBLISHED' : 'IN_REVIEW')
              }
            >
              {session.user.role === 'admin' ? 'Publish Now' : 'Submit for Review'}
            </Button>
          </div>
        </div>
      )}

      {tab === 'mine' && session && (
        <div className="space-y-3">
          {loadingMine ? (
            <div className="space-y-2">
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
            </div>
          ) : myPosts.length === 0 ? (
            <EmptyState
              title="No drafts yet"
              description="Articles you save or submit for review appear here."
              action={
                <Button variant="primary" size="sm" onClick={() => setTab('write')}>
                  Write Article
                </Button>
              }
            />
          ) : (
            myPosts.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      tone={
                        p.status === 'PUBLISHED'
                          ? 'success'
                          : p.status === 'IN_REVIEW'
                          ? 'warning'
                          : 'neutral'
                      }
                    >
                      {p.status.replace('_', ' ')}
                    </Badge>
                    <span className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                      {p.category} · {p.readingTimeMin}m
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--lp-text)] truncate">{p.title}</div>
                  <div className="text-xs text-[var(--lp-text-subtle)] truncate">{p.summary}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button variant="secondary" size="sm" onClick={() => openArticle(p.slug)}>
                    Preview
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(p)}
                    aria-label={`Delete ${p.title}`}
                    className="text-[var(--lp-danger)]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete article?"
        description={`"${deleteTarget?.title || ''}" will be permanently removed.`}
        confirmLabel="Delete"
        destructive
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => void confirmDelete()}
      />
    </PageContainer>
  );
}
