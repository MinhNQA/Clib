import { Request, Response, NextFunction } from 'express';
import { auditService } from './audit.service.js';

export const auditController = {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 100));
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await auditService.list(limit, cursor);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
