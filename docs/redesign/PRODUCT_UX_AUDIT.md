# Launchpad Product & UX Audit

Date: 2026-12-22  
Scope: Full repository audit prior to Prompt 0 dark design foundation implementation.  
Source of truth: Actual files in `/Users/maddy/launchpad` (`src/`, `server/`, `prisma/`, `package.json`, `index.html`, `vite.config.ts`).

---

## 1. Executive Summary

Launchpad is a substantial React 19 + TypeScript + Vite + Tailwind CSS v4 + Express + Prisma (55 models on Supabase PostgreSQL) campus placement platform. Core content, auth, academic workflows, assessments, SQL.js sandbox, and the 2,478-entry Solution Library are real and database-backed.

However, the **UI layer has no design system**:
- `src/components/ui/` contains only 3 files (`GlobalSearchModal.tsx`, `SimpleMarkdown.tsx`, `ToastContainer.tsx`).
- Every page hand-rolls buttons, inputs, tabs, cards, badges, tables, accordions, modals, skeletons, and headers.
- **268 occurrences** of purple/blue brand colors (`#635BFF`, `#5249F5`, `#9892FF`, `indigo-`, `purple-`, `violet-`, `blue-`) span **23 source files**.
- Default theme in `AppContext.tsx` is `'light'`, conflicting with the target near-black editorial dark identity.
- Several **functional/security/reliability gaps** exist alongside UX friction (documented below so Prompts 1–5 address them in order).

---

## 2. Repository Architecture Snapshot

| Layer | Technology / Inventory | Notes |
| --- | --- | --- |
| Frontend | React `19.0.1`, Vite `8.3.0`, Tailwind CSS `4.3.3` (`@tailwindcss/vite`), TypeScript `7.0.2` | Lazy-loaded workspace views in `src/App.tsx`; single `AppView` state router (no URL path routing yet) |
| Fonts (already loaded) | `Plus Jakarta Sans`, `Manrope`, `JetBrains Mono` via Google Fonts in `index.html` | Reuse in Prompt 0 — no new font dependencies required |
| UI & Motion deps | `lucide-react@^0.546.0`, `motion@^12.23.24`, `clsx@^2.1.1`, `tailwind-merge@^3.7.3`, `recharts@^3.11.3` | `motion` is currently **unused** across `src/`; no GSAP or Three.js installed |
| Client state & API | `src/context/AppContext.tsx` (622 lines), `src/lib/api.ts` (72 lines) | Same-origin `/api/*` proxy on `*.vercel.app`, Bearer in-memory token + HttpOnly cookie, `25s` abort timeout |
| Backend | Express `4.21.2`, `tsx`, `zod@^4.6.7`, `google-auth-library@^11.4.1`, `sql.js@^1.17.0` | Entry: `server.ts` (91 lines); routes split across 5 routers |
| Database | Prisma `6.19.3` on Supabase PostgreSQL (**55 models**) | Migrations: `0_init`, `20261221_onboarding_profile`, `20261222_solution_library` |
| Static datasets (`src/data/`) | `curriculumLibrary.ts` (863L), `seedCatalog.ts` (516L), `onboardingOptions.ts` (223L), `placementData.ts` (197L) | `placementData.ts` is still static client-side data |
| Legacy file | `server/store.ts` (321L) | Audit callers before eventual removal |
| Dev tooling caveat | `vite.config.ts` does not ignore `/data/` | HTML files in `data/sources/friends/Arora-Sir_TUFHub/` trigger full Vite page reloads |

