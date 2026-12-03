import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { AppError } from '../shared/errors.js';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const correlationId =
    (req.headers['x-correlation-id'] as string) || crypto.randomUUID();

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details ?? {},
        correlationId,
      },
    });
    return;
  }

  console.error(`[${correlationId}] Unhandled error:`, err);
  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
      correlationId,
    },
  });
}
