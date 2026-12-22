<div align="center">
  <img src="public/favicon.svg" width="64" height="64" alt="Launchpad geometric monogram" />

  <h1>Launchpad</h1>

  <p><strong>Your Campus-to-Career Learning Platform</strong></p>

  <p>
    An independent learning and placement-preparation platform that brings structured learning,<br />
    DSA practice, aptitude preparation, SQL exercises, and academic workflows into one workspace.
  </p>

  <p>
    <a href="https://launchpadog.vercel.app"><strong>Live Application</strong></a>
    &nbsp;·&nbsp;
    <a href="#system-architecture">Architecture</a>
    &nbsp;·&nbsp;
    <a href="#getting-started">Getting Started</a>
    &nbsp;·&nbsp;
    <a href="#repository-structure">Structure</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/madhavansingh/launchpad">GitHub</a>
  </p>

  <p>
    <code>React 19</code>
    <code>TypeScript</code>
    <code>Vite 8</code>
    <code>Tailwind CSS v4</code>
    <code>Express 4</code>
    <code>Prisma 6</code>
    <code>PostgreSQL</code>
    <code>sql.js WASM</code>
  </p>
</div>

---

## Overview

Preparing for campus placements typically splits students across disconnected tabs: static sheets in one place, theory notes in another, aptitude PDFs elsewhere, SQL drills without a safe sandbox, and faculty updates buried in chat threads.

**Launchpad** consolidates the learning loop for students, faculty, and platform administrators inside one independent full-stack application — backed by a **58-model PostgreSQL schema**, role-based portals (`STUDENT`, `TEACHER`, `ADMIN`), an **isolated WebAssembly SQL sandbox**, and a warm-bronze near-black design system (`#090909` / `#141414` / `#191919` / `#292929` / `#F5F5F2` / `#D6AD70`) with a warm monochrome light theme toggle.

---

## Product Capabilities

> **Status labels:** **Verified** = verified end-to-end locally against live Supabase PostgreSQL · **External handoff** = intentionally routes out without automated verification · **Not provisioned** = infrastructure not currently deployed.

### 1. Learn
- **Learning Library (`src/components/learn/`)** — Modular 5-tab library separating course discovery from lesson reading (`12` courses, `254` guides & notes, `67` practice MCQs, `1,717` published aptitude questions / `25` in review, `2,478` Solution Library entries backed by Supabase PostgreSQL). *(Verified)*
- **Solution Library** — Searchable, paginated reference solutions grouped by topic, language, repository source, and multi-language availability. *(Verified)*
- **Core CS & Blogs** — XSS-safe Markdown article reader/composer with category filtering, Table of Contents, drafts, and admin moderation (`IN_REVIEW` enforcement for non-admins). *(Verified)*

### 2. Practice
- **Practice Arena & Problem Studio** — Filterable problem catalog (`15` coding problems), resizable split-pane coding workspace (mobile `Problem | Code | Notes` tabs), zero-dependency code editor, per-language draft persistence, editorial reveal, bookmarks, and private notes. *(Verified)*
- **C++ / Java / Python Execution** — **External handoff** via Programiz (`Copy Code & Open Compiler` / `Open External Compiler`). Launchpad does **not** currently run a live Judge0 server and does not claim automated verdicts for external runs.
- **SQL Sandbox (`sql.js` WebAssembly)** — `6` interactive SQL exercises running inside ephemeral in-memory WASM SQLite instances completely disconnected from PostgreSQL, with schema previews, hints, strict read-only validation, and automated output grading. *(Verified)*
- **Aptitude Bank** — Category-filtered quantitative, logical, verbal, and data-interpretation bank (`1,717` published questions; `25` defective upstream items quarantined in `IN_REVIEW`) with structured Data Sufficiency statement cards, table/passage context blocks, `Study Mode`, and `Drill Self-Check`. *(Verified)*

### 3. Prepare
- **PrepHub** — Unified preparation launchpad connecting pinned subjects, active lessons, practice targets, and quick jumps. *(Verified)*
- **DSA Sheets** — Curated and custom sheets with single-click expandable topic accordions, solved tracking, and bookmarks. *(Verified)*
- **Roadmaps** — Structured multi-module preparation paths with persistent module completion tracking. *(Verified)*
- **Placement Prep** — Role preparation tracks and core CS / interview guide collections. *(Verified)*

