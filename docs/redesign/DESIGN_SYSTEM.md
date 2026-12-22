# Launchpad Design System Specification

Date: 2026-12-22  
Token Prefix: `--lp-*` (defined in `src/index.css`)  
Default Theme: **Dark** (`html.dark` enabled by default for new sessions; warm monochrome light alternative preserved for toggle accessibility).

---

## 1. Visual Character

Near-black editorial monochrome with a single restrained warm metallic gold accent (`#D6AD70`). Calm, technical, focused, and completely free of purple/blue brand accents, neon glows, decorative gradients, or nested SaaS cards.

---

## 2. Color Tokens & Verified WCAG Contrast

### 2.1 Dark Mode (Primary Default)

| Token | Hex / Value | Purpose | Verified Contrast |
| --- | --- | --- | --- |
| `--lp-bg` | `#090909` | Main application canvas | — |
| `--lp-sidebar` | `#101010` | Persistent sidebar background | — |
| `--lp-surface-1` | `#141414` | Primary card / panel / header surface | — |
| `--lp-surface-2` | `#191919` | Secondary surface, inputs, hover fills, table headers | — |
| `--lp-surface-3` | `#202020` | Elevated surfaces, active nav pills, modals, menus | — |
| `--lp-border` | `#292929` | Hairline container & input borders | — |
| `--lp-border-strong` | `#3A3A3A` | Hover / active control borders | — |
| `--lp-divider` | `#222222` | Subtle horizontal/vertical separators | — |
| `--lp-text` | `#F5F5F2` | Primary headings, body copy, high-priority labels | `18.23:1` on `#090909`, `16.87:1` on `#141414` (AAA) |
| `--lp-text-secondary` | `#A3A3A3` | Supporting copy, table cells, secondary labels | `7.89:1` on `#090909`, `7.30:1` on `#141414` (AAA) |
| `--lp-text-subtle` | `#8A8A8A` | Readable compact metadata, timestamps, hints (AA safe) | `5.34:1` on `#141414` (AA) |
| `--lp-text-muted` | `#737373` | Icons, disabled states, decorative separators | `4.20:1` on `#090909`, `3.89:1` on `#141414` |
| `--lp-accent` | `#D6AD70` | Primary actions, active indicator, focus ring | `9.55:1` on `#090909`, `8.83:1` on `#141414` (AAA) |
| `--lp-accent-hover` | `#E2BE89` | Hover state for primary accent buttons/links | `11.34:1` ink contrast with `#090909` |
| `--lp-accent-subtle` | `rgba(214, 173, 112, 0.10)` | Restrained active nav/badge tint | — |
| `--lp-accent-border` | `rgba(214, 173, 112, 0.28)` | Subtle accent outlines (focus/selected chips) | — |
| `--lp-accent-ink` | `#090909` | Foreground text on solid `--lp-accent` controls | `9.55:1` on `#D6AD70` (AAA) |
| `--lp-success` | `#4ADE80` | Solved, passed, accepted, positive states | `10.57:1` on `#141414` (AAA) |
| `--lp-success-subtle` | `rgba(74, 222, 128, 0.10)` | Success badge/alert tint | — |
| `--lp-warning` | `#FBBF24` | Medium difficulty, pending, caution states | `11.04:1` on `#141414` (AAA) |
| `--lp-warning-subtle` | `rgba(251, 191, 36, 0.10)` | Warning badge/alert tint | — |
| `--lp-danger` | `#F87171` | Hard difficulty, error, wrong answer, destructive | `6.66:1` on `#141414` (AA+) |
| `--lp-danger-subtle` | `rgba(248, 113, 113, 0.10)` | Error badge/alert tint | — |
| `--lp-overlay` | `rgba(0, 0, 0, 0.68)` | Modal / drawer backdrop | — |
| `--lp-code-bg` | `#0D0D0D` | Code blocks & inline monospace surface | — |

