import type { RequestHandler, Router } from 'express';

const ASYNC_METHODS = ['get', 'post', 'put', 'patch', 'delete'] as const;

/**
 * Express 4 does not forward rejected promises from async handlers to error middleware.
 * Wrapping router registration guarantees every async route failure returns a clean JSON error
 * instead of crashing the Node process with an unhandled rejection.
 */
export function wrapAsyncRouter(router: Router): Router {
  for (const method of ASYNC_METHODS) {
    const original = (router[method] as (...args: unknown[]) => Router).bind(router);
    (router as unknown as Record<string, (...args: unknown[]) => Router>)[method] = (
      path: unknown,
      ...handlers: unknown[]
    ) => {
      const wrapped = handlers.map((handler) => {
        if (typeof handler !== 'function' || handler.length >= 4) {
          return handler;
        }
        const fn = handler as RequestHandler;
        const safe: RequestHandler = (req, res, next) => {
          try {
            const result = fn(req, res, next) as unknown;
            if (result && typeof (result as Promise<unknown>).then === 'function') {
              (result as Promise<unknown>).catch(next);
            }
          } catch (err) {
            next(err);
          }
        };
        return safe;
      });
      return original(path, ...wrapped);
    };
  }
  return router;
}