### Backend Routers Inspected
- `server/routes.ts` (1,294L): health, auth (`register`, `login`, `logout`, `me`, `change-password`, `admin-status`, `claim-admin`), profile/onboarding/tour/checklist, catalog, problems/:slug, dashboard, progress/problem, bookmarks/toggle, notes/:problemId, legacy `/execute`, curriculum & progress/quiz, admin analytics/role/curriculum, library (`aptitude`, `guides`, `topics`, `questions`, `questions/check`, `report`, `solutions`, `solutions/:key`).
- `server/googleAuthRoutes.ts` (343L): `google/status`, `google`, `google/exchange`, `google/callback`.
- `server/academicRoutes.ts` (623L): admin departments/teachers/batches/enroll/analytics, teacher dashboard/batches/roster/assignments/grade/attendance/announcements/classroom, student batches/assignments/submit/attendance/announcements/read/classroom.
- `server/assessmentRoutes.ts` (492L): teacher CRUD/status/publish-results/results, student available/start/autosave/proctor-event/submit/results.
- `server/executionRoutes.ts` (172L) + `executionService.ts` (149L) + `sqlSandbox.ts` (214L): execution languages/run/submit/submissions, SQL problems/execute/submit.

### Verified Cross-Cutting Issues (Non-UI Bugs / Risks)
1. **Security / Navigation leak — `AppShell.tsx:71`**: `Admin` nav item is rendered for **all users** (students & teachers), unlike `Teacher Portal` which checks `role === 'teacher' || role === 'admin'`. **Fixed in Prompt 0** by gating `admin` to `role === 'admin'` only.
2. **Route protection gap — `AppContext.tsx:324`**: `protectedViews` lists only `['dashboard', 'profile', 'admin', 'onboarding']`. `teacher`, `academics`, and `assessments` rely on inside-view conditional messages instead of redirecting unauthenticated visitors.
3. **Missing backend routes called by UI**:
   - `SheetsView.tsx:132,156,167` calls `/api/sheets/custom` (`POST`, `DELETE`, update) — **not present** in `server/routes.ts`.
   - `AdminView.tsx:172,201,213,230,245,814` calls `/api/admin/problems`, `/api/admin/sheets`, `/api/admin/topics`, `/api/admin/roadmaps` — **not present** in `server/routes.ts`.
4. **Database pooler exhaustion crash (Express 4 unhandled rejection)**:
   - Observed live during dev verification: `FATAL: (EMAXCONNSESSION) max clients reached in session mode - max clients are limited to pool_size: 15` inside `dbGetGuides` (`server/prismaRepo.ts:302-317`, 4 parallel queries in `Promise.all`) crashed the Node process because Express 4 does not catch rejected async route handlers.
   - Must be hardened with async error wrapping, query batching/caching, and transaction-pooler or reduced concurrency before heavy Prompt 2 QA.
5. **No URL path routing**: Navigation uses React state + `sessionStorage` (`launchpad_last_view`). Browser Back/Forward and shareable deep links do not work natively.
6. **Global context re-render coupling**: `AppContext` holds theme, toast, search, tour, session, catalog, and progress in one unmemoized context value (`AppContext.tsx:568-612`). Any toast or search toggle re-renders every consumer.
7. **Fast Refresh warning**: `AppContext.tsx` exports `useApp` alongside `AppProvider`, forcing full HMR remounts in dev.
8. **Brand color scatter**: 268 purple/blue hits across 23 files:
   - `LearnView.tsx` (33), `OnboardingView.tsx` (30), `DashboardView.tsx` (27), `LandingPage.tsx` (23), `ProfileView.tsx` (17), `ProblemDetailView.tsx` (16), `SheetsView.tsx` (15), `AdminView.tsx` (13), `TeacherAssessmentsPanel.tsx` (11), `TeacherPortalView.tsx` (9), `RoadmapsView.tsx` (9), `PracticeView.tsx` (9), `PlacementPrepView.tsx` (8), `AppShell.tsx` (8), `AuthView.tsx` (8), `SqlSandboxView.tsx` (7), `AcademicsView.tsx` (6), `ProductTour.tsx` (6), `AssessmentsView.tsx` (6), `GlobalSearchModal.tsx` (4), `ToastContainer.tsx` (1), `SimpleMarkdown.tsx` (1), `App.tsx` (1).
