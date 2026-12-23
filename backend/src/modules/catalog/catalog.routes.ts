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
    column: z.string().trim().min(1).max(50),
    title: z.string().trim().min(1),
    type: z.string().trim().min(1).max(50),
    totalCopies: z.number().int().min(0),
    note: z.string().optional(),
  }),
});

const updateBookSchema = z.object({
  body: z.object({
    code: z.string().trim().min(1).optional(),
    column: z.string().trim().min(1).max(50).optional(),
    title: z.string().trim().min(1).optional(),
    type: z.string().trim().min(1).max(50).optional(),
    totalCopies: z.number().int().min(0).optional(),
    note: z.string().optional(),
    active: z.boolean().optional(),
  }),
});

const bulkUpdateBooksSchema = z.object({
  body: z.object({
    bookIds: z.array(z.string().min(1)).min(1),
    column: z.string().trim().min(1).max(50).optional(),
    type: z.string().trim().min(1).max(50).optional(),
    totalCopies: z.number().int().min(0).optional(),
    note: z.string().optional(),
  }),
});

const bulkDeleteBooksSchema = z.object({
  body: z.object({
    bookIds: z.array(z.string().min(1)).min(1),
  }),
});

const createOptionSchema = z.object({
  body: z.object({
    kind: z.enum(['COLUMN', 'GENRE']),
    name: z.string().trim().min(1).max(50),
  }),
});

const updateOptionSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1).max(50),
  }),
});

catalogRouter.get('/books', authenticate, catalogController.listPublic);
catalogRouter.get('/catalog/options', authenticate, catalogController.listOptions);
catalogRouter.post(
  '/staff/catalog/options',
  authenticate,
  authorize('TT'),
  validate(createOptionSchema),
  catalogController.createOption
);
catalogRouter.post(
  '/staff/catalog/options/deduplicate',
  authenticate,
  authorize('TT'),
  catalogController.deduplicateOptions
);
catalogRouter.patch(
  '/staff/catalog/options/:id',
  authenticate,
  authorize('TT'),
  validate(updateOptionSchema),
  catalogController.updateOption
);
catalogRouter.delete(
  '/staff/catalog/options/:id',
  authenticate,
  authorize('TT'),
  catalogController.deleteOption
);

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
