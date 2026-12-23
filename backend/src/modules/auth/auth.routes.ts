import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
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

const strongPasswordSchema = z
  .string()
  .min(8, 'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)')
  .refine(
    (v) => /[A-Za-z]/.test(v) && /\d/.test(v),
    'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)'
  );

const requiredAvatarRefSchema = z
  .string()
  .max(7_500_000, 'Image payload is too large')
  .refine(
    (v) => /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v),
    'Avatar must be a valid JPG or PNG data URL'
  );

const avatarRefSchema = requiredAvatarRefSchema.nullable().optional();

const usernameSchema = z
  .string()
  .trim()
  .regex(
    /^[A-Za-z0-9][A-Za-z0-9._-]{3,29}$/,
    'Tên đăng nhập gồm 4–30 ký tự không dấu, bắt đầu bằng chữ hoặc số (BR-71)'
  );

const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    username: usernameSchema,
    phone: z.string().trim().min(8),
    cccd: z.string().trim().optional(),
    password: strongPasswordSchema,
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
    name: z.string().trim().min(2).max(100).optional(),
    phone: z.string().trim().min(8).optional(),
    cccd: z.string().trim().optional(),
    className: z.string().optional(),
    department: z.string().optional(),
    birthYear: z.number().int().optional(),
    avatarRef: avatarRefSchema,
    resubmit: z.boolean().optional(),
  }),
});

const avatarRequestSchema = z.object({
  body: z.object({
    avatarRef: requiredAvatarRefSchema,
  }),
});

const passwordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1),
    newPassword: strongPasswordSchema,
  }),
});

authRouter.post('/auth/register', validate(registerSchema), authController.register);
authRouter.post('/auth/login', loginLimiter, validate(loginSchema), authController.login);
authRouter.post('/auth/logout', authenticate, authController.logout);
authRouter.get('/auth/me', authenticate, authController.me);
authRouter.patch('/me/profile', authenticate, validate(profileSchema), authController.updateProfile);
authRouter.post(
  '/me/avatar-request',
  authenticate,
  authorize('HSSV', 'CB', 'NV', 'GV'),
  validate(avatarRequestSchema),
  authController.requestAvatarChange
);
authRouter.delete(
  '/me/avatar-request',
  authenticate,
  authorize('HSSV', 'CB', 'NV', 'GV'),
  authController.cancelAvatarRequest
);
authRouter.patch('/me/password', authenticate, validate(passwordSchema), authController.changePassword);
