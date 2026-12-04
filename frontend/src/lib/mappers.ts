import type {
  AccountStatus,
  Book,
  Loan,
  LoanStatus,
  LogEntry,
  Notification,
  Role,
  User,
} from '../types';

export interface BackendUserDto {
  _id: string;
  name: string;
  phone: string;
  role: Role;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  isLocked: boolean;
  className?: string;
  birthYear?: number;
  department?: string;
  avatarRef?: string | null;
  rejectReason?: string;
  consentAt: string;
  createdAt: string;
  mustChangePassword?: boolean;
}

export interface BackendBookDto {
  _id: string;
  code?: string;
  column?: string;
  title: string;
  type: 'TEXTBOOK' | 'REFERENCE' | 'NOVEL' | 'OTHER';
  location?: string;
  totalCopies: number;
  availableCopies?: number;
  note?: string;
  active: boolean;
}

export interface BackendLoanDto {
  _id: string;
  borrowerId: string;
  bookId: string | null;
  bookTitleSnapshot: string;
  bookLocationSnapshot: string;
  status:
    | 'PENDING_BORROW'
    | 'BORROWED'
    | 'PENDING_RETURN'
    | 'RETURNED'
    | 'BORROW_REJECTED'
    | 'CANCELLED';
  requestedAt: string;
  borrowedAt: string | null;
  dueAt: string | null;
  returnRequestedAt: string | null;
  returnedAt: string | null;
  rejectReason?: string;
  returnRejectReason?: string;
  approvedBy?: string;
  returnApprovedBy?: string;
}

export interface BackendNotificationDto {
  _id: string;
  recipientId: string;
  message: string;
  createdAt: string;
  readAt: string | null;
  targetResource: Notification['target'];
}

export interface BackendAuditDto {
  _id: string;
  timestamp: string;
  actorId: string | null;
  actorRole: Role | 'SYSTEM';
  action: string;
  targetType: string;
  targetId: string;
  reason?: string;
}

const ACCOUNT_STATUS_MAP: Record<BackendUserDto['status'], AccountStatus> = {
  PENDING: 'Chờ duyệt',
  APPROVED: 'Đã duyệt',
  REJECTED: 'Bị từ chối',
};

const BOOK_TYPE_TO_VI: Record<BackendBookDto['type'], Book['type']> = {
  TEXTBOOK: 'Giáo trình',
  REFERENCE: 'Tham khảo',
  NOVEL: 'Tiểu thuyết',
  OTHER: 'Khác',
};

export const BOOK_TYPE_TO_API: Record<Book['type'], BackendBookDto['type']> = {
  'Giáo trình': 'TEXTBOOK',
  'Tham khảo': 'REFERENCE',
  'Tiểu thuyết': 'NOVEL',
  'Khác': 'OTHER',
};

const LOAN_STATUS_MAP: Record<BackendLoanDto['status'], LoanStatus> = {
  PENDING_BORROW: 'Chờ duyệt mượn',
  BORROWED: 'Đang mượn',
  PENDING_RETURN: 'Chờ duyệt trả',
  RETURNED: 'Đã trả',
  BORROW_REJECTED: 'Từ chối mượn',
  CANCELLED: 'Đã hủy',
};

export function mapUser(u: BackendUserDto): User {
  return {
    id: u._id,
    name: u.name,
    phone: u.phone,
    cccd: '',
    password: '',
    role: u.role,
    className: u.className,
    birthYear: u.birthYear,
    dept: u.department,
    avatar: u.avatarRef ?? null,
    status: u.isLocked ? 'Bị khóa' : ACCOUNT_STATUS_MAP[u.status],
    rejectReason: u.rejectReason,
    consentAt: u.consentAt,
    createdAt: u.createdAt,
    mustChangePassword: u.mustChangePassword,
  };
}

export function mapBook(b: BackendBookDto): Book {
  return {
    id: b._id,
    code: b.code || b._id.slice(-6).toUpperCase(),
    column: b.column || b.location || '',
    title: b.title,
    type: BOOK_TYPE_TO_VI[b.type],
    total: b.totalCopies,
    note: b.note ?? '',
    availableCopies: b.availableCopies,
  };
}

export function mapLoan(l: BackendLoanDto): Loan {
  return {
    id: l._id,
    userId: l.borrowerId,
    bookId: l.bookId,
    bookTitle: l.bookTitleSnapshot,
    bookLocation: l.bookLocationSnapshot,
    requestedAt: l.requestedAt,
    borrowDate: l.borrowedAt,
    dueDate: l.dueAt,
    returnRequestedAt: l.returnRequestedAt,
    returnedAt: l.returnedAt,
    status: LOAN_STATUS_MAP[l.status],
    rejectReason: l.rejectReason,
    returnRejectReason: l.returnRejectReason,
    approvedBy: l.approvedBy,
    returnApprovedBy: l.returnApprovedBy,
  };
}

export function mapNotification(n: BackendNotificationDto): Notification {
  return {
    id: n._id,
    userId: n.recipientId,
    text: n.message,
    createdAt: n.createdAt,
    read: Boolean(n.readAt),
    target: n.targetResource,
  };
}

export function mapAudit(a: BackendAuditDto): LogEntry {
  return {
    id: a._id,
    time: a.timestamp,
    actor: a.actorId ?? 'Hệ thống',
    actorRole: a.actorRole,
    action: a.action,
    target: `${a.targetType}:${a.targetId}`,
    reason: a.reason,
  };
}