### 4. Organize
- **Student Dashboard & Onboarding** — 4-field signup (or Google OAuth), guided onboarding wizard, interactive product tour, streak/activity metrics (`Asia/Kolkata` calendar dates), progress charts (Recharts lazy-loaded), and light/dark theme toggle. *(Verified locally; live production re-test pending deploy)*
- **Personal Study Planner** — Database-backed weekly study plan and goal persistence (`StudyPlanner` model). *(Verified)*
- **Profile & Achievements** — 5-tab account center with safe avatar validation, saved bookmarks/notes, password changes, and `15` deterministic server-evaluated achievement milestones (duplicate-safe). *(Verified)*

### 5. Academic Workspace
- **Student Academics** — Enrolled batches, department/faculty info, grouped assignments, honest attendance percentages (`—` when no records exist), batch-scoped announcements, and validated classroom links. *(Verified)*
- **CBT Online Assessments** — Preparation & instructions gate, server-authoritative countdown timing, PostgreSQL autosave, mark-for-review, double-submit guard, tab-hidden event logging, and published-only results. *(Verified)*
- **Teacher Portal & Assessment Builder** — Batch-scoped roster, assignment grading (capped to `maxMarks`), bulk/per-student attendance, pinned announcements, classroom scheduling, and a 5-step exam creation wizard. *(Multi-role verified)*

### 6. Platform Administration
- **Admin Console** — 9-tab oversight console (`Overview`, `Content`, `Problems`, `Sheets`, `Academics`, `Exams`, `Blogs`, `Users`, `Audit`) with provenance-aware content review queue, role/status updates (protecting self and last active admin; revoking sessions on deactivation), department/batch/enrollment management, blog moderation, and paginated audit logs. Curated roadmaps are shown read-only because they are currently code-authored in `src/data/seedCatalog.ts`. *(Multi-role verified)*

---

## Product Screenshots

All screenshots below are captured from real Launchpad sessions running against Supabase PostgreSQL.

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/landing-dark.png" alt="Launchpad public landing page in dark mode with warm bronze accents" />
      <p align="center"><sub><strong>Public Landing Page</strong> (1440×900, Dark)</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/dashboard-dark.png" alt="Launchpad student dashboard showing real progress counts, streaks, and activity chart" />
      <p align="center"><sub><strong>Student Dashboard</strong> (1440×900, Dark)</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/solution-library.png" alt="Launchpad Learning Library Solution Library tab displaying 2,478 reference entries" />
      <p align="center"><sub><strong>Learning Library — Solution Library</strong> (1280×800)</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/problem-studio.png" alt="Launchpad Problem Studio split-pane workspace restoring Balanced Brackets Validator" />
      <p align="center"><sub><strong>DSA Problem Studio</strong> (1280×800, Deep-Link Restored)</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/sql-sandbox.png" alt="Launchpad SQL Sandbox running in isolated WebAssembly with accepted query grade" />
      <p align="center"><sub><strong>SQL Sandbox (sql.js WASM)</strong> (1280×800)</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/admin-console.png" alt="Launchpad Admin Console overview with nine tabs and real database metrics" />
      <p align="center"><sub><strong>Admin Console</strong> (1280×800, 9 Tabs)</sub></p>
    </td>
  </tr>
</table>

---

## Technology Stack

