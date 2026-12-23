import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validate } from '../../middleware/validate.js';
import { Errors } from '../../shared/errors.js';
import { loansController } from './loans.controller.js';

function authorizeCronOrAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.authorization;
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) {
    next();
    return;
  }
  authenticate(req, res, (err?: unknown) => {
    if (err) {
      next(err);
      return;
    }
    if (req.user?.role !== 'AD') {
      next(Errors.forbidden());
      return;
    }
    next();
  });
}

export const loansRouter = Router();

const BORROWER_ROLES = ['HSSV', 'CB', 'NV', 'GV'];

const createLoanSchema = z.object({
  body: z.object({
    bookId: z.string().min(1),
  }),
});

const staffCreateLoanSchema = z.object({
  body: z.object({
    borrowerId: z.string().min(1),
    bookId: z.string().min(1),
  }),
});

const reasonSchema = z.object({
  body: z.object({
    reason: z.string().trim().min(10, 'Lý do từ chối cần tối thiểu 10 ký tự'),
  }),
});

loansRouter.post(
  '/loans',
  authenticate,
  authorize(...BORROWER_ROLES),
  validate(createLoanSchema),
  loansController.create
);
loansRouter.get(
  '/loans/me',
  authenticate,
  authorize(...BORROWER_ROLES),
  loansController.listMe
);
loansRouter.post(
  '/loans/:id/cancel',
  authenticate,
  authorize(...BORROWER_ROLES),
  loansController.cancel
);
loansRouter.post(
  '/loans/:id/return-request',
  authenticate,
  authorize(...BORROWER_ROLES),
  loansController.requestReturn
);

loansRouter.get(
  '/staff/loans',
  authenticate,
  authorize('TT'),
  loansController.listStaff
);
loansRouter.post(
  '/staff/loans',
  authenticate,
  authorize('TT'),
  validate(staffCreateLoanSchema),
  loansController.createForBorrower
);
loansRouter.post(
  '/staff/loans/:id/approve',
  authenticate,
  authorize('TT'),
  loansController.approveBorrow
);
loansRouter.post(
  '/staff/loans/:id/reject',
  authenticate,
  authorize('TT'),
  validate(reasonSchema),
  loansController.rejectBorrow
);
loansRouter.post(
  '/staff/loans/:id/return/approve',
  authenticate,
  authorize('TT'),
  loansController.approveReturn
);
loansRouter.post(
  '/staff/loans/:id/return/reject',
  authenticate,
  authorize('TT'),
  validate(reasonSchema),
  loansController.rejectReturn
);
loansRouter.post(
  '/staff/loans/:id/return-direct',
  authenticate,
  authorize('TT'),
  loansController.returnDirect
);
loansRouter.post(
  '/staff/loans/auto-cancel-expired',
  authenticate,
  authorize('TT', 'AD'),
  loansController.autoCancelExpired
);
loansRouter.get(
  '/cron/auto-cancel-loans',
  authorizeCronOrAdmin,
  loansController.autoCancelExpired
);
