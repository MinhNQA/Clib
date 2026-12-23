import { AuditEventModel } from './audit.model.js';
import { Role } from '../accounts/user.model.js';
import { assertValidObjectId } from '../../shared/errors.js';

export interface LogAuditInput {
  actorId: string | null;
  actorRole: Role | 'SYSTEM';
  action: string;
  targetType: string;
  targetId: string;
  reason?: string;
  correlationId?: string;
}

export const auditService = {
  async log(input: LogAuditInput): Promise<void> {
    await AuditEventModel.create({
      actorId: input.actorId,
      actorRole: input.actorRole,
      action: input.action,
      targetType: input.targetType,
      targetId: input.targetId,
      timestamp: new Date(),
      reason: input.reason,
      correlationId: input.correlationId,
    });
  },

  async list(limit = 50, cursor?: string) {
    const query: Record<string, unknown> = {};
    if (cursor) {
      assertValidObjectId(cursor, 'cursor');
      query._id = { $lt: cursor };
    }
    const items = await AuditEventModel.find(query)
      .sort({ timestamp: -1, _id: -1 })
      .limit(limit + 1)
      .lean();
    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? String(data[data.length - 1]._id) : null;
    return { data, nextCursor };
  },
};
