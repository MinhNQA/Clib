import { Request, Response, NextFunction } from 'express';
import { loansService } from './loans.service.js';
import { LoanStatus } from './loan.model.js';

export const loansController = {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const loan = await loansService.createRequest(
        req.user!.userId,
        req.body.bookId
      );
      res.status(201).json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async listMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = Math.min(Number(req.query.limit) || 50, 100);
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await loansService.listForBorrower(
        req.user!.userId,
        limit,
        cursor
      );
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async cancel(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const loan = await loansService.cancelPending(
        String(req.params.id),
        req.user!.userId
      );
      res.json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async requestReturn(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const loan = await loansService.requestReturn(
        String(req.params.id),
        req.user!.userId
      );
      res.json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async listStaff(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const status = req.query.status as LoanStatus | undefined;
      const limit = Math.min(Number(req.query.limit) || 50, 100);
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await loansService.listForStaff(status, limit, cursor);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async createForBorrower(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const loan = await loansService.createForBorrower(
        req.user!.userId,
        req.body.borrowerId,
        req.body.bookId
      );
      res.status(201).json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async approveBorrow(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const loan = await loansService.approveBorrow(
        String(req.params.id),
        req.user!.userId
      );
      res.json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async rejectBorrow(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const loan = await loansService.rejectBorrow(
        String(req.params.id),
        req.user!.userId,
        req.body.reason
      );
      res.json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async approveReturn(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const loan = await loansService.approveReturn(
        String(req.params.id),
        req.user!.userId
      );
      res.json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async rejectReturn(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const loan = await loansService.rejectReturn(
        String(req.params.id),
        req.user!.userId,
        req.body.reason
      );
      res.json({ data: loan });
    } catch (err) {
      next(err);
    }
  },
};
