import crypto from 'crypto';
import express, { type Router } from 'express';
import { z } from 'zod';
import { prisma } from './db.ts';
import { wrapAsyncRouter } from './asyncHandler.ts';
import {
  attachOptionalAuth,
  type AuthenticatedRequest,
  createRateLimiter,
  requireAdmin,
  requireAuth,
} from './auth.ts';

export const BLOG_CATEGORIES = [
  'Data Structures and Algorithms',
  'Programming',
  'Computer Science',
  'SQL and Databases',
  'Interview Preparation',
  'Campus Placements',
  'Development',
  'Learning Strategies',
] as const;

function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function makeSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${base || 'article'}-${crypto.randomUUID().slice(0, 6)}`;
}

async function logAudit(actorId: string, action: string, entityId: string, metadata: object = {}) {
  try {
    await prisma.auditLog.create({
      data: {
        id: `aud-${crypto.randomUUID()}`,
        actorId,
        action,
        entityType: 'BlogPost',
        entityId,
        metadata,
      },
    });
  } catch {
    // non-fatal audit log write
  }
}

export function createBlogRouter(): Router {
  const router = wrapAsyncRouter(express.Router());
  router.use(attachOptionalAuth);
  const writeLimiter = createRateLimiter('blogs_write', 20, 60_000);

  // Public published articles list
  router.get('/blogs', async (req, res) => {
    const q = String(req.query.q || '').trim();
    const category = String(req.query.category || 'All');
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(30, Math.max(1, Number(req.query.limit) || 12));

    const where = {
      status: 'PUBLISHED' as const,
      ...(category !== 'All' ? { category } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: 'insensitive' as const } },
              { summary: { contains: q, mode: 'insensitive' as const } },
              { tags: { has: q.toLowerCase() } },
            ],
          }
        : {}),
    };

    const [total, posts] = await Promise.all([
      prisma.blogPost.count({ where }),
      prisma.blogPost.findMany({
        where,
        select: {
          id: true,
          slug: true,
          title: true,
          summary: true,
          category: true,
          tags: true,
          readingTimeMin: true,
          featured: true,
          origin: true,
          publishedAt: true,
          createdAt: true,
          author: { select: { id: true, name: true, role: true } },
        },
        orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }, { createdAt: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    res.json({
      categories: BLOG_CATEGORIES,
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      posts: posts.map((p) => ({
        ...p,
        publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
        createdAt: p.createdAt.toISOString(),
        author: { id: p.author.id, name: p.author.name, role: p.author.role.toLowerCase() },
      })),
    });
  });

  // Author's own posts (must appear before /blogs/:slug)
  router.get('/blogs/mine', requireAuth, async (req: AuthenticatedRequest, res) => {
    const posts = await prisma.blogPost.findMany({
      where: { authorId: req.authUser!.id },
      orderBy: { updatedAt: 'desc' },
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        content: true,
        category: true,
        tags: true,
        readingTimeMin: true,
        featured: true,
        status: true,
        origin: true,
        publishedAt: true,
        updatedAt: true,
      },
    });
    res.json({
      posts: posts.map((p) => ({
        ...p,
        publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
        updatedAt: p.updatedAt.toISOString(),
      })),
    });
  });

  // Read single article (published publicly; non-published strictly author/admin only)
  router.get('/blogs/:slug', async (req: AuthenticatedRequest, res) => {
    const post = await prisma.blogPost.findUnique({
      where: { slug: req.params.slug },
      include: { author: { select: { id: true, name: true, role: true } } },
    });
    if (!post) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    const isOwnerOrAdmin =
      req.authUser && (req.authUser.id === post.authorId || req.authUser.role === 'admin');
    if (post.status !== 'PUBLISHED' && !isOwnerOrAdmin) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }

    const related = await prisma.blogPost.findMany({
      where: {
        status: 'PUBLISHED',
        category: post.category,
        id: { not: post.id },
      },
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        readingTimeMin: true,
        publishedAt: true,
      },
      orderBy: { publishedAt: 'desc' },
      take: 3,
    });

    res.json({
      post: {
        id: post.id,
        slug: post.slug,
        title: post.title,
        summary: post.summary,
        content: post.content,
        category: post.category,
        tags: post.tags,
        readingTimeMin: post.readingTimeMin,
        featured: post.featured,
        origin: post.origin,
        status: post.status,
        authorId: post.authorId,
        author: { id: post.author.id, name: post.author.name, role: post.author.role.toLowerCase() },
        publishedAt: post.publishedAt ? post.publishedAt.toISOString() : null,
        updatedAt: post.updatedAt.toISOString(),
      },
      related: related.map((r) => ({
        ...r,
        publishedAt: r.publishedAt ? r.publishedAt.toISOString() : null,
      })),
    });
  });

  // Create draft / submit for review (non-admins CANNOT self-publish!)
  router.post('/blogs', requireAuth, writeLimiter, async (req: AuthenticatedRequest, res) => {
    const schema = z.object({
      title: z.string().trim().min(5, 'Title must be at least 5 characters.').max(140),
      summary: z.string().trim().min(10, 'Summary must be at least 10 characters.').max(320),
      content: z.string().trim().min(40, 'Article content must be at least 40 characters.').max(30_000),
      category: z.enum(BLOG_CATEGORIES),
      tags: z.array(z.string().trim().min(1).max(30)).max(8).default([]),
      featured: z.boolean().optional().default(false),
      status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED']).default('DRAFT'),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid article payload.' });
      return;
    }

    const isAdmin = req.authUser!.role === 'admin';
    // Non-admins are strictly prevented from publishing directly
    const safeStatus =
      parsed.data.status === 'PUBLISHED' && !isAdmin ? 'IN_REVIEW' : parsed.data.status;

    const post = await prisma.blogPost.create({
      data: {
        id: `blog-${crypto.randomUUID().slice(0, 10)}`,
        slug: makeSlug(parsed.data.title),
        title: parsed.data.title,
        summary: parsed.data.summary,
        content: parsed.data.content,
        category: parsed.data.category,
        tags: parsed.data.tags.map((t) => t.toLowerCase()),
        readingTimeMin: estimateReadingMinutes(parsed.data.content),
        featured: isAdmin ? parsed.data.featured : false,
        origin: 'ORIGINAL_LAUNCHPAD',
        status: safeStatus,
        authorId: req.authUser!.id,
        publishedAt: safeStatus === 'PUBLISHED' ? new Date() : null,
      },
    });
    if (isAdmin && safeStatus === 'PUBLISHED') {
      await logAudit(req.authUser!.id, 'PUBLISH_BLOG', post.id, { title: post.title });
    }
    res.status(201).json({ post });
  });

  // Update own article (or admin)
  router.patch('/blogs/:id', requireAuth, writeLimiter, async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.blogPost.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    const isAdmin = req.authUser!.role === 'admin';
    if (!isAdmin && existing.authorId !== req.authUser!.id) {
      res.status(403).json({ error: 'Forbidden: you can only edit your own articles.' });
      return;
    }

    const schema = z.object({
      title: z.string().trim().min(5).max(140).optional(),
      summary: z.string().trim().min(10).max(320).optional(),
      content: z.string().trim().min(40).max(30_000).optional(),
      category: z.enum(BLOG_CATEGORIES).optional(),
      tags: z.array(z.string().trim().min(1).max(30)).max(8).optional(),
      featured: z.boolean().optional(),
      status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid article update.' });
      return;
    }

    let nextStatus = parsed.data.status;
    if (!isAdmin && nextStatus && (nextStatus === 'PUBLISHED' || nextStatus === 'ARCHIVED')) {
      res.status(403).json({ error: 'Only administrators can publish or archive articles.' });
      return;
    }

    const updated = await prisma.blogPost.update({
      where: { id: existing.id },
      data: {
        ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
        ...(parsed.data.summary !== undefined ? { summary: parsed.data.summary } : {}),
        ...(parsed.data.content !== undefined
          ? {
              content: parsed.data.content,
              readingTimeMin: estimateReadingMinutes(parsed.data.content),
            }
          : {}),
        ...(parsed.data.category !== undefined ? { category: parsed.data.category } : {}),
        ...(parsed.data.tags !== undefined
          ? { tags: parsed.data.tags.map((t) => t.toLowerCase()) }
          : {}),
        ...(isAdmin && parsed.data.featured !== undefined ? { featured: parsed.data.featured } : {}),
        ...(nextStatus !== undefined
          ? {
              status: nextStatus,
              ...(nextStatus === 'PUBLISHED' && !existing.publishedAt
                ? { publishedAt: new Date() }
                : {}),
            }
          : {}),
      },
    });
    res.json({ post: updated });
  });

  // Delete own article (or admin)
  router.delete('/blogs/:id', requireAuth, writeLimiter, async (req: AuthenticatedRequest, res) => {
    const existing = await prisma.blogPost.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    const isAdmin = req.authUser!.role === 'admin';
    if (!isAdmin && existing.authorId !== req.authUser!.id) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    await prisma.blogPost.delete({ where: { id: existing.id } });
    if (isAdmin) {
      await logAudit(req.authUser!.id, 'DELETE_BLOG', existing.id, { title: existing.title });
    }
    res.json({ ok: true });
  });

  // Admin blog moderation endpoints
  router.get('/admin/blogs', requireAuth, requireAdmin, async (req, res) => {
    const status = String(req.query.status || 'All');
    const posts = await prisma.blogPost.findMany({
      where:
        status !== 'All' && ['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED'].includes(status)
          ? { status: status as 'DRAFT' | 'IN_REVIEW' | 'PUBLISHED' | 'ARCHIVED' }
          : undefined,
      include: { author: { select: { id: true, name: true, email: true } } },
      orderBy: { updatedAt: 'desc' },
      take: 100,
    });
    res.json({
      posts: posts.map((p) => ({
        ...p,
        publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
    });
  });

  router.patch('/admin/blogs/:id/status', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
    const parsed = z
      .object({
        status: z.enum(['DRAFT', 'IN_REVIEW', 'PUBLISHED', 'ARCHIVED']),
        featured: z.boolean().optional(),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status payload.' });
      return;
    }
    const existing = await prisma.blogPost.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    const updated = await prisma.blogPost.update({
      where: { id: existing.id },
      data: {
        status: parsed.data.status,
        ...(parsed.data.featured !== undefined ? { featured: parsed.data.featured } : {}),
        ...(parsed.data.status === 'PUBLISHED' && !existing.publishedAt
          ? { publishedAt: new Date() }
          : {}),
      },
    });
    await logAudit(req.authUser!.id, `BLOG_${parsed.data.status}`, existing.id, {
      title: existing.title,
    });
    res.json({ post: updated });
  });

  return router;
}
