# Launchpad Redesign Roadmap (Prompt 0 → Prompt 5)

Date: 2026-12-22

---

## 1. Phase Dependency Graph

```
Prompt 0 (THIS PHASE)
  Audit · Docs · Design Tokens · Motion · Shared UI Library · Unified AppShell
        │
        ├──▶ Prompt 1: Landing · Auth · Onboarding · Tour · Dashboard · Shell Polish
        │         │
        │         ├──▶ Prompt 2: PrepHub · Learning Library · DSA Sheets · Roadmaps · Planner
        │         │         │
        │         │         └──▶ Prompt 3: DSA Practice · Problem Studio · SQL Sandbox · Aptitude
        │         │
        │         └──▶ Prompt 4: Profile · Achievements · Academics · Assessments · Teacher · Admin · (Blogs/Help)
        │
        └──▶ Prompt 5: Final Polish · Micro-interactions · Performance · Responsive & A11y QA · Regression
```

### Cross-Cutting Technical Prerequisites (Track Alongside Prompts 1–2)
1. **Fix Supabase pooler exhaustion (`EMAXCONNSESSION`, `pool_size: 15`)** before Prompt 2 browser QA:
   - Wrap Express 4 async route handlers with error forwarding so DB failures return `503` instead of crashing Node.
   - Reduce parallel `Promise.all` burst in `server/prismaRepo.ts:dbGetGuides` and avoid firing all 5 library tab API calls on initial `LearnView` mount.
   - Evaluate Supabase Transaction Pooler (`:6543?pgbouncer=true&connection_limit=5`) vs Session Pooler for Render production.
2. **Ignore `/data/` in `vite.config.ts`** so cloned HTML files in `data/sources/friends/` never trigger Vite dev page reloads.
3. **Decide fate of missing backend endpoints** before Prompt 2 & Prompt 4:
   - `/api/sheets/custom*` (called by `SheetsView.tsx`)
   - `/api/admin/{problems,sheets,topics,roadmaps}` (called by `AdminView.tsx`)
4. **Split `useApp` or memoize `AppContext` value** in Prompt 1/5 to reduce unnecessary global re-renders and fix Fast Refresh warnings.

---

## 2. Phase Scope & Deliverables

### Prompt 0 — Foundation (Current Phase)
- Complete repo audit and write all 5 redesign docs under `docs/redesign/`.
- Implement `--lp-*` near-black dark tokens + accessible warm monochrome light tokens + typography scale + motion tokens + `:focus-visible` + `prefers-reduced-motion` in `src/index.css` & `index.html`.
- Default theme to `'dark'` in `AppContext.tsx` (preserving user toggle persistence in `localStorage`).
- Create `src/lib/cn.ts` and full reusable shared UI component library in `src/components/ui/`.
- Refactor `src/components/layout/` into modular shell (`AppShell`, `PrimarySidebar`, `SidebarSection`, `SidebarNavigationItem`, `TopNavigationBar`, `UserAccountMenu`) with strict role gating (`admin` → `admin` only, `teacher` → `teacher | admin`), collapsible groups, collapsible desktop rail, accessible mobile drawer, duplicate-free Lucide icons, and preserved `data-tour` attributes.
- Restyle global chrome (`ToastContainer`, `GlobalSearchModal`, `SimpleMarkdown`, `App.tsx` loading/error fallback) onto `--lp-*` tokens.
- **Out of scope**: Redesigning Landing, Auth, Onboarding, Dashboard, Learn, Sheets, Problem Studio, SQL, Placement, Academics, Assessments, Teacher, Admin, or Profile views.

### Prompt 1 — Entry & Core Workspace
- **Pages**: `LandingPage`, `AuthView`, `OnboardingView`, `ProductTour`, `DashboardView`.
- **Dependencies**: Prompt 0 tokens, `Button`, `Input`, `ProgressBar`, `Badge`, `SectionHeader`, `PageHeader`, `Skeleton`, `ErrorState`, `AppShell`.
- **Key tasks**:
  - Remove remaining purple/blue tokens from entry & dashboard flows (89 hits across those 5 files).
  - Fix `protectedViews` in `AppContext.tsx` to cover `teacher`, `academics`, `assessments` cleanly.
  - Anchor `ProductTour` dynamically for both expanded (`240px`) and collapsed (`68px`) sidebars.
  - Restyle Recharts dashboard visualizations to `#D6AD70` + neutral graphite palette.
  - Preserve email/password auth, Google OAuth, onboarding atomic save, and session persistence.

