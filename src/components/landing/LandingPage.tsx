import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  CalendarClock,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  ListChecks,
  Menu,
  Moon,
  Rocket,
  Sun,
  TerminalSquare,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { apiFetch } from '../../lib/api.ts';
import { Badge, Button, IconButton, PageContainer, ProgressBar, SectionHeader, Skeleton } from '../ui/index.ts';
import type { PublicOverviewPayload } from '../../types/launchpad.ts';

const CAPABILITIES = [
  {
    title: 'Structured DSA Preparation',
    description: 'Topic-wise sheets covering core algorithmic patterns with progress tracking, hints, bookmarks, and personal notes.',
    icon: ListChecks,
    view: 'sheets' as const,
  },
  {
    title: 'Programming & Problem Solving',
    description: 'Focused problem statements with C++, Java, Python, and JavaScript starter code plus one-click Programiz compiler handoff.',
    icon: TerminalSquare,
    view: 'practice' as const,
  },
  {
    title: 'Learning Library',
    description: 'Self-paced courses, technical guides, server-graded practice MCQs, and a searchable reference solution library.',
    icon: BookOpen,
    view: 'learn' as const,
  },
  {
    title: 'SQL Practice & Sandbox',
    description: 'Write and verify real SQL queries directly inside Launchpad using an isolated WebAssembly SQL.js sandbox.',
    icon: Database,
    view: 'sql' as const,
  },
  {
    title: 'Aptitude & Reasoning',
    description: 'Searchable quantitative, logical, and verbal placement questions with verified step-by-step solutions.',
    icon: Calculator,
    view: 'learn' as const,
  },
  {
    title: 'Core Computer Science',
    description: 'Concise study guides for Operating Systems, DBMS, Computer Networks, and OOP tailored for interview rounds.',
    icon: Cpu,
    view: 'placement' as const,
  },
  {
    title: 'Personalized Study Planning',
    description: 'Daily time blocks and recommended practice matched to your experience level, language, and target routine.',
    icon: CalendarClock,
    view: 'dashboard' as const,
  },
  {
    title: 'Placement Preparation',
    description: 'Interview Q&A guides, core CS checklists, and timed campus assessments coordinated with college faculty.',
    icon: Briefcase,
    view: 'placement' as const,
  },
];

const JOURNEY_STEPS = [
  { step: '01', title: 'Understand concepts', desc: 'Read structured lessons and concise core CS guides inside Launchpad.' },
  { step: '02', title: 'Follow structured topics', desc: 'Move sequentially through curated roadmaps and topic-wise DSA sheets.' },
  { step: '03', title: 'Practice problems', desc: 'Work through coding problems, SQL sandbox drills, and aptitude sets.' },
  { step: '04', title: 'Review explanations', desc: 'Compare approaches using hints, editorials, and reference solutions.' },
  { step: '05', title: 'Track progress', desc: 'Monitor real completion, streaks, and weekly study days from your dashboard.' },
  { step: '06', title: 'Prepare for placements', desc: 'Revise interviews, complete assessments, and stay campus-ready.' },
];