> **Contrast Rule**: Use `--lp-text-subtle` (`#8A8A8A`) for any small readable text (11–12px metadata, timestamps, captions) so every paragraph and label clears WCAG AA 4.5:1. Reserve `--lp-text-muted` (`#737373`) for icons, disabled elements, and non-essential dividers.

### 2.2 Light Mode (Accessible Warm Monochrome Toggle)

| Token | Value | Purpose |
| --- | --- | --- |
| `--lp-bg` | `#F6F5F1` | Warm alabaster canvas |
| `--lp-sidebar` | `#EFEEE9` | Soft stone sidebar |
| `--lp-surface-1` | `#FFFFFF` | Primary surface |
| `--lp-surface-2` | `#F2F1EC` | Secondary / hover surface |
| `--lp-surface-3` | `#E8E6DF` | Elevated / active surface |
| `--lp-border` | `#DCDBD3` | Hairline border |
| `--lp-border-strong` | `#C5C3B8` | Active/hover border |
| `--lp-divider` | `#E6E5DD` | Subtle divider |
| `--lp-text` | `#141412` | Primary ink (`16.91:1` on `#F6F5F1`) |
| `--lp-text-secondary` | `#595852` | Secondary ink (`6.54:1` on `#F6F5F1`) |
| `--lp-text-subtle` | `#66655E` | Compact metadata |
| `--lp-text-muted` | `#7A7972` | Icons / disabled |
| `--lp-accent` | `#7A5B26` | Darkened warm bronze (`5.74:1` on `#F6F5F1`) |
| `--lp-accent-hover` | `#654B1E` | Hover bronze |
| `--lp-accent-subtle` | `rgba(122, 91, 38, 0.09)` | Subtle tint |
| `--lp-accent-ink` | `#F6F5F1` | Text on solid bronze button (`5.74:1`) |
| `--lp-success` | `#15803D` | Accessible forest green |
| `--lp-warning` | `#B45309` | Accessible amber-ochre |
| `--lp-danger` | `#B91C1C` | Accessible crimson |

---

## 3. Typography System

Reuses the 3 Google Fonts already loaded in `index.html`:
- **Display / Headings**: `--font-display: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif`
- **UI / Reading Body**: `--font-body: 'Manrope', system-ui, -apple-system, sans-serif`
- **Code / Data / Shortcuts**: `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`

| Role | Utility / Class | Size / Line-Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| Display (Landing Hero only) | `.lp-type-display` | `36–48px / 1.1` | `700` | `-0.03em` |
| Page Heading (`PageHeader`) | `.lp-type-page-title` | `24px / 1.25` | `700` | `-0.02em` |
| Section Heading (`SectionHeader`) | `.lp-type-section-title` | `16px / 1.35` | `600` | `-0.01em` |
| Card Title | `.lp-type-card-title` | `14px / 1.4` | `600` | `0` |
| Body | `.lp-type-body` | `14px / 1.6` | `400` | `0` |
| Supporting Description | `.lp-type-muted` | `13px / 1.5` | `400` | `0` |
| Compact Metadata / Label | `.lp-type-meta` | `12px / 1.35` | `500` | `0.01em` |
| Sidebar Group Label | `.lp-type-eyebrow` | `10.5px / 1.2` | `600` | `0.08em` uppercase |
| Code / Inline Monospace | `font-mono` | `12.5px / 1.6` | `400–500` | `0` |

Always apply `tabular-nums` to numeric counters, timers, progress percentages, and table metrics.

---

## 4. Spacing, Radius & Elevation

- **Spacing rhythm**: 4px base grid. Primary layout gaps: `12px` (tight), `16px` (component), `24px` (section), `32px` (major band).
- **Radius scale** (restrained, no pill bloat):
  - `--lp-radius-sm`: `4px` (badges, kbd, micro indicators)
  - `--lp-radius-md`: `6px` (buttons, inputs, sidebar items, tabs)
  - `--lp-radius-lg`: `8px` (cards, tables, code blocks, accordions)
  - `--lp-radius-xl`: `12px` (modals, popovers, drawers)
  - Pills (`9999px`): avatars & status dots only.