### Prompt 2 — Structured Learning & Planning
- **Pages**: `LearnView` (modularized into 6 files), `SheetsView`, `RoadmapsView`, plus new **PrepHub** & **Personal Planner** compositions if authorized.
- **Dependencies**: Prompt 0 `Tabs`, `Accordion`, `DataTable`, `FilterBar`, `SearchInput`, `CodeBlock`, `CopyButton`, `ProgressBar`, `Modal`, `CollapsibleSection`, `SplitPane`; prerequisite fix for `EMAXCONNSESSION` pooler burst.
- **Key tasks**:
  - Remove remaining purple/blue tokens from Learn/Sheets/Roadmaps/Placement (65 hits).
  - Resolve `/api/sheets/custom*` (implement real Prisma CRUD or cleanly remove broken triggers).
  - Decompose `LearnView.tsx` (1,354L) and lazy-fetch tab endpoints on activation only.
  - Keep all 2,478 Solution Library entries, 2,928 language variants, 254 guides, 67 MCQs, and 1,742 aptitude questions intact.

### Prompt 3 — Active Practice & Sandboxes
- **Pages**: `PracticeView`, `ProblemDetailView`, `SqlSandboxView`, Aptitude drill experience (extracted or deep-linked from `LearnView`).
- **Dependencies**: Prompt 0 `SplitPane`, `DataTable`, `CodeBlock`, `CopyButton`, `Tabs`, `Badge`, `StatusIndicator`, `FilterBar`, `Tooltip`.
- **Key tasks**:
  - Remove remaining purple/blue tokens from Practice/Problem/SQL (32 hits).
  - Elevate editor ergonomics, `JetBrains Mono` typography, `Cmd/Ctrl+Enter` SQL shortcut, clear ₹0 Programiz handoff bar.
  - Preserve local draft persistence, bookmarks, notes, `sql.js` sandbox, and hidden test-case metadata.

### Prompt 4 — Identity, Academics & Administration
- **Pages**: `ProfileView`, `AcademicsView`, `AssessmentsView`, `TeacherPortalView`, `TeacherAssessmentsPanel`, `AdminView` (+ optional scoped `Achievements`, `Bookmarks`, `Notes`, `Help & Support`, `Blogs` once content/models are agreed).
- **Dependencies**: Prompt 0 `Tabs`, `DataTable`, `Modal`, `ConfirmationDialog`, `Input`, `Select`, `Badge`, `StatusIndicator`, `ProgressBar`, `EmptyState`, `ErrorState`.
- **Key tasks**:
  - Remove remaining purple/blue tokens from Profile/Academics/Assessments/Teacher/Admin (62 hits).
  - Add `ConfirmationDialog` to exam submit, test publish/close, admin role changes, and deletes.
  - Resolve missing `/api/admin/{problems,sheets,topics,roadmaps}` endpoints.
  - Turn `ProfileView` (701L) into clean tabbed settings with real earned achievements & bookmarks.

### Prompt 5 — Global Polish, Performance & QA
- Subtle `motion` choreography (selective landing/modal/tab reveals; zero layout shift; `prefers-reduced-motion` verified).
- Bundle audit & lazy-chunk tuning (keep initial JS small, no Three.js unless justified).
- Full responsive QA (`390px`, `768px`, `1280px`, `1440px`), keyboard navigation, screen-reader/ARIA audit, WCAG AA contrast verification.
- End-to-end real-browser regression across auth, OAuth, onboarding, Learning Library (all 5 tabs), DSA Sheets single-click expand/collapse, Problem Studio Programiz handoff, SQL sandbox, CBT assessments, Teacher Portal, and Admin.
- Zero remaining purple/blue brand token grep gate across `src/`.

---

## 3. Verification Gates (Every Prompt)

```bash
npm run build:backend
npm run lint
npm run build
git diff --check
```
Plus real-browser checks matching the scope of each prompt, keeping the working tree uncommitted until explicitly approved.
