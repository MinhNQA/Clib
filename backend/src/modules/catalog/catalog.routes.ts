import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validate } from '../../middleware/validate.js';
import { catalogController } from './catalog.controller.js';

export const catalogRouter = Router();

const createBookSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    type: z.enum(['TEXTBOOK', 'REFERENCE', 'NOVEL', 'OTHER']),
    location: z.string().min(1),
    totalCopies: z.number().int().min(0),
  }),
});

const updateBookSchema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    type: z.enum(['TEXTBOOK', 'REFERENCE', 'NOVEL', 'OTHER']).optional(),
    location: z.string().min(1).optional(),
    totalCopies: z.number().int().min(0).optional(),
    active: z.boolean().optional(),
  }),
});

catalogRouter.get('/books', authenticate, catalogController.listPublic);
catalogRouter.get(
  '/staff/books',
  authenticate,
  authorize('TT', 'PHT'),
  catalogController.listStaff
);
catalogRouter.post(
  '/staff/books',
  authenticate,
  authorize('TT'),
  validate(createBookSchema),
  catalogController.create
);
catalogRouter.patch(
  '/staff/books/:id',
  authenticate,
  authorize('TT'),
  validate(updateBookSchema),
  catalogController.update
);
