import { Request, Response, NextFunction } from 'express';
import { accountsService } from './accounts.service.js';
import { AccountStatus, Role } from './user.model.js';

const VALID_ACCOUNT_STATUSES = new Set<AccountStatus>([
  'PENDING',
  'APPROVED',
  'REJECTED',
]);

function parseAccountStatusQuery(raw: unknown): AccountStatus | undefined {
  if (typeof raw !== 'string') return undefined;
  return VALID_ACCOUNT_STATUSES.has(raw as AccountStatus)
    ? (raw as AccountStatus)
    : undefined;
}

export const accountsController = {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const status = parseAccountStatusQuery(req.query.status);
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 500));
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await accountsService.listForReview(
        status,
        limit,
        cursor,
        req.user!.role as Role
      );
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

  async reviewAvatar(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { decision, reason } = req.body;
      const user = await accountsService.reviewAvatarChange(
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

  async bulkReview(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { userIds, decision, reason } = req.body;
      const result = await accountsService.bulkReviewAccounts(
        userIds,
        decision,
        reason,
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },

  async exportExcel(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const status = parseAccountStatusQuery(req.query.status);
      const template = req.query.template === 'true';
      const buffer = await accountsService.exportAccountsExcel({
        status,
        template,
        actorId: req.user!.userId,
        actorRole: req.user!.role as Role,
      });
      const filename = template
        ? 'mau-nhap-tai-khoan-clib.xlsx'
        : 'tai-khoan-clib.xlsx';
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${filename}"`
      );
      res.send(buffer);
    } catch (err) {
      next(err);
    }
  },

  async previewImportExcel(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const preview = await accountsService.previewImportAccountsExcel(
        req.file!.buffer
      );
      res.json({ data: preview });
    } catch (err) {
      next(err);
    }
  },

  async importExcel(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const summary = await accountsService.importAccountsExcel(
        req.file!.buffer,
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data: summary });
    } catch (err) {
      next(err);
    }
  },

  async downloadImportPasswords(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const buffer = accountsService.consumeTempPasswordFile(
        String(req.params.token)
      );
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="mat-khau-tam-clib.xlsx"'
      );
      res.setHeader('Cache-Control', 'no-store');
      res.send(buffer);
    } catch (err) {
      next(err);
    }
  },

  async librarianResetPassword(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const user = await accountsService.librarianResetPassword(
        String(req.params.id),
        req.body.newPassword,
        req.user!.userId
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