9. **Icon inconsistency in old sidebar (`AppShell.tsx`)**: Duplicate icons (`Code2` for Practice & SQL, `ListChecks` for DSA Sheets & Academics, `ShieldCheck` for Assessments & Admin, `User` for Teacher Portal & Profile) and **two redundant Logout buttons** in the desktop sidebar footer (lines 151 and 162).
10. **Zero `focus-visible` standardization**: Many icon buttons and interactive rows lack explicit keyboard focus rings and ARIA labels/roles.
11. **Missing features referenced by long-term IA**: No dedicated views yet for **PrepHub**, **Personal Planner**, **Achievements** (currently embedded in Dashboard/Profile), **Bookmarks** (tab inside Practice & section in Profile), **Notes** (modal in Sheets & panel in Problem Studio), **Blogs**, or **Help & Support**.
12. **Live browser-verified bug — `POST /api/progress/problem` wiped client session state (`server/routes.ts:788-799` & `AppContext.tsx:480`)**: The backend returns `{ progress }` without a `session` key, while `AppContext.tsx` unconditionally ran `setSession(res.session)`, flipping `session` to `undefined` after toggling Solved in DSA Sheets until page reload. **Fixed defensively in Prompt 0** via `if (res.session) setSession(res.session)` (also applied to `toggleRoadmapModule`); server contract follow-up (returning updated streak) remains noted for Prompt 2/3.
13. **Live browser-verified bug — `launchpad_learn_course` / `launchpad_learn_lesson` persisted across logout**: Guest users reopening Learning Library after logging out saw the previously open lesson at `0 / 6`. **Fixed in Prompt 0** by clearing both keys inside `logout()` in `AppContext.tsx`.
14. **Live browser-verified issue — `GET /api/catalog` HTTP 503 under guest/dev load**: Observed once when visiting DSA Sheets in guest mode right after pooler contention (`All Topics (0)`). Track alongside the `EMAXCONNSESSION` pooler fix before Prompt 2.

---

## 3. Page-by-Page Audit

### 3.1 `LandingPage.tsx` (686L) — `view: 'landing'`
- **Current implementation**: Public marketing page with sticky top bar, hero, popular sheets, featured roadmaps, trending problems, testimonials using `/src/assets/images/avatar_engineer_*.jpg`, and footer.
- **Existing features**: Theme toggle, quick navigation to sheets/roadmaps/practice/placement/auth.
- **UX problems**: Heavy purple/blue brand styling (23 hits), bright SaaS layout mismatch with premium dark editorial vision, relies on root-relative `/src/assets/images/...` copied by Vite plugin.
- **Required improvements (Prompt 1)**: Complete near-black monochrome + warm gold editorial redesign, clear hierarchy, restrained motion (using `motion`), honest product stats derived from real catalog/library counts.
- **API / DB dependencies**: Indirect via `AppContext` (`GET /api/catalog` → `Sheet`, `Roadmap`, `Problem`).
- **Shared components needed**: `Button`, `Badge`, `SectionHeader`, `PageContainer`.

### 3.2 `AuthView.tsx` (444L) — `view: 'auth'`
- **Current implementation**: Two-tab Email/Password Sign In & Create Account + Google OAuth button, password strength meter, OAuth error mapping.
- **Existing features**: Simplified 4-field signup, password visibility toggle, `GET /api/auth/google/status`, `/api/auth/google` redirect, `POST /api/auth/login`, `POST /api/auth/register`.
- **UX problems**: 8 purple/blue hits; password strength uses `bg-sky-500`; hand-rolled inputs and buttons; verify mobile spacing and focus rings.
- **Required improvements (Prompt 1)**: Restyle into cohesive dark editorial split layout using `Input`, `Button`, `Alert/ErrorState`, semantic strength colors (remove `sky-500`). Preserve Google OAuth & session architecture untouched.
- **API / DB dependencies**: `/api/auth/*` → `User`, `OAuthAccount`, `Profile`, `Session`.
- **Shared components needed**: `Button`, `Input`, `SegmentedControl`/`Tabs`, `ErrorState`, `LoadingIndicator`.

