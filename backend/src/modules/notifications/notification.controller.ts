import { Request, Response, NextFunction } from 'express';
import { notificationService } from './notification.service.js';

export const notificationController = {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 100));
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await notificationService.listForUser(
        req.user!.userId,
        limit,
        cursor
      );
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async markRead(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const updated = await notificationService.markRead(
        String(req.params.id),
        req.user!.userId
      );
      res.json({ data: updated });
    } catch (err) {
      next(err);
    }
  },
};
