import { performance } from 'node:perf_hooks';

import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import { ensureRequestId } from '../http/error-response';

const ALLOWED_METHODS = new Set([
  'GET',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'OPTIONS',
  'HEAD',
]);

export function requestContextMiddleware(
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  const requestId = ensureRequestId(response);

  const startedAt = performance.now();

  const method = ALLOWED_METHODS.has(request.method)
    ? request.method
    : 'OTHER';

  let logged = false;

  function logRequest(
    event: 'completed' | 'aborted',
  ): void {
    if (logged) {
      return;
    }

    logged = true;

    const durationMs = Number(
      (performance.now() - startedAt).toFixed(2),
    );

    console.log(
      JSON.stringify({
        event: `http.request.${event}`,
        requestId,
        method,
        statusCode:
          event === 'completed'
            ? response.statusCode
            : null,
        durationMs,
        timestamp: new Date().toISOString(),
      }),
    );
  }

  response.once('finish', () => {
    logRequest('completed');
  });

  response.once('close', () => {
    if (!response.writableFinished) {
      logRequest('aborted');
    }
  });

  next();
}