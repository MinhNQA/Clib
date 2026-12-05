import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { authenticate } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { authController } from './auth.controller.js';

export const authRouter = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many login attempts, please try again later',
    },
  },
});

const avatarRefSchema = z
  .string()
  .max(7_500_000, 'Image payload is too large')
  .refine(
    (v) => /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v),
    'Avatar must be a valid JPG or PNG data URL'
  )
  .nullable()
  .optional();

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    phone: z.string().min(8),
    cccd: z.string().min(9),
    password: z.string().min(6),
    role: z.enum(['HSSV', 'CB', 'NV', 'GV']),
    className: z.string().optional(),
    birthYear: z.number().int().optional(),
    department: z.string().optional(),
    avatarRef: avatarRefSchema,
  }),
});

const loginSchema = z.object({
  body: z.object({
    identifier: z.string().min(1),
    password: z.string().min(1),
  }),
});

const profileSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    phone: z.string().min(8).optional(),
    cccd: z.string().min(9).optional(),
    className: z.string().optional(),
    department: z.string().optional(),
    birthYear: z.number().int().optional(),
    avatarRef: avatarRefSchema,
    resubmit: z.boolean().optional(),
  }),
});

const passwordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(6),
  }),
});

authRouter.post('/auth/register', validate(registerSchema), authController.register);
authRouter.post('/auth/login', loginLimiter, validate(loginSchema), authController.login);
authRouter.post('/auth/logout', authenticate, authController.logout);
authRouter.get('/auth/me', authenticate, authController.me);
authRouter.patch('/me/profile', authenticate, validate(profileSchema), authController.updateProfile);
authRouter.patch('/me/password', authenticate, validate(passwordSchema), authController.changePassword);
