# Launchpad — Developer Guide

Conventions, local workflows, and common troubleshooting for contributors working in this repository.

---

## 1. Local Workflow

```bash
npm install --legacy-peer-deps
cp .env.example .env
npm run build:backend
npm run dev
```

- `npm run dev` runs `tsx server.ts`, serving both Express API routes and Vite HMR on `http://localhost:3000`.
- `vite.config.ts` ignores `**/data/**` and `**/dist/**` during file watching so local imported datasets never trigger reloads.
- Keep `node_modules/`, `dist/`, `.env*` (other than `.env.example`), and `/data/` untracked.

---

## 2. Placement Conventions

| Change type | Location |
| :--- | :--- |
| Reusable UI primitive | `src/components/ui/` (export from `src/components/ui/index.ts`) |
| Shell / sidebar / navigation entry | `src/components/layout/` (`navigation.ts`) + `src/App.tsx` + `src/context/AppContext.tsx` |
| Feature screen | `src/components/<feature>/` (lazy-load inside `src/App.tsx`) |
| API route module | `server/<domain>Routes.ts` (wrap async handlers with `asyncHandler`, mount in `server.ts`) |
| Database model change | Edit `prisma/schema.prisma` and add a safe additive SQL migration under `prisma/migrations/<YYYYMMDD_name>/migration.sql` |
| Verification script | `scripts/` |
| Technical docs | `docs/` |

---

## 3. UI & Accessibility Standards

- Use semantic `--lp-*` tokens (`bg-[var(--lp-surface-1)]`, `border-[var(--lp-border)]`, `text-[var(--lp-text)]`, `text-[var(--lp-accent)]`).
- Avoid hardcoding legacy blue/purple/indigo/violet/sky brand accents.
- Support both dark mode (default) and warm monochrome light mode (`html:not(.dark)`).
- Reuse `Modal` (`src/components/ui/Overlays.tsx`) for focus trapping, `Escape` closing, and focus restoration.
- Reuse `Tabs` and `SegmentedControl` (`src/components/ui/Navigation.tsx`) for roving `tabIndex` and `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation.
- Prefer single-caret native `<select>` via `src/components/ui/FormControls.tsx`.

---

## 4. Verification Before Opening a PR

```bash
npm run build:backend
npm run lint
npm run build
git diff --check
npx tsx scripts/verify-server-imports.ts
npx tsx scripts/phase6-sql-and-exec-tests.ts
npx tsx scripts/prompt4-rbac-and-security-tests.ts
```

Note: `scripts/prompt4-rbac-and-security-tests.ts` connects to `DATABASE_URL` and automatically deletes the temporary test accounts/records it creates inside `finally`.

---

## 5. Common Troubleshooting

- **Prisma `P1001` (`db.<ref>.supabase.co:5432` unreachable):** Many local and cloud networks are IPv4-only. Point both `DATABASE_URL` and `DIRECT_URL` to your Supabase **Session Pooler** connection string (`aws-0-<region>.pooler.supabase.com:5432`).
- **Google OAuth redirects to localhost or fails state check:** Ensure `APP_URL`, `CORS_ORIGIN`, and `GOOGLE_REDIRECT_URI` match your exact origin (no trailing slash), and that the callback URI is registered in Google Cloud Console.
- **SQL sandbox vs C++/Java/Python:** SQL runs locally via `sql.js` WASM with zero extra setup. C++/Java/Python execution returns `503 SANDBOX_UNAVAILABLE` unless `JUDGE0_API_URL` is configured.
- **Peer dependency error on install:** Use `npm install --legacy-peer-deps` (matches `render.yaml`).
