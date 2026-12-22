# Launchpad Information Architecture

Date: 2026-12-22

---

## 1. Guiding Rule: No Fabricated Routes

Prompt 0 strictly enforces:
- **Use existing `AppView` routes only.** Do not expose dead sidebar items linking to unbuilt pages.
- **Role-gate administration strictly.** `Admin` is visible only to `role === 'admin'`. `Teacher Portal` is visible only to `role === 'teacher' || role === 'admin'`.
- **Keep planned modules clearly documented** below so Prompts 2–4 promote them into the sidebar only when their real views and data backing exist.

---

## 2. Existing Route Registry (`src/context/AppContext.tsx`)

| `AppView` | Label | Entry Role Access | Backend / Auth Dependency | Shell |
| --- | --- | --- | --- | --- |
| `landing` | Home | Public | Catalog read optional | Standalone (no `AppShell`) |
| `auth` | Account | Public | `/api/auth/*`, `/api/auth/google/*` | Standalone |
| `onboarding` | Setup | Authenticated student (`!onboardingCompletedAt`) | `POST /api/onboarding/complete` | Standalone |
| `dashboard` | Dashboard | Authenticated | `GET /api/dashboard` | `AppShell` |
| `learn` | Learning Library | Public/Auth (progress requires auth) | `/api/curriculum`, `/api/library/*` | `AppShell` |
| `sheets` | DSA Sheets | Public/Auth (progress requires auth) | Catalog + progress/bookmark/note APIs | `AppShell` |
| `problem` | Problem Studio | Public/Auth (progress/notes require auth) | `/api/execution/languages`, progress/notes | `AppShell` |
| `roadmaps` | Roadmaps | Public/Auth (progress requires auth) | Catalog + `/api/progress/roadmap` | `AppShell` |
| `practice` | Practice | Public/Auth (progress requires auth) | Catalog + progress/bookmark APIs | `AppShell` |
| `sql` | SQL Sandbox | Public/Auth | `/api/sql/*` | `AppShell` |
| `placement` | Placement Prep | Public/Auth (progress requires auth) | `placementData.ts` + `/api/progress/placement` | `AppShell` |
| `academics` | My Academics | Authenticated student (or staff preview) | `/api/academic/student/*` | `AppShell` |
| `assessments` | My Assessments | Authenticated student | `/api/assessments/*` | `AppShell` |
| `teacher` | Teacher Portal | `teacher` \| `admin` only | `/api/academic/teacher/*`, `/api/assessments/teacher/*` | `AppShell` |
| `profile` | Profile & Settings | Authenticated | `PUT /api/profile`, `POST /api/auth/change-password` | `AppShell` |
| `admin` | Admin Panel | `admin` only | `/api/admin/*`, `/api/academic/admin/*` | `AppShell` |

> **Audit Note on `AppContext.tsx:324`**: `protectedViews` currently contains `['dashboard', 'profile', 'admin', 'onboarding']`. In Prompt 1, expand route guards to also redirect unauthenticated `teacher`, `academics`, and `assessments` requests cleanly and verify client-side role guards for `admin`/`teacher` (backend APIs already enforce `requireAdmin` / `requireTeacherOrAdmin`).

---

## 3. Sidebar Navigation Taxonomy

### 3.1 Live Sidebar Implemented in Prompt 0 (Real Working Views Only)

All groups are collapsible (`SidebarSection`) and use distinct `lucide-react` icons (zero duplicates, zero emojis).

| Group | Item | `AppView` | `data-tour` | Icon | Visibility |
| --- | --- | --- | --- | --- | --- |
| **PREPARATION** | Dashboard | `dashboard` | `dashboard` | `LayoutDashboard` | All |
| | Learning Library | `learn` | `learn` | `BookOpen` | All |
| | Placement Prep | `placement` | `placement` | `Briefcase` | All |
| **PRACTICE** | DSA Sheets | `sheets` | `sheets` | `ListChecks` | All |
| | Practice | `practice` | `practice` | `Code2` | All |
| | Problem Studio | `problem` | `problem` | `TerminalSquare` | All |
| | SQL Sandbox | `sql` | `sql` | `Database` | All |
| **LEARNING MANAGEMENT** | Roadmaps | `roadmaps` | `roadmaps` | `Compass` | All |
| | My Academics | `academics` | `academics` | `GraduationCap` | All |
| | My Assessments | `assessments` | `assessments` | `ClipboardCheck` | All |
| **PERSONAL** | Profile | `profile` | `profile` | `User` | All |
| **ADMINISTRATION** | Teacher Portal | `teacher` | `teacher` | `Users` | `teacher` \| `admin` only |
| | Admin | `admin` | `admin` | `ShieldCheck` | `admin` only |