### 3.3 `OnboardingView.tsx` (652L) & `ProductTour.tsx` (256L) — `view: 'onboarding'` + global overlay
- **Current implementation**: 5-step wizard (About You, DSA Level, Goals, Career Targets, Learning Routine) with atomic save + 8-step desktop spotlight `ProductTour` querying `[data-tour="<view>"]`.
- **Existing features**: Persists onboarding fields to Profile; skips/completes tour; **must preserve `data-tour` attributes in `AppShell`**.
- **UX problems**: 30 + 6 purple/blue hits; duplicated step/card button styling; `ProductTour` uses hardcoded `left-[280px]` assuming fixed `w-64` sidebar width.
- **Required improvements (Prompt 1)**: Restyle wizard with `ProgressBar`, `Button`, `Input`, `Select`, surface tokens; make `ProductTour` anchor dynamically to `[data-tour]` bounding box across both expanded & collapsed sidebars.
- **API / DB dependencies**: `POST /api/onboarding/complete`, `POST /api/profile/tour-complete` → `Profile`.
- **Shared components needed**: `ProgressBar`, `Button`, `Input`, `Select`, `Badge`.

### 3.4 `DashboardView.tsx` (625L) — `view: 'dashboard'`
- **Current implementation**: Student command center with KPIs, adaptive daily plan (`buildPersonalizedPlan`), getting-started checklist, Recharts weekly bar chart, heatmap, topic completion, daily challenge, recent activity, achievements.
- **Existing features**: Live `/api/dashboard` analytics + dismissible checklist.
- **UX problems**: 27 purple/blue hits; card nesting & heavy borders; chart colors hardcoded to purple/blue; `useEffect` refetches on every `userProgress` mutation; hand-rolled loading skeleton.
- **Required improvements (Prompt 1)**: Editorial dark hierarchy, restrained chart palette (`#D6AD70` + neutral graphite), flatter surface rhythm, honest empty states for zero-activity students.
- **API / DB dependencies**: `GET /api/dashboard`, `POST /api/profile/checklist-dismiss` → `UserProblemProgress`, `UserLearningActivity`, `UserAchievement`, `DailyChallenge`, `Roadmap`.
- **Shared components needed**: `PageHeader`, `SectionHeader`, `ProgressBar`, `Badge`, `StatusIndicator`, `Skeleton`, `ErrorState`, `EmptyState`.

### 3.5 `LearnView.tsx` (1,354L) — `view: 'learn'`
- **Current implementation**: Largest component in the repo. Recently split into Browse Library vs Learning Workspace with 5 tabs: Courses, Guides & Notes (254), Practice MCQs (67), Aptitude Bank (1,742), Solution Library (2,478 entries / 2,928 variants).
- **Existing features**: Search, filters, pagination, multi-language solution variants, sticky workspace sidebar + mobile drawer, lesson completion, module MCQs, `sessionStorage` lesson persistence.
- **UX problems**: 33 purple/blue hits; monolithic 1,354-line file mixing 5 distinct experiences; fires multiple library fetches in parallel (contributed to `EMAXCONNSESSION` pooler error when navigating/switching rapidly); hand-rolled tabs, pagination, skeletons, code blocks.
- **Required improvements (Prompt 2)**: Decompose into modular sub-components (`CourseBrowser`, `LessonWorkspace`, `GuidesTab`, `PracticeMcqsTab`, `AptitudeBankTab`, `SolutionLibraryTab`), lazy-fetch tabs only when active, adopt shared `Tabs`, `FilterBar`, `SearchInput`, `CodeBlock`, `CopyButton`, `ProgressBar`, `Skeleton`, `EmptyState`, `ErrorState`.
- **API / DB dependencies**: `/api/curriculum`, `/api/curriculum/lesson-progress`, `/api/curriculum/quiz-attempt`, `/api/library/{guides,questions,questions/check,aptitude,solutions,solutions/:key}` → `Subject`, `Course`, `Module`, `Lesson`, `CodeExample`, `Question`, `SolutionEntry`, `SolutionVariant`, `SolutionSource`, `ContentSource`, `UserLessonProgress`, `UserQuizAttempt`.
- **Shared components needed**: `PageHeader`, `Tabs`, `SearchInput`, `FilterBar`, `Select`, `Badge`, `ProgressBar`, `CodeBlock`, `CopyButton`, `CollapsibleSection`, `Skeleton`, `EmptyState`, `ErrorState`.

