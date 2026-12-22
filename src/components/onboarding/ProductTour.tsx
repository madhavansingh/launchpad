import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { type AppView, useApp } from '../../context/AppContext.tsx';
import { Button, IconButton } from '../ui/index.ts';

interface TourStep {
  target: AppView;
  title: string;
  description: string;
  bullets?: string[];
}

const STUDENT_TOUR_STEPS: TourStep[] = [
  {
    target: 'dashboard',
    title: 'Dashboard',
    description:
      'Your daily focus view combining study targets, pinned subjects, real progress, and recent activity.',
    bullets: [
      'Continue Learning from your last active lesson',
      'Adaptive daily plan based on onboarding preferences',
      'Honest streak and weekly activity tracking',
    ],
  },
  {
    target: 'placement',
    title: 'PrepHub & Placement Prep',
    description:
      'Structured interview preparation covering Core CS subjects, SQL/Aptitude quizzes, and revision guides.',
  },
  {
    target: 'learn',
    title: 'Learning Library',
    description:
      'Find published courses, lessons, 254 open-licensed guides, server-graded MCQs, aptitude drills, and reference solutions.',
  },
  {
    target: 'sheets',
    title: 'DSA Sheets',
    description:
      'Topic-wise coding problem sets with single-click expansion, completion tracking, bookmarks, and quick notes.',
  },
  {
    target: 'practice',
    title: 'Practice',
    description:
      'Filter problems by topic, difficulty, or company. External compiler runs via Programiz are not automatically verified by Launchpad.',
  },
  {
    target: 'sql',
    title: 'SQL Sandbox',
    description:
      'Write and test SQL queries safely against interactive exercises using the internal SQL.js WebAssembly sandbox.',
  },
  {
    target: 'roadmaps',
    title: 'Roadmaps & Planning',
    description:
      'Follow sequential step-by-step learning paths with module completion tracking to stay organized alongside your daily target.',
  },
  {
    target: 'academics',
    title: 'Academics & Assessments',
    description:
      'View enrolled batches, assignments, attendance, announcements, and timed campus assessments under My Assessments.',
  },
];

const STAFF_TOUR_STEPS: TourStep[] = [
  {
    target: 'dashboard',
    title: 'Overview',
    description:
      'Quickly monitor workspace stats, review queues, and navigate to faculty or admin tools from this sidebar.',
  },
  {
    target: 'teacher',
    title: 'Teacher Portal',
    description:
      'Manage assigned batches, rosters, assignments, attendance, announcements, classroom sessions, and CBT assessments.',
  },
  {
    target: 'learn',
    title: 'Learning Library',
    description:
      'Browse published Launchpad courses, guides, aptitude questions, and the reference solution library.',
  },
  {
    target: 'profile',
    title: 'Profile & Settings',
    description:
      'Manage your account details, security settings, and restart this guided tour anytime.',
  },
];

export function ProductTour() {
  const { tourOpen, completeProductTour, session, navigate } = useApp();
  const [idx, setIdx] = useState(0);
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);

  const steps =
    session?.user.role === 'teacher' || session?.user.role === 'admin'
      ? STAFF_TOUR_STEPS
      : STUDENT_TOUR_STEPS;
  const current = steps[idx] || steps[0];

  useEffect(() => {
    if (!tourOpen) {
      setIdx(0);
      setHighlightRect(null);
      return;
    }
    const updateRect = () => {
      const el = document.querySelector(`[data-tour="${current.target}"]`) as HTMLElement | null;
      if (el && el.offsetParent !== null) {
        setHighlightRect(el.getBoundingClientRect());
      } else {
        setHighlightRect(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void completeProductTour();
    };
    updateRect();
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [tourOpen, current.target, completeProductTour]);

  if (!tourOpen || !session) return null;

  const isLast = idx === steps.length - 1;
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
  const desktopStyle =
    highlightRect && isDesktop
      ? {
          top: Math.min(Math.max(16, highlightRect.top - 12), window.innerHeight - 280),
          left: Math.min(highlightRect.right + 16, window.innerWidth - 400),
        }
      : undefined;

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none"
      role="dialog"
      aria-modal="true"
      aria-label="Product tour"
    >
      {/* Dimmed backdrop — click dismisses tour without blocking app */}
      <div
        className="fixed inset-0 bg-[var(--lp-overlay)] pointer-events-auto"
        onClick={() => void completeProductTour()}
      />

      {/* Active sidebar spotlight */}
      {highlightRect && (
        <div
          aria-hidden="true"
          className="fixed z-50 rounded-[var(--lp-radius-md)] ring-2 ring-[var(--lp-accent)] bg-[var(--lp-accent-subtle)] pointer-events-none transition-all duration-[var(--lp-duration-base)]"
          style={{
            top: highlightRect.top - 2,
            left: highlightRect.left - 2,
            width: highlightRect.width + 4,
            height: highlightRect.height + 4,
          }}
        />
      )}

      {/* Floating Tour Card */}
      <div
        className={`fixed z-50 pointer-events-auto w-[calc(100%-2rem)] max-w-sm rounded-[var(--lp-radius-xl)] bg-[var(--lp-surface-1)] border border-[var(--lp-border-strong)] [box-shadow:var(--lp-shadow-overlay)] p-5 space-y-4 lp-animate-scale-in ${
          desktopStyle ? '' : 'left-1/2 -translate-x-1/2 bottom-6'
        }`}
        style={desktopStyle}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="lp-type-eyebrow text-[var(--lp-accent)] tabular-nums">
              Step {idx + 1} of {steps.length}
            </div>
            <h3 className="font-display text-base font-bold text-[var(--lp-text)]">
              {current.title}
            </h3>
          </div>
          <IconButton
            label="Skip product tour"
            size="sm"
            onClick={() => void completeProductTour()}
          >
            <X className="w-4 h-4" />
          </IconButton>
        </div>

        <p className="text-xs sm:text-[13px] text-[var(--lp-text-secondary)] leading-relaxed">
          {current.description}
        </p>

        {current.bullets && (
          <ul className="space-y-1.5 text-xs text-[var(--lp-text-secondary)]">
            {current.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[var(--lp-accent)] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Step Indicator Bars */}
        <div className="flex items-center gap-1 pt-1" aria-hidden="true">
          {steps.map((s, i) => (
            <span
              key={s.target}
              className={`h-1 rounded-full transition-all duration-[var(--lp-duration-fast)] ${
                i === idx ? 'w-5 bg-[var(--lp-accent)]' : 'w-2 bg-[var(--lp-surface-3)]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--lp-divider)]">
          <button
            type="button"
            onClick={() => void completeProductTour()}
            className="text-xs font-medium text-[var(--lp-text-subtle)] hover:text-[var(--lp-text)] transition-colors"
          >
            Skip Tour
          </button>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={idx === 0}
              leftIcon={<ArrowLeft className="w-3 h-3" />}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
            >
              Back
            </Button>
            {isLast ? (
              <Button
                variant="primary"
                size="sm"
                rightIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                onClick={() => {
                  void completeProductTour();
                  navigate('dashboard');
                }}
              >
                Finish
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-3 h-3" />}
                onClick={() => setIdx((i) => Math.min(steps.length - 1, i + 1))}
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