- **Elevation**: Prefer **surface contrast + 1px hairline border** over drop shadows. Reserve `--lp-shadow-overlay` strictly for floating elements (`Modal`, `Dropdown`, `Toast`, `Tooltip`, mobile drawer).
- **Focus Ring**: Global `:focus-visible` style using `2px solid var(--lp-accent)` with `2px` offset.

---

## 5. Motion Tokens & Reduced-Motion Policy

CSS-first motion tokens in `src/index.css` (zero heavy animation dependencies in the initial bundle):

| Token | Value | Use |
| --- | --- | --- |
| `--lp-duration-fast` | `120ms` | Hover states, button press, icon swap |
| `--lp-duration-base` | `180ms` | Tab switches, dropdowns, accordion chevron |
| `--lp-duration-slow` | `260ms` | Modal/drawer entrance, progress bar fill |
| `--lp-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default UI transitions |
| `--lp-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Fast clean dismissals |

Reusable keyframes:
- `lp-fade-in`: subtle opacity entrance (4px Y translate max) for modals & page panels.
- `lp-scale-in`: subtle `0.98 → 1` modal/dropdown reveal.
- `lp-shimmer`: calm monochrome skeleton sweep (no bright flashing).
- `lp-accordion-open`: crisp height/opacity reveal for `CollapsibleSection` & `Accordion`.

Global `@media (prefers-reduced-motion: reduce)` collapses all durations and disables shimmer/smooth scrolling.

---

## 6. Iconography Rules

- Library: `lucide-react` exclusively.
- Standard sizes: `14px` (inline/meta/kbd), `16px` (nav/buttons/inputs), `18–20px` (empty states/headers).
- Stroke width: default `1.75–2` consistent across components.
- **No emojis** in navigation, headers, badges, or system alerts.

---

## 7. Shared Component Library (`src/components/ui/`)

All new primitives use `--lp-*` tokens via `cn()` (`src/lib/cn.ts` wrapping `clsx` + `tailwind-merge`), support full keyboard interaction and `ref`/ARIA pass-through, and contain **zero** purple/blue classes:

- **Actions**: `Button` (`primary`, `secondary`, `ghost`, `danger`, `accent-outline`; `sm`, `md`, `lg`; `loading`), `IconButton`
- **Forms**: `Input`, `SearchInput`, `Select`, `FilterBar`
- **Navigation**: `Tabs`, `SegmentedControl`, `Breadcrumb`, `Dropdown`
- **Overlays & Feedback**: `Modal`, `ConfirmationDialog`, `Tooltip`, `ToastContainer` (refactored), `GlobalSearchModal` (refactored)
- **Display & Data**: `Badge`, `StatusIndicator`, `ProgressBar`, `ProgressRing`, `DataTable`, `CodeBlock`, `CopyButton`, `SimpleMarkdown` (refactored)
- **Structure**: `PageContainer`, `PageHeader`, `SectionHeader`, `SplitPane`, `Accordion`, `CollapsibleSection`
- **States**: `EmptyState`, `ErrorState`, `Skeleton`, `LoadingIndicator`

Barrel export: `src/components/ui/index.ts`.

---

## 8. Global Design Rules (Enforced Across Prompts 1–5)

1. No blue or purple brand accents.
2. No random gradients or neon effects.
3. No generic card-in-card nesting or empty decorative cards.
4. No meaningless statistics, fabricated progress, or fake notification badges.
5. No excessively rounded corners (`rounded-2xl`/`3xl` avoided for standard UI panels).
6. No huge unexplained whitespace or desktop-only layouts.
7. No controls that look functional but do nothing.
8. No inconsistent icon styles or emojis in UI chrome.
9. No unnecessary full-page loading spinners (use targeted `Skeleton` / `LoadingIndicator`).
10. Reuse `src/components/ui/` primitives everywhere — do not hand-roll duplicates.