### 3.6 `SheetsView.tsx` (728L) — `view: 'sheets'`
- **Current implementation**: Sheet selector, search/difficulty/status/topic filters, collapsible topic accordions (single-click bug recently fixed), problem table, bookmarks, solved checkbox, quick notes modal, custom sheet modal.
- **Existing features**: Tracks solved/bookmarked/notes across official sheets.
- **UX problems**: 15 purple/blue hits; custom sheet CRUD calls **non-existent** `/api/sheets/custom*` endpoints; hand-rolled accordion, table, modals, and badges.
- **Required improvements (Prompt 2)**: Migrate to shared `Accordion`, `DataTable`, `FilterBar`, `SearchInput`, `Select`, `Badge`, `ProgressBar`, `Modal`, `StatusIndicator`. Either implement real Prisma custom-sheet endpoints or clearly gate/hide broken custom-sheet mutations until backend exists.
- **API / DB dependencies**: `AppContext` catalog + `/api/progress/problem`, `/api/bookmarks/toggle`, `/api/notes/:problemId` (plus missing `/api/sheets/custom*`).
- **Shared components needed**: `PageHeader`, `FilterBar`, `SearchInput`, `Select`, `Accordion`, `DataTable`, `Badge`, `StatusIndicator`, `ProgressBar`, `Modal`, `EmptyState`.

### 3.7 `RoadmapsView.tsx` (218L) — `view: 'roadmaps'`
- **Current implementation**: Category filter pills, picker list, module checklist with progress percentage.
- **Existing features**: Module completion persistence via `POST /api/progress/roadmap`.
- **UX problems**: 9 purple/blue hits; lacks visual timeline/milestone progression, prerequisite indicators, and link-outs to related sheets/lessons.
- **Required improvements (Prompt 2)**: Upgrade with `SplitPane` or structured master-detail layout, `SegmentedControl`, `ProgressBar`, `CollapsibleSection`, crisp prerequisite chips.
- **API / DB dependencies**: `AppContext` catalog + `POST /api/progress/roadmap`.
- **Shared components needed**: `PageHeader`, `SegmentedControl`, `ProgressBar`, `CollapsibleSection`, `Badge`, `EmptyState`.

### 3.8 `PracticeView.tsx` (311L) — `view: 'practice'`
- **Current implementation**: Daily challenge banner, All / Attempted / Bookmarked tabs, company/topic/difficulty filters, search, random picker, problem list.
- **Existing features**: Quick solved/bookmark toggles and navigation into `ProblemDetailView`.
- **UX problems**: 9 purple/blue hits; no pagination/sorting; company chips hardcoded (`COMPANIES` array); mixes bookmark list with practice view (since no standalone Bookmarks view exists yet).
- **Required improvements (Prompt 3)**: Shared `DataTable`, `FilterBar`, `Tabs`, `SearchInput`, `Select`, `Badge`, `StatusIndicator`, consistent difficulty semantics.
- **API / DB dependencies**: `AppContext` catalog + `/api/progress/problem`, `/api/bookmarks/toggle`.
- **Shared components needed**: `PageHeader`, `Tabs`, `FilterBar`, `SearchInput`, `Select`, `DataTable`, `Badge`, `StatusIndicator`, `EmptyState`.

