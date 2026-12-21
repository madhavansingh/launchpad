import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { createApiRouter } from './server/routes.ts';
import { createAcademicRouter } from './server/academicRoutes.ts';
import { createAssessmentRouter } from './server/assessmentRoutes.ts';
import { createExecutionAndSqlRouter } from './server/executionRoutes.ts';
import { createGoogleAuthRouter } from './server/googleAuthRoutes.ts';

function resolveAllowedOrigins(): string[] {
  const raw = (process.env.CORS_ORIGIN || process.env.APP_URL || '').trim();
  if (!raw) return [];
  return raw
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const allowedOrigins = resolveAllowedOrigins();

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // CORS for Vercel frontend -> Render backend
  app.use((req, res, next) => {
    const origin = (req.headers.origin || '').replace(/\/+$/, '');
    if (origin && (allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production')) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use('/api/auth', createGoogleAuthRouter());
  app.use('/api', createApiRouter());
  app.use('/api/academic', createAcademicRouter());
  app.use('/api/assessments', createAssessmentRouter());
  app.use('/api', createExecutionAndSqlRouter());

  // Prevent unhandled errors from bringing down the server process
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Express error:', err instanceof Error ? err.message : err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    const indexHtml = path.join(distPath, 'index.html');
    if (fs.existsSync(indexHtml)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(indexHtml);
      });
    } else {
      // Backend-only deployment (e.g. Render Web Service paired with Vercel frontend)
      app.get('/', (_req, res) => {
        res.json({
          service: 'Launchpad API',
          status: 'ok',
          health: '/api/health',
        });
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Launchpad server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