*All `data-tour` attributes required by `ProductTour.tsx` (`dashboard`, `learn`, `sheets`, `roadmaps`, `practice`, `sql`, `placement`, `academics`, `teacher`, `profile`) are preserved.*

### 3.2 Deferred Target Navigation Items (Not Shown as Dead Links Yet)

| Requested IA Item | Current Location (Where Real Data Lives) | Planned Standalone Promotion |
| --- | --- | --- |
| **PrepHub** | Split across `placement`, `learn`, `sheets` | Prompt 2 — dedicated hub view unifying existing real modules |
| **Aptitude** | Tab inside `learn` (`Aptitude Bank`, 1,742 questions) + quiz in `placement` | Prompt 3 — optionally expose direct deep-link/tab entry |
| **Personal Planner** | Daily adaptive plan card inside `dashboard` | Prompt 2 — dedicated planner view backed by real goals/tasks |
| **Achievements** | Embedded in `dashboard` & `profile` (`UserAchievement` table) | Prompt 4 — dedicated tab or route in `PERSONAL` |
| **Bookmarks** | Tab inside `practice` (`userBookmarks`) & summary in `profile` | Prompt 4 — dedicated view or direct deep-link into `practice` |
| **Notes** | Modal inside `sheets` & tab inside `problem` (`ProblemNote` table) | Prompt 4 — unified personal notes browser |
| **Blogs** | Not implemented (no DB model or seed articles) | Prompt 4 — only after real content model exists |
| **Help & Support** | Product Tour replay inside `profile` | Prompt 4 — lightweight help drawer/view |

---

## 4. Top Navigation Bar Architecture

- **Left**: Responsive sidebar toggle (mobile drawer trigger on `< lg`, collapse rail toggle on `>= lg`) + `Breadcrumb` (`Launchpad / <Current View>`).
- **Right**:
  - `GlobalSearch` trigger pill with `⌘K` / `Ctrl+K` hint.
  - Theme toggle (`Sun` / `Moon`) — switches cleanly between near-black dark mode (default) and warm monochrome light mode.
  - When signed out: `Sign In` CTA button.
  - When signed in: `UserAccountMenu` dropdown (name, role, streak, quick links to Profile / Start Product Tour / Sign Out).
  - **No notification bell / fake badge count** (no real notification backend exists yet).

---

## 5. Responsive Behavior

| Breakpoint | Sidebar | Top Bar | Main Content Padding |
| --- | --- | --- | --- |
| Desktop (`>= 1024px`) | Persistent fixed left sidebar (`240px` expanded, `68px` collapsed rail toggleable) | `56px` sticky bar with breadcrumb, search pill, theme toggle, account menu | `px-6 lg:px-8 py-6`, `max-w-7xl mx-auto` |
| Tablet (`640px – 1023px`) | Overlay navigation drawer (`272px`) triggered from hamburger | Compact `56px` sticky bar | `px-6 py-5` |
| Mobile (`< 640px`) | Full-height drawer (`272px`, max `85vw`) with backdrop & Escape close | Compact `56px` bar; search becomes icon trigger | `px-4 py-4` |

---

## 6. Future URL Routing Consideration

Because Launchpad currently uses state-only routing (`AppContext.tsx`), Prompt 1 or Prompt 2 can evaluate adopting `history.pushState` / hash-less SPA paths (already supported by `vercel.json` fallback) for shareable links like `/learn/course/lesson`, `/sheets/:slug`, `/problems/:slug`, and native Back/Forward navigation. Do **not** mix URL routing changes into Prompt 0.
