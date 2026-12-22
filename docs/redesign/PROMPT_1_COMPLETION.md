# Launchpad Redesign — Prompt 1 Completion Report

Date: 2026-12-22  
Status: **Implemented, Build-Verified & Local Browser-Verified (Uncommitted; Not Yet Deployed to Production)**

---

## 1. Summary of Redesign Areas

### 1.1 Public Landing Page (`src/components/landing/LandingPage.tsx`)
- Replaced legacy purple/blue SaaS layout with near-black editorial monochrome (`#090909` canvas, `#101010` bands, `#D6AD70` warm gold accent, subtle hairline dividers).
- Sticky minimal navigation with scroll transition (`Features`, `Learning`, `Practice`, `Placement Preparation`, theme toggle, `Sign In`, `Get Started`) + responsive mobile drawer.
- Hero (`YOUR PATH TO PLACEMENT READINESS`, `"Build the skills. Master the problems. Own your next opportunity."`, `Start learning`, `Explore the platform`) paired with a clearly labeled **Product Preview** (`Illustrative layout`) showing real live database counts (`2 sheets · 15 problems`, `12 courses · 254 guides`, `2,478 solutions · 1,742 aptitude`).
- **Live counts band** from `GET /api/public/overview`: `12 Published Courses`, `254 Guides & Notes`, `1,742 Aptitude Questions`, `2,478 Reference Solutions`.
- 8 Platform Capabilities grid, 6-step Learning Journey (`01`–`06`), real published curriculum cards, sample coding problems table, final CTA, and honest footer (GitHub link + theme toggle + working routes).
- **Removed**: Fabricated `TESTIMONIALS` array, fake streak/128-solved preview claims, fake heatmap mosaic, and unauthorized public `Admin Console` footer link.

### 1.2 Authentication (`src/components/auth/AuthView.tsx`)
- Refined desktop split layout (`Campus Placement Workspace` + focused `420px` form card) and clean single-column mobile layout using shared `SegmentedControl`, `Input`, and `Button`.
- **Strictly two tabs**: `Sign In` and `Create Account` (no Reset tab, no recovery-key screen or APIs, no fake Forgot Password link).
- `Create Account` collects **only 4 fields** (`Full Name`, `Email Address`, `Password`, `Confirm Password`) with semantic password strength indicator (removed `sky-500`).
- Preserves Google OAuth (`/api/auth/google` via same-origin proxy), state/nonce verification, HttpOnly session cookies, and duplicate-submit protection.
- Normalized error handling separates `401` invalid credentials from `503` service busy and network timeouts, always clearing loading state in `finally`.

### 1.3 Five-Step Onboarding (`src/components/onboarding/OnboardingView.tsx`, `src/data/onboardingOptions.ts`)
- Full-page dark wizard with 5-step indicator, `ProgressBar`, keyboard-friendly `radiogroup`/`aria-pressed` options, and Back/Continue validation:
  1. `Let's get to know you.` (Full Name pre-filled, College, Degree, Graduation Year)
  2. `Where are you in your coding journey?` (Complete Beginner / Beginner / Intermediate / Advanced)
  3. `What do you want to achieve?` (9 multi-select goals; aligned `"Build software engineering skills"`)
  4. `What kind of career are you preparing for?` (6 career paths + optional target companies & job type)
  5. `Build a routine you can actually follow.` (30m–4+h, C++/Java/Python/JS, 1/2/3/5 problems + personalized summary)
- Persists atomically to Supabase via `POST /api/onboarding/complete`, preserves inputs on error with Retry, and finishes on `Welcome to Launchpad.` showing goals, level, language, career, and daily target.

### 1.4 Interactive Product Tour (`src/components/onboarding/ProductTour.tsx`)
- **8 student steps**: Dashboard, PrepHub & Placement Prep, Learning Library, DSA Sheets, Practice *(transparently states external Programiz compiler execution is not automatically verified by Launchpad)*, SQL Sandbox (`SQL.js`), Roadmaps & Planning, Academics & Assessments.
- **4 staff steps** for `teacher`/`admin` (no student-only clutter).
- Dynamic card anchoring (`highlightRect.right + 16`) supports both `240px` expanded and `68px` collapsed desktop sidebars. Supports `Next`, `Back`, `Skip Tour`, `Finish`, `Escape` dismissal, and server persistence (`/api/profile/tour-complete`).

