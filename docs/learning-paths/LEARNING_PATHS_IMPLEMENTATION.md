# Launchpad — Guided Learning Paths, 10 Complete Courses & Personalized Study System

**Implementation Date:** 2026-12-22  
**Database:** Supabase PostgreSQL (`prisma/schema.prisma`, `63` models, `7` applied migrations)  
**Pre-Change Safety Backup:** `data/backups/pre-learning-paths-backup-20261222.json` (gitignored)  
**Git Operations:** **None** — no files staged, committed, pushed, or deployed.

---

## 1. Product Goals

Transform Launchpad from a collection of independent resources into a structured, career-oriented learning platform where every student immediately knows:
- Where to start based on their onboarding level, career path, language, and daily study time.
- Which course comes first vs supporting tracks.
- Exactly what to read, practice, and revise today.
- How progress advances per course (strictly via explicit student completion actions) and survives refreshes, sign-outs, and devices.

---

## 2. Existing Content Audit (Verified Live in Supabase)

| Collection | Live Count | Status / Notes |
| :--- | ---: | :--- |
| `Subject` records | `12` | All `PUBLISHED`, `0` legacy `Course` rows |
| `Module` (legacy) | `13` | Flat structure (mostly 1 module per subject) |
| `Topic` | `256` | Across 12 subjects |
| `Lesson` (legacy) | `283` | `274` `PUBLISHED`, `9` `IN_REVIEW` (friend-imported Java README/contrib docs); `263` `OPEN_LICENSED`, `20` `ORIGINAL_LAUNCHPAD` |
| Duplicate legacy titles | `4` groups | `CAP Theorem` (×2), `Caching Strategies` (×2), `API Gateway` (×2), `Java DSA: README` (×8) |
| `Question` (`APTITUDE_QA`) | `1,742` | `1,717` `PUBLISHED`, `25` quarantined `IN_REVIEW` |
| `Question` (`MCQ`) | `67` | All `PUBLISHED` |
| `Problem` (DSA) | `15` | Complete problem statements with `45` test cases (`16` examples) |
| `Sheet` | `2` | `sheet-launchpad-core` (`14` topics, `15` mappings), `sheet-launchpad-interview` (`4` topics, `10` mappings) |
| `SolutionEntry` | `2,478` | `410` multi-language groups (`2,928` variants) — reference only, never presented as standalone problems |
| SQL Sandbox exercises | `6` → **`16`** | Expanded by `10` original verified exercises inside `server/sqlSandbox.ts` (all `16/16` tested in WASM) |
| `TestTemplate` | `0` | No pre-seeded CBT exams |
| Existing user records | Preserved | `usersCount=8`, `userQuizAttempts=3`, `userLessonProgress=2`, `userRoadmapModuleProgress=1`, `studyPlanners=1` |

**Key audit takeaway:** Legacy subjects had uneven depth (`subj-python`, `subj-aptitude`, `subj-placement` each had `1` original lesson; `subj-cpp` had `2`), and `Course` had `0` rows. Rather than duplicating content or creating empty cards, Launchpad introduced a dedicated additive `LearningPath` system that teaches every scheduled day in full while linking directly to verified existing lessons, DSA problems, sheets, SQL Sandbox exercises, and Aptitude Bank topics.

---

## 3. Verified Course Inventory (10 Complete Guided Learning Series)

