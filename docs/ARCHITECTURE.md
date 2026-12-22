# Launchpad — Technical Architecture

This document summarizes the actual runtime architecture implemented in this repository. For setup and deployment instructions, see [README.md](../README.md) and [DEPLOYMENT.md](../DEPLOYMENT.md).

---

## 1. Runtime Topology

- **Development (`npm run dev`):** `server.ts` starts Express on `PORT` (default `3000`) and mounts Vite in middleware mode when `NODE_ENV !== 'production'`. Frontend and `/api/*` share `http://localhost:3000`.
- **Production:**
  - **Vercel** serves the built Vite SPA (`dist/`) and applies `vercel.json` rewrites: `/api/:path*` → Render backend, ordered ahead of the SPA fallback `/(.*)` → `/index.html`.
  - **Render** runs `tsx server.ts` (`server.ts` falls back to a lightweight JSON status response at `/` when `dist/index.html` is absent).
  - **Supabase PostgreSQL** stores all persistent relational state via Prisma 6 (Session Pooler recommended on IPv4 networks).

---

## 2. Frontend Architecture (`src/`)

- **Shell & State:** `src/context/AppContext.tsx` manages authentication restoration (`/api/auth/me`), theme (`launchpad_theme` in `localStorage`, dark default), catalog loading, History API deep-linking (`/problems/:slug`, `/sheets/:id`, `/roadmaps/:id`, `/<view>`), and `popstate` browser Back/Forward sync.
- **Route Guards:**
  - Only `/` (`LandingPage`) and `/auth` (`AuthView`) are public.
  - Every workspace route (`/dashboard`, `/prephub`, `/prep`, `/learn`, `/sheets`, `/sheets/:id`, `/problems/:slug`, `/roadmaps`, `/roadmaps/:id`, `/planner`, `/practice`, `/sql`, `/aptitude`, `/placement`, `/blogs`, `/academics`, `/assessments`, `/profile`, `/achievements`, `/teacher`, `/admin`, `/onboarding`) requires authentication.
  - Unauthenticated clicks or direct URL loads redirect to `/auth?next=<safe-internal-path>` without rendering protected content (hard guard in `src/App.tsx`). External/protocol-relative/encoded redirect targets are rejected by `sanitizeReturnPath`.
  - Role guards restrict `/teacher` to `teacher`/`admin` and `/admin` to `admin` (enforced independently on the Express backend).
- **Code Splitting:** `src/App.tsx` lazy-loads workspace views with React `Suspense`. Heavy dependencies (Recharts) are isolated inside the `DashboardView` chunk.
- **Design System:** CSS custom properties (`--lp-*`) in `src/index.css` power both Dark (`#090909` canvas, `#D6AD70` warm bronze accent) and Warm Monochrome Light themes. Shared primitives live in `src/components/ui/`.
- **API Client:** `src/lib/api.ts` resolves relative `/api/*` URLs on `.vercel.app` hosts and attaches `credentials: 'include'`, `X-Requested-With: Launchpad`, and an optional tab-scoped in-memory bearer token.

---

## 3. Backend Routers (`server.ts` & `server/`)

Mounted in order in `server.ts`:

| Mount | Module | Responsibility |
| :--- | :--- | :--- |
| `/api/auth` | `server/googleAuthRoutes.ts` | Google OAuth 2.0 start, callback, ID token check, single-use code exchange |
| `/api` | `server/adminRoutes.ts` | Router-level `requireAuth` + `requireAdmin`: users, content review queue, problems, sheets/topics, assessments, audit logs |
| `/api` | `server/blogRoutes.ts` | Public published posts, author drafts, non-admin `IN_REVIEW` enforcement, admin moderation |
| `/api` | `server/routes.ts` | Auth (`/register`, `/login`, `/logout`, `/me`, `/change-password`, `/claim-admin`), profile, dashboard, catalog, progress, bookmarks, notes, sheets, planner, library, Solution Library, achievements, analytics |
| `/api/academic` | `server/academicRoutes.ts` | Departments, batches, teachers, enrollments, assignments, grading, attendance, announcements, classroom schedules |
| `/api/assessments` | `server/assessmentRoutes.ts` | Question banks, exam builder, timing, autosave, submission grading, proctor flags, published results |
| `/api` | `server/executionRoutes.ts` | `/api/execution/languages`, `/api/execution/run`, `/api/execution/submit`, `/api/sql/problems`, `/api/sql/run`, `/api/sql/submit` |

A central Express error middleware in `server.ts` catches forwarded async errors (`server/asyncHandler.ts`) and maps transient Prisma connection/pool failures (`P1001`, `P1002`, `P2024`, `P2028`, `EMAXCONNSESSION`) cleanly to `HTTP 503`.

---

## 4. Database Schema (`prisma/schema.prisma`)

58 Prisma models grouped across:
- **Identity & Auth:** `User`, `Profile`, `Session`, `OAuthAccount`, `AuditLog`
- **Curriculum & Content:** `Subject`, `Topic`, `Lesson`, `ContentSource`, `ContentReview`, `SolutionEntry`, `SolutionVariant`, `BlogPost`
- **DSA & Coding Practice:** `Sheet`, `SheetProblem`, `Problem`, `TestCase`, `Submission`, `UserProblemProgress`, `UserBookmark`, `ProblemNote`
- **Progress & Personalization:** `UserLessonProgress`, `UserTopicProgress`, `UserQuizAttempt`, `UserLearningActivity`, `UserAchievement`, `UserRoadmapModuleProgress`, `StudyPlanner`
- **Academics:** `Department`, `Batch`, `BatchTeacher`, `BatchEnrollment`, `TeacherProfile`, `Assignment`, `AssignmentSubmission`, `AttendanceRecord`, `Announcement`, `AnnouncementRead`, `ClassroomSession`
- **Assessments (CBT):** `QuestionBank`, `Question`, `QuestionOption`, `TestTemplate`, `TestSection`, `TestQuestion`, `TestAttempt`, `TestAnswer`, `TestResult` *(and supporting join/proctoring tables)*

Short-TTL in-memory caches in `server/prismaRepo.ts` (e.g. `aptCategoriesCache`, `overview` cache) and `server/sqlSandbox.ts` (`previewCache`) reduce repeated read load on the Supabase Session Pooler.

---

## 5. Authentication & Execution Security Boundaries

- **Session storage:** Tokens are generated with `crypto.randomBytes(32)` and stored strictly as HMAC-SHA256 hashes in PostgreSQL (`Session`). Production cookies use `HttpOnly; Secure; SameSite=Lax`.
- **Passwords:** Per-user 16-byte random salt with `crypto.scryptSync(..., 64)` and constant-time comparison (`crypto.timingSafeEqual`).
- **OAuth:** State and nonce cookies protect Google OAuth callbacks; ID tokens are verified via `google-auth-library` with email verification enforced.
- **SQL Sandbox:** Runs strictly inside ephemeral in-memory `sql.js` WebAssembly databases created and closed per call. Single-statement `SELECT`/`WITH` allowlist, forbidden directive regex, 4,000-char query limit, 100-row and 64 KB output limits.
- **Code Execution:** `server/executionService.ts` fails closed (`HTTP 503 SANDBOX_UNAVAILABLE`) unless `JUDGE0_API_URL` is configured. Problem Studio provides honest Programiz copy-and-open external handoff links.
