import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { type AppView, useApp } from '../../context/AppContext.tsx';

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
    description: 'Your personal learning command center to monitor consistency every day.',
    bullets: [
      'Problems solved & completion percentage',
      'Streak tracking & activity heatmap',
      'Weekly activity, topic completion & daily challenge',
    ],
  },
  {
    target: 'learn',
    title: 'Learning Library',
    description:
      'Study core concepts, read structured guides, and follow lessons across DSA, Core CS, languages, and SQL.',
  },
  {
    target: 'sheets',
    title: 'DSA Sheets',
    description:
      'Work through curated topic-wise DSA question lists, track completion, and bookmark problems to revisit.',
  },
  {
    target: 'roadmaps',
    title: 'Roadmaps',
    description:
      'Follow structured step-by-step learning paths instead of jumping between topics randomly.',
  },
  {
    target: 'practice',
    title: 'Practice',
    description:
      'Solve coding problems inside Launchpad and build real problem-solving speed and confidence.',
  },
  {
    target: 'sql',
    title: 'SQL Sandbox',
    description:
      'Practice SQL queries directly against interactive exercises inside the safe in-browser sandbox.',
  },
  {
    target: 'placement',
    title: 'Placement Prep',
    description:
      'Prepare for campus interviews with aptitude practice, core CS review, and interview prep modules.',
  },
  {
    target: 'academics',
    title: 'My Academics & My Assessments',
    description:
      'Access classroom learning, assignments, announcements, scheduled tests, and results when enrolled in a batch.',
  },
];

const STAFF_TOUR_STEPS: TourStep[] = [
  {
    target: 'dashboard',
    title: 'Workspace Overview',
    description: 'Navigate Launchpad modules, curriculum, and analytics from this sidebar.',
  },
  {
    target: 'teacher',
    title: 'Teacher Portal',
    description: 'Manage assigned batches, assignments, attendance, announcements, and student assessments.',
  },
  {
    target: 'learn',
    title: 'Learning Library',
    description: 'Browse Launchpad educational content, guides, and structured subject tracks.',
  },
  {
    target: 'profile',
    title: 'Profile & Settings',
    description: 'Manage your account details, security settings, and restart this product tour anytime.',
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
    updateRect();
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);
    return () => {
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
    };
  }, [tourOpen, current.target]);

  if (!tourOpen || !session) return null;

  const isLast = idx === steps.length - 1;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none" role="dialog" aria-modal="true" aria-label="Product tour">
      {/* Soft backdrop */}
      <div className="fixed inset-0 bg-slate-950/35 pointer-events-auto" onClick={() => void completeProductTour()} />

      {/* Highlight ring around actual sidebar item on desktop */}
      {highlightRect && (
        <div
          className="fixed z-50 rounded-lg ring-2 ring-[#635BFF] ring-offset-2 ring-offset-white dark:ring-offset-[#111827] bg-[#635BFF]/10 pointer-events-none transition-all duration-200"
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
        className={`fixed z-50 pointer-events-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] shadow-2xl p-5 space-y-4 transition-all duration-200 ${
          highlightRect
            ? 'left-4 sm:left-[280px] bottom-6 lg:bottom-auto'
            : 'left-1/2 -translate-x-1/2 bottom-6 sm:bottom-10'
        }`}
        style={
          highlightRect && typeof window !== 'undefined' && window.innerWidth >= 1024
            ? { top: Math.min(Math.max(16, highlightRect.top - 12), window.innerHeight - 280) }
            : undefined
        }
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#635BFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                Step {idx + 1} of {steps.length}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#111827] dark:text-[#F8FAFC]">
              {current.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => void completeProductTour()}
            aria-label="Skip product tour"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#111827] dark:hover:text-[#F8FAFC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
          {current.description}
        </p>

        {current.bullets && (
          <ul className="space-y-1.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
            {current.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#635BFF] mt-0.5 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Step dots */}
        <div className="flex items-center gap-1.5 pt-1">
          {steps.map((s, i) => (
            <span
              key={s.target}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-5 bg-[#635BFF]' : 'w-1.5 bg-[#E2E8F0] dark:bg-[#334155]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
          <button
            type="button"
            onClick={() => void completeProductTour()}
            className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-[#F8FAFC]"
          >
            Skip Tour
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => {
                const next = Math.max(0, idx - 1);
                setIdx(next);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold disabled:opacity-40"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Back</span>
            </button>
            {isLast ? (
              <button
                type="button"
                onClick={() => {
                  void completeProductTour();
                  navigate('dashboard');
                }}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold"
              >
                <span>Finish</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIdx((i) => Math.min(steps.length - 1, i + 1))}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#635BFF] hover:bg-[#5249F5] text-white text-xs font-semibold"
              >
                <span>Next</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
