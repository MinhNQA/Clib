import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError, Errors } from '../shared/errors.js';
import { UserModel } from '../modules/accounts/user.model.js';

const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;
const ACTIVITY_UPDATE_THROTTLE_MS = 60 * 1000;

export interface AuthPayload {
  userId: string;
  role: string;
  sv?: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production') {
    if (!secret || secret.length < 32) {
      throw new Error('JWT_SECRET must be set and at least 32 characters in production');
    }
    return secret;
  }
  return secret || 'dev-clib-secret-change-in-prod';
}

export async function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const cookieToken = req.cookies?.clib_session;
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7)
    : undefined;
  const token = cookieToken || bearerToken;

  if (!token) {
    next(Errors.unauthorized());
    return;
  }

  try {
    const payload = jwt.verify(token, getJwtSecret()) as AuthPayload;
    const user = await UserModel.findById(payload.userId)
      .select('sessionVersion isLocked role lastActivityAt')
      .lean();
    if (
      !user ||
      user.isLocked ||
      (user.sessionVersion ?? 0) !== (payload.sv ?? 0)
    ) {
      next(Errors.unauthorized('Invalid or expired session'));
      return;
    }

    const nowMs = Date.now();
    const lastActivityMs = user.lastActivityAt
      ? new Date(user.lastActivityAt).getTime()
      : null;

    if (lastActivityMs !== null && nowMs - lastActivityMs > INACTIVITY_TIMEOUT_MS) {
      next(
        new AppError(
          401,
          'SESSION_EXPIRED',
          'Phiên đăng nhập đã hết hạn sau 30 phút không hoạt động'
        )
      );
      return;
    }

    if (
      lastActivityMs === null ||
      nowMs - lastActivityMs >= ACTIVITY_UPDATE_THROTTLE_MS
    ) {
      UserModel.updateOne(
        { _id: payload.userId },
        { $set: { lastActivityAt: new Date(nowMs) } }
      ).catch(() => {});
    }

    req.user = { userId: payload.userId, role: user.role, sv: payload.sv };
    next();
  } catch {
    next(Errors.unauthorized('Invalid or expired session'));
  }
}
