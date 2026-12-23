import { NotificationModel, NotificationTarget } from './notification.model.js';
import { assertValidObjectId, Errors } from '../../shared/errors.js';

export const notificationService = {
  async notify(
    recipientId: string,
    type: string,
    message: string,
    targetResource: NotificationTarget = 'none'
  ) {
    return NotificationModel.create({
      recipientId,
      type,
      message,
      targetResource,
      readAt: null,
    });
  },

  async listForUser(recipientId: string, limit = 50, cursor?: string) {
    const query: Record<string, unknown> = { recipientId };
    if (cursor) {
      assertValidObjectId(cursor, 'cursor');
      query._id = { $lt: cursor };
    }
    const items = await NotificationModel.find(query)
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit + 1)
      .lean();
    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? String(data[data.length - 1]._id) : null;
    return { data, nextCursor };
  },

  async markRead(notificationId: string, recipientId: string) {
    assertValidObjectId(notificationId, 'notificationId');
    const updated = await NotificationModel.findOneAndUpdate(
      { _id: notificationId, recipientId },
      { $set: { readAt: new Date() } },
      { new: true }
    ).lean();
    if (!updated) {
      throw Errors.notFound('Notification');
    }
    return updated;
  },
};