| Layer | Responsibility | Technology |
| :--- | :--- | :--- |
| **Frontend UI** | SPA views, routing state, accessible primitives | React 19, TypeScript, Vite 8 |
| **Styling & Icons** | Dark/light design tokens, utility styling, UI icons | Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge`, Lucide React |
| **Data Visualization** | Dashboard activity/progress charts (lazy-loaded) | Recharts 3 *(isolated in `DashboardView` chunk)* |
| **Backend API** | REST endpoints, static serving in dev, CORS, rate limiting | Node.js, Express 4, `tsx`, Zod 4 |
| **ORM & Database** | Schema, migrations, relational queries | Prisma 6.19, Supabase PostgreSQL |
| **Authentication** | Sessions, `scrypt` password hashing, Google OAuth 2.0 | Custom Express auth (`HttpOnly; Secure; SameSite=Lax`), `google-auth-library` |
| **SQL Execution** | Ephemeral isolated SQL exercise execution & grading | `sql.js` (WebAssembly SQLite, zero DB access) |
| **Hosting** | Production SPA + same-origin proxy / API backend | Vercel (`vercel.json`) + Render (`render.yaml`) |

> Note: `package.json` still lists a few legacy template packages (`@google/genai`, `motion`) that have **zero imports** in `src/`. They were intentionally left untouched during the documentation/polish pass to avoid unrequested dependency churn.

---

## System Architecture

```mermaid
flowchart TD
    User["Student / Teacher / Admin"]
    Vercel["Vercel SPA (React 19 + Vite)"]
    Proxy["Same-Origin /api/* Rewrite (vercel.json)"]
    Render["Express 4 API on Render (server.ts)"]
    Auth["Session Auth + RBAC + CSRF Guard"]
    Prisma["Prisma ORM (58 Models)"]
    DB[("Supabase PostgreSQL")]
    WASM["Isolated sql.js WASM Sandbox"]
    Programiz["Programiz External Compiler (Manual Copy/Open)"]
    Judge0["Optional Judge0 CE VM (Not Provisioned)"]

    User --> Vercel
    Vercel --> Proxy
    Proxy --> Render
    Render --> Auth
    Auth --> Prisma
    Prisma --> DB
    Render --> WASM
    Render -. "Unconfigured (HTTP 503)" .-> Judge0
    Vercel -. "External Handoff (No Auto-Grading)" .-> Programiz
```

### Runtime Boundaries
- **Same-origin cookies:** In production, browsers only talk to `https://launchpadog.vercel.app`. `vercel.json` proxies `/api/:path*` to `https://launchpad-m8xz.onrender.com/api/:path*`, keeping `launchpad_session` and `launchpad_oauth_tx` as **first-party `HttpOnly; Secure; SameSite=Lax` cookies** (avoiding third-party cookie blocking in Safari and Chromium).
- **Public landing vs. authenticated workspace:** `/` and `/auth` are public. Every platform workspace route (`/dashboard`, `/prephub`, `/learn`, `/sheets`, `/roadmaps`, `/planner`, `/practice`, `/problems/:slug`, `/sql`, `/placement`, `/blogs`, `/academics`, `/assessments`, `/profile`, `/achievements`, `/teacher`, `/admin`) requires authentication. Signed-out clicks on landing-page preview cards or direct protected URLs redirect to `/auth?next=<safe-internal-path>` (external redirects are rejected) and return to that valid page after login/signup, respecting role permissions (`STUDENT`, `TEACHER`, `ADMIN`).
- **Default Dark Mode with saved preference:** First-time visitors and new accounts open in **Dark Mode** (`#090909` canvas, `#101010` sidebar, `#141414` / `#191919` / `#202020` surfaces, `#292929` borders, `#F5F5F2` text, `#D6AD70` warm bronze accent) with critical inline `<head>` styles preventing white startup flashes. Explicit Light Mode selections persist in `localStorage` (`launchpad_theme`).
- **Session persistence:** Raw session tokens are HMAC-SHA256 hashed (`SESSION_SECRET`) before storage in Supabase PostgreSQL (`Session` table). A short-lived bearer token lives strictly in JS memory for the active tab (never written to `localStorage` or `sessionStorage`).
- **Execution isolation:** Student SQL runs inside fresh in-memory `sql.js` databases per request. Untrusted C++/Java/Python code never runs inside the Express process.

For the full technical breakdown, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Repository Structure