| # | Course | Slug | Category | Level | Duration | Modules | Lessons | Status | Material Verified |
| :---: | :--- | :--- | :--- | :--- | ---: | ---: | ---: | :--- | :--- |
| 01 | **DSA in 90 Days** | `dsa-in-90-days` | DSA & Problem Solving | Beginner to Intermediate | 90 days (~90h) | `13` | `90` | `PUBLISHED` | Verified (`15/15` DSA problems linked) |
| 02 | **SQL in 90 Days** | `sql-in-90-days` | SQL & Databases | Beginner to Advanced | 90 days (~75h) | `13` | `90` | `PUBLISHED` | Verified (`16/16` SQL exercises linked) |
| 03 | **Python for Placements** | `python-for-placements` | Programming | Beginner to Intermediate | 45 days (~40h) | `16` | `45` | `PUBLISHED` | Verified |
| 04 | **AI & Machine Learning Foundations to Projects** | `ai-ml-foundations-to-projects` | AI & ML | Beginner to Intermediate | 90 days (~95h) | `13` | `90` | `PUBLISHED` | Verified |
| 05 | **Core Computer Science Fundamentals** | `core-cs-fundamentals` | Core CS | Beginner to Intermediate | 60 days (~55h) | `6` | `60` | `PUBLISHED` | Verified |
| 06 | **Aptitude & Logical Reasoning** | `aptitude-logical-reasoning` | Aptitude | Beginner to Intermediate | 45 days (~36h) | `13` | `45` | `PUBLISHED` | Verified |
| 07 | **Complete Placement Preparation** | `complete-placement-preparation` | Core Placement | Beginner to Placement-Ready | 90 days (~100h) | `9` | `90` | `PUBLISHED` | Verified |
| 08 | **Technical & HR Interview Mastery** | `technical-hr-interview-mastery` | Career & Interviews | Beginner to Intermediate | 30 days (~25h) | `6` | `30` | `PUBLISHED` | Verified |
| 09 | **Full-Stack Web Development** | `full-stack-web-development` | Web Dev | Beginner to Intermediate | 90 days (~105h) | `20` | `90` | `PUBLISHED` | Verified |
| 10 | **Project Building & Developer Portfolio** | `project-building-developer-portfolio` | Projects | Intermediate | 45 days (~45h) | `9` | `45` | `PUBLISHED` | Verified |
| | **TOTAL** | | | | | **`118`** | **`675`** | **`10/10 PUBLISHED`** | **`0` validator errors** |

*(No fake ratings, fake review counts, invented student counts, or placement guarantees appear anywhere.)*

---

## 4. Lesson & Content Architecture

Every lesson stored in `PathLesson` follows a structured instructional schema:
1. `objective` — Clear learning objective.
2. `explanation` — Original beginner-friendly explanation (`>= 180` chars enforced by validator, typically 3–5 sentences).
3. `keyConcepts` — `3–4` concrete points.
4. `examples` — At least `1` worked example with runnable-style code (C++, SQL, Python, TS/React/Node, math, or dialogue walkthrough) plus explanation.
5. `practiceTask` — Concrete coding, SQL, dataset, or recall task.
6. `commonMistakes` — `>= 2` real pitfalls.
7. `quickRevision` — `>= 2` active-recall prompts.
8. `completionTask` — Concrete checkpoint justifying marking the lesson complete.
9. `sandboxNote` *(SQL series)* — Explicit boundary between read-only SQL.js WASM execution vs engine-specific PostgreSQL/MySQL DDL/DML/tuning features.
10. `refLessonId` + `resources` — Verified cross-links to existing Launchpad lessons, DSA Problems (`15/15`), SQL Sandbox (`16/16`), Sheets (`2/2`), Aptitude Bank topics, Solution Library (explicitly labeled as optional post-attempt reference), Roadmaps, Placement Prep, and Assessments.

**Curriculum source modules:** `scripts/learning-paths/series-01-dsa.ts` through `series-10-projects.ts`, validated by `scripts/validate-learning-paths.ts` (`0` errors, `0` duplicate titles, `0` duplicate explanations, `0` broken IDs, `0` external educational redirects).

---

## 5. Database Schema & Additive Migration

Added via `prisma/migrations/20261222_guided_learning_paths/migration.sql` (applied and recorded in `_prisma_migrations` without altering or dropping any existing table):
- `LearningPath` — Series metadata, category, duration, level, objectives, prerequisites, outcomes, completion criteria, targeting (`targetRoles`, `targetGoals`), `status`.
- `PathModule` — Ordered modules with `dayRange`, `summary`, `assessmentNote`.
- `PathLesson` — Structured day-by-day lessons linked to `PathModule` and optional existing `Lesson.id`.
- `PathEnrollment` — `@@unique([userId, pathId])` preventing duplicate enrollments, tracking `status`, `lastLessonId`, `lastAccessedAt`, `completedAt`.
- `PathLessonProgress` — Composite PK `@@id([userId, lessonId])`, indexed by `[userId, pathId]` so multi-course progress is strictly isolated.

**Progress formula:** Computed authoritatively on the server per path:  
`progressPct = Math.round((completedPublishedLessons / totalPublishedLessons) * 100)`

---

## 6. Backend APIs & Personalized Recommendation Engine

