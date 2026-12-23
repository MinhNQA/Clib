import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validate } from '../../middleware/validate.js';
import { holidaysController } from './holidays.controller.js';

export const holidaysRouter = Router();

const createHolidaySchema = z.object({
  body: z.object({
    date: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày nghỉ lễ phải có định dạng YYYY-MM-DD'),
    name: z.string().trim().min(1, 'Tên ngày nghỉ lễ là bắt buộc').max(100),
  }),
});

holidaysRouter.get('/holidays', authenticate, holidaysController.list);
holidaysRouter.post(
  '/admin/holidays',
  authenticate,
  authorize('AD'),
  validate(createHolidaySchema),
  holidaysController.create
);
holidaysRouter.delete(
  '/admin/holidays/:id',
  authenticate,
  authorize('AD'),
  holidaysController.remove
);
