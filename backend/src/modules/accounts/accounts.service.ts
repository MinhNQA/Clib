import bcrypt from 'bcryptjs';
import { UserModel, Role, AccountStatus } from './user.model.js';
import { Errors } from '../../shared/errors.js';
import { hashCccd } from '../auth/auth.service.js';
import { auditService } from '../audit/audit.service.js';
import { notificationService } from '../notifications/notification.service.js';

function sanitize(user: any) {
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.passwordHash;
  delete obj.cccdHash;
  return obj;
}

export const accountsService = {
  async listForReview(status?: AccountStatus, limit = 50, cursor?: string) {
    const query: Record<string, unknown> = {};
    if (status) query.status = status;
    if (cursor) query._id = { $lt: cursor };

    const items = await UserModel.find(query)
      .select('-passwordHash -cccdHash')
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit + 1)
      .lean();

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? String(data[data.length - 1]._id) : null;
    return { data, nextCursor };
  },

  async reviewAccount(
    targetUserId: string,
    decision: 'APPROVE' | 'REJECT',
    reason: string | undefined,
    actorId: string,
    actorRole: Role
  ) {
    if (decision === 'REJECT' && (!reason || !reason.trim())) {
      throw Errors.validation('Rejection reason is required');
    }

    const user = await UserModel.findById(targetUserId);
    if (!user) throw Errors.notFound('User');

    user.status = decision === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    user.rejectReason = decision === 'REJECT' ? reason!.trim() : undefined;
    await user.save();

    await auditService.log({
      actorId,
      actorRole,
      action: decision === 'APPROVE' ? 'ACCOUNT_APPROVED' : 'ACCOUNT_REJECTED',
      targetType: 'User',
      targetId: targetUserId,
      reason: decision === 'REJECT' ? reason!.trim() : undefined,
    });

    await notificationService.notify(
      targetUserId,
      decision === 'APPROVE' ? 'ACCOUNT_APPROVED' : 'ACCOUNT_REJECTED',
      decision === 'APPROVE'
        ? 'Tài khoản của bạn đã được phê duyệt.'
        : `Tài khoản của bạn bị từ chối: ${reason!.trim()}`,
      'account'
    );

    return sanitize(user);
  },

  async adminCreateUser(
    input: {
      name: string;
      phone: string;
      cccd: string;
      password: string;
      role: Role;
      className?: string;
      department?: string;
    },
    actorId: string
  ) {
    const cccdHash = hashCccd(input.cccd);
    const existing = await UserModel.findOne({
      $or: [{ phone: input.phone }, { cccdHash }],
    });
    if (existing) {
      throw Errors.conflict('ACCOUNT_ALREADY_EXISTS', 'Phone or CCCD already exists');
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await UserModel.create({
      name: input.name,
      phone: input.phone,
      cccdHash,
      passwordHash,
      role: input.role,
      status: 'APPROVED',
      isLocked: false,
      className: input.className,
      department: input.department,
      consentAt: new Date(),
      mustChangePassword: true,
    });

    await auditService.log({
      actorId,
      actorRole: 'AD',
      action: 'ADMIN_CREATE_USER',
      targetType: 'User',
      targetId: String(user._id),
    });

    return sanitize(user);
  },

  async adminUpdateUser(
    targetUserId: string,
    updates: {
      role?: Role;
      isLocked?: boolean;
      resetPassword?: string;
    },
    actorId: string
  ) {
    const user = await UserModel.findById(targetUserId);
    if (!user) throw Errors.notFound('User');

    if (updates.role !== undefined) {
      user.role = updates.role;
    }
    if (updates.isLocked !== undefined) {
      user.isLocked = updates.isLocked;
    }
    if (updates.resetPassword) {
      user.passwordHash = await bcrypt.hash(updates.resetPassword, 10);
      user.mustChangePassword = true;
    }

    await user.save();

    await auditService.log({
      actorId,
      actorRole: 'AD',
      action: 'ADMIN_UPDATE_USER',
      targetType: 'User',
      targetId: targetUserId,
    });

    return sanitize(user);
  },
};
