import { Request, Response, NextFunction } from 'express';
import { Errors } from '../shared/errors.js';

export function authorize(...allowedRoles: string[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(Errors.unauthorized());
      return;
    }
    if (!allowedRoles.includes(req.user.role)) {
      next(Errors.forbidden());
      return;
    }
    next();
  };
}
