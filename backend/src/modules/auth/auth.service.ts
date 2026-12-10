import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel, BorrowerRole, Role } from '../accounts/user.model.js';
import { Errors } from '../../shared/errors.js';
import { getJwtSecret } from '../../middleware/authenticate.js';
import { auditService } from '../audit/audit.service.js';
import { notificationService } from '../notifications/notification.service.js';

const BORROWER_ROLES: Role[] = ['HSSV', 'CB', 'NV', 'GV'];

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
    avatarRef?: string | null;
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
      avatarRef: input.avatarRef ?? null,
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
    const clean = identifier.replace(/\s+/g, '').trim();
    const cccdHash = hashCccd(clean);
    const user = await UserModel.findOne({
      $or: [{ phone: clean }, { cccdHash }],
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
    updates: {
      name?: string;
      phone?: string;
      cccd?: string;
      className?: string;
      department?: string;
      birthYear?: number;
      avatarRef?: string | null;
      resubmit?: boolean;
    }
  ) {
    const user = await UserModel.findById(userId);
    if (!user) throw Errors.notFound('User');

    const isRejectedBorrower =
      user.status === 'REJECTED' && BORROWER_ROLES.includes(user.role);

    if (
      updates.avatarRef !== undefined ||
      updates.phone !== undefined ||
      updates.cccd !== undefined ||
      updates.resubmit
    ) {
      if (!isRejectedBorrower) {
        throw Errors.forbidden(
          'Chỉ tài khoản người mượn bị từ chối mới có thể đổi ảnh/thông tin và gửi duyệt lại.'
        );
      }
    }

    if (updates.name !== undefined) user.name = updates.name.trim();
    if (updates.className !== undefined) user.className = updates.className.trim();
    if (updates.department !== undefined) user.department = updates.department.trim();
    if (updates.birthYear !== undefined) user.birthYear = updates.birthYear;

    if (isRejectedBorrower) {
      if (updates.phone !== undefined && updates.phone.trim() !== user.phone) {
        const cleanPhone = updates.phone.trim();
        if (!/^0\d{9}$/.test(cleanPhone)) {
          throw Errors.validation('SĐT gồm 10 chữ số, bắt đầu bằng 0');
        }
        const phoneOwner = await UserModel.findOne({
          phone: cleanPhone,
          _id: { $ne: user._id },
        });
        if (phoneOwner) {
          throw Errors.conflict('ACCOUNT_ALREADY_EXISTS', 'Số điện thoại đã được sử dụng');
        }
        user.phone = cleanPhone;
      }

      if (updates.cccd !== undefined && updates.cccd.trim().length > 0) {
        const cleanCccd = updates.cccd.trim();
        if (!/^\d{12}$/.test(cleanCccd)) {
          throw Errors.validation('Số CCCD gồm đúng 12 chữ số');
        }
        const newHash = hashCccd(cleanCccd);
        const cccdOwner = await UserModel.findOne({
          cccdHash: newHash,
          _id: { $ne: user._id },
        });
        if (cccdOwner) {
          throw Errors.conflict('ACCOUNT_ALREADY_EXISTS', 'Số CCCD đã được sử dụng');
        }
        user.cccdHash = newHash;
      }

      if (updates.avatarRef !== undefined) {
        user.avatarRef = updates.avatarRef;
      }

      if (updates.resubmit !== false) {
        user.status = 'PENDING';
        user.rejectReason = undefined;
        await user.save();

        await auditService.log({
          actorId: userId,
          actorRole: user.role,
          action: 'ACCOUNT_RESUBMITTED',
          targetType: 'User',
          targetId: userId,
        });

        const phtUsers = await UserModel.find({
          role: 'PHT',
          isLocked: false,
        })
          .select('_id')
          .lean();
        await Promise.all(
          phtUsers.map((pht) =>
            notificationService.notify(
              String(pht._id),
              'ACCOUNT_RESUBMITTED',
              `Hồ sơ ${user.name} đã cập nhật và gửi duyệt lại.`,
              'approvals'
            )
          )
        );
        return sanitizeUser(user);
      }
    }

    await user.save();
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
