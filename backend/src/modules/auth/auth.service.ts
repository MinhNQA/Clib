import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel, BorrowerRole } from '../accounts/user.model.js';
import { Errors } from '../../shared/errors.js';
import { getJwtSecret } from '../../middleware/authenticate.js';
import { auditService } from '../audit/audit.service.js';

export function hashCccd(cccd: string): string {
  const normalized = cccd.replace(/\s+/g, '').trim();
  return crypto.createHash('sha256').update(normalized).digest('hex');
}

function sanitizeUser(user: any) {
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.passwordHash;
  delete obj.cccdHash;
  return obj;
}

export const authService = {
  async register(input: {
    name: string;
    phone: string;
    cccd: string;
    password: string;
    role: BorrowerRole;
    className?: string;
    birthYear?: number;
    department?: string;
  }) {
    const cccdHash = hashCccd(input.cccd);
    const existing = await UserModel.findOne({
      $or: [{ phone: input.phone }, { cccdHash }],
    });
    if (existing) {
      throw Errors.conflict(
        'ACCOUNT_ALREADY_EXISTS',
        'Phone or CCCD is already registered'
      );
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await UserModel.create({
      name: input.name,
      phone: input.phone,
      cccdHash,
      passwordHash,
      role: input.role,
      status: 'PENDING',
      isLocked: false,
      className: input.className,
      birthYear: input.birthYear,
      department: input.department,
      consentAt: new Date(),
      mustChangePassword: false,
    });

    await auditService.log({
      actorId: String(user._id),
      actorRole: user.role,
      action: 'USER_REGISTER',
      targetType: 'User',
      targetId: String(user._id),
    });

    return sanitizeUser(user);
  },

  async login(identifier: string, password: string) {
    const cccdHash = hashCccd(identifier);
    const user = await UserModel.findOne({
      $or: [{ phone: identifier.trim() }, { cccdHash }],
    });

    if (!user) {
      throw Errors.unauthorized('Invalid credentials');
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw Errors.unauthorized('Invalid credentials');
    }

    if (user.isLocked) {
      throw Errors.forbidden('Account is locked by administrator');
    }

    const token = jwt.sign(
      { userId: String(user._id), role: user.role },
      getJwtSecret(),
      { expiresIn: '7d' }
    );

    return { token, user: sanitizeUser(user) };
  },

  async getMe(userId: string) {
    const user = await UserModel.findById(userId);
    if (!user) throw Errors.notFound('User');
    return sanitizeUser(user);
  },

  async updateProfile(
    userId: string,
    updates: { name?: string; className?: string; department?: string; birthYear?: number }
  ) {
    const user = await UserModel.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true }
    );
    if (!user) throw Errors.notFound('User');
    return sanitizeUser(user);
  },

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await UserModel.findById(userId);
    if (!user) throw Errors.notFound('User');

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      throw Errors.unauthorized('Current password is incorrect');
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    user.mustChangePassword = false;
    await user.save();

    await auditService.log({
      actorId: userId,
      actorRole: user.role,
      action: 'PASSWORD_CHANGED',
      targetType: 'User',
      targetId: userId,
    });
  },
};