- `server/learningPathRecommendations.ts` — Pure recommendation scorer reading existing onboarding `Profile` fields (`dsaLevel`, `careerPath`, `onboardingGoals`, `dailyStudyTime`, `preferredLanguage`, `dailyGoal`). Produces role-specific paths for AI/ML Engineers, Data Analysts/Scientists, Full-Stack Developers, and SDE/Campus Placement defaults — advancing `Today's Study Focus` cleanly to the next incomplete lesson of the highest-priority enrolled path.
- `server/learningPathRoutes.ts` (mounted at `/api` in `server.ts`, wrapped via `wrapAsyncRouter`):
  - `GET /api/paths` — All published paths + personalized recommendations + per-user enrollment/progress summary.
  - `GET /api/paths/recommendations` (`requireAuth`) — Dashboard Start Here & Today's Study Focus payload.
  - `GET /api/paths/:slug` — Full overview, module outline, and per-lesson completion states (admins can preview drafts).
  - `GET /api/paths/:slug/lessons/:lessonId` — Full structured lesson payload + linked legacy reference metadata.
  - `POST /api/paths/:slug/enroll` (`requireAuth`) — Idempotent enrollment.
  - `POST /api/paths/:slug/lessons/:lessonId/progress` (`requireAuth`) — Explicit completion toggle, activity/streak update (only on false→true transition), server-recomputed progress percentage.
  - `POST /api/paths/:slug/sync-planner` (`requireAuth`) — Idempotently adds today's next incomplete lesson into `StudyPlanner.tasks` without creating competing progress systems.
  - `GET /api/admin/paths`, `POST /api/admin/paths`, `PATCH /api/admin/paths/:id/status`, `PATCH /api/admin/paths/lessons/:lessonId` (`requireAuth`, `requireAdmin`) — Admin management with audit logs and empty-course publish guard (`400`).

---

## 7. Frontend Architecture & UX

- **Navigation & Routing:** Added `paths` (`Guided Paths`) to `src/components/layout/navigation.ts`, `src/App.tsx`, and `src/context/AppContext.tsx` supporting deep links `/paths`, `/paths/:slug`, and `/paths/:slug/:lessonId` behind the strict authentication gate.
- **`src/components/paths/LearningPathsView.tsx`** — Home hub featuring *Continue Learning*, *Recommended for You*, *My Enrolled Courses*, *Completed Courses*, *Popular Learning Paths*, search, dynamic DB-backed category chip filters, and responsive cards (`min-w-0 overflow-hidden`).
- **`src/components/paths/PathOverview.tsx`** — Course overview, metrics, progress bar, enroll/continue CTA, *Add Next Lesson to Planner*, objectives/prerequisites/outcomes/criteria cards, and expandable module/day syllabus.
- **`src/components/paths/PathWorkspace.tsx`** — Focused two-column desktop reader + mobile curriculum drawer rendering objective, SQL environment note, explanation, key concepts, worked code examples, practice task with deep-linked Launchpad resources, common mistakes, quick revision, explicit `Mark Complete` checkpoint, and Prev/Next day navigation.
- **`src/components/dashboard/StartHereSection.tsx`** — Placed at the top of `DashboardView.tsx` showing *Start Here — Day 01* / *Today's Study Focus*, today's practice + revision tasks, progress bar, and the personalized 4-step plan.
- **`src/components/admin/AdminPathsTab.tsx`** — Added `Paths` tab inside `AdminView.tsx` to inspect enrollments, create draft courses, and change publication statuses (with backend guard blocking publishing empty courses).
- **Resource Handoff:** Updated `SqlSandboxView.tsx`, `AptitudeLibrary.tsx`, `SolutionLibrary.tsx`, `RoadmapsView.tsx`, `LearnView.tsx`, and `PlannerView.tsx` to accept seamless session handoffs (`launchpad_sql_problem`, `launchpad_apt_topic`, `launchpad_sol_topic`, `targetView: 'paths'`).

---

## 8. Expanded Isolated SQL Sandbox (`6` → `16` Exercises)

All `10` new exercises in `server/sqlSandbox.ts` execute strictly in ephemeral in-memory `sql.js` WASM (zero contact with production PostgreSQL):
`sql-distinct-order`, `sql-null-coalesce`, `sql-case-grade`, `sql-left-join-unplaced`, `sql-self-join-mentor`, `sql-multi-table-offers`, `sql-correlated-top-branch`, `sql-cte-chain`, `sql-window-lag-growth`, `sql-window-row-number`.

---

## 9. Verification & QA Results

