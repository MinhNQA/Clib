import mongoose, { Schema, Document, Types } from 'mongoose';

export type NotificationTarget =
  | 'loans'
  | 'approvals'
  | 'account'
  | 'history'
  | 'books'
  | 'none';

export interface INotification extends Document {
  legacyId?: string;
  recipientId: Types.ObjectId;
  type: string;
  message: string;
  targetResource: NotificationTarget;
  readAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    legacyId: { type: String, index: true, sparse: true },
    recipientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true },
    message: { type: String, required: true },
    targetResource: {
      type: String,
      enum: ['loans', 'approvals', 'account', 'history', 'books', 'none'],
      default: 'none',
    },
    readAt: { type: Date, default: null },
  },
  { timestamps: true }
);

notificationSchema.index({ recipientId: 1, createdAt: -1 });

export const NotificationModel = mongoose.model<INotification>(
  'Notification',
  notificationSchema
);
