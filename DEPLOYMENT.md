# Launchpad — Deployment Guide (Vercel + Render + Supabase)

This repository is configured for **free-tier** cloud deployment across:
- **GitHub:** Source control & automatic deploys
- **Supabase:** Managed PostgreSQL database (already populated & baselined with `0_init`)
- **Render:** Express + Prisma API backend (`render.yaml`)
- **Vercel:** React + Vite SPA frontend (`vercel.json`)

---

## 1. GitHub Preparation
1. Verify `.env`, `data/.session-secret`, and `data/backups/` are **not** committed (covered by `.gitignore`).
2. Commit and push your latest changes to your GitHub repository (`main` branch).

---

## 2. Supabase Database (Already Provisioned)
- Use the **Session Pooler** connection string (`aws-0-<region>.pooler.supabase.com:5432`) for **both** `DATABASE_URL` and `DIRECT_URL` on IPv4 networks (Render).
- **Do not** run `prisma migrate reset` or `prisma db push --force-reset` against production.
- Future schema changes should use safe committed migrations:
  ```bash
  npx prisma migrate deploy
  ```

---

## 3. Backend Deployment — Render Web Service
Create a **New Web Service** connected to your GitHub repo (or use `render.yaml` Blueprint):

| Setting | Value |
| :--- | :--- |
| **Runtime** | `Node` |
| **Plan** | `Free` |
| **Build Command** | `npm install --legacy-peer-deps && npm run build:backend` |
| **Start Command** | `npm start` |
| **Health Check Path** | `/api/health` |

### Render Environment Variables
| Key | Value |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Your Supabase Session Pooler PostgreSQL URL |
| `DIRECT_URL` | Same Supabase Session Pooler PostgreSQL URL (IPv4-safe) |
| `SESSION_SECRET` | Random 32+ byte hex string (`openssl rand -hex 32`) |
| `APP_URL` | Your Vercel URL, e.g. `https://launchpadog.vercel.app` (no trailing slash) |
| `CORS_ORIGIN` | Your Vercel URL, e.g. `https://launchpadog.vercel.app` (no trailing slash) |
| `ADMIN_PASSCODE` | Strong passcode (required in production for `/api/auth/claim-admin`) |
| `GOOGLE_CLIENT_ID` | *(Optional)* Google OAuth 2.0 Client ID |
| `GOOGLE_CLIENT_SECRET` | *(Optional)* Google OAuth 2.0 Client Secret (backend-only) |
| `GOOGLE_REDIRECT_URI` | *(Optional)* `https://launchpadog.vercel.app/api/auth/google/callback` |
| `JUDGE0_API_URL` | *(Optional)* Leave blank until a dedicated Judge0 VM is deployed |
| `JUDGE0_API_KEY` | *(Optional)* Leave blank until a dedicated Judge0 VM is deployed |

### Verify Backend Health
Once deployed, visit:
```
https://<your-render-service>.onrender.com/api/health
```
Expected response:
```json
{ "status": "ok", "persistence": "supabase-postgresql", "db": { "ok": true, "latencyMs": ... } }
```

---

## 4. Frontend Deployment — Vercel
Import the same GitHub repo into **Vercel**:

| Setting | Value |
| :--- | :--- |
| **Framework Preset** | `Vite` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

### Vercel Environment Variable
Leave **`VITE_API_URL` blank / unset** on Vercel!

`vercel.json` proxies `/api/:path*` directly to `https://launchpad-m8xz.onrender.com/api/:path*` on the **same origin** (`https://launchpadog.vercel.app`), making `launchpad_session` and `launchpad_oauth_tx` **first-party `HttpOnly; Secure; SameSite=Lax` cookies** — fixing Safari ITP and cross-site cookie blocking on page refresh.

> **Never** add `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_PASSCODE`, `GOOGLE_CLIENT_SECRET`, or `JUDGE0_API_KEY` to Vercel!

### Google OAuth Same-Origin Callback
- **Render `GOOGLE_REDIRECT_URI`**: `https://launchpadog.vercel.app/api/auth/google/callback`
- **Google Cloud Console Authorized Redirect URIs**:
  - `https://launchpadog.vercel.app/api/auth/google/callback`
  - `http://localhost:3000/api/auth/google/callback`

---

## 5. Code Execution (Judge0) & SQL Sandbox
- **SQL Sandbox:** Works out of the box on Render using ephemeral in-memory `sql.js` WebAssembly DBs — never touches Supabase.
- **C++ / Java / Python Judge:** Fails closed with `HTTP 503 SANDBOX_UNAVAILABLE` until `JUDGE0_API_URL` points to an isolated Linux VM running `infra/judge0/docker-compose.yml` (see `infra/judge0/README.md`).

---

## 6. Troubleshooting
- **CORS / 403 errors:** Confirm `CORS_ORIGIN` on Render exactly matches your Vercel URL (`https://...`, no trailing `/`).
- **Cookies via Vercel proxy:** Production sets first-party `HttpOnly; Secure; SameSite=Lax` cookies via the `vercel.json` `/api/:path*` same-origin rewrite (`server/auth.ts`). The client also keeps a short-lived in-memory bearer token only during the current tab lifecycle (never stored in `localStorage` or `sessionStorage`).
- **Supabase `P1001` on IPv4 networks:** If `prisma migrate status` cannot reach `db.<PROJECT_REF>.supabase.com:5432`, run with `DIRECT_URL` pointed to the Session Pooler URL (`aws-0-<region>.pooler.supabase.com:5432`).
- **Cold start on Render Free Tier:** First request after inactivity may take ~30–50 seconds while the container wakes up.
- **`npm install` peer error:** Ensure Render uses `npm install --legacy-peer-deps`.
- **Prisma client missing:** Confirm `npm run build:backend` (`prisma generate`) runs in Render's Build Command.