export function LandingPage() {
  const { navigate, session, theme, toggleTheme } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [overview, setOverview] = useState<PublicOverviewPayload | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    void apiFetch<PublicOverviewPayload>('/api/public/overview')
      .then((data) => {
        if (active) setOverview(data);
      })
      .catch(() => {
        // Leave overview null so landing renders gracefully without invented counts
      })
      .finally(() => {
        if (active) setLoadingOverview(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const statItems = overview
    ? [
        { label: 'Published Courses', value: overview.publishedSubjects.toLocaleString() },
        { label: 'Guides & Notes', value: overview.guidesCount.toLocaleString() },
        { label: 'Aptitude Questions', value: overview.aptitudeCount.toLocaleString() },
        { label: 'Reference Solutions', value: overview.solutionsCount.toLocaleString() },
      ]
    : [];

  return (
    <div className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-text)]">
      {/* Minimal Sticky Navigation */}
      <header
        className={`sticky top-0 z-30 h-16 transition-colors duration-[var(--lp-duration-base)] ${
          scrolled
            ? 'bg-[var(--lp-bg)]/94 backdrop-blur-md border-b border-[var(--lp-border)]'
            : 'bg-transparent border-b border-[var(--lp-divider)]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <span className="w-7 h-7 rounded-[var(--lp-radius-md)] bg-[var(--lp-accent-subtle)] border border-[var(--lp-accent-border)] text-[var(--lp-accent)] flex items-center justify-center">
              <Rocket className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-display text-[15px] font-bold tracking-tight">Launchpad</span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[var(--lp-text-secondary)]">
            <button
              type="button"
              onClick={() => scrollToSection('capabilities')}
              className="hover:text-[var(--lp-text)] transition-colors whitespace-nowrap"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('content')}
              className="hover:text-[var(--lp-text)] transition-colors whitespace-nowrap"
            >
              Learning
            </button>
            <button
              type="button"
              onClick={() => navigate('sheets')}
              className="hover:text-[var(--lp-text)] transition-colors whitespace-nowrap"
            >
              Practice
            </button>
            <button
              type="button"
              onClick={() => navigate('placement')}
              className="hover:text-[var(--lp-text)] transition-colors whitespace-nowrap"
            >
              Placement Preparation
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <IconButton
              label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </IconButton>

            {session ? (
              <Button variant="primary" size="sm" onClick={() => navigate('dashboard')}>
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden sm:inline-flex"
                  onClick={() => navigate('auth', { authMode: 'login' })}
                >
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('auth', { authMode: 'register' })}
                >
                  Get Started
                </Button>
              </>
            )}

            <IconButton
              label="Toggle navigation menu"
              variant="ghost"
              size="sm"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="md:hidden"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </IconButton>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <div className="md:hidden border-b border-[var(--lp-border)] bg-[var(--lp-sidebar)] px-4 py-4 space-y-2 lp-animate-fade-in">
            {[
              { label: 'Features', onClick: () => scrollToSection('capabilities') },
              { label: 'Learning', onClick: () => scrollToSection('content') },
              { label: 'Practice', onClick: () => { setMobileNavOpen(false); navigate('sheets'); } },
              { label: 'Placement Preparation', onClick: () => { setMobileNavOpen(false); navigate('placement'); } },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="w-full text-left px-3 py-2 rounded-[var(--lp-radius-md)] text-sm font-medium text-[var(--lp-text-secondary)] hover:text-[var(--lp-text)] hover:bg-[var(--lp-surface-2)]"
              >
                {item.label}
              </button>
            ))}
            {!session && (
              <div className="pt-2 border-t border-[var(--lp-divider)] flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex-1"
                  onClick={() => { setMobileNavOpen(false); navigate('auth', { authMode: 'login' }); }}
                >
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => { setMobileNavOpen(false); navigate('auth', { authMode: 'register' }); }}
                >
                  Get Started
                </Button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-24 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6 lp-animate-fade-in">
            <div className="lp-type-eyebrow text-[var(--lp-accent)]">
              Your Path to Placement Readiness
            </div>
            <h1 className="lp-type-display text-balance">
              Build the skills. Master the problems. Own your next opportunity.
            </h1>
            <p className="text-base text-[var(--lp-text-secondary)] max-w-xl leading-relaxed">
              One focused workspace for DSA, programming, core computer science, SQL and placement
              preparation — built independently for college students.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => navigate(session ? 'dashboard' : 'auth', { authMode: 'register' })}
              >
                {session ? 'Open Dashboard' : 'Start learning'}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollToSection('capabilities')}
              >
                Explore the platform
              </Button>
            </div>
          </div>

          {/* Honest Product Preview (explicitly labeled as preview — zero fabricated stats) */}
          <div className="lg:col-span-6 lp-animate-scale-in">
            <div className="rounded-[var(--lp-radius-xl)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-[var(--lp-accent)]" aria-hidden="true" />
                  <span className="text-xs font-mono text-[var(--lp-text-secondary)] truncate">
                    launchpad / workspace-preview
                  </span>
                </div>
                <Badge tone="neutral">Product Preview</Badge>
              </div>

              <div className="p-5 space-y-5">
                {/* Preview block 1: Today's Study Flow */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="lp-type-eyebrow">Structured Study Plan</span>
                    <span className="text-[11px] font-mono text-[var(--lp-text-subtle)]">
                      Illustrative layout
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {[
                      { label: 'Concepts', detail: 'Binary Search & invariants', tag: 'Library' },
                      { label: 'Practice', detail: 'Topic-wise DSA problems', tag: 'Sheets' },
                      { label: 'SQL Drill', detail: 'In-browser SQL.js query', tag: 'Sandbox' },
                    ].map((block) => (
                      <div
                        key={block.label}
                        className="p-3 rounded-[var(--lp-radius-md)] bg-[var(--lp-surface-2)] border border-[var(--lp-divider)] space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[var(--lp-text)]">{block.label}</span>
                          <span className="text-[10px] font-mono text-[var(--lp-accent)]">{block.tag}</span>
                        </div>
                        <p className="text-[11px] text-[var(--lp-text-subtle)] leading-snug">
                          {block.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preview block 2: Workspace Tracks */}
                <div className="space-y-3 pt-4 border-t border-[var(--lp-divider)]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--lp-text)]">What lives in one account</span>
                    <span className="text-[var(--lp-text-subtle)]">Independent & persistent</span>
                  </div>
                  {[
                    {
                      label: 'DSA Sheets & Problem Studio',
                      meta: overview ? `${overview.sheetsCount} sheets · ${overview.problemsCount} problems` : 'Curated tracks',
                      pct: 100,
                    },
                    {
                      label: 'Structured Learning Library',
                      meta: overview ? `${overview.publishedSubjects} courses · ${overview.guidesCount} guides` : 'Courses & guides',
                      pct: 100,
                    },
                    {
                      label: 'Reference Solutions & Aptitude',
                      meta: overview ? `${overview.solutionsCount.toLocaleString()} solutions · ${overview.aptitudeCount.toLocaleString()} aptitude` : 'Searchable banks',
                      pct: 100,
                    },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[var(--lp-text-secondary)] truncate">{row.label}</span>
                        <span className="font-mono text-[11px] text-[var(--lp-text-subtle)] shrink-0 tabular-nums">
                          {row.meta}
                        </span>
                      </div>
                      <ProgressBar value={row.pct} size="sm" />
                    </div>
                  ))}
                </div>

                {/* Preview block 3: Code snippet */}
                <div className="rounded-[var(--lp-radius-md)] border border-[var(--lp-divider)] bg-[var(--lp-code-bg)] p-3 font-mono text-[11px] leading-relaxed text-[var(--lp-text-secondary)] overflow-x-auto">
                  <div>
                    <span className="text-[var(--lp-accent)]">SELECT</span> topic, <span className="text-[var(--lp-accent)]">COUNT</span>(*) <span className="text-[var(--lp-accent)]">FROM</span> practice_log
                  </div>
                  <div>
                    <span className="text-[var(--lp-accent)]">WHERE</span> status = <span className="text-[var(--lp-success)]">&apos;COMPLETED&apos;</span> <span className="text-[var(--lp-accent)]">GROUP BY</span> topic;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Database Counts Band (only shown when real API returns data) */}
      {(loadingOverview || statItems.length > 0) && (
        <section className="border-y border-[var(--lp-divider)] bg-[var(--lp-sidebar)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {loadingOverview ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-12" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {statItems.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[var(--lp-text)]">
                      {item.value}
                    </div>
                    <div className="lp-type-meta">{item.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Platform Capabilities */}
      <section id="capabilities" className="py-16 lg:py-20">
        <PageContainer className="px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            title="Everything required to prepare systematically"
            description="Eight focused modules unified inside one calm, distraction-free workspace."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--lp-divider)] border border-[var(--lp-divider)] rounded-[var(--lp-radius-lg)] overflow-hidden">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <button
                  key={cap.title}
                  type="button"
                  onClick={() => navigate(cap.view)}
                  className="text-left p-5 bg-[var(--lp-surface-1)] hover:bg-[var(--lp-surface-2)] transition-colors flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-3">
                    <Icon className="w-5 h-5 text-[var(--lp-accent)]" aria-hidden="true" />
                    <h3 className="font-display text-sm font-semibold text-[var(--lp-text)]">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--lp-text-subtle)] group-hover:text-[var(--lp-accent)] transition-colors">
                    <span>{session ? 'Open' : 'Sign in to open'}</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Learning Journey */}
      <section className="border-y border-[var(--lp-divider)] bg-[var(--lp-sidebar)] py-16 lg:py-20">
        <PageContainer className="px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            title="A clear learning loop from concept to offer"
            description="Move steadily without jumping across disconnected tabs or random links."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="pt-4 border-t border-[var(--lp-border)] space-y-2"
              >
                <span className="font-mono text-xs text-[var(--lp-accent)]">{item.step}</span>
                <h3 className="font-display text-base font-semibold text-[var(--lp-text)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--lp-text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Real Content Discovery */}
      <section id="content" className="py-16 lg:py-20">
        <PageContainer className="px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <SectionHeader
              title="Explore published curriculum"
              description="Real Launchpad courses, guides, reference solutions, and practice questions hosted inside the platform."
              actions={
                <Button
                  variant="secondary"
                  size="sm"
                  rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
                  onClick={() => navigate('learn')}
                >
                  Open Library
                </Button>
              }
            />

            {loadingOverview ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-28" />
                ))}
              </div>
            ) : overview && overview.subjects.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {overview.subjects.slice(0, 6).map((subj) => (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => navigate('learn', { courseId: subj.id })}
                    className="text-left p-5 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] hover:bg-[var(--lp-surface-2)] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone="neutral">{subj.category}</Badge>
                        <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                          {subj.level}
                        </span>
                      </div>
                      <h3 className="font-display text-sm font-semibold text-[var(--lp-text)]">
                        {subj.title}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[var(--lp-text-subtle)] pt-3 border-t border-[var(--lp-divider)] tabular-nums">
                      <span>{subj.lessonCount} core lessons</span>
                      <span>Est. {subj.estimatedHours}h</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] text-sm text-[var(--lp-text-secondary)]">
                Browse DSA, C++, Java, Python, SQL, Core CS, Aptitude, and Placement Prep inside the{' '}
                <button
                  type="button"
                  onClick={() => navigate('learn')}
                  className="text-[var(--lp-accent)] font-medium hover:underline"
                >
                  Learning Library
                </button>
                .
              </div>
            )}
          </div>

          {overview && overview.sampleProblems.length > 0 && (
            <div className="space-y-5">
              <SectionHeader
                title="Practice problems ready to open"
                description="Full statements, hints, editorials, notes, and starter templates in four languages."
                actions={
                  <Button
                    variant="secondary"
                    size="sm"
                    rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
                    onClick={() => navigate('practice')}
                  >
                    View all
                  </Button>
                }
              />
              <div className="overflow-x-auto rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--lp-divider)] bg-[var(--lp-surface-2)]">
                      <th className="py-2.5 px-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)]">
                        Problem
                      </th>
                      <th className="py-2.5 px-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)]">
                        Difficulty
                      </th>
                      <th className="py-2.5 px-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)] hidden sm:table-cell">
                        Topics
                      </th>
                      <th className="py-2.5 px-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--lp-text-subtle)] text-right">
                        Studio
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--lp-divider)]">
                    {overview.sampleProblems.map((prob) => (
                      <tr
                        key={prob.slug}
                        className="hover:bg-[var(--lp-surface-2)] transition-colors"
                      >
                        <td className="py-3 px-4 text-sm font-medium text-[var(--lp-text)]">
                          {prob.title}
                        </td>
                        <td className="py-3 px-4">
                          <Badge
                            tone={
                              prob.difficulty === 'Easy'
                                ? 'success'
                                : prob.difficulty === 'Medium'
                                ? 'warning'
                                : 'danger'
                            }
                          >
                            {prob.difficulty}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-xs text-[var(--lp-text-secondary)] hidden sm:table-cell">
                          {prob.topicTags.slice(0, 2).join(' · ')}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate('problem', { problemSlug: prob.slug })}
                          >
                            {session ? 'Open' : 'Sign in'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </PageContainer>
      </section>

      {/* Final Call to Action */}
      <section className="border-t border-[var(--lp-divider)] bg-[var(--lp-sidebar)] py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="lp-type-eyebrow text-[var(--lp-accent)]">Independent Learning Platform</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Ready to build a calmer, more structured placement routine?
          </h2>
          <p className="text-sm sm:text-base text-[var(--lp-text-secondary)] max-w-xl mx-auto">
            Create your free student account in seconds, personalize your focus plan, and track every
            lesson and problem in one place.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate(session ? 'dashboard' : 'auth', { authMode: 'register' })}
            >
              {session ? 'Go to Dashboard' : 'Create Student Account'}
            </Button>
            {!session && (
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('auth', { authMode: 'login' })}
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Honest Minimal Footer (Zero Dead Links) */}
      <footer className="border-t border-[var(--lp-divider)] bg-[var(--lp-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--lp-text)]">
                <span className="w-6 h-6 rounded-[var(--lp-radius-sm)] bg-[var(--lp-accent-subtle)] border border-[var(--lp-accent-border)] text-[var(--lp-accent)] flex items-center justify-center">
                  <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Launchpad</span>
              </div>
              <p className="text-xs text-[var(--lp-text-subtle)] leading-relaxed max-w-xs">
                Independent campus placement training and computer science learning workspace.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="lp-type-eyebrow">Product</div>
              <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)]">
                <li>
                  <button type="button" onClick={() => navigate('sheets')} className="hover:text-[var(--lp-text)] transition-colors">
                    DSA Sheets
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('practice')} className="hover:text-[var(--lp-text)] transition-colors">
                    Practice Arena
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('sql')} className="hover:text-[var(--lp-text)] transition-colors">
                    SQL Sandbox
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="lp-type-eyebrow">Learning</div>
              <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)]">
                <li>
                  <button type="button" onClick={() => navigate('learn')} className="hover:text-[var(--lp-text)] transition-colors">
                    Learning Library
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('roadmaps')} className="hover:text-[var(--lp-text)] transition-colors">
                    Roadmaps
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('placement')} className="hover:text-[var(--lp-text)] transition-colors">
                    Placement Prep
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="lp-type-eyebrow">Account</div>
              <ul className="space-y-2 text-xs text-[var(--lp-text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate(session ? 'dashboard' : 'auth', { authMode: 'login' })}
                    className="hover:text-[var(--lp-text)] transition-colors"
                  >
                    {session ? 'Student Dashboard' : 'Sign In'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={toggleTheme} className="hover:text-[var(--lp-text)] transition-colors">
                    Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
                  </button>
                </li>
                <li>
                  <a
                    href="https://github.com/madhavansingh/launchpad"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--lp-text)] transition-colors"
                  >
                    GitHub Repository
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--lp-divider)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--lp-text-subtle)]">
            <span>© {new Date().getFullYear()} Launchpad. Independent Educational Platform.</span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" /> Programiz Compiler Handoff
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" aria-hidden="true" /> SQL.js Sandbox
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
