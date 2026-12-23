import { Request, Response, NextFunction } from 'express';
import { Errors } from '../shared/errors.js';

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export function getAllowedOrigins(): string[] {
  return (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function extractOrigin(req: Request): string | null {
  const originHeader = req.headers.origin;
  if (typeof originHeader === 'string' && originHeader.trim()) {
    return originHeader.trim();
  }
  const refererHeader = req.headers.referer;
  if (typeof refererHeader === 'string' && refererHeader.trim()) {
    try {
      return new URL(refererHeader.trim()).origin;
    } catch {
      return null;
    }
  }
  return null;
}

export function csrfProtect(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (!STATE_CHANGING_METHODS.has(req.method.toUpperCase())) {
    next();
    return;
  }

  if (!req.cookies?.clib_session) {
    next();
    return;
  }

  const origin = extractOrigin(req);
  if (!origin) {
    next();
    return;
  }

  const allowedOrigins = getAllowedOrigins();
  const host = req.get('host');
  const sameOrigin = host ? `${req.protocol}://${host}` : null;

  if (allowedOrigins.includes(origin) || (sameOrigin && origin === sameOrigin)) {
    next();
    return;
  }

  next(Errors.forbidden('CSRF origin check failed'));
}