### 3.9 `ProblemDetailView.tsx` (848L) — `view: 'problem'`
- **Current implementation**: Split problem studio with description/examples/constraints/hints/editorial/notes tabs, language selector (`cpp`, `java`, `python`, `javascript`), local draft persistence, Programiz external compiler handoff (`Copy Code & Open Compiler` + `Open External Compiler`), plus gated Judge0 run/submit hooks.
- **Existing features**: Complete offline-capable reading/drafting/notes/bookmarks/manual solved state + real `GET /api/execution/languages` check.
- **UX problems**: 16 purple/blue hits; dense 848L component; split pane lacks reusable resize handle; external compiler notice and manual solved flow need clearer visual hierarchy matching dark IDE aesthetics.
- **Required improvements (Prompt 3)**: Refactor to `SplitPane`, `Tabs`, `CodeBlock`, `CopyButton`, `Button`, `Badge`, `CollapsibleSection`, `Tooltip`, refined monospace editor chrome. Preserve ₹0 Programiz handoff and local draft persistence.
- **API / DB dependencies**: `GET /api/execution/languages`, `POST /api/execution/run`, `POST /api/execution/submit`, `/api/progress/problem`, `/api/bookmarks/toggle`, `/api/notes/:problemId`.
- **Shared components needed**: `SplitPane`, `Tabs`, `Select`, `Button`, `IconButton`, `Badge`, `CodeBlock`, `CopyButton`, `CollapsibleSection`, `Tooltip`.

### 3.10 `SqlSandboxView.tsx` (296L) — `view: 'sql'`
- **Current implementation**: Sidebar exercise picker, prompt/schema viewer, SQL editor, sql.js execution/grading, result table.
- **Existing features**: Live safe in-browser/sandboxed SQL execution via `POST /api/sql/execute` & `POST /api/sql/submit`.
- **UX problems**: 7 purple/blue hits; cramped result table & error display; schema explorer could be clearer with monospace `CodeBlock`; lacks keyboard shortcut hint (`Cmd/Ctrl+Enter`).
- **Required improvements (Prompt 3)**: Dark studio layout via `SplitPane`, `DataTable` for results, `CodeBlock` for schema/seed, `Badge`/`StatusIndicator` for verdicts (`ACCEPTED`, `WRONG_ANSWER`, `RUNTIME_ERROR`), `EmptyState`/`ErrorState`.
- **API / DB dependencies**: `GET /api/sql/problems`, `POST /api/sql/execute`, `POST /api/sql/submit`.
- **Shared components needed**: `SplitPane`, `DataTable`, `CodeBlock`, `CopyButton`, `Button`, `Badge`, `StatusIndicator`, `Skeleton`, `ErrorState`.

### 3.11 `PlacementPrepView.tsx` (273L) — `view: 'placement'`
- **Current implementation**: 3 tabs (`Core CS & Guides`, `Aptitude & CS Quiz`, `Company Guides`) powered by static `src/data/placementData.ts` (197L).
- **Existing features**: Section filter, Q&A accordions, topic completion tracking (`POST /api/progress/placement`).
- **UX problems**: 8 purple/blue hits; overlaps conceptually with Learning Library Aptitude Bank & future PrepHub; relies on static file rather than DB content.
- **Required improvements (Prompt 2 / Prompt 3)**: Consolidate with PrepHub framing (Prompt 2) and Aptitude hub (Prompt 3); migrate UI to `Tabs`, `Accordion`, `FilterBar`, `Badge`, `ProgressBar`.
- **API / DB dependencies**: Static `placementData.ts` + `POST /api/progress/placement`.
- **Shared components needed**: `PageHeader`, `Tabs`, `FilterBar`, `Accordion`, `Badge`, `StatusIndicator`, `ProgressBar`.

