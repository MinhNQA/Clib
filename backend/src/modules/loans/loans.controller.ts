import { Request, Response, NextFunction } from 'express';
import { loansService } from './loans.service.js';
import { LoanStatus } from './loan.model.js';
import { Role } from '../accounts/user.model.js';

const VALID_LOAN_STATUSES = new Set<LoanStatus>([
  'PENDING_BORROW',
  'BORROWED',
  'PENDING_RETURN',
  'RETURNED',
  'BORROW_REJECTED',
  'CANCELLED',
]);

function parseLoanStatusQuery(raw: unknown): LoanStatus | undefined {
  if (typeof raw !== 'string') return undefined;
  return VALID_LOAN_STATUSES.has(raw as LoanStatus)
    ? (raw as LoanStatus)
    : undefined;
}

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
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 100));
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
        req.user!.userId,
        req.user!.role as Role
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
        req.user!.userId,
        req.user!.role as Role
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
      const status = parseLoanStatusQuery(req.query.status);
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 100));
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

  async returnDirect(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const loan = await loansService.returnDirect(
        String(req.params.id),
        req.user!.userId
      );
      res.json({ data: loan });
    } catch (err) {
      next(err);
    }
  },

  async autoCancelExpired(
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const result = await loansService.autoCancelExpiredPendingLoans();
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },
};
