import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { notificationController } from './notification.controller.js';

export const notificationRouter = Router();

notificationRouter.get('/notifications', authenticate, notificationController.list);
notificationRouter.patch(
  '/notifications/:id',
  authenticate,
  notificationController.markRead
);
