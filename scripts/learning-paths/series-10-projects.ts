import type { LearningPathSeed } from './types.ts';

export const SERIES_10_PROJECTS: LearningPathSeed = {
  id: 'path-projects-45',
  slug: 'project-building-developer-portfolio',
  seriesNumber: 10,
  title: 'Project Building & Developer Portfolio',
  shortTitle: 'Project Building (45 Days)',
  category: 'Projects',
  badge: 'Milestone Track',
  description:
    'Turn one real-world problem into a scoped, architected, tested, deployed, documented, and interview-ready portfolio project over 45 focused daily milestones.',
  overview:
    'Strong engineering portfolios showcase sound decisions, shipped reliability, and clear tradeoffs—not tutorial clones. Across 9 milestone-based modules and 45 daily deliverables, you move systematically from problem discovery and product planning through architecture, relational schema design, API engineering, frontend auth integration, automated testing, CI/CD deployment, technical documentation, and concise interview storytelling. Every day leaves behind a concrete artifact inside your repository.',
  durationDays: 45,
  estimatedHours: 45,
  level: 'Intermediate',
  language: 'Multi-language',
  isDayByDay: true,
  prerequisites: [
    'Basic fluency in one frontend or backend stack (TypeScript/React/Node, Python/FastAPI, Java/Spring, or similar).',
    'Ability to run local commands, use Git commits/branches, and inspect HTTP requests.',
    'One practical problem area you care enough about to build and polish for 45 days.',
  ],
  learningObjectives: [
    'Scope an MVP ruthlessly around real user pain points, non-goals, and measurable acceptance criteria.',
    'Design maintainable module boundaries, normalized database schemas, and explicit REST API contracts before coding.',
    'Integrate frontend state, authentication, error recovery, and automated tests across core user journeys.',
    'Ship reproducibly with clean Git history, CI checks, environment validation, and rollback-safe deployment.',
    'Author high-signal README documentation, architecture diagrams, demo scripts, and structured engineering walkthroughs.',
  ],
  expectedOutcomes: [
    'One end-to-end deployed flagship project solving a clear real-world workflow with zero dead links or fake mocks.',
    'A disciplined repository featuring ADRs, API specs, seed scripts, passing CI tests, and an honest trade-off log.',
    'Crisp 2-minute and 10-minute technical walkthrough scripts ready for engineering reviews and interviews.',
  ],
  completionCriteria: [
    'Complete all 45 daily artifacts across the 9 milestone modules.',
    'Verify the deployed application passes smoke checks, clean-browser auth flows, and automated CI tests.',
    'Publish your portfolio case study, README, demo walkthrough, and post-launch lessons learned.',
  ],
  targetRoles: ['Software Engineer', 'Full-Stack Developer', 'Backend Developer', 'Frontend Developer'],
  targetGoals: ['Ship Flagship Project', 'System Architecture Practice', 'Developer Portfolio', 'Technical Storytelling'],
  recommendedOrder: 10,
  featured: false,
  modules: [
    {
      id: 'lp-s10-m01',
      orderIndex: 1,
      title: 'Problem Discovery & Requirements',
      dayRange: 'Days 1–5',
      summary: 'Pick a defensible real-world problem, interview constraints, cut scope to a sharp MVP, and lock testable requirements.',
      estimatedMinutes: 300,
      assessmentNote: 'Milestone 1 Gate: Commit `docs/prd.md` with target user, problem evidence, MVP scope, non-goals, and 5+ acceptance criteria.',
      lessons: [
        {
          id: 'lp-s10-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'Choosing a Portfolio-Worthy Problem',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Evaluate three candidate project ideas against engineering depth, real utility, and 45-day feasibility.',
          explanation:
            'Generic to-do lists, static weather apps, and copied clone repos blend into the background because they force almost zero domain decisions. Strong portfolio projects solve a concrete workflow friction you have personally observed—such as lab-slot booking with double-booking prevention, expense splitting with deterministic settlement math, or study-plan tracking with spaced-repetition scheduling. Score every candidate on three axes: clear user pain, interesting technical constraint (concurrency, permissions, search, state transitions), and shippable scope inside 45 hours.',
          keyConcepts: [
            'Differentiating real domain constraints from generic CRUD tutorials',
            'Scoring ideas on problem clarity, technical depth, and 45-day feasibility',
            'Identifying the core "hard part" worth highlighting in reviews',
            'Defining who the primary user is and what workflow improves',
          ],
          examples: [
            {
              title: 'Idea Evaluation Scorecard Matrix',
              body: 'Score candidate ideas objectively before writing line one of application code.',
              language: 'markdown',
              code: `| Candidate Idea | Real Pain (1–5) | Core Technical Challenge | Shippable in 45d? | Score |
|---|---|---|---|---|
| Todo App | 1 | Basic CRUD only | Yes | 2/5 (Skip) |
| Campus Equipment Booking | 5 | Overlapping time-slot conflict checks + RBAC | Yes | 5/5 (Pick) |
| Global Social Network | 4 | Feed ranking, video CDN, moderation | No (Too broad) | 2/5 (Trim) |`,
              explanation:
                'Picking a focused booking or workflow tool yields verifiable edge cases (double-booking race conditions, approval roles) that interviewers love discussing.',
            },
          ],
          practiceTask:
            'Fill out the 3-row evaluation matrix in `docs/discovery.md` for three personal or team friction points and select one winning project with a 2-sentence justification.',
          commonMistakes: [
            'Choosing a bloated multi-tenant clone that stalls halfway through Week 3 with broken core screens.',
            'Picking a static API wrapper that offers no data modeling, state transitions, or ownership decisions.',
            'Copying a popular repository structure without naming the specific problem your app solves.',
          ],
          quickRevision: [
            'What separates a real engineering project from a basic tutorial clone?',
            'Why should every project name one core technical constraint up front?',
            'What makes a scope "too large" for a 45-hour solo build?',
          ],
          completionTask: 'Commit `docs/discovery.md` locking one chosen project title, user persona, and primary technical challenge.',
        },
        {
          id: 'lp-s10-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'Target Users, Scenarios & Edge-Case Discovery',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Capture concrete user stories and stressful real-world failure scenarios before drafting features.',
          explanation:
            'Designing strictly for the "happy path" produces brittle software that collapses on the first unexpected input. Writing 4–6 concrete user scenarios forces you to ask who acts, what data must exist beforehand, and what happens when reality diverges—a canceled booking, an expired invite, a duplicate form click, or an offline network drop. Pair every happy-path scenario with at least one failure or abuse scenario so security, validation, and concurrency belong to the architecture from Day 2 instead of becoming late patches.',
          keyConcepts: [
            'Primary actor vs secondary actor roles (e.g., requester vs approver vs admin)',
            'Scenario format: Context → Action → Expected Result → Failure Mode',
            'Surfacing concurrency, empty-state, and permission edge cases early',
            'Distinguishing genuine user needs from imaginary future features',
          ],
          examples: [
            {
              title: 'Happy Path + Edge-Case Scenario Spec',
              body: 'Turn vague ideas into actionable engineering constraints.',
              language: 'markdown',
              code: `### Scenario 1: Reserve an Asset
- **Actor:** Authenticated Member
- **Precondition:** Equipment item is active; requested slot is inside lab hours.
- **Happy Path:** Submits 14:00–16:00 slot -> status becomes PENDING/CONFIRMED and calendar refreshes.
- **Failure / Edge Cases:**
  1. Two users click "Confirm" simultaneously for 14:00–16:00 -> exactly one wins; the other receives 409 Conflict.
  2. Start time >= end time or in the past -> rejected with 400 and clear field error.
  3. Suspended user attempts POST -> 403 Forbidden.`,
              explanation:
                'Writing out the simultaneous-click case immediately tells you a database exclusion constraint or transaction lock is required—not just a frontend button disable.',
            },
          ],
          practiceTask:
            'Document 5 core user scenarios in `docs/scenarios.md`, ensuring every scenario specifies actor role, precondition, happy path, and at least 2 concrete failure/edge cases.',
          commonMistakes: [
            'Writing vague bullets like "users can manage items" instead of concrete actor-action-outcome flows.',
            'Omitting authorization boundaries between two ordinary logged-in users (IDOR risk).',
            'Skipping empty states (zero items, no search matches) and deletion consequences.',
          ],
          quickRevision: [
            'Why does disabling a submit button fail to prevent double-booking on the server?',
            'What four elements make a scenario spec unambiguous?',
            'Which edge case should you pair with every multi-user write flow?',
          ],
          completionTask: 'Commit `docs/scenarios.md` with 5 complete scenarios and 10+ documented failure modes.',
        },
        {
          id: 'lp-s10-d03',
          orderIndex: 3,
          dayNumber: 3,
          title: 'MVP Scoping & Ruthless Non-Goals',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Separate must-have launch capabilities from V2 ideas and explicitly list out-of-scope items.',
          explanation:
            'Most stalled side projects die from unchecked scope creep—adding dark mode, real-time chat, OAuth from four providers, and custom analytics before a single core workflow ships. An explicit MVP boundary splits features into P0 (product cannot function without it), P1 (polished launch experience), and Non-Goals (explicitly postponed until after launch). Writing Non-Goals down gives you permission to say "no" to mid-sprint distractions and gives reviewers proof that you understand engineering prioritization.',
          keyConcepts: [
            'MoSCoW / P0–P1–V2 prioritization tied directly to the core problem',
            'Explicit Non-Goals list to guard schedule and reduce architectural drag',
            'Vertical slice mindset: finish one end-to-end flow before widening features',
            'Evaluating build-vs-skip tradeoffs for auth, email, uploads, and payments',
          ],
          examples: [
            {
              title: 'Scope Fence Template',
              body: 'Keep V1 crisp enough to finish, test, and deploy cleanly.',
              language: 'markdown',
              code: `## P0 — Must Ship (MVP)
- Email/password sign-in + Member/Admin roles
- Equipment catalog search & availability calendar
- Conflict-safe booking creation & cancellation (DB transaction)
- Admin approval/rejection workflow

## Explicitly Out of Scope (Non-Goals for V1)
- Real-time WebSocket chat between members
- Native mobile apps or push notifications
- Automated billing/penalty invoices
- Multi-campus organization tenancy`,
              explanation:
                'Every line under Non-Goals saves days of half-built infrastructure and keeps your final demo razor sharp.',
            },
          ],
          practiceTask:
            'Sort every idea you brainstormed into `P0 (MVP)`, `P1 (Post-MVP polish)`, and `Non-Goals (Deferred)` inside `docs/prd.md`. Cap P0 at 5 core capabilities maximum.',
          commonMistakes: [
            'Marking 14 features as "P0 must-have" for a 45-hour solo timeline.',
            'Building admin settings, theme switchers, and profile avatars before the primary domain action works end-to-end.',
            'Omitting a Non-Goals section, leaving you vulnerable to endless feature creep.',
          ],
          quickRevision: [
            'What makes a feature belong in P0 versus Non-Goals?',
            'Why is a finished narrow vertical slice more impressive than five half-working modules?',
            'How does writing Non-Goals help during project walkthroughs?',
          ],
          completionTask: 'Commit the scoped P0/P1/Non-Goals section in `docs/prd.md` with <= 5 P0 capabilities.',
        },
        {
          id: 'lp-s10-d04',
          orderIndex: 4,
          dayNumber: 4,
          title: 'Functional & Non-Functional Requirements',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Translate product scope into verifiable functional rules and measurable non-functional targets.',
          explanation:
            'Functional requirements define *what* the system must do (inputs, transitions, outputs), while non-functional requirements define *how well* it must behave across latency, security, reliability, accessibility, and observability. Even for a portfolio project, setting lightweight, honest NFRs—such as p95 API latency under 250ms on seeded data, zero plaintext secrets, WCAG keyboard operability, and idempotent write handling—elevates engineering quality far above "it works on my laptop." Avoid fictional scale claims; measure against realistic seeded volumes.',
          keyConcepts: [
            'Functional specs: entities, allowed state transitions, validation limits',
            'Non-functional specs: latency budget, auth/security baseline, accessibility, backups',
            'State machine diagramming for multi-step records (`DRAFT -> PENDING -> APPROVED`)',
            'Honest, measurable targets over vague buzzwords like "blazingly fast"',
          ],
          examples: [
            {
              title: 'Testable Functional & Non-Functional Checklist',
              body: 'Every requirement can be checked directly by a test or manual audit.',
              language: 'markdown',
              code: `### Functional Rules
- FR-1: Booking duration must be between 30 minutes and 8 hours.
- FR-2: State transitions allowed: PENDING -> CONFIRMED | REJECTED; CONFIRMED -> CANCELLED.
- FR-3: Only the booking owner or an ADMIN may cancel a booking.

### Non-Functional Targets
- NFR-1 (Security): Passwords hashed with Argon2/bcrypt; parameterized queries everywhere.
- NFR-2 (Performance): Catalog search returns in < 200ms p95 with 1,000 seeded items.
- NFR-3 (Accessibility): Core booking flow completable via keyboard with visible focus rings.
- NFR-4 (Reliability): Concurrent booking attempts never leave overlapping CONFIRMED rows.`,
              explanation:
                'Phrasing FR-2 as explicit allowed state transitions prevents impossible updates like jumping directly from `REJECTED` back to `CONFIRMED`.',
            },
          ],
          practiceTask:
            'Add numbered `FR-*` rules, one allowed state-transition table, and 4 realistic `NFR-*` targets to `docs/prd.md`.',
          commonMistakes: [
            'Writing unmeasurable adjectives ("scalable", "secure", "user-friendly") instead of verifiable conditions.',
            'Allowing arbitrary status string updates via `PATCH` instead of enforcing valid state transitions.',
            'Claiming "supports 1M users" without load testing, caching architecture, or realistic benchmarks.',
          ],
          quickRevision: [
            'Give two examples of functional vs non-functional requirements.',
            'Why model record statuses as explicit allowed transitions?',
            'Why should portfolio NFRs match realistic seeded benchmarks?',
          ],
          completionTask: 'Commit updated `docs/prd.md` containing numbered functional rules and 4 verifiable NFRs.',
        },
        {
          id: 'lp-s10-d05',
          orderIndex: 5,
          dayNumber: 5,
          title: 'Milestone 1 Review: Acceptance Criteria & Risk Log',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Finalize Given/When/Then acceptance criteria, top technical risks, and lock Milestone 1.',
          explanation:
            'Before designing screens or writing API handlers, convert your P0 requirements into Given/When/Then acceptance criteria—these become your exact integration test checklist later in Week 4. Simultaneously draft a brief risk log capturing the 3 likeliest blockers (e.g., third-party email limits, timezone math bugs, cold-start DB sleeps) alongside a concrete fallback plan for each. Identifying risks early turns panics into calm trade-off decisions.',
          keyConcepts: [
            'Acceptance criteria in Given / When / Then format map cleanly to automated tests',
            'Risk log structure: Risk, Likelihood, Impact, Mitigation / Fallback',
            'Locking requirements before jumping into UI coding',
            'Tracing each P0 capability to at least one verifiable acceptance test',
          ],
          examples: [
            {
              title: 'Acceptance Criteria + Technical Risk Table',
              body: 'A crisp gate artifact closing Milestone 1.',
              language: 'markdown',
              code: `### Acceptance Criteria
- **AC-1:** Given an active item with a CONFIRMED slot 10:00–12:00, when another member requests 11:00–13:00, then the API returns 409 and no row is created.
- **AC-2:** Given a non-admin user, when calling PATCH /api/bookings/:id/approve, then the API returns 403 Forbidden.

### Risk Log
| Risk | Impact | Mitigation |
|---|---|---|
| Timezone DST bugs in slot comparisons | High | Store all timestamps in UTC ISO-8601; convert only at display edge |
| Managed DB cold-start timeouts | Medium | Add health endpoint + connection retry backoff |`,
              explanation:
                'Every AC line translates almost word-for-word into an automated API or end-to-end test in Module 6.',
            },
          ],
          practiceTask:
            'Write 6+ Given/When/Then acceptance criteria and a 3-row risk table inside `docs/prd.md`, then tag the repo commit as `milestone-1-prd`.',
          commonMistakes: [
            'Skipping acceptance criteria and relying on memory to judge when the project feels "done."',
            'Ignoring cross-cutting risks like UTC vs local timezones, free-tier limits, or file upload storage.',
            'Treating PRD as a frozen bureaucracy—adjust if learning warrants, but document changes deliberately.',
          ],
          quickRevision: [
            'How do Given/When/Then criteria speed up testing later?',
            'Why store timestamps in UTC even if your initial users live in one city?',
            'What belongs in a minimal solo-project risk log?',
          ],
          completionTask: 'Verify `docs/prd.md` passes your Milestone 1 checklist and create Git tag `milestone-1-prd`.',
        },
      ],
    },
    {
      id: 'lp-s10-m02',
      orderIndex: 2,
      title: 'Product Planning & UI/UX Basics',
      dayRange: 'Days 6–10',
      summary: 'Map user journeys, low-fidelity wireframes, design tokens, interactive states, and accessible UI foundations.',
      estimatedMinutes: 300,
      assessmentNote: 'Milestone 2 Gate: Commit user flow diagram, wireframes for 4–5 key views, and a minimal UI state checklist.',
      lessons: [
        {
          id: 'lp-s10-d06',
          orderIndex: 6,
          dayNumber: 6,
          title: 'Information Architecture & Core User Flows',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Map the minimal set of routes and step-by-step clicks needed to complete each P0 journey.',
          explanation:
            'Great developer-built tools minimize navigation depth and make the primary action unmistakable within two seconds of landing. Information architecture defines your site map—every route, who can access it, and how users move from discovery to completion and back. Drawing a simple ASCII or Mermaid flowchart exposes dead ends, redundant confirmation pages, and awkward auth redirects (such as losing the item a user clicked after asking them to sign in).',
          keyConcepts: [
            'Shallow, predictable route hierarchy matching domain nouns (`/items`, `/items/:id`, `/bookings`)',
            'Public vs authenticated vs role-gated route map',
            'Preserving user intent across login redirects (`returnTo` safe relative path)',
            'Eliminating orphaned views and dead-end confirmation pages',
          ],
          examples: [
            {
              title: 'Mermaid Route & Auth Redirect Flow',
              body: 'Keep navigation explicit before touching component libraries.',
              language: 'mermaid',
              code: `flowchart LR
  Landing["/ (Catalog)"] --> Detail["/items/:id"]
  Detail -->|"Authenticated"| Book["Confirm Slot Form"]
  Detail -->|"Guest"| Login["/login?next=/items/:id"]
  Login --> Detail
  Book --> MyBookings["/bookings"]
  AdminNav["/admin/approvals (ADMIN)"] --> Approve["Approve / Reject"]`,
              explanation:
                'Validating `next` as a same-origin relative path (starting with `/` and not `//`) prevents open-redirect vulnerabilities while keeping UX seamless.',
            },
          ],
          practiceTask:
            'Create `docs/ui-flows.md` listing every route, its auth level, and a flowchart linking your P0 user journeys end-to-end.',
          commonMistakes: [
            'Scattering one simple workflow across 6 tiny modal steps instead of a single clear detail page.',
            'Redirecting authenticated users straight to `/` after login and losing the resource they were viewing.',
            'Allowing unvalidated external URLs in `?next=` login redirect parameters.',
          ],
          quickRevision: [
            'How do you keep `?next=` login redirects safe from open-redirect attacks?',
            'Why audit routes for dead ends before building React Router configs?',
            'What makes an information architecture "shallow and predictable"?',
          ],
          completionTask: 'Commit `docs/ui-flows.md` covering all P0 screens and auth redirect behavior.',
        },
        {
          id: 'lp-s10-d07',
          orderIndex: 7,
          dayNumber: 7,
          title: 'Low-Fidelity Wireframes & Layout Hierarchy',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Sketch content priority, visual hierarchy, and mobile/desktop layouts for every core screen.',
          explanation:
            'Jumping straight into Tailwind classes or CSS shadows wastes hours rearranging pixels before you know what information matters most on the screen. Low-fidelity wireframes (paper sketches, boxes in Markdown, or simple monochrome rectangles) force you to decide hierarchy: what headline anchors the page, what single primary button drives the workflow, what secondary metadata can tuck cleanly into a drawer or subtitle, and how the layout collapses onto a 360px phone.',
          keyConcepts: [
            'Visual hierarchy: one dominant focal action per viewport',
            'Designing mobile stack and desktop split layouts side-by-side',
            'Grouping related controls by proximity rather than heavy nested borders',
            'Filtering, search, and primary status visible above the fold',
          ],
          examples: [
            {
              title: 'ASCII Low-Fidelity Wireframe: Detail & Booking View',
              body: 'Fast, version-controlled wireframes live directly inside your repo.',
              language: 'text',
              code: `+----------------------------------------------------------+
| Logo   Catalog   My Bookings        [Admin]   [Sign out] |
+----------------------------------------------------------+
| <- Back to Catalog                                       |
| Oscilloscope Lab Kit #2     [AVAILABLE]                  |
|                                                          |
| +-----------------------------+  +---------------------+ |
| | Description & Specs         |  | Reserve Time Slot   | |
| | Location: Room B-204        |  | Date: [2026-12-28]  | |
| | Max duration: 4 hrs         |  | Start:[14:00]       | |
| |                             |  | End:  [16:00]       | |
| | Existing bookings today:    |  | [ Request Slot ]    | |
| | 10:00-12:00 (Confirmed)     |  +---------------------+ |
| +-----------------------------+                          |
+----------------------------------------------------------+`,
              explanation:
                'Putting existing booked slots next to the booking form prevents users from guessing open times and immediately reduces failed 409 submissions.',
            },
          ],
          practiceTask:
            'Sketch low-fidelity desktop and mobile wireframes for 4–5 key screens (landing/list, detail/action, auth, user history, admin view) and store them in `docs/wireframes/`.',
          commonMistakes: [
            'Spending 3 days picking gradients and custom fonts before deciding what columns appear on the screen.',
            'Giving every button bright solid-color styling so nothing stands out as the primary action.',
            'Designing solely for 1440px monitors and discovering the form cramps horribly on mobile.',
          ],
          quickRevision: [
            'Why do monochrome wireframes reveal layout flaws faster than polished mockups?',
            'How many primary solid-fill CTAs should compete in one card or panel?',
            'What context helps users avoid preventable API validation errors?',
          ],
          completionTask: 'Save wireframes for all 4–5 core screens covering both desktop and 360px mobile layouts.',
        },
        {
          id: 'lp-s10-d08',
          orderIndex: 8,
          dayNumber: 8,
          title: 'Visual Tokens, Typography & Component Inventory',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Standardize colors, spacing, typography, and a tiny reusable primitive kit before writing views.',
          explanation:
            'Inconsistent button heights, five shades of gray, and arbitrary font sizes immediately telegraph an unpolished project—even when the backend is brilliant. Establishing one concise token sheet (brand color, neutral surfaces, semantic danger/success/warning tones, 4px/8px spacing rhythm, single type pairing) plus a 6-component inventory (`Button`, `Input`, `Badge`, `Card`, `Modal/Dialog`, `Toast/Alert`) gives the entire app calm, intentional cohesion without designing a sprawling library.',
          keyConcepts: [
            'Restrained palette: neutral scale + 1 primary accent + semantic status colors',
            'Consistent 4px/8px spacing rhythm and border-radius hierarchy',
            'Small primitive inventory: Button, Field/Input, Badge, Card, Dialog, Banner',
            'Verified contrast >= 4.5:1 on body copy, muted captions, and badges',
          ],
          examples: [
            {
              title: 'Lean Portfolio Design Token Sheet',
              body: 'A compact palette that makes every screen feel deliberately designed.',
              language: 'css',
              code: `:root {
  --surface-0: #ffffff;
  --surface-1: #f8fafc;
  --border: #e2e8f0;
  --ink-primary: #0f172a;
  --ink-muted: #475569;
  --brand: #0f766e;      /* calm teal primary */
  --danger: #b91c1c;
  --warning: #b45309;
  --success: #15803d;
  --radius-sm: 6px;
  --radius-md: 10px;
}`,
              explanation:
                'Mapping status badges strictly to `--success`, `--warning`, and `--danger` makes booking states scannable at a glance.',
            },
          ],
          practiceTask:
            'Create `docs/design-system.md` (and/or `src/styles/tokens.css`) documenting your color tokens, typography scale, spacing steps, and exact variants for your 6 core UI primitives.',
          commonMistakes: [
            'Using four competing saturated accent colors across headers, buttons, and icons.',
            'Relying solely on color (green dot vs red dot) without text labels for colorblind accessibility.',
            'Styling margins differently on every page instead of anchoring to a shared spacing scale.',
          ],
          quickRevision: [
            'Why pair status colors with explicit text badges or icons?',
            'What 6 primitive UI components cover most MVP web apps?',
            'How does a spacing scale reduce visual clutter?',
          ],
          completionTask: 'Commit your token file with every text/background combination checked for >= 4.5:1 contrast.',
        },
        {
          id: 'lp-s10-d09',
          orderIndex: 9,
          dayNumber: 9,
          title: 'Designing Loading, Empty, Error & Success States',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Specify the five non-ideal UI states for every data-driven screen in the application.',
          explanation:
            'Reviewers test portfolios quickly by refreshing pages, clearing filters, submitting bad inputs, and opening empty views. Screens that only render the populated success array flash blank white boxes, spin forever on network errors, or leave users guessing whether their click worked. Explicitly designing the five UI states—Ideal, Loading (skeleton or inline spinner), Empty (clear explanation + helpful CTA), Error (plain message + retry action), and Partial/Pending (optimistic or disabled-in-flight button)—turns fragile prototypes into dependable software.',
          keyConcepts: [
            'Five-state matrix per view: Loading, Empty, Error, Partial/Mutating, Populated',
            'Helpful empty states distinguish "no data created yet" from "no filter matches"',
            'Actionable error recovery (Retry button, preserve user form drafts)',
            'Preventing double-submission while an async request is in flight',
          ],
          examples: [
            {
              title: 'Five-State Specification Table',
              body: 'Plan resilience across every screen before writing JSX.',
              language: 'markdown',
              code: `| View | Loading | Empty | Error | Mutating |
|---|---|---|---|---|
| Catalog List | 6 card skeletons | "No items match filters" + [Clear filters] | Banner + [Retry] | Filter pills stay interactive |
| Booking Form | Slot list skeleton | "No bookings today — all slots open" | Inline field error or 409 banner preserving draft | Button shows "Requesting…" & disabled |
| My Bookings | 4 row skeletons | "No bookings yet" + [Browse catalog] | Banner + [Retry] | Row cancel button shows pending |`,
              explanation:
                'Preserving the user’s chosen date/time draft on a 409 conflict error saves frustration and lets them nudge the slot by 30 minutes immediately.',
            },
          ],
          practiceTask:
            'Write a five-state table inside `docs/ui-states.md` covering every data-fetching view and mutation form in your MVP.',
          commonMistakes: [
            'Clearing form inputs on API failure, forcing users to retype everything after a minor validation error.',
            'Showing identical empty copy for "database has zero items" and "your search filter returned zero hits."',
            'Leaving silent `console.error()` catch blocks with zero visible feedback to the user.',
          ],
          quickRevision: [
            'What are the five states every data-driven screen should explicitly design?',
            'Why should a failed form submission keep the user’s current input values?',
            'How do "first-time empty" and "filtered empty" CTAs differ?',
          ],
          completionTask: 'Commit `docs/ui-states.md` covering every P0 view and mutation.',
        },
        {
          id: 'lp-s10-d10',
          orderIndex: 10,
          dayNumber: 10,
          title: 'Milestone 2 Review: Accessibility & Copy Polish',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Finalize clear microcopy, keyboard/accessibility requirements, and close Milestone 2.',
          explanation:
            'Clear microcopy trims support questions and makes interfaces feel crafted by a senior product engineer. Replace vague buttons like "OK" or "Submit" with verb-noun labels ("Request Slot", "Cancel Booking", "Save Changes"), clarify destructive dialogs ("Delete kit? Active bookings will be canceled"), and verify every interactive wireframe step supports keyboard navigation and visible focus indicators. Closing Milestone 2 with reviewed flows, wireframes, tokens, and states ensures coding accelerates smoothly.',
          keyConcepts: [
            'Specific verb-noun button labels over ambiguous "OK" / "Submit" / "Yes"',
            'Explicit consequence copy inside confirmation dialogs for destructive actions',
            'Accessibility checklist: labels, keyboard tab path, focus trap on modals, contrast',
            'Self-review gate: does every wireframe trace directly back to an FR/AC item?',
          ],
          examples: [
            {
              title: 'Microcopy Upgrade Checklist',
              body: 'Small wording tweaks make engineering apps dramatically clearer.',
              language: 'markdown',
              code: `- Button: "Submit" -> "Request Time Slot"
- Error: "Error 409" -> "That slot overlaps an existing booking (14:00–16:00). Pick another time."
- Empty: "No data" -> "You have no active bookings yet. Browse the catalog to reserve equipment."
- Destructive dialog: "Are you sure?" -> "Cancel booking for Oscilloscope #2 on Dec 28? This slot becomes available to others."`,
              explanation:
                'Translating HTTP statuses into human-actionable copy preserves technical precision in logs while guiding real users calmly.',
            },
          ],
          practiceTask:
            'Audit your wireframes, copy, and UI state table for clarity and keyboard accessibility, update docs, and tag the commit `milestone-2-ux`.',
          commonMistakes: [
            'Displaying raw backend stack traces or `"Error 500"` directly inside user alerts.',
            'Designing custom icon-only buttons without `aria-label` or tooltips.',
            'Skipping mobile/keyboard checks until the final week of the project.',
          ],
          quickRevision: [
            'Why replace `"Submit"` and `"Yes/No"` with verb-noun labels?',
            'What information belongs inside a destructive confirmation dialog?',
            'What must every icon-only button include for screen-reader users?',
          ],
          completionTask: 'Commit all UX docs and tag the repository `milestone-2-ux`.',
        },
      ],
    },
    {
      id: 'lp-s10-m03',
      orderIndex: 3,
      title: 'Architecture & Database Design',
      dayRange: 'Days 11–16',
      summary: 'Select a pragmatic stack, record ADRs, design clean module boundaries, normalize schemas, and plan migrations and seeds.',
      estimatedMinutes: 360,
      assessmentNote: 'Milestone 3 Gate: Commit architecture diagram, 2+ ADRs, ER diagram, and initial SQL migration + seed script.',
      lessons: [
        {
          id: 'lp-s10-d11',
          orderIndex: 11,
          dayNumber: 11,
          title: 'Pragmatic Stack Selection & Monolith Architecture',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Choose a boring, well-understood modular monolith stack and justify each choice with trade-offs.',
          explanation:
            'Microservices, event buses, and distributed caches solve organizational scaling problems—not solo 45-day MVPs. A cleanly layered modular monolith (single frontend build, single API server, single relational database) delivers atomic transactions, effortless local debugging, simple deployments, and zero distributed failure modes. Pick technologies where you can spend energy on domain logic rather than wrestling unfamiliar config, and be ready to explain honestly why you chose PostgreSQL over NoSQL or REST over GraphQL for this specific workload.',
          keyConcepts: [
            'Modular monolith advantages: ACID transactions, simple ops, fast refactoring',
            'Choosing technologies based on problem fit and team fluency—not resume buzzwords',
            'Single source of truth for validation and API types where possible',
            'Drawing clear trust boundaries: browser -> API -> database -> external services',
          ],
          examples: [
            {
              title: 'System Context & Container Diagram',
              body: 'A crisp one-page architecture view anyone can grasp in 20 seconds.',
              language: 'mermaid',
              code: `flowchart LR
  User["Browser (React + TS SPA)"] -->|"HTTPS / JSON"| API["API Server (Node + Express + TS)"]
  API -->|"Parameterized SQL / ORM"| DB[("PostgreSQL")]
  API -->|"Optional HTTPS"| Mail["Email Provider (Abstracted Adapter)"]`,
              explanation:
                'Isolating third-party dependencies behind a tiny adapter interface lets local development and CI tests substitute an in-memory stub seamlessly.',
            },
          ],
          practiceTask:
            'Create `docs/architecture.md` with your container diagram, chosen stack summary, and a 2-sentence trade-off justification for each layer (frontend, API, database, hosting).',
          commonMistakes: [
            'Splitting a 4-table app into 3 microservices and a message queue, adding huge latency and deployment pain for zero benefit.',
            'Mixing raw DB calls, React hooks, and email API keys inside one tangled folder.',
            'Choosing a database purely from hype rather than relational integrity and query patterns.',
          ],
          quickRevision: [
            'When does a modular monolith outperform microservices?',
            'Why isolate external email/storage APIs behind an adapter interface?',
            'What core query pattern favors a relational DB like PostgreSQL?',
          ],
          completionTask: 'Commit `docs/architecture.md` including diagram and stack justifications.',
        },
        {
          id: 'lp-s10-d12',
          orderIndex: 12,
          dayNumber: 12,
          title: 'Writing Lightweight Architecture Decision Records (ADRs)',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Capture irreversible engineering decisions, alternatives rejected, and consequences in short ADRs.',
          explanation:
            'Six months after shipping—or during a technical deep-dive—it is easy to forget *why* you chose HTTP-only cookies over `localStorage` tokens, or database exclusion constraints over Redis locks. An Architecture Decision Record (ADR) is a concise half-page Markdown note documenting Context, Decision, Alternatives Considered, and Consequences (including downsides!). Two or three honest ADRs signal mature engineering judgment far more convincingly than pages of boilerplate prose.',
          keyConcepts: [
            'Standard ADR sections: Status, Context, Decision, Alternatives, Consequences',
            'Documenting downsides honestly alongside benefits',
            'Numbered immutable files (`docs/adr/001-auth-strategy.md`)',
            'Recording decisions that are expensive to reverse later',
          ],
          examples: [
            {
              title: 'ADR-001: Session Cookies vs localStorage JWT',
              body: 'A crisp decision record interviewers love reading in a repo.',
              language: 'markdown',
              code: `# ADR-001: Use HttpOnly SameSite Cookies for Auth Sessions
- **Status:** Accepted
- **Context:** Browser SPA calls our same-site REST API with role-gated admin mutations.
- **Decision:** Issue opaque server-stored session IDs in \`HttpOnly; Secure; SameSite=Lax\` cookies.
- **Alternatives Considered:** JWT in \`localStorage\` (exposed to any XSS script; harder immediate revocation).
- **Consequences:** Immediate logout/revocation works cleanly and XSS cannot read the token; requires CSRF protection checks and CORS credentials config if hosted cross-origin.`,
              explanation:
                'Explicitly naming the CSRF/CORS trade-off proves you evaluated costs rather than copying a tutorial snippet blindly.',
            },
          ],
          practiceTask:
            'Write at least two ADRs under `docs/adr/`: `001-auth-strategy.md` and `002-conflict-or-data-modeling.md` (covering your project’s hardest technical decision).',
          commonMistakes: [
            'Writing ADRs that list only pros and pretend the chosen option has zero downsides.',
            'Turning an ADR into a 5-page essay instead of a scannable decision snapshot.',
            'Silently rewriting an old ADR when direction changes instead of marking it `Superseded by ADR-003`.',
          ],
          quickRevision: [
            'What five short sections make an ADR useful months later?',
            'Why should an accepted ADR always note negative consequences?',
            'What should you do if you later change your mind on an ADR?',
          ],
          completionTask: 'Commit 2+ concise ADRs under `docs/adr/` with real rejected alternatives.',
        },
        {
          id: 'lp-s10-d13',
          orderIndex: 13,
          dayNumber: 13,
          title: 'Repository Layout & Clean Layer Boundaries',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Structure folders cleanly around domain modules, separating HTTP transport, business logic, and DB access.',
          explanation:
            'Clean separation of concerns keeps a growing codebase testable and readable. Routes/controllers should only parse/validate HTTP input, invoke a service function, and map results or domain errors to HTTP status codes; services enforce business rules and transactions without touching `req` or `res`; repositories/data layers speak SQL or ORM queries cleanly. Organizing features logically (`bookings/`, `equipment/`, `auth/`) keeps related files together rather than forcing you to bounce across six distant top-level folders.',
          keyConcepts: [
            'Layered boundaries: Route/Controller -> Service (domain rules) -> Repository/DB',
            'Keeping HTTP objects (`req`, `res`) out of core business logic',
            'Co-locating feature files vs dumping everything into `utils.ts`',
            'Fail-fast typed environment configuration module (`config/env.ts`)',
          ],
          examples: [
            {
              title: 'Clean Full-Stack Project Tree',
              body: 'Predictable structure for reviewers exploring your repo for the first time.',
              language: 'text',
              code: `project-root/
├── docs/                 # PRD, wireframes, architecture, ADRs
├── apps/
│   ├── web/              # React + TypeScript frontend
│   │   └── src/{components,features,lib,routes}/
│   └── api/              # Express + TypeScript backend
│       └── src/{config,middleware,modules,db}/
│           └── modules/bookings/{routes,service,repo,schema}.ts
├── tests/                # Integration & e2e suites
├── .env.example          # Safe placeholder variable names only
└── README.md`,
              explanation:
                'A reviewer can jump directly to `modules/bookings/service.ts` to inspect your hardest domain rule without wading through boilerplate.',
            },
          ],
          practiceTask:
            'Scaffold your repository directories, `.gitignore`, `.env.example`, formatter/linter config, and a strict `config/env.ts` loader that fails fast when required variables are missing.',
          commonMistakes: [
            'Embedding raw SQL queries and business rules straight inside Express route callbacks, making unit testing painful.',
            'Committing `.env` files containing live database passwords or API keys.',
            'Over-abstracting single-use helpers into 12 tiny files before the domain settles.',
          ],
          quickRevision: [
            'What responsibility belongs in a Controller vs a Service vs a Repository?',
            'Why should `config/env.ts` validate environment variables at process startup?',
            'Why commit `.env.example` alongside `.gitignore` for `.env`?',
          ],
          completionTask: 'Initialize repo scaffolding, push initial commit, and verify missing env vars cause a clear startup error.',
        },
        {
          id: 'lp-s10-d14',
          orderIndex: 14,
          dayNumber: 14,
          title: 'Relational Data Modeling & ER Diagram',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Design normalized tables, primary/foreign keys, cardinality, and deletion rules in an ER diagram.',
          explanation:
            'Good database schemas make invalid states impossible to store. Model entities, attributes, and exact cardinalities (`1:1`, `1:N`, `M:N` via join table) up to Third Normal Form so you eliminate update anomalies and duplicate strings. Decide `ON DELETE` behavior explicitly for every foreign key—should deleting a user cascade-delete historical bookings or `RESTRICT`/`SET NULL` to protect audit records? Record constraints (`NOT NULL`, `UNIQUE`, `CHECK`) directly in the database, never solely inside JavaScript validation.',
          keyConcepts: [
            'Primary keys (UUID vs identity integer) and foreign-key referential integrity',
            'Normalizing to 3NF; join tables for many-to-many relationships',
            'Explicit `ON DELETE` policies (`RESTRICT`, `CASCADE`, `SET NULL`)',
            'Database-level `NOT NULL`, `UNIQUE`, and `CHECK` invariants',
          ],
          examples: [
            {
              title: 'Mermaid ER Diagram for Equipment Booking',
              body: 'Explicit keys, types, and relationships before writing migrations.',
              language: 'mermaid',
              code: `erDiagram
  USERS ||--o{ BOOKINGS : creates
  EQUIPMENT ||--o{ BOOKINGS : reserves
  USERS ||--o{ SESSIONS : holds
  USERS {
    uuid id PK
    text email UK
    text role "MEMBER | ADMIN"
    timestamptz created_at
  }
  EQUIPMENT {
    uuid id PK
    text name
    text category
    bool is_active
  }
  BOOKINGS {
    uuid id PK
    uuid user_id FK
    uuid equipment_id FK
    timestamptz start_at
    timestamptz end_at
    text status
  }`,
              explanation:
                'Using `timestamptz` (timezone-aware UTC timestamps) and `CHECK (end_at > start_at)` enforces domain correctness at the storage layer.',
            },
          ],
          practiceTask:
            'Add a complete Mermaid `erDiagram` to `docs/database.md` listing every column, PK/FK/UK constraint, `CHECK` rule, and `ON DELETE` policy.',
          commonMistakes: [
            'Storing comma-separated tags or JSON arrays for core foreign-key relationships you need to join and filter.',
            'Using `ON DELETE CASCADE` blindly on parent records that carry financial or audit history.',
            'Using plain `timestamp` without timezone or floating-point `FLOAT` for currency values (use integer cents or `NUMERIC`).',
          ],
          quickRevision: [
            'Why use integer minor units or `NUMERIC` instead of `FLOAT` for money?',
            'When is `ON DELETE RESTRICT` safer than `ON DELETE CASCADE`?',
            'Why add `UNIQUE` and `CHECK` constraints in SQL even if Zod/Joi checks inputs in Node?',
          ],
          completionTask: 'Commit `docs/database.md` with your finalized ER diagram and deletion rules.',
        },
        {
          id: 'lp-s10-d15',
          orderIndex: 15,
          dayNumber: 15,
          title: 'Indexing Strategy, Query Patterns & Constraints',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'List the top 5–8 queries your API will run and add targeted composite indexes and integrity constraints.',
          explanation:
            'Indexes should never be guessed randomly—derive them directly from your hottest `WHERE`, `JOIN`, and `ORDER BY` clauses. On composite B-Tree indexes, column ordering matters: equality filters (`equipment_id = ? AND status = ?`) generally precede range or sort columns (`start_at`), following the leftmost-prefix rule. Remember that indexes speed reads while adding write overhead and disk usage, so skip indexing low-cardinality unused columns. Where race conditions exist, database constraints or locking enforce invariants far more reliably than check-then-insert code.',
          keyConcepts: [
            'Query-driven indexing: match `WHERE`, `JOIN`, and `ORDER BY` clauses',
            'Leftmost-prefix rule for composite B-Tree indexes',
            'Read-speed vs write-amplification trade-off',
            'Partial indexes and atomic exclusion/unique constraints for race safety',
          ],
          examples: [
            {
              title: 'Targeted Indexes & Integrity DDL',
              body: 'Prevent invalid time ranges and accelerate active booking lookups.',
              language: 'sql',
              code: `ALTER TABLE bookings
  ADD CONSTRAINT bookings_valid_range CHECK (end_at > start_at),
  ADD CONSTRAINT bookings_valid_status CHECK (status IN ('PENDING','CONFIRMED','REJECTED','CANCELLED'));

-- Matches: WHERE equipment_id = $1 AND status IN ('PENDING','CONFIRMED') ORDER BY start_at
CREATE INDEX idx_bookings_equip_active_start
  ON bookings (equipment_id, start_at)
  WHERE status IN ('PENDING', 'CONFIRMED');

-- Matches: My Bookings view sorted newest first
CREATE INDEX idx_bookings_user_created
  ON bookings (user_id, created_at DESC);`,
              explanation:
                'A partial index covers only active bookings, staying small and blazingly fast even after years of canceled history pile up.',
            },
          ],
          practiceTask:
            'List your top 6 application queries in `docs/database.md` alongside the exact index supporting each one (noting why each column order was chosen).',
          commonMistakes: [
            'Adding an index on every column blindly, slowing every `INSERT` and `UPDATE`.',
            'Forgetting foreign-key indexes (`bookings.user_id`), causing full table scans on deletes and user-history lookups.',
            'Using check-then-insert (`SELECT` then `INSERT`) without a transaction or DB constraint, leaving a concurrency race window.',
          ],
          quickRevision: [
            'Explain the leftmost-prefix rule on composite index `(a, b)`.',
            'Why do partial indexes stay smaller and faster on soft-deleted or active-status tables?',
            'Why must every frequently filtered foreign key usually be indexed?',
          ],
          completionTask: 'Append your 6 query-to-index mappings and integrity constraints to `docs/database.md`.',
        },
        {
          id: 'lp-s10-d16',
          orderIndex: 16,
          dayNumber: 16,
          title: 'Milestone 3 Review: Migrations & Deterministic Seed Script',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Implement versioned schema migrations plus an idempotent seed script and verify clean-DB boot.',
          explanation:
            'Manual clicking inside a database GUI destroys reproducibility—nobody cloning your repository can recreate your schema reliably. Versioned SQL migrations track every schema change sequentially in Git, while an idempotent seed script populates realistic sample records (never `foo`/`bar`/`test123`) so demos and automated tests run deterministically on any fresh database. Guard seed scripts safely so destructive resets never execute against production environments accidentally.',
          keyConcepts: [
            'Versioned forward migrations committed directly to Git',
            'Idempotent seeds (`ON CONFLICT DO NOTHING` / deterministic IDs)',
            'Realistic domain fixtures without sensitive real-user data',
            'Production safety guard blocking accidental seed/wipe runs',
          ],
          examples: [
            {
              title: 'Environment-Guarded Idempotent Seed Pattern',
              body: 'Safe to run repeatedly locally without duplicating rows or risking production.',
              language: 'typescript',
              code: `if (process.env.NODE_ENV === 'production') {
  throw new Error('Refusing to execute dev seed script in production.');
}

async function seed(db: DbClient) {
  await db.query(\`
    INSERT INTO equipment (id, name, category, is_active)
    VALUES
      ('11111111-1111-4111-8111-111111111111', 'Oscilloscope Lab Kit #2', 'Electronics', true),
      ('22222222-2222-4222-8222-222222222222', 'Thermal Camera FLIR-E6', 'Diagnostics', true)
    ON CONFLICT (id) DO NOTHING;
  \`);
}`,
              explanation:
                'Deterministic UUIDs plus `ON CONFLICT DO NOTHING` make local onboarding as reliable as running one command twice in a row.',
            },
          ],
          practiceTask:
            'Create your initial migration, write an idempotent seed script with realistic records across every table, run it twice against a fresh local DB to confirm zero duplicates, and tag `milestone-3-arch`.',
          commonMistakes: [
            'Editing an already-applied migration in place instead of appending a new forward migration.',
            'Running seed scripts without an `ON CONFLICT` clause, duplicating rows every time onboarding runs.',
            'Omitting realistic domain edge records (e.g., a canceled item, an inactive item, an admin + member user).',
          ],
          quickRevision: [
            'What does "idempotent seed script" mean in practice?',
            'Why append a new migration rather than editing an already-shared one?',
            'Why must destructive seed/reset scripts assert `NODE_ENV !== "production"`?',
          ],
          completionTask: 'Run migration + double seed on a clean database, verify row counts stay identical, and tag `milestone-3-arch`.',
        },
      ],
    },
    {
      id: 'lp-s10-m04',
      orderIndex: 4,
      title: 'API Development',
      dayRange: 'Days 17–21',
      summary: 'Design explicit REST contracts, validate all input, centralize error formats, implement pagination/filtering, and harden core endpoints.',
      estimatedMinutes: 300,
      assessmentNote: 'Milestone 4 Gate: All P0 CRUD and domain endpoints pass curl/HTTP contract tests including 400, 401, 403, 404, and 409.',
      lessons: [
        {
          id: 'lp-s10-d17',
          orderIndex: 17,
          dayNumber: 17,
          title: 'REST API Contract & OpenAPI/Route Spec',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Write the complete endpoint contract (routes, payloads, statuses, auth rules) before implementing handlers.',
          explanation:
            'Writing the API contract first lets frontend and backend assumptions align cleanly without guesswork or mismatched field names. Specify resource URLs as plural nouns (`/api/equipment`, `/api/bookings`), HTTP methods, required auth roles, query params, request JSON shape, success response envelope, and exact error status codes (`400`, `401`, `403`, `404`, `409`). Keeping a concise OpenAPI YAML or Markdown contract right inside `docs/api.md` becomes both your implementation checklist and your reviewer-facing reference.',
          keyConcepts: [
            'Plural noun resources and predictable nested sub-resources (`/bookings/:id/cancel`)',
            'Explicit status code matrix: `200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`',
            'Consistent error envelope (`{ error: { code, message, fieldErrors } }`)',
            'Documenting auth & ownership rules beside every route',
          ],
          examples: [
            {
              title: 'Concise API Contract Entry',
              body: 'Every endpoint documents happy path and exact failure semantics.',
              language: 'markdown',
              code: `### POST /api/bookings
- **Auth:** Required (MEMBER or ADMIN)
- **Request Body:** \`{ equipmentId: uuid, startAt: iso8601, endAt: iso8601, purpose?: string }\`
- **Responses:**
  - \`201 Created\`: \`{ booking: { id, status: "PENDING", ... } }\`
  - \`400 Bad Request\`: invalid range / missing field (\`fieldErrors\`)
  - \`401 Unauthorized\`: unauthenticated request
  - \`404 Not Found\`: unknown or inactive equipmentId
  - \`409 Conflict\`: overlaps existing active booking`,
              explanation:
                'Agreeing on camelCase JSON keys and `{ error: { code, message } }` once prevents messy ad-hoc checks across React screens.',
            },
          ],
          practiceTask:
            'Create `docs/api.md` (or `docs/openapi.yaml`) defining every P0 endpoint, auth role, sample request, sample response, and failure status codes.',
          commonMistakes: [
            'Embedding verbs in every URL (`/api/getBookings`, `/api/deleteBookingById`).',
            'Returning inconsistent error shapes (`{ msg }`, `{ err }`, plain strings) across different routes.',
            'Leaving ownership rules unwritten, risking forgetting them in the handler.',
          ],
          quickRevision: [
            'When should a booking conflict return `409 Conflict` instead of `400 Bad Request`?',
            'Why standardize a single JSON error envelope across all endpoints?',
            'What metadata belongs beside every documented route?',
          ],
          completionTask: 'Commit `docs/api.md` covering 100% of P0 endpoints and error codes.',
          refLessonId: 'csf-rest-api-url-design',
          resources: [
            { type: 'lesson', label: 'URL Design & Resource Naming', refId: 'csf-rest-api-url-design' },
            { type: 'lesson', label: 'API Documentation (OpenAPI/Swagger)', refId: 'csf-rest-api-api-documentation' },
          ],
        },
        {
          id: 'lp-s10-d18',
          orderIndex: 18,
          dayNumber: 18,
          title: 'Schema Validation & Structured Error Middleware',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Validate every route boundary (body, params, query) with a typed schema and map errors uniformly.',
          explanation:
            'Never trust incoming JSON bodies, path IDs, or query strings—even from your own frontend. Parse every boundary input through a strict schema validator (such as Zod) that rejects unknown/extra fields where appropriate, coerces safe numeric pagination params, and returns explicit field-level messages on `400 Bad Request`. Pair validation with a centralized error-handling middleware that catches typed `AppError` instances cleanly while logging unexpected exceptions server-side and returning a generic `500` message without leaking stack traces.',
          keyConcepts: [
            'Boundary validation strips unexpected mass-assignment fields (`role`, `ownerId`)',
            'Typed `AppError(status, code, message)` subclasses for clean service-to-HTTP mapping',
            'Central Express/framework error handler prevents duplicated `try/catch` boilerplate',
            'Hiding raw SQL errors and stack traces from API clients in production',
          ],
          examples: [
            {
              title: 'Typed Domain Error + Safe Error Middleware',
              body: 'Keep controllers slim and guarantee zero leaked internals.',
              language: 'typescript',
              code: `export class AppError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public fieldErrors?: Record<string, string>
  ) {
    super(message);
  }
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      error: { code: err.code, message: err.message, fieldErrors: err.fieldErrors },
    });
  }
  console.error('Unhandled API error:', err);
  return res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong.' } });
}`,
              explanation:
                'Services simply `throw new AppError(409, "SLOT_CONFLICT", "...")` without ever importing Express `res` objects.',
            },
          ],
          practiceTask:
            'Implement boundary validation middleware and centralized `errorHandler`, then test sending an invalid UUID, missing field, and extra `"role": "ADMIN"` property to confirm rejection.',
          commonMistakes: [
            'Passing `req.body` straight into `db.update(req.body)` (classic mass-assignment vulnerability allowing users to elevate `role`).',
            'Returning raw database error strings or stack traces straight in JSON responses.',
            'Forgetting async error forwarding (in Express 4 without wrapper/Express 5 upgrade, rejected promises hang requests).',
          ],
          quickRevision: [
            'What is a mass-assignment vulnerability and how does schema allowlisting prevent it?',
            'Why should services throw `AppError` instead of calling `res.status()` directly?',
            'What belongs in server logs versus the client `500` JSON body?',
          ],
          completionTask: 'Verify malformed bodies, bad UUIDs, and unexpected fields return structured `400` responses with zero stack traces.',
          refLessonId: 'csf-rest-api-data-validation',
          resources: [
            { type: 'lesson', label: 'Data Validation', refId: 'csf-rest-api-data-validation' },
            { type: 'lesson', label: 'Error Handling & Response Formats', refId: 'csf-rest-api-error-handling' },
          ],
        },
        {
          id: 'lp-s10-d19',
          orderIndex: 19,
          dayNumber: 19,
          title: 'Core Domain Service & Atomic Write Logic',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Implement the hardest business rule inside your service layer wrapped in a database transaction.',
          explanation:
            'Every standout portfolio project has one slice of real domain logic beyond plain CRUD—for example, preventing overlapping reservations, enforcing valid approval state transitions, or recalculating ledger balances safely. Implement that rule inside your service layer backed by an explicit database transaction (and row lock / exclusion constraint / optimistic version column) so two concurrent requests never corrupt invariants. Keep each query parameterized so user strings can never alter SQL syntax.',
          keyConcepts: [
            'Transaction boundaries keep multi-step reads and writes atomic',
            'Explicit allowed state-transition map prevents illegal status jumps',
            'Parameterized queries everywhere eliminate SQL injection completely',
            'Handling unique/exclusion violation DB codes explicitly as `409 Conflict`',
          ],
          examples: [
            {
              title: 'Atomic State Transition Guard in SQL',
              body: 'Prevent two admins or users from racing across the same status transition.',
              language: 'typescript',
              code: `export async function transitionBooking(
  db: Pool,
  bookingId: string,
  fromStatuses: string[],
  toStatus: string
) {
  const result = await db.query(
    \`UPDATE bookings
     SET status = $1, updated_at = NOW()
     WHERE id = $2 AND status = ANY($3::text[])
     RETURNING id, status, updated_at\`,
    [toStatus, bookingId, fromStatuses]
  );
  if (result.rowCount === 0) {
    throw new AppError(409, 'INVALID_TRANSITION', 'Booking state already changed or does not exist.');
  }
  return result.rows[0];
}`,
              explanation:
                'Putting `AND status = ANY($3)` right inside the `UPDATE` predicate eliminates the race between reading current status and updating it.',
            },
          ],
          practiceTask:
            'Implement your core P0 write endpoint + domain service rule inside a transaction, then fire two simultaneous `POST`/`PATCH` calls against the same resource to prove only one wins.',
          commonMistakes: [
            'Doing `SELECT` status in JS, checking `if (row.status === "PENDING")`, then running `UPDATE` without a transaction or conditional `WHERE`.',
            'Interpolating variables directly into SQL template strings.',
            'Leaving multi-step writes outside a transaction so a crash halfway through leaves orphan rows.',
          ],
          quickRevision: [
            'Why is a conditional `UPDATE ... WHERE status = $old` safer than read-then-update?',
            'Which PostgreSQL constraint/error should map to HTTP `409 Conflict`?',
            'Why must database calls always use bound parameters?',
          ],
          completionTask: 'Fire two concurrent requests via `Promise.all` or shell script and verify invariant holds with one `201/200` and one `409`.',
        },
        {
          id: 'lp-s10-d20',
          orderIndex: 20,
          dayNumber: 20,
          title: 'Filtering, Sorting, Pagination & Health Endpoint',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Implement safe allowlisted sorting/filtering, bounded pagination, and a real `/api/health` readiness check.',
          explanation:
            'Unbounded `SELECT * FROM items` endpoints work with 10 seed rows and fall over once real data grows. Cap every list endpoint with a hard maximum page size (e.g., `limit <= 50`), map user-supplied sort keys through an explicit server-side allowlist (never concatenate `ORDER BY ${req.query.sort}`), and return pagination metadata (`items`, `page`, `pageSize`, `total`). Add a lightweight `GET /api/health` endpoint checking database connectivity (`SELECT 1`) so deployment platforms can verify readiness automatically.',
          keyConcepts: [
            'Bounded `page`/`limit` defaults and hard server max (offset or cursor pagination)',
            'Strict allowlist map for dynamic `ORDER BY` columns and directions',
            'Consistent list response envelope containing items + pagination metadata',
            'Liveness/readiness health endpoint executing lightweight `SELECT 1` check',
          ],
          examples: [
            {
              title: 'Safe Sort Allowlist & Bounded Pagination',
              body: 'Prevent SQL injection through dynamic sort query parameters.',
              language: 'typescript',
              code: `const SORT_COLUMNS: Record<string, string> = {
  newest: 'created_at DESC',
  name: 'name ASC',
  category: 'category ASC, name ASC',
};

export function parseListQuery(q: Record<string, unknown>) {
  const page = Math.max(1, Number(q.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(q.limit) || 20));
  const sortSql = SORT_COLUMNS[String(q.sort ?? 'newest')] ?? SORT_COLUMNS.newest;
  return { page, limit, offset: (page - 1) * limit, sortSql };
}`,
              explanation:
                'Parameterized placeholders cannot replace SQL identifiers like column names, so a hardcoded dictionary lookup is mandatory for safe dynamic sorting.',
            },
          ],
          practiceTask:
            'Add bounded pagination, search/status filtering, allowlisted sorting, and `GET /api/health` (returning `503` if DB check fails).',
          commonMistakes: [
            'Allowing `?limit=100000` or negative offsets on public list endpoints.',
            'Concatenating `?sort=` directly into `ORDER BY` SQL strings (classic SQL injection!).',
            'Returning `{ ok: true }` statically from `/health` even when the database connection is dead.',
          ],
          quickRevision: [
            'Why cannot SQL query parameters (`$1`) be used for `ORDER BY` column names?',
            'When does cursor pagination outperform `OFFSET` pagination?',
            'What status code should `/api/health` return if the DB ping fails?',
          ],
          completionTask: 'Test `?limit=999` (clamped to 50), `?sort=bad;DROP` (safely defaulted), and `/api/health`.',
          refLessonId: 'csf-rest-api-pagination-strategies',
          resources: [
            { type: 'lesson', label: 'Pagination Strategies', refId: 'csf-rest-api-pagination-strategies' },
            { type: 'lesson', label: 'Filtering & Sorting', refId: 'csf-rest-api-filtering-sorting' },
          ],
        },
        {
          id: 'lp-s10-d21',
          orderIndex: 21,
          dayNumber: 21,
          title: 'Milestone 4 Review: API Security & Curl Smoke Script',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Script repeatable HTTP contract checks across every P0 route and lock Milestone 4.',
          explanation:
            'Before connecting the React UI, exercise every backend endpoint directly using a small committed smoke script (`curl` or Node `fetch`). Testing directly at the HTTP layer proves your API works cleanly for *any* client, exposes missing `401`/`403`/`404`/`409` branches immediately, and removes frontend guesswork during integration week. Verify security basics now too: rate limits on auth routes, CORS restricted to expected origins, and security headers enabled.',
          keyConcepts: [
            'Repeatable HTTP smoke suite covering every P0 route and failure code',
            'Verifying authz (`401`/`403`) directly with unauthenticated and wrong-role calls',
            'Checking CORS allowlist, payload size limit (`express.json({ limit: "100kb" })`), and headers',
            'Eliminating backend bugs before starting frontend wiring',
          ],
          examples: [
            {
              title: 'Quick Shell API Verification Script',
              body: 'Check status codes deterministically in under 5 seconds.',
              language: 'bash',
              code: `#!/usr/bin/env bash
set -euo pipefail
BASE="\${API_URL:-http://127.0.0.1:4000}"

check_status() {
  local expected="$1"; shift
  local code
  code="$(curl -s -o /dev/null -w "%{http_code}" "$@")"
  [[ "$code" == "$expected" ]] || { echo "FAIL: expected $expected got $code ($*)"; exit 1; }
  echo "OK $code $*"
}

check_status 200 "$BASE/api/health"
check_status 401 "$BASE/api/bookings"
check_status 404 "$BASE/api/equipment/00000000-0000-0000-0000-000000000000"`,
              explanation:
                'Automating a tiny smoke script protects you from accidentally breaking auth guards or status codes during later refactors.',
            },
          ],
          practiceTask:
            'Save and run `scripts/smoke-api.sh` checking at least 8 assertions across health, auth failure, ownership check, validation `400`, missing `404`, and conflict `409`. Tag `milestone-4-api`.',
          commonMistakes: [
            'Only testing endpoints visually through the React app, masking broken `403`/`400` contracts.',
            'Leaving `cors({ origin: "*" })` combined with `credentials: true` (invalid and dangerous).',
            'Forgetting body-size limits, allowing giant JSON payloads to exhaust server memory.',
          ],
          quickRevision: [
            'Why test endpoints with `curl`/script before wiring up the frontend?',
            'Why is `Access-Control-Allow-Origin: *` incompatible with credentialed cookie requests?',
            'What status code verifies an unauthenticated vs unauthorized (wrong-role) call?',
          ],
          completionTask: 'Run `scripts/smoke-api.sh` cleanly with 0 failures and tag `milestone-4-api`.',
          refLessonId: 'csf-rest-api-security-best-practices',
          resources: [
            { type: 'lesson', label: 'Security Best Practices For REST APIs', refId: 'csf-rest-api-security-best-practices' },
            { type: 'lesson', label: 'Common CURL Commands', refId: 'csf-rest-api-curl-examples' },
          ],
        },
      ],
    },
    {
      id: 'lp-s10-m05',
      orderIndex: 5,
      title: 'Frontend Integration & Authentication',
      dayRange: 'Days 22–27',
      summary: 'Connect your typed API client, build real auth flows, guard routes, wire CRUD forms with all 5 UI states, and polish responsive UX.',
      estimatedMinutes: 360,
      assessmentNote: 'Milestone 5 Gate: Complete full browser user flows across sign-up/login/logout, create/edit/cancel, RBAC screens, and page refreshes.',
      lessons: [
        {
          id: 'lp-s10-d22',
          orderIndex: 22,
          dayNumber: 22,
          title: 'Typed API Client & Auth Context Foundation',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Centralize HTTP requests, credentials, error normalization, and active-user session loading in one frontend layer.',
          explanation:
            'Scattering raw `fetch("http://localhost:4000/...")` URLs across 15 React components creates duplication, hardcoded hosts, and inconsistent error handling. Build one thin `apiClient` module reading `VITE_API_BASE_URL` (or same-origin `/api` proxy), sending `credentials: "include"`, normalizing `{ error: { code, message, fieldErrors } }` into a typed `ApiError`, and surfacing global `401` expiry gracefully. Layer an `AuthProvider` on top that calls `GET /api/auth/me` once on boot so hard refreshes preserve identity cleanly.',
          keyConcepts: [
            'Single `apiClient` wrapper handling base URL, cookies, JSON headers, and `ApiError`',
            'Never hardcode `localhost` URLs inside feature components',
            'Bootstrapping auth state via `/api/auth/me` with explicit `loading` gate to prevent flicker',
            'Separating `status === "loading"` from `status === "unauthenticated"`',
          ],
          examples: [
            {
              title: 'Typed Frontend `ApiError` & Client Helper',
              body: 'Every component handles server validation errors cleanly with IntelliSense.',
              language: 'typescript',
              code: `export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public fieldErrors?: Record<string, string>
  ) {
    super(message);
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(\`\${import.meta.env.VITE_API_URL ?? ''}\${path}\`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...init.headers },
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const err = data?.error;
    throw new ApiError(res.status, err?.code ?? 'HTTP_ERROR', err?.message ?? 'Request failed', err?.fieldErrors);
  }
  return data as T;
}`,
              explanation:
                'Checking `res.json().catch(() => null)` ensures an HTML `502` proxy page never masks the real HTTP status code with a `SyntaxError`.',
            },
          ],
          practiceTask:
            'Create `src/lib/api.ts` and `src/features/auth/AuthContext.tsx` loading `/api/auth/me` on mount without flashing the login screen before the check resolves.',
          commonMistakes: [
            'Defaulting `user = null` without a separate `isLoading` flag, briefly redirecting logged-in users to `/login` on every page refresh.',
            'Sending `credentials: "include"` on only half the fetch calls so cookies vanish on `POST` mutations.',
            'Storing sensitive server secrets in `VITE_*` variables (every `VITE_` var is bundled publicly into client JS!).',
          ],
          quickRevision: [
            'Why are `VITE_*` or `NEXT_PUBLIC_*` environment variables never safe for API secrets?',
            'Why must auth context distinguish `loading` from `unauthenticated`?',
            'What happens if a `502` returns HTML and you run `await res.json()` unguarded?',
          ],
          completionTask: 'Refresh a logged-in page and verify zero login flicker and clean session restoration.',
        },
        {
          id: 'lp-s10-d23',
          orderIndex: 23,
          dayNumber: 23,
          title: 'Sign-Up, Login, Logout & Protected Route Guards',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Implement end-to-end auth forms, safe `?next=` redirects, role-gated UI routes, and clean logout cleanup.',
          explanation:
            'Connect your registration, login, and logout views cleanly to your real backend auth endpoints. Remember that client-side `<ProtectedRoute>` and hiding Admin buttons are purely *UX conveniences*—real authorization always lives on the backend API. On logout, clear in-memory cached queries/user data immediately so the next person using the same shared browser never briefly sees stale private rows via Back navigation. Validate `?next=` redirect strings strictly so login cannot redirect users to external phishing domains.',
          keyConcepts: [
            'Client route guards improve UX; server API guards enforce actual security',
            'Clearing cached server data on logout / account switch',
            'Safe relative-path validation for post-login `?next=` redirects',
            'Accessible inline error messaging without revealing whether an email exists on forgot-password',
          ],
          examples: [
            {
              title: 'Safe Relative Redirect Helper',
              body: 'Prevent open-redirect attacks via crafted `?next=//evil.example` links.',
              language: 'typescript',
              code: `export function getSafeNextPath(raw: string | null, fallback = '/'): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\\\')) {
    return fallback;
  }
  return raw;
}`,
              explanation:
                'Browser URL parsers treat protocol-relative `//evil.example` as an external host, so checking `startsWith("/")` alone is not sufficient.',
            },
          ],
          practiceTask:
            'Build `/login`, `/register`, `<ProtectedRoute>`, `<AdminRoute>`, and logout cleanup, testing both direct deep-link refresh and non-admin navigation to `/admin`.',
          commonMistakes: [
            'Checking only `next.startsWith("/")`, allowing `//evil.example` open redirects.',
            'Leaving React Query or context state populated after logout so the previous user’s list flashes for 200ms.',
            'Thinking hiding the "Approve" button prevents a member from calling `PATCH /api/bookings/:id/approve` via curl.',
          ],
          quickRevision: [
            'Why is `next.startsWith("/")` alone vulnerable to open redirects?',
            'If `<AdminRoute>` redirects non-admins away, why must the API still check `role === "ADMIN"`?',
            'What client state must be cleared on logout?',
          ],
          completionTask: 'Verify guest deep-link redirect, login, refresh, logout, and non-admin access blocking end-to-end.',
          refLessonId: 'csf-system-design-auth',
          resources: [
            { type: 'lesson', label: 'Authentication & Authorization', refId: 'csf-system-design-auth' },
          ],
        },
        {
          id: 'lp-s10-d24',
          orderIndex: 24,
          dayNumber: 24,
          title: 'Wiring Read Views: Search, Filters & 5-State Polish',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Connect catalog/list and detail screens to live API endpoints with URL-synced filters and all five UI states.',
          explanation:
            'Replace any temporary mock fixtures completely with live API queries now. Synchronize active search text, category filter, sort order, and page number directly into URL search parameters so users can share filtered links and survive refreshes naturally. Wire debounce + `AbortController` cancellation on search inputs so fast typing never paints stale responses over newer results, and implement every loading skeleton, filtered empty state, error retry banner, and populated view you designed in Milestone 2.',
          keyConcepts: [
            'Zero leftover hardcoded mock arrays in production UI views',
            'URL query params as single source of truth for filters, sort, and page',
            'Aborting stale search fetches + debouncing rapid keystrokes',
            'Distinct copy and CTA for first-time empty vs no-filter-match empty',
          ],
          examples: [
            {
              title: 'Cancellation-Safe Effect Pattern for List Fetching',
              body: 'Prevent out-of-order responses when users switch filters quickly.',
              language: 'typescript',
              code: `useEffect(() => {
  const controller = new AbortController();
  setStatus('loading');
  apiRequest<{ items: Equipment[]; total: number }>(\`/api/equipment?\${queryString}\`, {
    signal: controller.signal,
  })
    .then((data) => {
      setItems(data.items);
      setTotal(data.total);
      setStatus('ready');
    })
    .catch((err) => {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError(err.message);
      setStatus('error');
    });
  return () => controller.abort();
}, [queryString]);`,
              explanation:
                'Returning `controller.abort()` guarantees an earlier slower filter request never overwrites the UI after the user selects a newer filter.',
            },
          ],
          practiceTask:
            'Wire your main catalog/list and detail routes to live endpoints with URL-synced filters, pagination controls, skeletons, empty states, and retry buttons.',
          commonMistakes: [
            'Keeping a hidden fallback mock array that quietly displays fake data when the API crashes.',
            'Forgetting to reset `page` back to `1` when changing a search query or category filter.',
            'Showing an error banner whenever `AbortController` cancels an obsolete keystroke request.',
          ],
          quickRevision: [
            'Why reset pagination to `page=1` whenever a filter changes?',
            'Why is showing mock fallback data on API error risky in production apps?',
            'How does `AbortController` inside `useEffect` cleanup stop race conditions?',
          ],
          completionTask: 'Refresh filtered page 2, simulate an API outage (confirm Retry works), and confirm empty search state shows Clear Filters.',
        },
        {
          id: 'lp-s10-d25',
          orderIndex: 25,
          dayNumber: 25,
          title: 'Wiring Create, Edit & Destructive Mutations Safely',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Connect forms to `POST`/`PATCH`/`DELETE` endpoints with in-flight guards, field errors, and draft preservation.',
          explanation:
            'Write flows shape how trustworthy an application feels. Disable the submit button while submitting (displaying `"Saving…"` / `"Requesting…"`), map server-side `fieldErrors` straight underneath the matching inputs, preserve every typed value when a request fails with `400` or `409`, and refresh authoritative server data upon success. For destructive operations like deleting or canceling a record, display a clear native `<dialog>` confirmation stating the exact consequence rather than using browser `confirm()`.',
          keyConcepts: [
            'In-flight `isSubmitting` guard prevents double-click duplicate writes',
            'Mapping backend `fieldErrors` directly to accessible input descriptions',
            'Preserving user form drafts on `400`/`409`/`500` errors',
            'Re-fetching or updating cache cleanly from server-confirmed response',
          ],
          examples: [
            {
              title: 'Accessible Field Error Binding Pattern',
              body: 'Surface server validation inline right beside the offending control.',
              language: 'tsx',
              code: `<div>
  <label htmlFor="start-at">Start time</label>
  <input
    id="start-at"
    name="startAt"
    type="datetime-local"
    value={startAt}
    onChange={(e) => setStartAt(e.target.value)}
    aria-invalid={Boolean(fieldErrors.startAt)}
    aria-describedby={fieldErrors.startAt ? 'start-at-error' : undefined}
  />
  {fieldErrors.startAt && (
    <p id="start-at-error" role="alert">{fieldErrors.startAt}</p>
  )}
</div>`,
              explanation:
                'Pairing `aria-invalid` with `aria-describedby` and `role="alert"` makes validation failures immediately discoverable to both sighted and screen-reader users.',
            },
          ],
          practiceTask:
            'Wire all P0 create, update, approve/reject, and cancel/delete flows with disabled pending buttons, field-level server errors, draft retention on `409`, and explicit confirmation dialogs.',
          commonMistakes: [
            'Clearing form state unconditionally inside `finally` instead of only inside the success path.',
            'Mutating local array state optimistically on `DELETE` without rolling back when the server returns `403` or `500`.',
            'Using `window.confirm()` instead of an accessible in-app dialog showing domain context.',
          ],
          quickRevision: [
            'Why should form inputs clear only after a confirmed `2xx` response?',
            'What must happen to an optimistic UI update if the API request fails?',
            'Which ARIA attributes connect a field error message to its `<input>`?',
          ],
          completionTask: 'Trigger a real `409` conflict and a `400` validation error in the UI and confirm drafts stay intact with clear messaging.',
        },
        {
          id: 'lp-s10-d26',
          orderIndex: 26,
          dayNumber: 26,
          title: 'Responsive, Keyboard & Visual Polish Pass',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Eliminate layout glitches, awkward wrapping, missing focus states, and console warnings across devices.',
          explanation:
            'Now that real data powers every screen, test ugly real-world strings: a 65-character equipment title, zero-result tables, narrow 360px phones, tablet portrait, and widescreen monitors. Check the browser console for zero React key warnings, zero unhandled Promise rejections, and zero failed asset `404`s. Walk the entire core journey strictly with `Tab`, `Enter`, and `Escape`—polished focus rings and clean responsive rhythm instantly elevate a portfolio app above rushed prototypes.',
          keyConcepts: [
            'Stress-testing with extra-long names, empty notes, and multi-digit counts',
            'Zero console errors, zero React key warnings, zero missing image/font `404`s',
            'Full keyboard pass including modal Escape dismissal and focus return',
            'Checking contrast, sticky header offsets, and mobile touch targets (>= 44px)',
          ],
          examples: [
            {
              title: 'Quick Overflow & Image Audit Snippet (DevTools)',
              body: 'Spot elements overflowing narrow viewports or images missing alt text fast.',
              language: 'javascript',
              code: `const overflows = [...document.querySelectorAll('*')].filter(
  (el) => el.getBoundingClientRect().right > window.innerWidth + 1
);
const missingAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt'));
console.log({ overflowCount: overflows.length, overflows: overflows.slice(0, 5), missingAlt });`,
              explanation:
                'Running this 5-line check at 360px catches hidden table or code-block overflows before reviewers ever open your app on a phone.',
            },
          ],
          practiceTask:
            'Run the DevTools overflow + `alt` check at 360px, 768px, and 1280px, test full keyboard flow, fix every console warning, and seed one extra-long test title to confirm graceful wrapping.',
          commonMistakes: [
            'Testing only crisp 2-word seed titles that never wrap onto multiple lines.',
            'Ignoring React hydration or missing `key` warnings in DevTools console.',
            'Forgetting to return focus back to the trigger button after closing a modal dialog.',
          ],
          quickRevision: [
            'Why test layouts with abnormally long real-world titles?',
            'Where should keyboard focus move when a modal closes?',
            'What console issues should always be zero before sharing a live URL?',
          ],
          completionTask: 'Save clean pass notes with 0 overflows, 0 missing `alt` attributes, and 0 console warnings.',
        },
        {
          id: 'lp-s10-d27',
          orderIndex: 27,
          dayNumber: 27,
          title: 'Milestone 5 Review: Full Vertical Walkthrough',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Walk every P0 acceptance criterion from Milestone 1 through the live browser UI and tag Milestone 5.',
          explanation:
            'Return straight to `docs/prd.md` and test every single Given/When/Then acceptance criterion manually inside an incognito browser window using a clean database state. Note every paper cut—confusing redirect, laggy feedback, stale list count, or vague message—and triage fixes immediately while context is fresh. Tagging Milestone 5 marks your app functionally complete end-to-end before entering dedicated testing and deployment.',
          keyConcepts: [
            'Clean-browser incognito walkthrough eliminates stale-cache illusions',
            'Checking every Milestone 1 AC line item explicitly (Pass / Bug)',
            'Fixing P0 functional bugs now before investing in CI and deploy scripts',
            'Logging minor nice-to-haves under V2 instead of delaying launch',
          ],
          examples: [
            {
              title: 'AC Verification Trace Table',
              body: 'Prove requirements actually match shipped behavior.',
              language: 'markdown',
              code: `| AC ID | Scenario Tested | Browser Result | Follow-up |
|---|---|---|---|
| AC-1 | Overlapping slot submission | PASS — 409 banner + draft preserved | Add automated integration test (Day 29) |
| AC-2 | Member opens /admin/approvals | PASS — redirected + API returns 403 | Add RBAC test (Day 29) |`,
              explanation:
                'Linking manual verification straight into Day 29 automated tests avoids duplicating effort.',
            },
          ],
          practiceTask:
            'Execute every AC in an incognito window against a freshly seeded database, fix any P0 bug found, update the verification table, and tag `milestone-5-integrated`.',
          commonMistakes: [
            'Skipping incognito mode and missing cookie/first-visit issues masked by cached state.',
            'Trying to start deployment while a core CRUD flow still silently drops errors.',
            'Deleting unfinished AC items quietly instead of noting explicit deferral rationale.',
          ],
          quickRevision: [
            'Why test Milestone 5 in a fresh incognito browser window?',
            'What should happen to minor cosmetic wishes found during the Milestone 5 gate?',
            'How does the AC trace table feed directly into Module 6 testing?',
          ],
          completionTask: 'Record 100% P0 AC pass status in `docs/prd.md` and tag `milestone-5-integrated`.',
        },
      ],
    },
    {
      id: 'lp-s10-m06',
      orderIndex: 6,
      title: 'Testing & Debugging',
      dayRange: 'Days 28–31',
      summary: 'Build focused unit, API integration, and browser E2E tests, plus repeatable debugging habits for real regressions.',
      estimatedMinutes: 240,
      assessmentNote: 'Milestone 6 Gate: Automated unit + API integration + 1 critical E2E flow run deterministically with one command.',
      lessons: [
        {
          id: 'lp-s10-d28',
          orderIndex: 28,
          dayNumber: 28,
          title: 'Unit Testing Core Domain Logic & Edge Cases',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Write crisp, isolated unit tests targeting your domain rules, parsers, and boundary conditions.',
          explanation:
            'Resist chasing arbitrary 100% coverage metrics on trivial getters—focus unit tests where pure business logic and subtle edge cases live: time-overlap checks, price/fee math, state-transition guards, redirect validators, and schema parsers. Follow Arrange–Act–Assert structure with descriptive test names explaining the exact invariant under test, and inject clocks (`now: Date`) as arguments rather than relying on flaky wall-clock time inside tests.',
          keyConcepts: [
            'Testing trophy mindset: focus on high-value invariants over getter noise',
            'Arrange–Act–Assert structure with behavior-focused test names',
            'Boundary cases: empty inputs, exact touching edges (`12:00`–`12:00`), DST/UTC, negatives',
            'Injecting dependencies like `now()` to keep tests deterministic forever',
          ],
          examples: [
            {
              title: 'Edge-Case Overlap Check Unit Tests',
              body: 'Explicitly verify touching intervals do NOT conflict.',
              language: 'typescript',
              code: `import assert from 'node:assert/strict';
import test from 'node:test';

function rangesOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number) {
  return aStart < bEnd && bStart < aEnd;
}

test('back-to-back bookings touching at boundary do not overlap', () => {
  assert.equal(rangesOverlap(10, 12, 12, 14), false);
});

test('partial overlap returns true', () => {
  assert.equal(rangesOverlap(10, 13, 12, 15), true);
});`,
              explanation:
                'Testing the exact touching boundary (`10–12` vs `12–14`) immediately catches classic off-by-one `<=` bugs.',
            },
          ],
          practiceTask:
            'Write 8+ deterministic unit tests covering your core domain rules, validators, and edge cases using Node test runner, Vitest, or pytest.',
          commonMistakes: [
            'Writing tests that duplicate implementation code line-for-line rather than asserting observable behavior.',
            'Using `new Date()` directly inside tests, creating midnight/timezone flakiness.',
            'Mocking every helper aggressively until tests pass even when real contracts are broken.',
          ],
          quickRevision: [
            'Why check `aStart < bEnd && bStart < aEnd` instead of `<=` for slot bookings?',
            'What makes a unit test "deterministic"?',
            'Which parts of a codebase give the highest ROI for unit tests?',
          ],
          completionTask: 'Run `npm test` (or equivalent) cleanly with all 8+ unit tests passing offline in < 2 seconds.',
        },
        {
          id: 'lp-s10-d29',
          orderIndex: 29,
          dayNumber: 29,
          title: 'API Integration Tests Against a Real Test Database',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Test full HTTP request-to-SQL flows including auth, ownership enforcement, validation, and concurrency.',
          explanation:
            'Unit tests cannot prove your SQL syntax, migrations, Express middleware order, or cookie attributes actually work together. API integration tests boot your real app router against an isolated test database (never production!), truncate or roll back state between tests, and verify status codes and persisted rows across happy paths, `401`/`403` access control, `400` malformed inputs, and `409` concurrent conflict races.',
          keyConcepts: [
            'Testing real middleware + SQL constraints instead of faking the DB layer',
            'Strict isolated test database URL asserted before truncation/cleanup',
            'Security regression tests: unauthenticated `401`, wrong-user IDOR `403`, bad input `400`',
            'Testing real concurrent `Promise.all` requests against database invariants',
          ],
          examples: [
            {
              title: 'Safety-Guarded Integration Test Setup',
              body: 'Prevent any accidental run against a live or shared database.',
              language: 'typescript',
              code: `const testDbUrl = process.env.TEST_DATABASE_URL;
if (!testDbUrl || !/test/i.test(testDbUrl)) {
  throw new Error('TEST_DATABASE_URL must be set and reference an isolated test database.');
}

// Verify member A cannot cancel member B's booking (IDOR check)
const res = await fetch(\`\${baseUrl}/api/bookings/\${memberBBookingId}\`, {
  method: 'DELETE',
  headers: { Cookie: memberACookie },
});
assert.equal(res.status, 403);`,
              explanation:
                'One IDOR integration test guards your most dangerous authorization mistake permanently across every future commit.',
            },
          ],
          practiceTask:
            'Write 6+ API integration tests covering create, list pagination, validation `400`, unauthenticated `401`, cross-user IDOR `403`, and conflict `409` against an isolated test DB.',
          commonMistakes: [
            'Mocking the database pool inside integration tests, missing broken SQL column names or missing constraints.',
            'Running tests against the dev database so leftover rows cause flaky test ordering.',
            'Omitting negative security tests (cross-user access, admin-only endpoint hit by regular user).',
          ],
          quickRevision: [
            'What bugs do API integration tests catch that pure unit tests miss?',
            'Why assert `/test/i` on `TEST_DATABASE_URL` before running truncations?',
            'Which two negative auth tests belong in every multi-user API suite?',
          ],
          completionTask: 'Pass all 6+ integration tests cleanly on a fresh migrated test DB.',
          refLessonId: 'csf-rest-api-api-testing',
          resources: [
            { type: 'lesson', label: 'Testing REST APIs', refId: 'csf-rest-api-api-testing' },
          ],
        },
        {
          id: 'lp-s10-d30',
          orderIndex: 30,
          dayNumber: 30,
          title: 'End-to-End Smoke Flow & Systematic Debugging Playbook',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Automate one critical browser journey and build a disciplined root-cause debugging workflow.',
          explanation:
            'One fast Playwright (or browser E2E) smoke test that logs in, completes the primary domain workflow, refreshes the page, and asserts persistence proves frontend, API, cookies, CORS, and DB stay wired together. Equally valuable is your debugging reflex when something breaks: reproduce consistently first, isolate which layer failed (UI state, Network request/response, server log, or SQL query), inspect actual values rather than guessing, write the minimal failing regression test, and verify the root-cause fix.',
          keyConcepts: [
            'Narrow, high-value E2E tests covering critical journeys (not 50 brittle layout specs)',
            'Using accessible role selectors (`getByRole("button", { name: ... })`) instead of fragile XPath',
            'Four-step debugging loop: Reproduce -> Isolate Layer -> Root Cause -> Regression Test',
            'Checking Network tab status/payloads before altering backend code',
          ],
          examples: [
            {
              title: 'Accessible End-to-End Critical Journey Outline',
              body: 'Role-based locators resist harmless CSS refactors.',
              language: 'typescript',
              code: `// Outline using accessible locators (e.g., Playwright)
await page.goto('/login');
await page.getByLabel('Email').fill('member@example.com');
await page.getByLabel('Password').fill(testPassword);
await page.getByRole('button', { name: 'Sign in' }).click();

await page.getByRole('link', { name: 'Oscilloscope Lab Kit #2' }).click();
await page.getByRole('button', { name: 'Request Time Slot' }).click();
await page.reload();
await page.getByText('Pending').waitFor();`,
              explanation:
                'Reloading right before the final assertion proves the write genuinely persisted in SQL rather than living only inside React state.',
            },
          ],
          practiceTask:
            'Implement 1 automated E2E smoke test covering login -> primary workflow -> page reload -> logout, and document one real bug you diagnosed with root cause and regression check.',
          commonMistakes: [
            'Adding `sleep(2000)` waits inside E2E tests instead of waiting for visible role/text state.',
            'Changing three files blindly during debugging instead of isolating the failing layer first.',
            'Skipping `page.reload()` in E2E write tests, failing to verify backend persistence.',
          ],
          quickRevision: [
            'Why use `getByRole` / `getByLabel` instead of CSS class selectors in E2E tests?',
            'Why reload the page inside a write-flow E2E test?',
            'What are the four steps of systematic root-cause debugging?',
          ],
          completionTask: 'Run your critical E2E journey cleanly twice in a row with zero `sleep()` hacks.',
        },
        {
          id: 'lp-s10-d31',
          orderIndex: 31,
          dayNumber: 31,
          title: 'Milestone 6 Review: Test Reliability & Coverage Audit',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Consolidate test commands into one clean entry point, confirm zero flakiness, and tag Milestone 6.',
          explanation:
            'A test suite nobody can run reliably gets ignored quickly. Today unifies typechecking (`tsc --noEmit`), linting, unit tests, and integration tests into predictable `package.json` scripts so CI (Module 7) simply invokes the exact commands you run locally. Run the full suite twice consecutively to catch hidden order dependencies or leftover test fixtures before calling Milestone 6 complete.',
          keyConcepts: [
            'Single command matrix: `typecheck`, `lint`, `test:unit`, `test:integration`, `test:e2e`',
            'Back-to-back test run catches leaked DB rows or global state pollution',
            'No committed `.only` or silently skipped critical tests',
            'Fast local feedback loop encourages running checks before every push',
          ],
          examples: [
            {
              title: 'Predictable Quality Scripts in `package.json`',
              body: 'Mirror local checks identically inside CI workflows.',
              language: 'json',
              code: `{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "lint": "eslint .",
    "test:unit": "vitest run tests/unit",
    "test:integration": "vitest run tests/integration",
    "test:e2e": "playwright test",
    "check": "npm run typecheck && npm run lint && npm run test:unit"
  }
}`,
              explanation:
                'When local `npm run check` matches CI exactly, you eliminate the "passed on my machine, failed on push" cycle.',
            },
          ],
          practiceTask:
            'Wire unified scripts in `package.json`, search for stray `.only`/`console.log`, run the full suite twice cleanly, and tag `milestone-6-tested`.',
          commonMistakes: [
            'Leaving `test.only(...)` committed so 90% of tests silently skip in CI.',
            'Running integration tests in parallel against one shared database table without schema/row isolation.',
            'Ignoring TypeScript warnings and lint errors until the night of deployment.',
          ],
          quickRevision: [
            'Why run the full test suite twice consecutively before tagging Milestone 6?',
            'What risk does a leftover `.only` create in CI?',
            'Why align local `npm run check` identically with CI jobs?',
          ],
          completionTask: 'Pass `typecheck`, `lint`, `test:unit`, and `test:integration` twice consecutively and tag `milestone-6-tested`.',
        },
      ],
    },
    {
      id: 'lp-s10-m07',
      orderIndex: 7,
      title: 'Git, GitHub & Deployment',
      dayRange: 'Days 32–36',
      summary: 'Organize clean Git history, automate CI pipelines, build production artifacts, configure cloud env secrets, and verify rollback-safe deploys.',
      estimatedMinutes: 300,
      assessmentNote: 'Milestone 7 Gate: Live production URL deployed from green CI with verified health endpoint, HTTPS, and zero leaked secrets.',
      lessons: [
        {
          id: 'lp-s10-d32',
          orderIndex: 32,
          dayNumber: 32,
          title: 'Clean Git History, Conventional Commits & Branch Hygiene',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Structure focused feature branches, meaningful commit messages, and a clean secret-free repository.',
          explanation:
            'Hiring engineers routinely skim `git log --oneline` when evaluating a candidate’s repo. A history full of `"fix"`, `"wip"`, `"asdf"`, and 3,000-line `"final commit"` snapshots tells reviewers nothing about how you work. Use short-lived feature branches, Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`) explaining *why* a change exists, and inspect `git diff --staged` before every commit so stray debug files or `.env` secrets never sneak into history.',
          keyConcepts: [
            'Atomic commits grouped by logical intent (avoid mixing refactor + feature)',
            'Conventional Commit prefixes: `feat:`, `fix:`, `test:`, `docs:`, `chore:`',
            'Checking `git status` and `git diff --staged` before committing',
            'Scanning repo history for accidental committed secrets or build artifacts',
          ],
          examples: [
            {
              title: 'Readable Engineering Commit History',
              body: 'Compare scannable history against noisy dumps.',
              language: 'bash',
              code: `feat(bookings): enforce atomic overlap check in transaction
test(bookings): add concurrent double-booking integration test
fix(auth): validate same-origin relative ?next= login redirect
docs(adr): record HttpOnly cookie session tradeoff (ADR-001)
chore(ci): run typecheck, lint, and tests on pull requests`,
              explanation:
                'Every line communicates scope and intent cleanly in under 72 characters.',
            },
          ],
          practiceTask:
            'Audit your `.gitignore` and tracked files (`git ls-files`), remove any accidentally tracked build output, open one PR-style feature branch merge on GitHub, and verify zero secrets exist in history.',
          commonMistakes: [
            'Deleting `.env` in a later commit without rotating the key (old Git commits stay readable forever!).',
            'Committing `node_modules/`, `dist/`, `.DS_Store`, or large raw database dumps.',
            'Force-pushing over shared `main` history when resolving simple merge conflicts.',
          ],
          quickRevision: [
            'If you accidentally commit an API key and delete it in the next commit, is it safe? What must you do?',
            'What makes a commit "atomic"?',
            'Why inspect `git diff --staged` before committing?',
          ],
          completionTask: 'Verify `git ls-files` contains zero secrets/build outputs and `git log --oneline -n 10` reads cleanly.',
        },
        {
          id: 'lp-s10-d33',
          orderIndex: 33,
          dayNumber: 33,
          title: 'GitHub Actions CI Pipeline (Typecheck, Lint, Test & Build)',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Automate deterministic CI checks on every push and pull request with least-privilege permissions.',
          explanation:
            'A green CI badge backed by real checks proves discipline: every push automatically installs exact lockfile dependencies (`npm ci`), typechecks, lints, runs unit and integration tests (against an ephemeral CI Postgres service if needed), and verifies the production build succeeds cleanly from scratch. Pin job permissions to `contents: read` (least privilege), set timeouts so hung jobs do not burn minutes, and cache package manager artifacts for snappy runs.',
          keyConcepts: [
            'Using `npm ci` (strict lockfile reproducibility) over `npm install` in CI',
            'Least-privilege `permissions: { contents: read }` workflow security',
            'Spinning up an ephemeral Postgres service container for integration tests',
            'Running exact same commands (`typecheck`, `lint`, `test`, `build`) as locally',
          ],
          examples: [
            {
              title: 'Minimal Hardened GitHub Actions Workflow',
              body: 'Verifies clean-clone reproducibility on every PR and `main` push.',
              language: 'yaml',
              code: `name: CI
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  verify:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run test:unit
      - run: npm run build`,
              explanation:
                'Running `npm run build` inside CI catches case-sensitive Linux import-path errors (`./Header` vs `./header`) before deployment breaks.',
            },
          ],
          practiceTask:
            'Commit `.github/workflows/ci.yml`, push to GitHub, verify every step turns green, and confirm a deliberate lint/type error blocks a PR check.',
          commonMistakes: [
            'Using `npm install` in CI, silently drifting versions away from `package-lock.json`.',
            'Testing exclusively on macOS/Windows locally and missing Linux case-sensitive filename import bugs.',
            'Omitting `timeout-minutes` or passing unnecessary write permissions to `GITHUB_TOKEN`.',
          ],
          quickRevision: [
            'Why prefer `npm ci` over `npm install` in CI workflows?',
            'What macOS/Windows bug does Linux CI catch immediately on imports?',
            'Why set `permissions: { contents: read }` on CI workflows?',
          ],
          completionTask: 'Push `.github/workflows/ci.yml` and confirm a clean green CI run on `main`.',
        },
        {
          id: 'lp-s10-d34',
          orderIndex: 34,
          dayNumber: 34,
          title: 'Production Builds, Environment Separation & Config Validation',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Separate dev and prod configs cleanly, build optimized static bundles, and verify production startup locally.',
          explanation:
            'Development servers optimize for hot reload, whereas production builds minify bundles, strip dev tooling, bind to `process.env.PORT`, enforce `NODE_ENV=production` cookies (`Secure`, `HttpOnly`), and read every host URL and secret from runtime environment variables—never hardcoded defaults. Before pushing to any cloud provider, run the *exact* production build and start command locally against a production-mode env to catch missing `dist/` imports, wrong working directories, or unbundled files immediately.',
          keyConcepts: [
            'Zero hardcoded `localhost`, fallback JWT secrets (`|| "dev-secret"`), or debug flags in prod',
            'Explicit `HOST=0.0.0.0` / `process.env.PORT` binding for container hosts',
            'Verifying `Secure` cookie flags, `trust proxy`, and production CORS origin',
            'Testing the compiled `npm run build && npm start` bundle locally before deploying',
          ],
          examples: [
            {
              title: 'Fail-Fast Production Env Guard',
              body: 'Crash clearly on boot if a required secret is absent rather than falling back silently.',
              language: 'typescript',
              code: `function requireEnv(name: string): string {
  const val = process.env[name]?.trim();
  if (!val) throw new Error(\`Missing required environment variable: \${name}\`);
  return val;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 4000),
  databaseUrl: requireEnv('DATABASE_URL'),
  sessionSecret: requireEnv('SESSION_SECRET'),
  allowedOrigin: requireEnv('APP_ORIGIN'),
};`,
              explanation:
                'Removing `|| "changeme"` fallbacks guarantees an attacker can never forge cookies using a well-known default secret left active in production.',
            },
          ],
          practiceTask:
            'Audit your codebase for hardcoded URLs or secret fallbacks, add `requireEnv` validation, run `npm run build && NODE_ENV=production npm start` locally, and verify `/api/health`.',
          commonMistakes: [
            'Leaving `process.env.JWT_SECRET || "secret"` in production code.',
            'Forgetting `app.set("trust proxy", 1)` behind a TLS-terminating platform proxy, preventing `Secure` cookies from being issued.',
            'Binding only to `127.0.0.1` inside a container when the platform routes external traffic over `0.0.0.0`.',
          ],
          quickRevision: [
            'Why is `process.env.SESSION_SECRET || "dev-secret"` dangerous?',
            'Why is `trust proxy` often required for `Secure` cookies on managed cloud hosts?',
            'Why test `npm run build && npm start` locally before deploying?',
          ],
          completionTask: 'Boot the compiled production build locally and verify missing `SESSION_SECRET` exits non-zero cleanly.',
        },
        {
          id: 'lp-s10-d35',
          orderIndex: 35,
          dayNumber: 35,
          title: 'Deploying Live Infrastructure & Managed Database',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Provision managed database, run migrations safely, deploy frontend/API, and verify live HTTPS traffic.',
          explanation:
            'Pick a straightforward, reproducible hosting target (container platform or PaaS for API, static CDN for SPA, managed PostgreSQL with SSL) and configure every secret inside the platform dashboard—never in Git. Run forward migrations deliberately as a pre-deploy step (never destructive resets!), seed only safe demo showcase accounts if the portfolio needs a reviewer login, and verify custom/platform CORS, cookie `SameSite`/`Secure` behavior, and TLS end-to-end on the real HTTPS domain.',
          keyConcepts: [
            'Managed Postgres SSL connection strings and forward-only production migrations',
            'Platform env secrets configured via dashboard/CLI, never checked into repo',
            'Same-origin proxy routing simplifies cookies, CORS, and CSRF posture',
            'Providing an isolated, non-privileged demo account if login guards core UX',
          ],
          examples: [
            {
              title: 'Production Pre-Flight Checklist',
              body: 'Walk through every live deployment dependency methodically.',
              language: 'markdown',
              code: `- [ ] Managed Postgres provisioned with automated backups enabled
- [ ] Migrations applied via \`migrate deploy\` (never \`db push --force-reset\`)
- [ ] Env vars configured: DATABASE_URL, SESSION_SECRET (32+ random bytes), APP_ORIGIN
- [ ] API \`/api/health\` returns 200 over HTTPS
- [ ] Frontend loads cleanly with zero mixed-content or CORS errors`,
              explanation:
                'Checking `migrate deploy` rather than destructive reset commands protects real data across every future deploy.',
            },
          ],
          practiceTask:
            'Deploy your database, backend API, and frontend over HTTPS, apply migrations, and record the live URL and deployment config notes (zero secret values!) inside `docs/deployment.md`.',
          commonMistakes: [
            'Using destructive schema resets on deployment, wiping live demo data on every push.',
            'Hosting frontend and API on unrelated domains while wondering why `SameSite=Lax` cookies refuse to attach.',
            'Forgetting SPA rewrite fallback (`/* -> /index.html`), causing hard refreshes on `/bookings` to return `404`.',
          ],
          quickRevision: [
            'Why do SPAs need a catch-all rewrite to `/index.html` on static hosts?',
            'Why use a separate non-admin demo user instead of sharing admin credentials in a README?',
            'What happens to `HttpOnly; SameSite=Lax` cookies when API and frontend sit on completely different domains?',
          ],
          completionTask: 'Open your live HTTPS URL on a fresh incognito tab, refresh a nested route like `/bookings`, and verify 0 errors.',
        },
        {
          id: 'lp-s10-d36',
          orderIndex: 36,
          dayNumber: 36,
          title: 'Milestone 7 Review: Live Smoke Test, Logs & Rollback Drill',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Smoke-test the deployed production app, verify structured logs and rollback steps, and tag Milestone 7.',
          explanation:
            'A deployment is not finished until you verify the live production URL works cleanly from a fresh browser and phone network, check real runtime logs for unexpected warnings or slow queries, and know exactly how to roll back a bad release in under two minutes. Run your `scripts/smoke-api.sh` pointed at `API_URL=https://...`, note rollback steps clearly in `docs/deployment.md`, and verify zero personal secrets or stack traces appear in live responses.',
          keyConcepts: [
            'Live smoke verification against production HTTPS URL from desktop + mobile',
            'Structured request logging (method, path, status, durationMs, requestId — never secrets/cookies)',
            'Documented 1-step rollback procedure (platform previous release / revert commit)',
            'Checking basic monitoring / uptime alert hooks on `/api/health`',
          ],
          examples: [
            {
              title: 'Safe Structured HTTP Log Entry',
              body: 'Debug live latency spikes without leaking PII or auth tokens into logs.',
              language: 'json',
              code: `{"level":"info","requestId":"req_8f2a1c","method":"POST","path":"/api/bookings","status":201,"durationMs":48}
{"level":"warn","requestId":"req_9b10e4","method":"POST","path":"/api/bookings","status":409,"code":"SLOT_CONFLICT","durationMs":19}`,
              explanation:
                'Omitting `Authorization`, `Cookie`, and password bodies keeps operational logs completely safe to store and share during debugging.',
            },
          ],
          practiceTask:
            'Run `scripts/smoke-api.sh` against your live URL, walk login + primary flow on a mobile device, write rollback steps in `docs/deployment.md`, and tag `milestone-7-deployed`.',
          commonMistakes: [
            'Logging `req.headers` or `req.body` verbatim on `/login`, writing user passwords in plaintext into cloud logs!',
            'Testing live deployment only on the same machine with cached cookies.',
            'Shipping without verifying you know how to revert to the previous healthy release.',
          ],
          quickRevision: [
            'Which request fields must *never* be written verbatim into production logs?',
            'Why attach a unique `requestId` to logs and `5xx` error responses?',
            'How do you roll back a bad commit safely without `git push --force`?',
          ],
          completionTask: 'Complete live smoke checks (desktop + mobile), document rollback steps, and tag `milestone-7-deployed`.',
        },
      ],
    },
    {
      id: 'lp-s10-m08',
      orderIndex: 8,
      title: 'Documentation, README & Demo Prep',
      dayRange: 'Days 37–41',
      summary: 'Craft a crisp high-signal README, architecture visuals, honest trade-offs, reproducible setup guide, and tight demo script.',
      estimatedMinutes: 300,
      assessmentNote: 'Milestone 8 Gate: A peer or fresh clone can run the project in < 5 minutes using README alone and follow a 2-min demo.',
      lessons: [
        {
          id: 'lp-s10-d37',
          orderIndex: 37,
          dayNumber: 37,
          title: 'Writing a High-Signal Engineering README',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Structure a scannable README answering what it does, why it matters, how it works, and how to run it.',
          explanation:
            'Most technical reviewers spend under 45 seconds scanning your README before deciding whether to explore your code or click the live demo. Open with a crisp 2-sentence problem statement, live demo link + screenshots, tech stack table, key engineering highlights (linking straight to the hardest file and ADR!), and exact local setup instructions. Cut hype badges, giant feature bullet walls, and fake metrics—honest engineering clarity stands out immediately.',
          keyConcepts: [
            'Above-the-fold clarity: title, 2-sentence pitch, live URL, demo screenshot/GIF',
            'Engineering Highlights linking straight to concrete files (`service.ts`, `ADR-001`)',
            'Exact copy-pasteable local setup steps from fresh `git clone`',
            'Explicit honesty: known limitations and planned V2 improvements',
          ],
          examples: [
            {
              title: 'High-Signal README Skeleton',
              body: 'Guides both busy hiring managers and deep-diving engineers.',
              language: 'markdown',
              code: `# LabReserve — Conflict-Safe Equipment Booking
A full-stack lab scheduling app that prevents double-bookings atomically using PostgreSQL transactions and role-based approvals.

**Live Demo:** https://app.example.com | **Demo Member:** \`demo@example.com\` (read-only/sandbox)

## Architecture & Engineering Highlights
- [Container Diagram](docs/architecture.md) · [ADR-001: HttpOnly Cookies](docs/adr/001-auth-strategy.md)
- **Concurrency Safety:** Atomic conflict enforcement in \`apps/api/src/modules/bookings/service.ts\`
- **Verified Quality:** Unit + integration + Playwright smoke tests run in GitHub Actions

## Local Setup (< 5 minutes)
1. \`cp .env.example .env\` and fill \`DATABASE_URL\`
2. \`npm ci && npm run db:migrate && npm run db:seed\`
3. \`npm run dev\` (web on \`:5173\`, API on \`:4000\`)

## Known Limitations & Next Steps
- Email reminders are stubbed via adapter in V1; SMTP worker planned for V2.`,
              explanation:
                'Linking straight to `service.ts` and `ADR-001` invites reviewers to inspect your strongest code immediately instead of guessing where to look.',
            },
          ],
          practiceTask:
            'Write your complete `README.md` following this skeleton, verifying every single internal Markdown link resolves to a real file.',
          commonMistakes: [
            'Opening with 15 shields.io decorative badges before telling the reader what the project even solves.',
            'Listing 25 buzzwords without explaining which concrete problem each tool addresses.',
            'Writing broken setup commands referencing files or scripts that no longer exist.',
          ],
          quickRevision: [
            'What should appear in the first screen of a portfolio README?',
            'Why link directly to 1–2 standout code files and ADRs?',
            'Why does a brief "Known Limitations" section boost credibility?',
          ],
          completionTask: 'Commit `README.md` with zero broken links and verified setup commands.',
        },
        {
          id: 'lp-s10-d38',
          orderIndex: 38,
          dayNumber: 38,
          title: 'Visuals, Screenshots & Architecture Diagrams',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Capture crisp high-DPI desktop/mobile screenshots and readable diagrams stored right inside `docs/assets/`.',
          explanation:
            'Reviewers rarely wait 30 seconds for a cold server or create an account just to glimpse your UI—crisp screenshots right at the top of the README convey polish instantly. Capture 3 intentional shots populated with realistic seeded data (not `"asdf"` test rows!): desktop hero/catalog view, the primary workflow/conflict state, and one mobile viewport frame. Pair them with clean Mermaid architecture and ER diagrams stored as text so they remain diffable and sharp at any zoom level.',
          keyConcepts: [
            '3 crisp screenshots: core workspace, interesting edge/conflict state, mobile frame',
            'Realistic domain sample data (zero `"test123"` or lorem ipsum)',
            'Storing optimized WebP/PNG assets in `docs/assets/` (never temporary external links that expire)',
            'Descriptive `alt` text on every embedded README image',
          ],
          examples: [
            {
              title: 'README Asset Checklist',
              body: 'Keep visuals lightweight, sharp, and version-controlled.',
              language: 'markdown',
              code: `docs/assets/
├── desktop-catalog.webp     # 1280x720, realistic data, clean browser crop
├── booking-conflict.webp    # Shows your core constraint handling in action
└── mobile-bookings.webp     # 390x844 proving real responsive layout polish`,
              explanation:
                'Capturing a screenshot of the `409 Conflict` UX visually demonstrates engineering depth before anyone even opens your backend folder.',
            },
          ],
          practiceTask:
            'Capture and optimize 3 realistic screenshots (desktop core flow, error/conflict/edge state, mobile view), commit them under `docs/assets/`, and embed them with descriptive alt text in `README.md`.',
          commonMistakes: [
            'Embedding screenshots showing personal desktop tabs, bookmarks, or private email addresses.',
            'Using expiring Discord/CDN screenshot links that break months later inside GitHub.',
            'Committing massive 8MB uncompressed PNG screenshots that make README loads sluggish.',
          ],
          quickRevision: [
            'Why commit screenshots into `docs/assets/` instead of linking temporary image hosts?',
            'Which single UI state proves depth better than a plain login screenshot?',
            'Why crop browser bookmarks/personal tabs cleanly from screenshots?',
          ],
          completionTask: 'Preview `README.md` rendered on GitHub confirming all 3 screenshots and Mermaid diagrams render cleanly.',
        },
        {
          id: 'lp-s10-d39',
          orderIndex: 39,
          dayNumber: 39,
          title: 'Clean-Clone Reproducibility Test',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Test your setup instructions blindly from a brand-new directory clone to catch hidden assumptions.',
          explanation:
            'It is astonishing how often a README fails on the very first step because the author had a global CLI installed, a leftover `.env` variable, or an undocumented seed step. Clone your own repository into a fresh temporary folder, follow your README literally command-by-command without improvising from memory, and fix every friction point you hit—a missing Node version `.nvmrc`, an unclear `DATABASE_URL` format, or a missing `npm run build` prerequisite.',
          keyConcepts: [
            'Fresh clone test exposes hidden global tools, env vars, and undocumented steps',
            'Pinning Node/Python runtime version via `.nvmrc` / `engines` field',
            'Optional one-command setup verification (`docker compose up` or clear Makefile/npm scripts)',
            'Ensuring zero absolute machine-specific paths (`/Users/...`) appear anywhere in scripts',
          ],
          examples: [
            {
              title: 'Fresh-Clone Verification Checklist',
              body: 'Run verbatim in a brand-new directory.',
              language: 'bash',
              code: `cd /tmp && git clone https://github.com/<you>/<repo>.git clone-check
cd clone-check
# Follow README.md literally without peeking at your main folder!
node --version
cp .env.example .env
npm ci && npm run check && npm run build`,
              explanation:
                'Every stumble during this 10-minute rehearsal saves dozens of future reviewers (and your future self) from broken onboarding.',
            },
          ],
          practiceTask:
            'Perform a literal clean-clone rehearsal in a separate temp folder, add `.nvmrc` / `engines` if missing, update any ambiguous README steps, and remove the temp clone afterward.',
          commonMistakes: [
            'Skipping the fresh clone test because "I already know it runs in my working folder."',
            'Hardcoding local absolute paths inside scripts or test fixtures.',
            'Leaving undocumented manual steps like "create an S3 bucket manually first" buried out of sight.',
          ],
          quickRevision: [
            'Why pin the runtime version in `.nvmrc` or `package.json` `engines`?',
            'What hidden assumptions does a clean-clone test usually catch?',
            'Should a reviewer need to edit source code just to run local tests?',
          ],
          completionTask: 'Complete clean-clone setup in < 5 minutes strictly following `README.md`, fixing any gaps discovered.',
        },
        {
          id: 'lp-s10-d40',
          orderIndex: 40,
          dayNumber: 40,
          title: 'Scripting a Crisp 2-Minute Demo Walkthrough',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Script and rehearse a tight 2-minute live or recorded walkthrough highlighting real value and hard engineering.',
          explanation:
            'Rambling through signup screens, dark-mode toggles, and blank forms wastes your listener’s attention. Structure a crisp 2-minute demo using four beats: (1) Problem in 15 seconds (why it matters), (2) Core happy path in 45 seconds (pre-logged or fast seeded switch), (3) The interesting hard engineering moment in 40 seconds (e.g., triggering the real `409 Conflict` double-booking guard or role block), and (4) Brief architecture + test/CI wrap-up in 20 seconds. Rehearse twice with a stopwatch until it flows naturally.',
          keyConcepts: [
            '4-beat demo arc: Problem (15s) -> Happy Path (45s) -> Hard Constraint (40s) -> Architecture & Tests (20s)',
            'Pre-seeding clean data and starting past tedious registration typing',
            'Showing *one* real failure/edge-case recovery live proves robustness',
            'Always keeping a backup recorded clip/screenshots in case Wi-Fi drops',
          ],
          examples: [
            {
              title: '2-Minute Demo Beat Sheet',
              body: 'Zero filler, maximum engineering signal per second.',
              language: 'markdown',
              code: `- **0:00–0:15 (Problem):** Lab kits were double-booked over chat sheets; LabReserve guarantees conflict-free scheduling with role approvals.
- **0:15–1:00 (Core Flow):** Filter catalog, open Oscilloscope #2, request 14:00–16:00, refresh to prove persistence, approve as Admin.
- **1:00–1:40 (Hard Part):** Attempt overlapping 15:00–17:00 slot in a second window -> live 409 Conflict, draft preserved; show atomic SQL guard in code.
- **1:40–2:00 (Quality):** Mention CI test suite, ADR-001 cookie decision, and honest V2 roadmap.`,
              explanation:
                'Two crisp minutes beats a meandering 12-minute tour every time—leaving the rest of the conversation open for deep technical questions.',
            },
          ],
          practiceTask:
            'Write `docs/demo-script.md` following the 4-beat structure and rehearse it twice live with a timer (plus optionally record a clean 2-minute backup clip).',
          commonMistakes: [
            'Spending 45 seconds typing fake email addresses and watching loading spinners during registration.',
            'Showing generic navbar clicks while skipping the single hardest technical problem you solved.',
            'Presenting without rehearsing or checking seed data resets beforehand.',
          ],
          quickRevision: [
            'What are the four beats of a sharp 2-minute engineering demo?',
            'Why trigger an intentional edge/conflict state live during a demo?',
            'Why keep a short backup screen recording or static slides?',
          ],
          completionTask: 'Run your timed walkthrough under 2:10 with smooth transitions and save `docs/demo-script.md`.',
        },
        {
          id: 'lp-s10-d41',
          orderIndex: 41,
          dayNumber: 41,
          title: 'Milestone 8 Review: Peer Critique & Polish Pass',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Gather one fresh pair of eyes (or run a cold reviewer checklist), address confusing spots, and tag Milestone 8.',
          explanation:
            'After staring at your own code and UI for 40 days, blind spots become invisible. Ask a peer—or run an honest cold-eyes pass pretending you have never seen the repo—to open the README, click the live demo, try breaking one form, and list the top 3 questions or confusions. Fix clarity issues inside README copy, UI hints, and API docs immediately, then tag Milestone 8 complete before public portfolio packaging.',
          keyConcepts: [
            'Cold-eyes review catches unclear terminology, dead links, and missing screenshots',
            'Triaging feedback into quick polish wins vs V2 backlog',
            'Checking GitHub repo metadata: description, topic tags, live website URL, license',
            'Ensuring zero `TODO` / commented-out code blocks pollute main showcase files',
          ],
          examples: [
            {
              title: 'GitHub Repository Polish Checklist',
              body: 'Details reviewers notice within 5 seconds of landing on the repo page.',
              language: 'markdown',
              code: `- [ ] Repo About description (1 crisp sentence) + live URL + 4–6 topic tags
- [ ] MIT/Apache license committed if open-source
- [ ] Default branch protected or clean PR history visible
- [ ] Dead branches pruned & \`TODO\` leftovers cleaned or moved to Issues`,
              explanation:
                'Moving remaining V2 ideas into 3–4 crisp GitHub Issues keeps the code spotless while signaling thoughtful product planning.',
            },
          ],
          practiceTask:
            'Execute the peer or cold-eyes critique, clean up repo metadata and stray `TODO`s, create 2–3 well-scoped V2 GitHub Issues, and tag `milestone-8-documented`.',
          commonMistakes: [
            'Leaving GitHub’s repo "About" website field blank when you have a working live URL.',
            'Keeping 15 stale abandoned feature branches and commented-out prototype files.',
            'Getting defensive over UX confusion points instead of simplifying copy immediately.',
          ],
          quickRevision: [
            'What four repo metadata items improve first impressions instantly?',
            'Where should unbuilt V2 feature ideas live instead of inline code `// TODO` comments?',
            'What single question should you ask a peer reviewing your project cold?',
          ],
          completionTask: 'Complete repo polish checklist, resolve top 3 friction items, and tag `milestone-8-documented`.',
        },
      ],
    },
    {
      id: 'lp-s10-m09',
      orderIndex: 9,
      title: 'Portfolio Launch & Interview Explanation',
      dayRange: 'Days 42–45',
      summary: 'Package an honest engineering case study, align resume bullets to real shipped impact, practice deep-dive Q&A, and launch publicly.',
      estimatedMinutes: 240,
      assessmentNote: 'Milestone 9 Final Gate: Published portfolio entry, concise case study, honest resume bullets, and practiced 10-min deep dive.',
      lessons: [
        {
          id: 'lp-s10-d42',
          orderIndex: 42,
          dayNumber: 42,
          title: 'Writing a Technical Case Study (Problem → Trade-Offs → Learnings)',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Turn your project artifacts into a compelling short case study emphasizing engineering judgment over buzzwords.',
          explanation:
            'A strong portfolio page does not just show a card thumbnail and two external links—it shares the concise engineering story behind the build. Structure a 400–600 word case study covering: Context & Problem, Constraints & Goals, Architecture & Key Decision (referencing your ADR), Hardest Bug or Technical Challenge (root cause + fix), Verification (real tests/measured timings only!), and What I Would Change Next Time. Honesty about what you would redesign at 100x scale shows senior thinking.',
          keyConcepts: [
            'Six-part engineering case study: Problem, Constraints, Architecture, Hard Bug, Verification, Next Time',
            'Concrete facts and real measured numbers over invented percentages',
            'Linking live URL, GitHub repo, and 1–2 standout code files directly',
            'Short, scannable paragraphs with one clear diagram',
          ],
          examples: [
            {
              title: 'Case Study "Hardest Bug" Mini-Paragraph',
              body: 'Concrete engineering storytelling beats vague claims.',
              language: 'markdown',
              code: `### Hardest Bug Solved
My initial overlap check ran a \`SELECT\` before \`INSERT\`, which passed manual clicks but allowed two simultaneous \`Promise.all\` requests to both confirm the same slot. Moving the invariant into an atomic PostgreSQL transaction/constraint mapped conflict error codes to HTTP \`409\`, and adding an integration race test permanently locked the fix.`,
              explanation:
                'This 3-sentence paragraph communicates concurrency awareness, database invariants, HTTP semantics, and automated testing simultaneously.',
            },
          ],
          practiceTask:
            'Publish `docs/case-study.md` (and/or add the project entry to your personal portfolio site) covering all 6 sections with zero fabricated metrics.',
          commonMistakes: [
            'Inventing fake percentages ("improved productivity by 85%") with no measurement method.',
            'Listing only frameworks ("Built with React, Node, SQL") without describing a single decision or bug solved.',
            'Writing a giant 3,000-word diary instead of an executive-ready 2-minute read.',
          ],
          quickRevision: [
            'What six sections give an engineering case study real depth?',
            'Why should you never invent unmeasured impact percentages?',
            'How does discussing "what I would change next time" strengthen your story?',
          ],
          completionTask: 'Finalize `docs/case-study.md` and confirm every metric or claim is backed by real code/tests.',
        },
        {
          id: 'lp-s10-d43',
          orderIndex: 43,
          dayNumber: 43,
          title: 'Honest Resume Bullets & Artifact Alignment',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Distill your project into 3 crisp, defensible resume bullets backed directly by code you can explain cold.',
          explanation:
            'Every single word on your resume is an invitation for an interviewer to probe deeper—so never write a technology or optimization you cannot trace straight to a file in your repository. Use the formula: *Action Verb + Technical Mechanism + Verifiable Outcome / Constraint*. Keep each bullet to 1–2 crisp lines covering distinct layers (e.g., Bullet 1: core backend concurrency/data invariant; Bullet 2: auth/security/API reliability; Bullet 3: frontend UX, testing, or CI deployment).',
          keyConcepts: [
            'Formula: Strong Verb + Specific Engineering Mechanism + Concrete Outcome',
            '100% traceability: every claimed skill maps to real files in your repo',
            'Three complementary bullets covering backend/data, security/API, and UI/testing/CI',
            'Concise 1–2 lines per bullet—no keyword stuffing',
          ],
          examples: [
            {
              title: 'Before & After Portfolio Resume Bullets',
              body: 'Shift from passive tool listing to clear engineering ownership.',
              language: 'markdown',
              code: `- **Weak:** Used React, Node.js, and PostgreSQL to make a booking website with login.
- **Strong:**
  - Built a conflict-safe lab scheduling API (Express, TypeScript, PostgreSQL) using atomic conditional updates and partial indexes to prevent double-bookings under concurrent requests.
  - Implemented HttpOnly cookie session auth with role-based access guards, Zod input validation, and structured error handling across 12 REST endpoints.
  - Automated CI verification (GitHub Actions) running typecheck, unit, and integration tests (including IDOR and race-condition checks) plus a React UI supporting URL-synced filters and full keyboard navigation.`,
              explanation:
                'Every single phrase points to real work inside your repository that you can defend confidently line by line.',
            },
          ],
          practiceTask:
            'Draft 3 defensible resume bullets for your project and map each phrase beside the exact file path (`apps/api/src/...`) proving it exists.',
          commonMistakes: [
            'Listing "Redis caching" or "microservices" when the app only uses Express and PostgreSQL.',
            'Starting bullets with weak passive phrasing ("Responsible for...", "Worked on...").',
            'Claiming "100% bug-free" or "handles millions of users" without real load-test evidence.',
          ],
          quickRevision: [
            'What makes a resume bullet immediately defensible in a technical screen?',
            'Why split 3 bullets across different engineering layers instead of repeating UI details?',
            'Which test should you apply to every tech keyword in your bullets?',
          ],
          completionTask: 'Save your 3 aligned resume bullets with exact repo-file references confirming each claim.',
        },
        {
          id: 'lp-s10-d44',
          orderIndex: 44,
          dayNumber: 44,
          title: 'Practicing the 10-Minute Technical Deep-Dive & Q&A',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Rehearse explaining architecture, trade-offs, security, scaling bottlenecks, and failures clearly out loud.',
          explanation:
            'In real engineering interviews, the walkthrough rarely stops at the UI—interviewers jump straight into *"What happens if two users submit at the same millisecond?"*, *"Why cookies over localStorage?"*, *"What breaks first at 100x traffic?"*, and *"How would you debug a slow query tomorrow?"*. Practicing crisp, honest answers—explicitly naming where your V1 intentionally kept things simple—turns deep-dive questioning into a calm peer-to-peer design conversation rather than a pop quiz.',
          keyConcepts: [
            'Preparing for the 5 classic deep-dive probes: concurrency, auth/security, failure modes, scaling bottleneck, trade-offs',
            'Zooming smoothly from high-level diagram down to one exact SQL query or function',
            'Honest "I haven’t built X yet, here is how I would design/measure it" phrasing',
            'Walking through your toughest bug calmly: symptom -> hypothesis -> root cause -> fix -> test',
          ],
          examples: [
            {
              title: 'Self-Mock Deep-Dive Question Bank',
              body: 'Answer each question concisely out loud in 60–90 seconds.',
              language: 'markdown',
              code: `1. Walk me through the request lifecycle of your core write action from click to commit.
2. What exact concurrency or data-integrity bug could happen without your DB constraint?
3. How is an unauthenticated or wrong-role request stopped at the API boundary?
4. What is your app's first bottleneck at 100x traffic, and how would you measure before fixing?
5. Which architectural choice would you revisit if a team of 8 took over this repo?`,
              explanation:
                'Naming *how you would measure* (slow query logs, `EXPLAIN ANALYZE`, p95 latency) before blindly adding Redis earns huge engineering credibility.',
            },
          ],
          practiceTask:
            'Record or speak out loud answers to all 5 deep-dive questions (60–90s each), noting any shaky area and reviewing the corresponding code file immediately.',
          commonMistakes: [
            'Hand-waving security with "Express/React handles that automatically."',
            'Proposing Kubernetes and Kafka instantly for a 100x scaling question instead of indexes, connection pooling, and caching.',
            'Memorizing buzzword scripts instead of actually knowing how your own files work.',
          ],
          quickRevision: [
            'What should you check *first* when asked how to speed up a slow database endpoint?',
            'How should you answer a question about a feature you did not build yet?',
            'What five deep-dive angles do technical reviewers almost always probe?',
          ],
          completionTask: 'Complete a timed 10-minute mock explanation covering architecture, live bug story, and all 5 probes smoothly.',
        },
        {
          id: 'lp-s10-d45',
          orderIndex: 45,
          dayNumber: 45,
          title: 'Final Portfolio Launch & Retrospective',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Execute final live verification, publish your showcase link, write a crisp retrospective, and close the 45-day track.',
          explanation:
            'Shipping thoughtfully beats polishing forever in private. Do one final quick verification across live URL, GitHub README, screenshots, demo login, and resume links—every single click must work from a logged-out browser. Share your project publicly with a short engineering note focused on the problem solved and one concrete lesson learned (no hollow clickbait), and close with a 10-line personal retrospective capturing what sped you up, what slowed you down, and what constraint you will tackle in your next build.',
          keyConcepts: [
            'Logged-out final link verification: live app, GitHub, README images, demo clip, portfolio card',
            'Short launch note focused on problem, engineering challenge, and honest lesson learned',
            'Closing retrospective: keep / fix / try next project',
            'Maintaining a working live demo cleanly without leaving broken credentials',
          ],
          examples: [
            {
              title: 'Concise Engineering Launch Note Template',
              body: 'Honest technical sharing builds credibility with fellow engineers.',
              language: 'markdown',
              code: `Just shipped **LabReserve**, a full-stack equipment booking tool built over 45 days.

**Problem:** Shared lab kits kept getting double-booked across chat threads.
**Interesting Part:** Enforcing conflict-free bookings atomically in PostgreSQL (returning 409 with preserved form drafts) plus IDOR/race integration tests in CI.
**One Lesson:** Writing the API contract and acceptance criteria first saved hours during integration week.

Live demo & source (with ADRs + setup guide): <links>`,
              explanation:
                'Highlighting one genuine lesson invites thoughtful engineering feedback instead of sounding like generic self-promotion.',
            },
          ],
          practiceTask:
            'Run your final logged-out link audit across live URL, GitHub, README, and portfolio card; write `docs/retrospective.md`; tag `v1.0.0` release on GitHub; and optionally share your concise launch note.',
          commonMistakes: [
            'Publishing a portfolio link while forgetting a sleeping database or expired TLS cert broke overnight.',
            'Starting Project #2 before tagging `v1.0.0` and capturing retrospective lessons from Project #1.',
            'Turning a launch post into a hype checklist instead of sharing a real technical insight.',
          ],
          quickRevision: [
            'What five public links should you click from a logged-out browser before launching?',
            'Why tag `v1.0.0` when concluding your 45-day build?',
            'What three prompts make a concise personal retrospective useful for your next project?',
          ],
          completionTask: 'Tag `v1.0.0` on GitHub, commit `docs/retrospective.md`, and verify every public showcase link loads cleanly.',
        },
      ],
    },
  ],
};