```text
launchpad/
├── public/                        # Static browser brand assets (favicon.svg, favicon.ico, apple-touch-icon.png, og-image.png)
├── src/
│   ├── main.tsx                   # React root mount
│   ├── App.tsx                    # View router + lazy-loaded route boundaries
│   ├── index.css                  # Tailwind v4 + --lp-* dark/light theme tokens
│   ├── assets/images/             # Bundled preset profile avatars
│   ├── context/AppContext.tsx     # Auth/session restoration, URL deep-linking, popstate, catalog state
│   ├── lib/                       # api.ts (same-origin fetch client) & cn.ts class helper
│   ├── data/                      # seedCatalog.ts, curriculumLibrary.ts, placementData.ts, onboardingOptions.ts
│   ├── types/launchpad.ts         # Shared frontend/backend TypeScript domain types
│   └── components/
│       ├── ui/                    # Shared design-system primitives (Button, FormControls, Modal, Tabs, CodeEditor, etc.)
│       ├── layout/                # AppShell, PrimarySidebar, TopNavigationBar, UserAccountMenu, navigation.ts
│       ├── landing/               # Public LandingPage
│       ├── auth/                  # Sign In / Create Account + Google OAuth entry
│       ├── onboarding/            # First-time onboarding wizard & guided product tour
│       ├── dashboard/             # Student dashboard (isolates Recharts)
│       ├── prephub/               # PrepHub workspace
│       ├── learn/                 # Modular 5-tab Learning Library (Courses, Guides, MCQs, Aptitude, Solutions)
│       ├── sheets/                # Curated & custom DSA sheets (1-click accordions)
│       ├── roadmaps/              # Structured learning roadmaps
│       ├── planner/               # Personal weekly study planner
│       ├── practice/              # Filterable coding practice catalog
│       ├── problem/               # Resizable Problem Studio + Programiz handoff
│       ├── sql/                   # Isolated sql.js SQL Sandbox UI
│       ├── placement/             # Role preparation tracks & interview guides
│       ├── achievements/          # Server-evaluated milestone gallery
│       ├── blogs/                 # Markdown blog reader, composer & drafts
│       ├── profile/               # 5-tab Profile & Settings center
│       ├── student/               # Student Academics portal
│       ├── assessments/           # Student CBT assessment client
│       ├── teacher/               # Teacher Portal & 5-step Assessment Builder
│       └── admin/                 # 9-tab Admin Console & Academics management
├── server.ts                      # Express entrypoint, CORS, router mounting, Vite dev middleware / static fallback
├── server/
│   ├── auth.ts                    # scrypt hashing, HMAC sessions, cookies, CSRF guard, rate limiters, RBAC middleware
│   ├── googleAuthRoutes.ts        # Google OAuth 2.0 state/nonce/ID-token flow
│   ├── routes.ts                  # Core auth, profile, catalog, progress, sheets, planner, library, analytics APIs
│   ├── adminRoutes.ts             # Admin-only CRUD, content review queue, user status, audit logs
│   ├── academicRoutes.ts          # Departments, batches, enrollments, assignments, attendance, announcements, classroom
│   ├── assessmentRoutes.ts        # Question banks, exam lifecycle, timing, autosave, grading, results
│   ├── blogRoutes.ts              # Public blog reader, author drafts, IN_REVIEW moderation
│   ├── achievementService.ts      # Deterministic Asia/Kolkata milestone evaluator
│   ├── executionRoutes.ts         # /api/execution/* & /api/sql/* endpoints
│   ├── executionService.ts        # Judge0 adapter (fails closed when unconfigured) & output matcher
│   ├── sqlSandbox.ts              # Ephemeral sql.js WASM sandbox & strict read-only validator
│   ├── prismaRepo.ts              # Prisma repository helpers & short-TTL caches
│   ├── db.ts                      # Prisma client singleton & pooler guard
│   ├── asyncHandler.ts            # Express async error forwarding
│   └── store.ts                   # Legacy JSON store module (retained for historical migration scripts)
├── prisma/
│   ├── schema.prisma              # 58-model PostgreSQL schema
│   └── migrations/                # 6 committed additive migrations (0_init through 20261222_blog_posts)
├── infra/judge0/                  # Optional dedicated Linux VM blueprint for Judge0 CE (not deployed)
├── scripts/                       # Verification suites, import checks, and historical dataset/migration scripts
├── docs/
│   ├── ARCHITECTURE.md            # Technical architecture reference
│   ├── DEVELOPMENT.md             # Contributor conventions & troubleshooting
│   ├── CONTENT_ATTRIBUTION.md     # Content provenance, open licenses, and direct-permission notes
│   ├── screenshots/               # Verified README product screenshots
│   └── redesign/                  # Prompt 0–5 design system, audit, roadmap, and completion reports
├── .env.example                   # Safe environment variable template
├── DEPLOYMENT.md                  # Vercel + Render + Supabase operational guide
├── render.yaml                    # Render Web Service blueprint
├── vercel.json                    # Vercel build config + same-origin /api/* proxy rewrite
├── vite.config.ts                 # Vite 8 build & dev-server config
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Scripts and dependencies
├── package-lock.json              # npm lockfile (primary)
└── bun.lock                       # bun lockfile (present in repo)
```

