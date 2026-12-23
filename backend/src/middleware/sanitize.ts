import { Request, Response, NextFunction } from 'express';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return false;
  if (Array.isArray(value) || value instanceof Date || Buffer.isBuffer(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function sanitizeObject(obj: unknown, seen = new WeakSet<object>()): void {
  if (typeof obj !== 'object' || obj === null) return;
  if (obj instanceof Date || Buffer.isBuffer(obj)) return;
  if (seen.has(obj)) return;
  seen.add(obj);

  if (Array.isArray(obj)) {
    for (const item of obj) {
      sanitizeObject(item, seen);
    }
    return;
  }

  if (!isPlainObject(obj)) return;

  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.') || FORBIDDEN_KEYS.has(key)) {
      delete obj[key];
      continue;
    }
    sanitizeObject(obj[key], seen);
  }
}

export function sanitizeInput(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  sanitizeObject(req.body);
  sanitizeObject(req.params);
  // Express 5 exposes req.query as a getter-only property; mutate keys in-place.
  sanitizeObject(req.query);
  next();
}
