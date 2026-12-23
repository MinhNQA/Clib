import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { Errors } from '../shared/errors.js';

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    if (!result.success) {
      next(
        Errors.validation('Request validation failed', {
          issues: result.error.issues,
        })
      );
      return;
    }
    const parsed = result.data as { body?: unknown };
    if (parsed?.body !== undefined) {
      req.body = parsed.body;
    }
    next();
  };
}