### 3.12 `AcademicsView.tsx` (233L) — `view: 'academics'`
- **Current implementation**: Student batch view with 4 tabs: Assignments (submit text), Attendance summary & records, Announcements (mark read), Classroom sessions.
- **Existing features**: Real DB-backed academic APIs; fires 4 parallel calls on mount.
- **UX problems**: 6 purple/blue hits; no loading skeleton or error state (only toast); no route protection redirect when signed out; plain text inputs/cards.
- **Required improvements (Prompt 4)**: Shared `Tabs`, `DataTable`, `Badge`, `StatusIndicator`, `ProgressBar` (attendance), `Skeleton`, `EmptyState`, `ErrorState`, `Button`, `Input`.
- **API / DB dependencies**: `/api/academic/student/{assignments,attendance,announcements,classroom}` → `Batch`, `BatchEnrollment`, `Assignment`, `AssignmentSubmission`, `AttendanceSession`, `AttendanceRecord`, `Announcement`, `AnnouncementRead`, `ClassroomSession`.
- **Shared components needed**: `PageHeader`, `Tabs`, `DataTable`, `ProgressBar`, `Badge`, `StatusIndicator`, `Skeleton`, `EmptyState`, `ErrorState`.

### 3.13 `AssessmentsView.tsx` (326L) — `view: 'assessments'`
- **Current implementation**: Available CBT exams list, timed attempt runner with autosave, review flags, negative marking display, proctoring event logging, result summary.
- **Existing features**: Full server-authoritative timing & grading via `/api/assessments/*`.
- **UX problems**: 6 purple/blue hits; exam focus mode lacks distraction-free layout and crisp question-navigator grid styling; no `ConfirmationDialog` before final submission (easy accidental submit risk).
- **Required improvements (Prompt 4)**: Focused dark exam chrome, `ConfirmationDialog` on Submit, accessible `StatusIndicator` states (answered/flagged/unvisited), `ProgressBar`, `Badge`, `ErrorState`.
- **API / DB dependencies**: `/api/assessments/{available,:id/start,attempts/:id/answers/:qId,attempts/:id/proctor-event,attempts/:id/submit,results/:id}` → `TestTemplate`, `TestSection`, `TestQuestion`, `TestAttempt`, `TestAnswer`, `TestResult`, `ProctorEvent`.
- **Shared components needed**: `PageHeader`, `ConfirmationDialog`, `Badge`, `StatusIndicator`, `ProgressBar`, `Button`, `EmptyState`, `ErrorState`.

### 3.14 `TeacherPortalView.tsx` (307L) & `TeacherAssessmentsPanel.tsx` (499L) — `view: 'teacher'`
- **Current implementation**: Faculty console with Overview, Roster, Assignments, Attendance, Announcements, Classroom, and embedded Assessments builder/results panel.
- **Existing features**: Role-checked DB APIs for assigned batches + CBT creation wizard & proctor event inspection.
- **UX problems**: 9 + 11 purple/blue hits; nested tabbed forms with inconsistent input/button sizes; missing `ConfirmationDialog` for publishing/closing tests; missing `Skeleton`/`ErrorState` in sub-panels.
- **Required improvements (Prompt 4)**: Clean faculty console using `Tabs`, `DataTable`, `Input`, `Select`, `Button`, `Modal`, `ConfirmationDialog`, `Badge`, `StatusIndicator`, `EmptyState`.
- **API / DB dependencies**: `/api/academic/teacher/*`, `/api/assessments/teacher/*`, `/api/library/questions`.
- **Shared components needed**: `PageHeader`, `Tabs`, `DataTable`, `Input`, `Select`, `Button`, `Modal`, `ConfirmationDialog`, `Badge`, `StatusIndicator`, `EmptyState`.

### 3.15 `ProfileView.tsx` (701L) — `view: 'profile'`
- **Current implementation**: Personal info & avatar presets, onboarding-synced learning preferences, password change, bookmarks/solved summary, achievements, tour replay, logout.
- **Existing features**: Live `PUT /api/profile`, `POST /api/auth/change-password`, Google provider indicator, logout.
- **UX problems**: 17 purple/blue hits; 701L single scrollable page mixing Account, Preferences, Security, Achievements, and Bookmarks.
- **Required improvements (Prompt 4)**: Organize into clean tabbed sections (`Profile`, `Preferences`, `Security`, `Achievements`, `Bookmarks`) with `Input`, `Select`, `Button`, `Badge`, `ProgressBar`, `ConfirmationDialog` (optional logout/destructive actions).
- **API / DB dependencies**: `PUT /api/profile`, `POST /api/auth/change-password`, `AppContext` session/progress/bookmarks.
- **Shared components needed**: `PageHeader`, `Tabs`, `Input`, `Select`, `Button`, `Badge`, `ProgressBar`, `EmptyState`.

