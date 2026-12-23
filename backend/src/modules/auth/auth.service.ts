import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel, BorrowerRole, Role } from '../accounts/user.model.js';
import { Errors } from '../../shared/errors.js';
import { getJwtSecret } from '../../middleware/authenticate.js';
import { auditService } from '../audit/audit.service.js';
import { notificationService } from '../notifications/notification.service.js';

const BORROWER_ROLES: Role[] = ['HSSV', 'CB', 'NV', 'GV'];
export const USERNAME_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{3,29}$/;

export function hashCccd(cccd: string): string {
  const normalized = cccd.replace(/\s+/g, '').trim();
  return crypto.createHash('sha256').update(normalized).digest('hex');
}

function sanitizeUser(user: any) {
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.passwordHash;
  delete obj.cccdHash;
  delete obj.loginFailures;
  delete obj.loginLockedUntil;
  delete obj.passwordChangeFailures;
  delete obj.passwordChangeLockedUntil;
  delete obj.sessionVersion;
  delete obj.lastActivityAt;
  return obj;
}

export const authService = {
  async register(input: {
    name: string;
    username: string;
    phone: string;
    cccd?: string;
    password: string;
    role: BorrowerRole;
    className?: string;
    birthYear?: number;
    department?: string;
    avatarRef?: string | null;
  }) {
    const cleanUsername = input.username.trim();
    if (!USERNAME_REGEX.test(cleanUsername)) {
      throw Errors.validation(
        'Tên đăng nhập gồm 4–30 ký tự không dấu, bắt đầu bằng chữ hoặc số (BR-71)'
      );
    }
    const usernameLower = cleanUsername.toLowerCase();
    const existingUsername = await UserModel.findOne({ usernameLower }).lean();
    if (existingUsername) {
      throw Errors.conflict(
        'USERNAME_ALREADY_EXISTS',
        'Tên đăng nhập đã được sử dụng'
      );
    }

    const cleanCccd = input.cccd ? input.cccd.replace(/\s+/g, '').trim() : '';
    if (input.role === 'HSSV' && !cleanCccd) {
      throw Errors.validation(
        'Học sinh sinh viên bắt buộc nhập số CCCD gồm đúng 12 chữ số'
      );
    }
    let cccdHash: string | undefined;
    let cccdLast4: string | undefined;
    if (cleanCccd) {
      if (!/^\d{12}$/.test(cleanCccd)) {
        throw Errors.validation('Số CCCD gồm đúng 12 chữ số');
      }
      cccdHash = hashCccd(cleanCccd);
      cccdLast4 = cleanCccd.slice(-4);
    }

    const orConditions: Record<string, unknown>[] = [{ phone: input.phone }];
    if (cccdHash) {
      orConditions.push({ cccdHash });
    }
    const existing = await UserModel.findOne({
      $or: orConditions,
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
      username: cleanUsername,
      usernameLower,
      phone: input.phone,
      ...(cccdHash ? { cccdHash, cccdLast4 } : {}),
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
      sessionVersion: 0,
    });

    await auditService.log({
      actorId: String(user._id),
      actorRole: user.role,
      action: 'USER_REGISTER',
      targetType: 'User',
      targetId: String(user._id),
    });

    const phtUsers = await UserModel.find({ role: 'PHT', isLocked: false })
      .select('_id')
      .lean();
    await Promise.all(
      phtUsers.map((pht) =>
        notificationService.notify(
          String(pht._id),
          'ACCOUNT_PENDING',
          `Có hồ sơ đăng ký mới chờ duyệt: ${user.name}`,
          'approvals'
        )
      )
    );

    return sanitizeUser(user);
  },

  async login(identifier: string, password: string) {
    const clean = identifier.trim().toLowerCase();
    const user = await UserModel.findOne({ usernameLower: clean });

    if (!user) {
      throw Errors.unauthorized('Invalid credentials');
    }

    if (user.isLocked) {
      throw Errors.forbidden('Account is locked by administrator');
    }

    const nowMs = Date.now();
    if (user.loginLockedUntil && user.loginLockedUntil.getTime() > nowMs) {
      const remainingMinutes = Math.max(
        1,
        Math.ceil((user.loginLockedUntil.getTime() - nowMs) / 60000)
      );
      throw Errors.tooManyRequests(
        'LOGIN_LOCKED',
        `Bạn đã đăng nhập sai 5 lần liên tiếp. Tài khoản tạm khóa đăng nhập, vui lòng thử lại sau ${remainingMinutes} phút.`,
        {
          lockedUntil: user.loginLockedUntil.toISOString(),
          remainingMinutes,
        }
      );
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      const baseFailures =
        user.loginLockedUntil && user.loginLockedUntil.getTime() <= nowMs
          ? 0
          : (user.loginFailures ?? 0);
      const nextFailures = baseFailures + 1;
      if (nextFailures >= 5) {
        const lockedUntil = new Date(nowMs + 15 * 60 * 1000);
        await UserModel.updateOne(
          { _id: user._id },
          { $set: { loginFailures: 0, loginLockedUntil: lockedUntil } }
        );
        await auditService.log({
          actorId: String(user._id),
          actorRole: user.role,
          action: 'LOGIN_TEMPORARILY_LOCKED',
          targetType: 'User',
          targetId: String(user._id),
          reason: '5 consecutive failed login attempts (15m ban)',
        });
        throw Errors.tooManyRequests(
          'LOGIN_LOCKED',
          'Bạn đã đăng nhập sai 5 lần liên tiếp. Tài khoản bị tạm khóa đăng nhập trong 15 phút.',
          {
            lockedUntil: lockedUntil.toISOString(),
            remainingMinutes: 15,
          }
        );
      }

      await UserModel.updateOne(
        { _id: user._id },
        { $set: { loginFailures: nextFailures, loginLockedUntil: null } }
      );
      throw Errors.unauthorized('Invalid credentials');
    }

    await UserModel.updateOne(
      { _id: user._id },
      {
        $set: {
          loginFailures: 0,
          loginLockedUntil: null,
          lastActivityAt: new Date(),
        },
      }
    );

    const token = jwt.sign(
      { userId: String(user._id), role: user.role, sv: user.sessionVersion ?? 0 },
      getJwtSecret(),
      { expiresIn: '7d' }
    );

    return { token, user: sanitizeUser(user) };
  },

  async logout(userId: string) {
    await UserModel.updateOne({ _id: userId }, { $inc: { sessionVersion: 1 } });
  },

  async requestAvatarChange(userId: string, avatarRef: string) {
    const user = await UserModel.findById(userId);
    if (!user) throw Errors.notFound('User');

    if (
      !BORROWER_ROLES.includes(user.role) ||
      (user.status !== 'APPROVED' && user.status !== 'REJECTED') ||
      user.isLocked
    ) {
      throw Errors.forbidden(
        'Chỉ thành viên được phép gửi yêu cầu đổi ảnh đại diện.'
      );
    }

    user.pendingAvatarRef = avatarRef;
    user.avatarStatus = 'PENDING';
    user.avatarRejectReason = undefined;
    await user.save();

    await auditService.log({
      actorId: userId,
      actorRole: user.role,
      action: 'AVATAR_CHANGE_REQUESTED',
      targetType: 'User',
      targetId: userId,
    });

    const librarians = await UserModel.find({
      role: 'TT',
      isLocked: false,
    })
      .select('_id')
      .lean();
    await Promise.all(
      librarians.map((tt) =>
        notificationService.notify(
          String(tt._id),
          'AVATAR_CHANGE_REQUESTED',
          `Thành viên ${user.name} đã gửi yêu cầu đổi ảnh đại diện chờ duyệt.`,
          'approvals'
        )
      )
    );

    return sanitizeUser(user);
  },

  async cancelAvatarRequest(userId: string) {
    const user = await UserModel.findById(userId);
    if (!user) throw Errors.notFound('User');

    if (user.avatarStatus !== 'PENDING') {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Không có yêu cầu đổi ảnh đại diện đang chờ duyệt để hủy.'
      );
    }

    user.pendingAvatarRef = null;
    user.avatarStatus = user.avatarRef ? 'APPROVED' : 'NONE';
    user.avatarRejectReason = undefined;
    await user.save();

    await auditService.log({
      actorId: userId,
      actorRole: user.role,
      action: 'AVATAR_CHANGE_CANCELLED',
      targetType: 'User',
      targetId: userId,
    });

    return sanitizeUser(user);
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
        user.cccdLast4 = cleanCccd.slice(-4);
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

    if (
      user.passwordChangeLockedUntil &&
      user.passwordChangeLockedUntil.getTime() > Date.now()
    ) {
      throw Errors.conflict(
        'PASSWORD_CHANGE_LOCKED',
        'Bạn đã nhập sai mật khẩu cũ 5 lần liên tiếp. Chức năng đổi mật khẩu tạm khóa 15 phút.'
      );
    }

    if (
      newPassword.length < 8 ||
      !/[A-Za-z]/.test(newPassword) ||
      !/\d/.test(newPassword)
    ) {
      throw Errors.validation('Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)');
    }

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      const nextFailures = (user.passwordChangeFailures ?? 0) + 1;
      if (nextFailures >= 5) {
        user.passwordChangeFailures = 0;
        user.passwordChangeLockedUntil = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();
        throw Errors.conflict(
          'PASSWORD_CHANGE_LOCKED',
          'Bạn đã nhập sai mật khẩu cũ 5 lần liên tiếp. Chức năng đổi mật khẩu tạm khóa 15 phút.'
        );
      }
      user.passwordChangeFailures = nextFailures;
      await user.save();
      throw Errors.conflict(
        'INVALID_CURRENT_PASSWORD',
        'Mật khẩu cũ không đúng'
      );
    }

    const sameAsOld = await bcrypt.compare(newPassword, user.passwordHash);
    if (sameAsOld) {
      throw Errors.validation('Mật khẩu mới phải khác mật khẩu cũ (BR-72)');
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    user.mustChangePassword = false;
    user.passwordChangeFailures = 0;
    user.passwordChangeLockedUntil = null;
    user.sessionVersion = (user.sessionVersion ?? 0) + 1;
    await user.save();

    const token = jwt.sign(
      { userId: String(user._id), role: user.role, sv: user.sessionVersion },
      getJwtSecret(),
      { expiresIn: '7d' }
    );

    await auditService.log({
      actorId: userId,
      actorRole: user.role,
      action: 'PASSWORD_CHANGED',
      targetType: 'User',
      targetId: userId,
    });

    await notificationService.notify(
      userId,
      'PASSWORD_CHANGED',
      'Mật khẩu của bạn vừa được thay đổi. Nếu không phải bạn, hãy liên hệ Thủ thư ngay.',
      'account'
    );

    return { token };
  },
};