### 1.5 Role-Aware Dashboard (`src/components/dashboard/DashboardView.tsx`)
- Time-based greeting (`Good morning/afternoon/evening, {firstName}.`) and compact date eyebrow.
- **Student Dashboard**:
  - Compact 4-column Progress Summary strip (Problems Solved + E/M/H split, Current/Best Streak, Lessons Completed, Today's Activity vs target).
  - **Today's Focus** (adaptive daily plan derived from onboarding preferences & progress).
  - **Continue Learning** (real `continueLesson` or honest starting prompt).
  - **Recommended practice for today** (deterministic unsolved recommendation matched to `dsaLevel`; zero fake countdown).
  - **Getting Started** checklist (real activity checks, dismiss & reopen persisted via `/api/profile/checklist-dismiss`).
  - **Pinned Subjects** (add/remove up to 6 real published courses persisted via `PUT /api/profile/pins` in Supabase `Profile.pinnedSubjects`).
  - **Learning Paths** (real published courses with live lesson counts & progress bars).
  - **Weekly Activity** (study days count, Recharts `#D6AD70` bar chart when active, honest empty state when zero) + **Recent Activity** (newest-first, honest empty state when zero) + **DSA Topic Progress**.
- **Teacher Dashboard**: Live `GET /api/academic/teacher/dashboard` + `GET /api/assessments/teacher` (assigned batches, enrolled students, pending grading, attendance rate, assessments count, quick link to Teacher Portal).
- **Admin Dashboard**: Live `GET /api/admin/analytics` + `GET /api/admin/curriculum` (users, courses, lessons `IN_REVIEW`, practice problems, quick link to Admin Console).

---

## 2. Files Changed

| Area | Files |
| --- | --- |
| Schema & Migration | `prisma/schema.prisma`, `prisma/migrations/20261222_pinned_subjects/migration.sql` |
| Backend & Pooler | `server/db.ts`, `server/routes.ts` |
| Shared Types & Context | `src/types/launchpad.ts`, `src/context/AppContext.tsx`, `src/data/onboardingOptions.ts` |
| Redesigned Views | `src/components/landing/LandingPage.tsx`, `src/components/auth/AuthView.tsx`, `src/components/onboarding/OnboardingView.tsx`, `src/components/onboarding/ProductTour.tsx`, `src/components/dashboard/DashboardView.tsx` |
| Docs | `docs/redesign/PROMPT_1_COMPLETION.md` |

---

## 3. API & Database Changes

- **Additive Prisma Migration** (`20261222_pinned_subjects`):
  ```sql
  ALTER TABLE "Profile"
  ADD COLUMN IF NOT EXISTS "pinnedSubjects" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
  ```
  Applied safely via Session Pooler (`connection_limit=1`), marked applied via `prisma migrate resolve --applied 20261222_pinned_subjects`, Prisma Client regenerated. Zero drops or resets.
- **New Endpoints**:
  - `GET /api/public/overview` — 5-min cached public aggregate counts, published subject list, and 6 sample problems (zero user data; max 2 concurrent Prisma queries).
  - `PUT /api/profile/pins` — authenticated; validates up to 8 real `PUBLISHED` subject IDs; persists to `Profile.pinnedSubjects`.
- **Enhanced Endpoints**:
  - `GET /api/dashboard` — wrapped in `try/catch` (`503` on transient DB errors), lean `select` queries capped to concurrency `<= 2`, sorted `recentActivity` newest-first, computes `completedLessonsCount`, `totalPublishedLessons`, `studyDaysThisWeek`, `todayActionsCount`, `pinnedSubjects`, `subjectsSummary`, `continueLesson`, and `recommendedProblem`.
  - `buildAuthPayload` & `POST /api/onboarding/complete` include `pinnedSubjects`.
- **Pooler Root-Cause Fix (`server/db.ts`)**:
  - Prisma's CPU-based default pool (`17` on 8-core M2) exceeded Supabase Session Pooler's `pool_size: 15`, causing `EMAXCONNSESSION`. Capped `connection_limit=5&pool_timeout=20` when connecting to `pooler.supabase.com` without an explicit `connection_limit`.

---

## 4. Verification Status Matrix

| Check | Status | Details |
| --- | --- | --- |
| `npm run build:backend` | **Build-verified (PASS)** | `prisma generate` (`270ms`, Prisma Client v6.19.3) |
| `npm run lint` | **Build-verified (PASS)** | `tsc --noEmit` — 0 errors |
| `npm run build` | **Build-verified (PASS)** | `vite build` (`367ms`, 28 chunks, 0 warnings); CSS `56.47 kB` (`10.85 kB` gzip), `index` JS `357.67 kB` (`106.35 kB` gzip), `DashboardView` `431.51 kB` (Recharts lazy chunk) |
| `git diff --check` | **Build-verified (PASS)** | Clean |
| Purple/blue/sky token audit (Prompt 0 + 1) | **Build-verified (PASS)** | **0 hits** across `index.html`, `src/index.css`, `src/App.tsx`, `ui/`, `layout/`, `landing/`, `auth/`, `onboarding/`, `dashboard/` (down from 268 → 159 remaining in Prompts 2–4) |
| Landing Page (`1280×800` & `390×844`) | **Browser-verified (PASS)** | Real live counts (`12`, `254`, `1,742`, `2,478`), `2 sheets · 15 problems`, 8 capabilities, 6 journey steps, curriculum cards, sample problems table, mobile drawer, zero fake testimonials |
| Email/Password Auth (`AuthView`) | **Browser-verified (PASS)** | 2 tabs only, invalid login `401` error + clean button reset, 4-field signup + password strength, registered `prompt1.verify.20261222@launchpad.local` (`201`), Logout (`200`) |
| 5-Step Onboarding & Welcome | **Browser-verified (PASS)** | All 5 steps, Back/Continue, `POST /api/onboarding/complete` (`200`), `Welcome to Launchpad.` summary |
| 8-Step Interactive Product Tour | **Browser-verified (PASS)** | Verified all 8 student titles (incl. transparent Programiz note), `Back`/`Next`, `Finish`, spotlight beside sidebar |
| Student Dashboard & Pinned Subjects | **Browser-verified (PASS)** | `GET /api/dashboard` (`200`), greeting, compact summary, `Today's Focus`, `Continue Learning`, `Recommended practice`, checklist dismiss/reopen, **Pinned Subjects persisted across reload** (`PUT /api/profile/pins` `200`), zero-activity empty states, `390px` mobile zero overflow |
| Regressions (DSA Sheets & Learning Library) | **Browser-verified (PASS)** | Single-click expand works on Topics 4–6, user stays signed in, Learning Library loads all 5 tabs (`12 / 254 / 67 / 1,742 / 2,478`) |
| Console / Network Errors (final re-run) | **Browser-verified (PASS)** | **0 failed requests (`status >= 400`), 0 console errors, 0 `EMAXCONNSESSION` errors** |
| Google OAuth live round-trip | **Not yet tested** | Production Render `GOOGLE_REDIRECT_URI` & Google Cloud Console redirect URI must both include `https://launchpadog.vercel.app/api/auth/google/callback` |
| Production Vercel/Render deployment | **Production-verified: NO** | Changes are uncommitted locally pending approval |
| Teacher & Admin Dashboard views | **Implemented & build-verified** | Role-gated API fetches wired; not yet exercised with live teacher/admin browser credentials |

### Bugs Caught & Fixed During Prompt 1 Real-Browser QA
1. `GET /api/public/overview` queried `Sheet.category: 'OFFICIAL'` instead of `'Official'` (`0 sheets`) → fixed in `server/routes.ts`.
2. `GET /api/dashboard` selected `UserLessonProgress.subjectId` directly instead of traversing `lesson.module.subjectId` (HTTP `503`) → fixed in `server/routes.ts`.

### Visually Inspected Screenshots
- Landing Page hero & live stats: `/Users/maddy/.gemini/antigravity/brain/b9228e3c-daac-463e-8532-e4b42bf87c4e/browser_sandbox/screenshots/step_74_shot_1_landing_updated.png`
- AuthView split layout & `401` error alert: `/Users/maddy/.gemini/antigravity/brain/b9228e3c-daac-463e-8532-e4b42bf87c4e/browser_sandbox/screenshots/step_4_shot_1.png`
- Onboarding Step 5: `/Users/maddy/.gemini/antigravity/brain/b9228e3c-daac-463e-8532-e4b42bf87c4e/browser_sandbox/screenshots/step_18_shot_1.png`
- Product Tour Step 1 spotlight: `/Users/maddy/.gemini/antigravity/brain/b9228e3c-daac-463e-8532-e4b42bf87c4e/browser_sandbox/screenshots/step_20_shot_1.png`
- Student Dashboard (top): `/Users/maddy/.gemini/antigravity/brain/b9228e3c-daac-463e-8532-e4b42bf87c4e/browser_sandbox/screenshots/step_81_shot_1_dashboard_desktop_top.png`
- Student Dashboard (persisted Pinned Subjects): `/Users/maddy/.gemini/antigravity/brain/b9228e3c-daac-463e-8532-e4b42bf87c4e/browser_sandbox/screenshots/step_81_shot_2_dashboard_desktop_pinned.png`
- Logout state & toast: `/Users/maddy/.gemini/antigravity/brain/f8981265-04b2-4f2f-bc54-d4727b4f887c/browser_evidence/b9228e3c-daac-463e-8532-e4b42bf87c4e/final_step_85.png`

---

## 5. Remaining Issues & Notes

1. **Minor copy alignment (`buildPersonalizedPlan`)**: For an `Intermediate` student with `< 3` solved problems, `Today's Focus` suggests `"Solve 3 Easy DSA Problems"` while `Recommended practice for today` picks a `Medium` problem (`Minimum Coins for Target Sum`). Align both rules in Prompt 2 or a tiny polish tweak.
2. **Mobile `AppShell` drawer dismissal**: Browser QA noted clicking the right backdrop (`x=340, y=400`) and pressing `Escape` did not close the authenticated mobile drawer once in the test script (navigating inside it closes cleanly). Worth inspecting z-index/backdrop focus in Prompt 2/5.
3. **Production Google OAuth callback**: Verify Render's `GOOGLE_REDIRECT_URI` and Google Cloud Console Authorized redirect URIs both include `https://launchpadog.vercel.app/api/auth/google/callback`.
4. **Still pending from Prompt 0**: Missing backend routes `/api/sheets/custom*` (`SheetsView`) and `/api/admin/{problems,sheets,topics,roadmaps}` (`AdminView`), Express 4 global async error wrapper, and `vite.config.ts` ignoring `**/data/**`.
5. **Pre-existing test accounts**: `verify.e2e.20261222@launchpad.local` and `prompt1.verify.20261222@launchpad.local` exist in Supabase from browser QA (safe to remove later via admin cleanup if desired).
6. **Theme migration note**: Existing browsers with `localStorage.launchpad_theme='light'` saved prior to Prompt 0 stay light until toggled; new visitors default to dark (`#090909`).

---

## 6. Recommended Next Step — Prompt 2

Proceed to **Prompt 2**:
- Modularize & restyle `LearnView.tsx` (1,354L, lazy-fetch tabs on activation, remove 33 remaining purple/blue hits).
- Restyle `SheetsView.tsx` (15 hits; resolve `/api/sheets/custom*`), `RoadmapsView.tsx` (9 hits), and `PlacementPrepView.tsx` (8 hits).
- Compose **PrepHub** and **Personal Planner** cleanly using existing real data.
- Wrap remaining Express 4 async handlers and ignore `**/data/**` in `vite.config.ts`.
