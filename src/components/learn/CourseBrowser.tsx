import { useMemo } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { Subject } from '../../types/launchpad.ts';
import {
  Badge,
  Button,
  EmptyState,
  FilterBar,
  ProgressBar,
  SearchInput,
  SegmentedControl,
} from '../ui/index.ts';

const CATEGORIES = ['All', 'DSA', 'Languages', 'Core CS', 'SQL', 'Aptitude', 'Placement'] as const;

export interface CourseBrowserProps {
  subjects: Subject[];
  completedLessons: string[];
  categoryFilter: string;
  onCategoryChange: (cat: string) => void;
  courseSearch: string;
  onSearchChange: (q: string) => void;
  onOpenCourse: (subjectId: string, lessonId?: string) => void;
}

export function CourseBrowser({
  subjects,
  completedLessons,
  categoryFilter,
  onCategoryChange,
  courseSearch,
  onSearchChange,
  onOpenCourse,
}: CourseBrowserProps) {
  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);

  const continueTarget = useMemo(() => {
    for (const s of subjects) {
      const allLessons = s.modules.flatMap((m) => m.lessons);
      const done = allLessons.filter((l) => completedSet.has(l.id)).length;
      if (done > 0 && done < allLessons.length) {
        const nextLesson = allLessons.find((l) => !completedSet.has(l.id)) || allLessons[0];
        return { subject: s, nextLesson, done, total: allLessons.length };
      }
    }
    return null;
  }, [subjects, completedSet]);

  const filtered = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return subjects.filter((s) => {
      if (categoryFilter !== 'All' && s.category !== categoryFilter) return false;
      if (q) {
        const hitTitle = s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
        const hitLesson = s.modules.some((m) =>
          m.lessons.some((l) => l.title.toLowerCase().includes(q))
        );
        if (!hitTitle && !hitLesson) return false;
      }
      return true;
    });
  }, [subjects, categoryFilter, courseSearch]);

  return (
    <div className="space-y-6">
      {/* Conditional Continue Learning banner — only shown when real progress exists */}
      {continueTarget && (
        <section className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-accent-border)] bg-[var(--lp-accent-subtle)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="lp-type-eyebrow text-[var(--lp-accent)]">Continue Learning</div>
            <div className="font-display text-base font-semibold text-[var(--lp-text)] truncate">
              {continueTarget.subject.title}
            </div>
            <div className="text-xs text-[var(--lp-text-secondary)] truncate">
              Next: {continueTarget.nextLesson.title}
            </div>
            <div className="max-w-sm pt-1">
              <ProgressBar
                value={continueTarget.done}
                max={continueTarget.total || 1}
                label={`${continueTarget.done} of ${continueTarget.total} lessons completed`}
                showValue
              />
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={() => onOpenCourse(continueTarget.subject.id, continueTarget.nextLesson.id)}
          >
            Resume Course
          </Button>
        </section>
      )}

      {/* Search & Category Filter Bar */}
      <FilterBar
        actions={
          <span className="text-xs font-mono text-[var(--lp-text-subtle)] tabular-nums px-1">
            {filtered.length} course{filtered.length === 1 ? '' : 's'}
          </span>
        }
      >
        <SearchInput
          value={courseSearch}
          onValueChange={onSearchChange}
          placeholder="Search courses or lessons..."
          className="sm:w-64"
        />
        <SegmentedControl
          ariaLabel="Filter courses by category"
          value={categoryFilter}
          onChange={onCategoryChange}
          items={CATEGORIES.map((c) => ({ id: c, label: c }))}
        />
      </FilterBar>

      {/* Compact Aligned Course Grid — zero lesson reader rendered below */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No courses match your filter"
          description="Try clearing your search or choosing All categories."
          icon={<BookOpen className="w-5 h-5" aria-hidden="true" />}
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                onSearchChange('');
                onCategoryChange('All');
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((subject) => {
            const allLessons = subject.modules.flatMap((m) => m.lessons);
            const totalLessons = allLessons.length;
            const doneCount = allLessons.filter((l) => completedSet.has(l.id)).length;
            const started = doneCount > 0;
            const finished = totalLessons > 0 && doneCount >= totalLessons;
            const nextLesson = allLessons.find((l) => !completedSet.has(l.id)) || allLessons[0];

            return (
              <article
                key={subject.id}
                className="rounded-[var(--lp-radius-lg)] border border-[var(--lp-border)] bg-[var(--lp-surface-1)] hover:border-[var(--lp-border-strong)] transition-colors p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={finished ? 'success' : started ? 'accent' : 'neutral'}>
                      {subject.category}
                    </Badge>
                    <span className="text-[11px] font-mono text-[var(--lp-text-subtle)] tabular-nums">
                      {subject.level}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--lp-text)]">
                    {subject.title}
                  </h3>
                  <p className="text-xs text-[var(--lp-text-secondary)] leading-relaxed line-clamp-2">
                    {subject.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[var(--lp-divider)]">
                  <ProgressBar
                    value={doneCount}
                    max={totalLessons || 1}
                    label={`${doneCount}/${totalLessons} lessons`}
                    showValue
                    tone={finished ? 'success' : 'accent'}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[var(--lp-text-subtle)] tabular-nums">
                      Est. {subject.estimatedHours}h
                    </span>
                    <Button
                      variant={started && !finished ? 'primary' : 'secondary'}
                      size="sm"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                      onClick={() => onOpenCourse(subject.id, nextLesson?.id)}
                    >
                      {finished ? 'Review' : started ? 'Continue' : 'Open Course'}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