**Where new code belongs:**
- Reusable UI controls → `src/components/ui/`
- Route-level feature screens → `src/components/<feature>/` (lazy-loaded in `src/App.tsx`)
- Backend HTTP routes → `server/<domain>Routes.ts` (mounted in `server.ts`, wrapped with `asyncHandler`)
- Database changes → additive SQL migrations under `prisma/migrations/`
- Verification scripts → `scripts/`
- Long-form technical docs → `docs/`

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for contributor conventions.

---

## Getting Started

### Prerequisites
- **Node.js** 20+ (LTS recommended)
- **npm** (or Bun, as `bun.lock` is also present — examples below use `npm` to match Render/Vercel configs)
- Access to a **PostgreSQL** database (Supabase Session Pooler recommended for IPv4 networks)

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/madhavansingh/launchpad.git
cd launchpad

# 2. Install dependencies (postinstall runs `prisma generate`)
npm install --legacy-peer-deps

# 3. Copy the environment template and fill in your local values
cp .env.example .env

# 4. Generate Prisma Client explicitly (also runs via `postinstall`)
npm run build:backend

# 5. Start the combined Express + Vite development server (default port 3000)
npm run dev
```

Open `http://localhost:3000` in your browser. In development (`NODE_ENV !== 'production'`), `server.ts` mounts Vite in middleware mode, so **both the frontend and `/api/*` run on the same port** (`3000`).

### Production Build Commands

```bash
npm run build:backend   # prisma generate
npm run lint            # tsc --noEmit
npm run build           # vite build -> dist/
npm start               # tsx server.ts (serves API, and dist/ if present)
```

> **Important:** Never run `prisma migrate reset` or destructive SQL commands against a shared or production database.

---

## Environment Variables

Do **not** commit `.env` files or real credentials. See [.env.example](.env.example) for the safe template.

| Variable | Required | Used by | Description |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | Yes (prod) | Backend | Set to `production` on Render (`development` locally). |
| `PORT` | Optional | Backend | HTTP listen port (defaults to `3000`; injected by Render). |
| `DATABASE_URL` | Yes | Backend / Prisma | Supabase PostgreSQL connection URL (Session Pooler recommended). |
| `DIRECT_URL` | Yes | Prisma CLI | Direct PostgreSQL URL used by Prisma migrations (use Session Pooler on IPv4-only networks). |
| `SESSION_SECRET` | Yes (prod) | Backend | HMAC-SHA256 secret for hashing session tokens (min 16 chars; recommend `openssl rand -hex 32`). |
| `APP_URL` | Yes (OAuth/prod) | Backend | Base frontend URL for OAuth redirects (e.g. `https://launchpadog.vercel.app`, no trailing slash). |
| `CORS_ORIGIN` | Yes (prod) | Backend | Comma-separated allowed frontend origins (no trailing slash). |
| `ADMIN_PASSCODE` | Optional | Backend | Server passcode required by `/api/auth/claim-admin` when claiming the initial Admin role. |
| `GOOGLE_CLIENT_ID` | Conditional | Backend | Google OAuth 2.0 Client ID (required only to enable Google Sign-In). |
| `GOOGLE_CLIENT_SECRET` | Conditional | Backend | Google OAuth 2.0 Client Secret (**backend-only**, never `VITE_`-prefixed). |
| `GOOGLE_REDIRECT_URI` | Conditional | Backend | Callback URI (`https://launchpadog.vercel.app/api/auth/google/callback` in prod; `http://localhost:3000/api/auth/google/callback` locally). |
| `JUDGE0_API_URL` | Optional | Backend | Dedicated isolated Judge0 CE endpoint. Leave unset to fail closed (`HTTP 503`). |
| `JUDGE0_API_KEY` | Optional | Backend | Auth token for a provisioned Judge0 CE instance. |
| `VITE_API_URL` | Leave unset | Frontend | **Not required in dev or Vercel prod.** Production uses the same-origin `/api/*` rewrite in `vercel.json`. |

**Placement rules:**
- **Vercel:** leave `VITE_API_URL` unset; **never** add backend secrets to Vercel.
- **Render:** configure backend-only variables (`DATABASE_URL`, `DIRECT_URL`, `SESSION_SECRET`, `APP_URL`, `CORS_ORIGIN`, optional OAuth/Admin/Judge0 vars).

---

