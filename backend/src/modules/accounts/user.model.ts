import mongoose, { Schema, Document } from 'mongoose';

export type BorrowerRole = 'HSSV' | 'CB' | 'NV' | 'GV';
export type Role = BorrowerRole | 'TT' | 'PHT' | 'AD';
export type AccountStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface IUser extends Document {
  legacyId?: string;
  name: string;
  username: string;
  usernameLower: string;
  phone: string;
  cccdHash: string;
  passwordHash: string;
  role: Role;
  status: AccountStatus;
  isLocked: boolean;
  className?: string;
  birthYear?: number;
  department?: string;
  avatarRef?: string | null;
  rejectReason?: string;
  consentAt: Date;
  mustChangePassword: boolean;
  sessionVersion: number;
  passwordChangeFailures: number;
  passwordChangeLockedUntil?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    legacyId: { type: String, index: true, sparse: true },
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, trim: true },
    usernameLower: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    cccdHash: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD'],
      required: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED'],
      default: 'PENDING',
      index: true,
    },
    isLocked: { type: Boolean, default: false, index: true },
    className: { type: String, trim: true },
    birthYear: { type: Number },
    department: { type: String, trim: true },
    avatarRef: { type: String, default: null },
    rejectReason: { type: String, trim: true },
    consentAt: { type: Date, required: true, default: () => new Date() },
    mustChangePassword: { type: Boolean, default: false },
    sessionVersion: { type: Number, default: 0, required: true },
    passwordChangeFailures: { type: Number, default: 0, required: true },
    passwordChangeLockedUntil: { type: Date, default: null },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<IUser>('User', userSchema);
