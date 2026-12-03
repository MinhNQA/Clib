import { Request, Response, NextFunction } from 'express';
import { accountsService } from './accounts.service.js';
import { AccountStatus, Role } from './user.model.js';

export const accountsController = {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const status = req.query.status as AccountStatus | undefined;
      const limit = Math.min(Number(req.query.limit) || 50, 100);
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await accountsService.listForReview(status, limit, cursor);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async review(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { decision, reason } = req.body;
      const user = await accountsService.reviewAccount(
        String(req.params.id),
        decision,
        reason,
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data: user });
    } catch (err) {
      next(err);
    }
  },

  async adminCreate(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const user = await accountsService.adminCreateUser(
        req.body,
        req.user!.userId
      );
      res.status(201).json({ data: user });
    } catch (err) {
      next(err);
    }
  },

  async adminUpdate(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const user = await accountsService.adminUpdateUser(
        String(req.params.id),
        req.body,
        req.user!.userId
      );
      res.json({ data: user });
    } catch (err) {
      next(err);
    }
  },
};