## Database & Migrations

Launchpad uses **Prisma 6** with **Supabase PostgreSQL** (`58` models across auth, profiles, content library, Solution Library, progress, sheets, roadmaps, planner, blogs, achievements, academics, assessments, coding submissions, and audit logs).

Six committed additive migrations live in `prisma/migrations/`:

1. `0_init`
2. `20261221_onboarding_profile`
3. `20261222_solution_library`
4. `20261222_pinned_subjects`
5. `20261222_planner_and_roadmap`
6. `20261222_blog_posts`

**Safe migration workflow:**
```bash
# Check migration status (on IPv4 networks, override DIRECT_URL with your Session Pooler URL)
npx prisma migrate status

# Apply committed additive migrations safely
npx prisma migrate deploy
```

Verified status against Supabase PostgreSQL (via IPv4 Session Pooler): **`6 migrations found in prisma/migrations` → `Database schema is up to date!`**

---

## Execution Model & Known Limitations

### SQL Sandbox (`sql.js` WebAssembly)
- Executes in ephemeral, in-memory SQLite WASM instances inside Node — **never connects to PostgreSQL**.
- Strict validation (`server/sqlSandbox.ts`):
  - Single statement only (rejects internal `;`).
  - Allowlist: queries must begin with `SELECT` or `WITH`.
  - Keyword denylist: blocks `ATTACH`, `DETACH`, `PRAGMA`, `VACUUM`, `LOAD_EXTENSION`, `CREATE`, `DROP`, `ALTER`, `INSERT`, `UPDATE`, `DELETE`, `REPLACE`, `TRUNCATE`, `REINDEX`, `ANALYZE`.
  - Limits: `4,000` max query length, `100` max output rows, `64 KB` max serialized row payload.
- Public `/api/sql/problems` strips `seedSql` and `referenceQuery`, exposing only schemas, `sampleTables`, `starterQuery`, and hints.

### DSA Code Compiler (External Handoff)
- Launchpad runs on a **`₹0` infrastructure budget**; no production Judge0 CE VM is currently deployed.
- `/api/execution/languages` reports `sandboxConfigured: false` when `JUDGE0_API_URL` is unset, and `/api/execution/run` + `/api/execution/submit` fail closed (`HTTP 503`).
- In Problem Studio, students can use **Copy Code & Open Compiler** or **Open External Compiler** for C++, Java, Python, and JavaScript via Programiz. External execution is **not** automatically imported or graded by Launchpad.
- A dedicated VM blueprint exists in `infra/judge0/` if self-hosted Judge0 is provisioned later.

### Other Honest Limitations
- Legacy endpoint `POST /api/execute` in `server/routes.ts` is unused by `src/` (`0` callers) and retained only pending explicit removal review; it still holds a fallback URL to `https://ce.judge0.com` when `JUDGE0_API_URL` is unset.
- Render Free Tier services sleep when idle; cold requests incur startup latency.
- Roadmaps are currently code-authored in `src/data/seedCatalog.ts` and shown read-only in Admin Console.
- The current Prompt 0–5 redesign working tree has not yet been deployed to Vercel or Render.

---

## Testing & Quality Checks

Available `package.json` scripts and verification suites:

```bash
npm run build:backend                            # Prisma Client generation
npm run lint                                     # TypeScript check (tsc --noEmit)
npm run build                                    # Production Vite bundle -> dist/
git diff --check                                 # Whitespace / conflict marker check
npx tsx scripts/verify-server-imports.ts         # Ensures server relative imports exist and are tracked
npx tsx scripts/phase6-sql-and-exec-tests.ts     # 7 SQL sandbox & execution contract tests
npx tsx scripts/prompt4-rbac-and-security-tests.ts # 7 live multi-role RBAC & security tests (auto-cleans temp users)
```

These suites test targeted critical invariants (server imports, SQL sandbox isolation/grading, RBAC boundaries, blog moderation, avatar sanitization, deterministic achievements). They do **not** claim 100% automated test coverage across every UI flow.

---

## Security Highlights

