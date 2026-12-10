import { randomUUID } from 'node:crypto';
import { STATUS_CODES } from 'node:http';
import type { Response } from 'express';

interface PublicError {
  code: string;
  message: string;
}

const ERRORS: Record<number, PublicError> = {
  400: {
    code: 'BAD_REQUEST',
    message: 'Invalid request.',
  },
  401: {
    code: 'UNAUTHORIZED',
    message: 'Authentication is required.',
  },
  403: {
    code: 'FORBIDDEN',
    message: 'Access is forbidden.',
  },
  404: {
    code: 'NOT_FOUND',
    message: 'Resource not found.',
  },
  405: {
    code: 'METHOD_NOT_ALLOWED',
    message: 'Method not allowed.',
  },
  409: {
    code: 'CONFLICT',
    message: 'Request conflict.',
  },
  413: {
    code: 'PAYLOAD_TOO_LARGE',
    message: 'Request payload is too large.',
  },
  415: {
    code: 'UNSUPPORTED_MEDIA_TYPE',
    message: 'Unsupported media type.',
  },
  422: {
    code: 'UNPROCESSABLE_ENTITY',
    message: 'Request could not be processed.',
  },
  429: {
    code: 'TOO_MANY_REQUESTS',
    message: 'Too many requests.',
  },
  500: {
    code: 'INTERNAL_ERROR',
    message: 'An internal error occurred.',
  },
  502: {
    code: 'BAD_GATEWAY',
    message: 'An upstream service failed.',
  },
  503: {
    code: 'SERVICE_UNAVAILABLE',
    message: 'Service temporarily unavailable.',
  },
  504: {
    code: 'GATEWAY_TIMEOUT',
    message: 'An upstream service timed out.',
  },
};

export function normalizeStatus(
  value: unknown,
): number {
  return typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 400 &&
    value <= 599
    ? value
    : 500;
}

export function ensureRequestId(
  response: Response,
): string {
  const existing = response.locals.requestId;

  if (typeof existing === 'string') {
    return existing;
  }

  const requestId = randomUUID();

  response.locals.requestId = requestId;

  if (!response.headersSent) {
    response.setHeader('X-Request-Id', requestId);
  }

  return requestId;
}

export function sendHttpError(
  response: Response,
  status: unknown,
): void {
  if (response.headersSent) {
    return;
  }

  const statusCode = normalizeStatus(status);

  const error = ERRORS[statusCode] ?? {
    code: `HTTP_${statusCode}`,
    message:
      statusCode >= 500
        ? 'An internal error occurred.'
        : (STATUS_CODES[statusCode] ?? 'Request failed.'),
  };

  const requestId = ensureRequestId(response);

  response
    .status(statusCode)
    .setHeader('Cache-Control', 'no-store');

  response.json({
    success: false,
    statusCode,
    code: error.code,
    message: error.message,
    requestId,
    timestamp: new Date().toISOString(),
  });
}