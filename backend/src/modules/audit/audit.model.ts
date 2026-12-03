import mongoose, { Schema, Document, Types } from 'mongoose';
import { Role } from '../accounts/user.model.js';

export interface IAuditEvent extends Document {
  actorId: Types.ObjectId | null;
  actorRole: Role | 'SYSTEM';
  action: string;
  targetType: string;
  targetId: string;
  timestamp: Date;
  reason?: string;
  correlationId?: string;
}

const auditEventSchema = new Schema<IAuditEvent>({
  actorId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  actorRole: {
    type: String,
    enum: ['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD', 'SYSTEM'],
    required: true,
  },
  action: { type: String, required: true },
  targetType: { type: String, required: true },
  targetId: { type: String, required: true },
  timestamp: { type: Date, required: true, default: () => new Date() },
  reason: { type: String },
  correlationId: { type: String },
});

auditEventSchema.index({ timestamp: -1 });
auditEventSchema.index({ actorId: 1, timestamp: -1 });
auditEventSchema.index({ targetType: 1, targetId: 1 });

export const AuditEventModel = mongoose.model<IAuditEvent>(
  'AuditEvent',
  auditEventSchema
);
