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

  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid JSON payload',
        details: {},
        correlationId,
      },
    });
    return;
  }

  if (err.name === 'CastError') {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid identifier format',
        details: {},
        correlationId,
      },
    });
    return;
  }

  if (err.name === 'ValidationError') {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Data validation failed',
        details: {},
        correlationId,
      },
    });
    return;
  }

  if ((err as { code?: number }).code === 11000) {
    res.status(409).json({
      error: {
        code: 'CONFLICT',
        message: 'Duplicate record already exists',
        details: {},
        correlationId,
      },
    });
    return;
  }

  if (
    err.name === 'MongoNetworkError' ||
    err.name === 'MongoServerSelectionError' ||
    err.name === 'MongooseServerSelectionError'
  ) {
    console.error(`[${correlationId}] Database error: ${err.name}: ${err.message}`);
    res.status(503).json({
      error: {
        code: 'SERVICE_UNAVAILABLE',
        message: 'Database service temporarily unavailable',
        details: {},
        correlationId,
      },
    });
    return;
  }

  console.error(`[${correlationId}] Unhandled error: ${err.name}: ${err.message}`);
  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
      correlationId,
    },
  });
}
