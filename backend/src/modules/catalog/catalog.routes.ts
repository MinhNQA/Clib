import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validate } from '../../middleware/validate.js';
import { uploadExcelSingle } from '../../middleware/upload.js';
import { catalogController } from './catalog.controller.js';

export const catalogRouter = Router();

const createBookSchema = z.object({
  body: z.object({
    code: z.string().trim().min(1),
    column: z.string().trim().min(1),
    title: z.string().trim().min(1),
    type: z.enum(['TEXTBOOK', 'REFERENCE', 'NOVEL', 'OTHER']),
    totalCopies: z.number().int().min(0),
    note: z.string().optional(),
  }),
});

const updateBookSchema = z.object({
  body: z.object({
    code: z.string().trim().min(1).optional(),
    column: z.string().trim().min(1).optional(),
    title: z.string().trim().min(1).optional(),
    type: z.enum(['TEXTBOOK', 'REFERENCE', 'NOVEL', 'OTHER']).optional(),
    totalCopies: z.number().int().min(0).optional(),
    note: z.string().optional(),
    active: z.boolean().optional(),
  }),
});

const bulkUpdateBooksSchema = z.object({
  body: z.object({
    bookIds: z.array(z.string().min(1)).min(1),
    column: z.string().trim().min(1).optional(),
    type: z.enum(['TEXTBOOK', 'REFERENCE', 'NOVEL', 'OTHER']).optional(),
    totalCopies: z.number().int().min(0).optional(),
    note: z.string().optional(),
  }),
});

const bulkDeleteBooksSchema = z.object({
  body: z.object({
    bookIds: z.array(z.string().min(1)).min(1),
  }),
});

catalogRouter.get('/books', authenticate, catalogController.listPublic);
catalogRouter.get(
  '/staff/books',
  authenticate,
  authorize('TT', 'PHT', 'AD'),
  catalogController.listStaff
);
catalogRouter.get(
  '/staff/books/export',
  authenticate,
  authorize('PHT', 'TT'),
  catalogController.exportExcel
);
catalogRouter.post(
  '/staff/books/import',
  authenticate,
  authorize('PHT', 'TT'),
  uploadExcelSingle,
  catalogController.importExcel
);
catalogRouter.post(
  '/staff/books',
  authenticate,
  authorize('TT'),
  validate(createBookSchema),
  catalogController.create
);
catalogRouter.post(
  '/staff/books/bulk-update',
  authenticate,
  authorize('TT'),
  validate(bulkUpdateBooksSchema),
  catalogController.bulkUpdate
);
catalogRouter.post(
  '/staff/books/bulk-delete',
  authenticate,
  authorize('TT'),
  validate(bulkDeleteBooksSchema),
  catalogController.bulkDelete
);
catalogRouter.patch(
  '/staff/books/:id',
  authenticate,
  authorize('TT'),
  validate(updateBookSchema),
  catalogController.update
);
