import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validate } from '../../middleware/validate.js';
import { uploadMemberExcelSingle } from '../../middleware/upload.js';
import { accountsController } from './accounts.controller.js';

export const accountsRouter = Router();

const strongPasswordSchema = z
  .string()
  .min(8, 'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)')
  .refine(
    (v) => /[A-Za-z]/.test(v) && /\d/.test(v),
    'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)'
  );

const reviewSchema = z.object({
  body: z.object({
    decision: z.enum(['APPROVE', 'REJECT']),
    reason: z.string().optional(),
  }),
});

const bulkReviewSchema = z.object({
  body: z.object({
    userIds: z.array(z.string().min(1)).min(1),
    decision: z.enum(['APPROVE', 'REJECT']),
    reason: z.string().optional(),
  }),
});

const librarianResetPasswordSchema = z.object({
  body: z.object({
    newPassword: strongPasswordSchema,
    identityVerified: z.literal(true),
  }),
});

const adminCreateSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    username: z
      .string()
      .trim()
      .regex(
        /^[A-Za-z0-9][A-Za-z0-9._-]{3,29}$/,
        'Tên đăng nhập gồm 4–30 ký tự không dấu, bắt đầu bằng chữ hoặc số (BR-71)'
      ),
    phone: z.string().trim().min(8),
    cccd: z.string().trim().optional(),
    password: strongPasswordSchema,
    role: z.enum(['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD']),
    className: z.string().optional(),
    department: z.string().optional(),
  }),
});

const adminUpdateSchema = z.object({
  body: z.object({
    role: z.enum(['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD']).optional(),
    isLocked: z.boolean().optional(),
    resetPassword: strongPasswordSchema.optional(),
  }),
});

accountsRouter.get(
  '/staff/accounts',
  authenticate,
  authorize('TT', 'PHT', 'AD'),
  accountsController.list
);
accountsRouter.get(
  '/staff/accounts/export',
  authenticate,
  authorize('TT', 'PHT', 'AD'),
  accountsController.exportExcel
);
accountsRouter.post(
  '/staff/accounts/import/preview',
  authenticate,
  authorize('TT', 'PHT', 'AD'),
  uploadMemberExcelSingle,
  accountsController.previewImportExcel
);
accountsRouter.post(
  '/staff/accounts/import',
  authenticate,
  authorize('TT', 'PHT', 'AD'),
  uploadMemberExcelSingle,
  accountsController.importExcel
);
accountsRouter.get(
  '/staff/accounts/import-passwords/:token',
  authenticate,
  authorize('TT', 'PHT', 'AD'),
  accountsController.downloadImportPasswords
);
accountsRouter.post(
  '/staff/accounts/bulk-review',
  authenticate,
  authorize('PHT', 'AD'),
  validate(bulkReviewSchema),
  accountsController.bulkReview
);
accountsRouter.post(
  '/staff/accounts/:id/review',
  authenticate,
  authorize('PHT', 'AD'),
  validate(reviewSchema),
  accountsController.review
);
accountsRouter.post(
  '/staff/accounts/:id/avatar-review',
  authenticate,
  authorize('TT'),
  validate(reviewSchema),
  accountsController.reviewAvatar
);
accountsRouter.post(
  '/staff/accounts/:id/reset-password',
  authenticate,
  authorize('TT'),
  validate(librarianResetPasswordSchema),
  accountsController.librarianResetPassword
);

accountsRouter.get(
  '/admin/users',
  authenticate,
  authorize('AD'),
  accountsController.list
);
accountsRouter.post(
  '/admin/users',
  authenticate,
  authorize('AD'),
  validate(adminCreateSchema),
  accountsController.adminCreate
);
accountsRouter.patch(
  '/admin/users/:id',
  authenticate,
  authorize('AD'),
  validate(adminUpdateSchema),
  accountsController.adminUpdate
);
