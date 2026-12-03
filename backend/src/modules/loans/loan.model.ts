import mongoose, { Schema, Document, Types } from 'mongoose';

export type LoanStatus =
  | 'PENDING_BORROW'
  | 'BORROWED'
  | 'PENDING_RETURN'
  | 'RETURNED'
  | 'BORROW_REJECTED'
  | 'CANCELLED';

export const OPEN_LOAN_STATUSES: LoanStatus[] = [
  'PENDING_BORROW',
  'BORROWED',
  'PENDING_RETURN',
];

export interface ILoan extends Document {
  legacyId?: string;
  borrowerId: Types.ObjectId;
  bookId: Types.ObjectId | null;
  bookTitleSnapshot: string;
  bookLocationSnapshot: string;
  status: LoanStatus;
  requestedAt: Date;
  borrowedAt: Date | null;
  dueAt: Date | null;
  returnRequestedAt: Date | null;
  returnedAt: Date | null;
  approvedBy?: Types.ObjectId;
  rejectedBy?: Types.ObjectId;
  returnApprovedBy?: Types.ObjectId;
  returnRejectedBy?: Types.ObjectId;
  rejectReason?: string;
  returnRejectReason?: string;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

const loanSchema = new Schema<ILoan>(
  {
    legacyId: { type: String, index: true, sparse: true },
    borrowerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    bookId: { type: Schema.Types.ObjectId, ref: 'Book', default: null },
    bookTitleSnapshot: { type: String, required: true },
    bookLocationSnapshot: { type: String, required: true },
    status: {
      type: String,
      enum: [
        'PENDING_BORROW',
        'BORROWED',
        'PENDING_RETURN',
        'RETURNED',
        'BORROW_REJECTED',
        'CANCELLED',
      ],
      default: 'PENDING_BORROW',
      required: true,
    },
    requestedAt: { type: Date, required: true, default: () => new Date() },
    borrowedAt: { type: Date, default: null },
    dueAt: { type: Date, default: null },
    returnRequestedAt: { type: Date, default: null },
    returnedAt: { type: Date, default: null },
    approvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    rejectedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    returnApprovedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    returnRejectedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    rejectReason: { type: String },
    returnRejectReason: { type: String },
    version: { type: Number, default: 0, required: true },
  },
  { timestamps: true }
);

loanSchema.index({ borrowerId: 1, status: 1 });
loanSchema.index({ status: 1, requestedAt: -1 });
loanSchema.index({ bookId: 1, status: 1 });

export const LoanModel = mongoose.model<ILoan>('Loan', loanSchema);