- **Passwords & sessions:** Per-user salted `scrypt` password hashes compared with `crypto.timingSafeEqual`; HMAC-SHA256 hashed session tokens stored in PostgreSQL; `HttpOnly; Secure; SameSite=Lax` cookies in production.
- **CSRF & rate limiting:** Mutation CSRF header/origin validation plus sliding-window in-memory rate limiters on auth and execution endpoints.
- **RBAC & ownership:** Strict `requireAuth` / `requireAdmin` / teacher-batch ownership checks on every sensitive route; admin deactivation revokes active sessions and blocks self/last-admin lockouts.
- **XSS & URL safety:** React JSX Markdown renderer (`SimpleMarkdown`) with zero `dangerouslySetInnerHTML`; avatar and classroom meeting URLs validated to safe `http(s)` protocols.
- **Secrets hygiene:** `.env*` (except `.env.example`), `/data/`, `node_modules/`, and `dist/` are gitignored; `dist/` scans clean of backend environment keys.
- **Privacy-conscious exams:** Assessment timing is server-authoritative; hidden SQL reference answers are never shipped to clients.

---

## Deployment

Launchpad deploys across three services (see [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step details):

```text
Vercel   → React + Vite SPA (`dist/`) + same-origin `/api/:path*` proxy (`vercel.json`)
Render   → Express + Prisma API (`render.yaml`, health check `/api/health`)
Supabase → Managed PostgreSQL (`prisma/migrations/`)
```

- **Vercel:** Build `npm run build`, output `dist`, leave `VITE_API_URL` unset.
- **Render:** Build `npm install --legacy-peer-deps && npm run build:backend`, start `npm start`, health check `/api/health`.
- **Google OAuth callback (production):** `https://launchpadog.vercel.app/api/auth/google/callback` registered in both Render (`GOOGLE_REDIRECT_URI`) and Google Cloud Console.
- **Post-deploy smoke check:** Verify `/api/health`, landing counts, email/password sign-in, hard-reload persistence on `/problems/:slug`, Google OAuth callback, SQL Sandbox grading, and role boundaries across Student / Teacher / Admin accounts.

---

## Contributing

1. Fork the repository and clone your fork.
2. Create a focused feature branch (e.g. `feat/planner-export` or `fix/sheet-filter`).
3. Follow the existing layout in `src/components/ui/` and `server/` (see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)).
4. Before opening a PR, run `npm run build:backend`, `npm run lint`, `npm run build`, `git diff --check`, and relevant `scripts/*` checks.
5. **Never commit** `.env` files, credentials, database dumps, local backups, or raw third-party datasets under `/data/`.

---

## Licensing & Content Attribution

- **Repository license:** **Not yet specified** (no `LICENSE` file is currently present in this repository). All rights remain reserved until an explicit license is chosen by the project owner.
- **Open-licensed content & direct permissions:** Launchpad separates original Launchpad content, MIT-licensed open datasets, and original contributions shared with direct owner permission from six repository maintainers (third-party PDFs/books inside those repos are **not** covered by that permission). Full provenance is documented in [docs/CONTENT_ATTRIBUTION.md](docs/CONTENT_ATTRIBUTION.md).

---

## Roadmap

Realistic next steps beyond the current working tree:
- Deploy the Prompt 0–5 redesign to Vercel and Render and verify live Google OAuth + production Lighthouse metrics.
- Remove or gate the unused legacy `POST /api/execute` handler in `server/routes.ts`.
- Move curated roadmaps from `src/data/seedCatalog.ts` into editable database tables for Admin CRUD.
- Add automated CI workflow (lint, build, import checks, and SQL tests) on pull requests.
- Optionally provision a dedicated self-hosted Judge0 CE VM (`infra/judge0/`) when budget allows.
- Choose and add an explicit repository `LICENSE` file.

---

## Project Links

- **Live Application:** [https://launchpadog.vercel.app](https://launchpadog.vercel.app)
- **Backend API Root:** [https://launchpad-m8xz.onrender.com](https://launchpad-m8xz.onrender.com) *(health: `/api/health`)*
- **GitHub Repository:** [https://github.com/madhavansingh/launchpad](https://github.com/madhavansingh/launchpad)
- **Technical Architecture:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **Developer Guide:** [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- **Deployment Guide:** [DEPLOYMENT.md](DEPLOYMENT.md)
- **Content Attribution:** [docs/CONTENT_ATTRIBUTION.md](docs/CONTENT_ATTRIBUTION.md)
- **Redesign Reports:** [docs/redesign/PROMPT_5_COMPLETION.md](docs/redesign/PROMPT_5_COMPLETION.md)
