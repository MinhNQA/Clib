import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Errors } from '../shared/errors.js';
import { UserModel } from '../modules/accounts/user.model.js';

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
  return process.env.JWT_SECRET || 'dev-clib-secret-change-in-prod';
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
      .select('sessionVersion isLocked')
      .lean();
    if (
      !user ||
      user.isLocked ||
      (user.sessionVersion ?? 0) !== (payload.sv ?? 0)
    ) {
      next(Errors.unauthorized('Invalid or expired session'));
      return;
    }
    req.user = payload;
    next();
  } catch {
    next(Errors.unauthorized('Invalid or expired session'));
  }
}