### Automated Checks
- `npx tsx scripts/validate-learning-paths.ts`: **PASS (`10` paths, `118` modules, `675` lessons, `15/15` DSA problems, `16/16` SQL exercises, `0` errors)**
- `npx tsx scripts/learning-paths-tests.ts`: **PASS (`7/7`)** — catalog integrity, `401` unauth guards, AI/ML vs SDE recommendation differentiation, idempotent enrollment, progress math + duplicate submit + multi-course + cross-account isolation, idempotent planner sync, RBAC `403` + empty-draft publish `400`.
- `npx tsx scripts/verify-server-imports.ts`: **PASS (`17` server files)**
- `npx tsx scripts/phase6-sql-and-exec-tests.ts`: **PASS (`7/7`, all `16/16` SQL exercises `ACCEPTED` + hostile SQL blocked with `400`)**
- `npx tsx scripts/prompt4-rbac-and-security-tests.ts`: **PASS (`7/7`)**
- `npx tsx scripts/validate-question-content.ts`: **PASS (`APTITUDE_QA=1717, MCQ=67, Problems=15, SqlProblems=16, CourseQuizzes=6, PlacementQuizzes=4 — 0 ERROR(s), 0 WARN(s)`)**
- `npm run build:backend`, `npm run lint` (`tsc --noEmit`), `npm run build` (`2,324` modules, `42` chunks, `427ms`), `git diff --check`: **PASS**

### Real-Browser E2E & Multi-Viewport QA (`http://localhost:3000`)
- **`0` console errors**, **`0` HTTP `>= 400`** across both passes.
- Default Dark Mode (`html.dark === true`), strict Auth Gate (`/paths` → `/auth?next=%2Fpaths`), registration + onboarding, Dashboard Start Here, all 10 courses visible with no fake ratings, Course Overview, Enroll, Day 1 reading workspace, `Mark Complete` (`1/90`, `1%`), Dashboard auto-advancing to **Day 02**, `SQL in 90 Days` isolated at `0/90`, linked SQL Sandbox loading `16 of 16 exercises`, Planner sync (`SQL 90 · Day 1`, no duplicates), and Logout gate all **PASS**.
- **3 bugs caught in pass 1 and fixed + re-verified PASS in pass 2:**
  1. Dynamic category filter tabs derived from DB values (`DSA & Problem Solving`, `SQL & Databases`, `Core Placement` all return exact matching series; `All` restores `10`).
  2. `AppContext.tsx` URL sync now preserves `/paths/:slug` and `/paths/:slug/:lessonId` across full page refreshes.
  3. Mobile card CSS grid clipping fixed (`min-w-0 overflow-hidden`): at `390×844` all `11` cards measure `width=358px`, max right `374px <= 390px` (buttons `<= 353px`); at `360×800` all `11` cards measure `width=328px`, max right `344px <= 360px` (buttons `<= 323px`).
- Workspace `/paths/dsa-in-90-days/lp-s01-d01`: **`0px` overflow** across `1440×900`, `1280×800`, `768×1024`, `390×844`, and `360×800`.
- Temporary QA student account (`lp-qa-verify@example.com`) deleted cleanly from Supabase post-QA.

---

## 10. Honest Limitations & Remaining Content Gaps

1. **No server-side C++/Java/Python/JS code execution:** Budget remains ₹0, so coding lessons route to Programiz external handoff (`Copy Code & Open Compiler`) while SQL runs locally in `sql.js` WASM.
2. **Advanced SQL features outside WASM:** DDL (`CREATE TABLE`, `CREATE INDEX`), DML writes, transactions, `EXPLAIN ANALYZE`, stored procedures, and triggers are taught clearly with explicit `sandboxNote` callouts explaining they require a local PostgreSQL/MySQL instance.
3. **Additional tracks deferred:** Java Programming, Data Analytics, Generative AI, Cloud/DevOps, and Cybersecurity tracks can be authored later via the same `LearningPath` schema once reviewed.
4. **Admin inline lesson editing UI:** Backend `PATCH /api/admin/paths/lessons/:lessonId` exists; the `AdminPathsTab` UI covers listing, enrollment metrics, draft creation, and status publishing/archiving (a rich inline lesson-content editor modal can be added in a follow-up).
5. **Academic deep review:** All `675` lessons passed automated structural, uniqueness, link-integrity, and policy validation plus author verification; ongoing faculty review can spot-check or refine individual lessons directly in Supabase / Admin APIs.
6. **Note on `docs/learning-paths/`:** Local dev server (`npm run dev`, task `task-2777`) remains running on port 3000; nothing was committed, pushed, or deployed.