### 3.16 `AdminView.tsx` (874L) — `view: 'admin'`
- **Current implementation**: Admin claim gate (when no admin exists / passcode), tabs for Analytics, Curriculum, Problems, Sheets, Roadmaps, Users.
- **Existing features**: Real `/api/admin/analytics`, `/api/admin/users/:id/role`, `/api/admin/curriculum/*`, `/api/auth/claim-admin`.
- **UX problems**: 13 purple/blue hits; **previously visible to all roles in sidebar** (fixed in Prompt 0); Problems/Sheets/Roadmaps tabs call **missing backend endpoints**; missing `ConfirmationDialog` for deletes and role changes.
- **Required improvements (Prompt 4)**: Restrict UI & API alignment, add `ConfirmationDialog` for destructive/role actions, adopt `DataTable`, `Tabs`, `Modal`, `Input`, `Select`, `Badge`, `StatusIndicator`, `ErrorState`.
- **API / DB dependencies**: `/api/auth/admin-status`, `/api/auth/claim-admin`, `/api/admin/{analytics,users/:id/role,curriculum,curriculum/subjects,curriculum/lessons}` (+ missing `/api/admin/{problems,sheets,topics,roadmaps}`).
- **Shared components needed**: `PageHeader`, `Tabs`, `DataTable`, `Modal`, `ConfirmationDialog`, `Input`, `Select`, `Button`, `Badge`, `StatusIndicator`, `EmptyState`, `ErrorState`.

---

## 4. Shared UI Components & Duplication Inventory

| Pattern | Currently duplicated in | Prompt 0 shared component |
| --- | --- | --- |
| Primary/Secondary/Ghost/Danger buttons | All 19 view files | `Button`, `IconButton` |
| Text inputs, selects, search bars | Auth, Onboarding, Learn, Sheets, Practice, Profile, Admin, Teacher | `Input`, `SearchInput`, `Select`, `FilterBar` |
| Tabs & segmented pills | Learn, Sheets, Roadmaps, Practice, Problem, Placement, Academics, Teacher, Profile, Admin | `Tabs`, `SegmentedControl` |
| Modals & confirmation dialogs | Sheets, GlobalSearch, ProductTour, Admin (missing confirm!) | `Modal`, `ConfirmationDialog` |
| Status pills & difficulty badges | Sheets, Practice, Problem, SQL, Assessments, Teacher, Admin | `Badge`, `StatusIndicator` |
| Progress bars / rings | Dashboard, Learn, Sheets, Roadmaps, Onboarding, Academics | `ProgressBar`, `ProgressRing` |
| Data tables | Sheets, Practice, SQL, Academics, Teacher, Admin | `DataTable` |
| Accordions / collapsible sections | Sheets, Placement, Problem hints, Learn sidebar | `Accordion`, `CollapsibleSection` |
| Code blocks & copy button | SimpleMarkdown, LearnView, ProblemDetailView, SQL | `CodeBlock`, `CopyButton` |
| Empty, error, loading states | Scattered ad-hoc `div`s across 12+ files | `EmptyState`, `ErrorState`, `Skeleton`, `LoadingIndicator` |
| Layout chrome & headings | Duplicated per-view headers & wrappers | `AppShell`, `PrimarySidebar`, `TopNavigationBar`, `Breadcrumb`, `PageHeader`, `SectionHeader`, `PageContainer`, `SplitPane`, `UserAccountMenu` |
| Tooltips & dropdown menus | Inline `title=""` attributes & custom menus | `Tooltip`, `Dropdown` |
