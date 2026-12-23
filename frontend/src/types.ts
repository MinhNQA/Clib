export type BorrowerRole = 'HSSV' | 'CB' | 'NV' | 'GV';
export type Role = BorrowerRole | 'TT' | 'PHT' | 'AD';

export const ROLE_LABEL: Record<Role, string> = {
  HSSV: 'Học sinh sinh viên',
  CB: 'Cán bộ',
  NV: 'Nhân viên',
  GV: 'Giảng viên',
  TT: 'Thủ thư',
  PHT: 'Phó hiệu trưởng',
  AD: 'Admin',
};

export const BORROWER_ROLES: BorrowerRole[] = ['HSSV', 'CB', 'NV', 'GV'];

export type AccountStatus = 'Chờ duyệt' | 'Đã duyệt' | 'Bị từ chối' | 'Bị khóa';

export type AvatarStatus = 'NONE' | 'PENDING' | 'APPROVED' | 'REJECTED';

export type CatalogOptionKind = 'COLUMN' | 'GENRE';

export interface CatalogOption {
  id: string;
  kind: CatalogOptionKind;
  name: string;
  normalizedKey: string;
  bookCount?: number;
}

export interface User {
  id: string;
  name: string;
  username: string;
  phone: string;
  cccd: string;
  password: string;
  role: Role;
  className?: string;
  birthYear?: number;
  dept?: string;
  avatar: string | null;
  pendingAvatar?: string | null;
  avatarStatus?: AvatarStatus;
  avatarRejectReason?: string;
  status: AccountStatus;
  rejectReason?: string;
  consentAt: string;
  createdAt: string;
  mustChangePassword?: boolean;
  loginFailures?: number;
  loginLockedUntil?: string | null;
  passwordChangeFailures?: number;
  passwordChangeLockedUntil?: string | null;
}

export interface Book {
  id: string;
  code: string;
  column: string;
  title: string;
  type: string;
  total: number;
  note: string;
  availableCopies?: number;
}

export type BookInput = Omit<Book, 'id' | 'availableCopies'>;

export type LoanStatus =
  | 'Chờ duyệt mượn'
  | 'Đang mượn'
  | 'Chờ duyệt trả'
  | 'Đã trả'
  | 'Từ chối mượn'
  | 'Đã hủy';

export const OPEN_LOAN_STATUSES: LoanStatus[] = ['Chờ duyệt mượn', 'Đang mượn', 'Chờ duyệt trả'];

export interface Loan {
  id: string;
  userId: string;
  bookId: string | null;
  bookTitle: string;
  bookLocation: string;
  requestedAt: string;
  borrowDate: string | null;
  dueDate: string | null;
  returnRequestedAt: string | null;
  returnedAt: string | null;
  status: LoanStatus;
  rejectReason?: string;
  returnRejectReason?: string;
  approvedBy?: string;
  returnApprovedBy?: string;
}

export interface Notification {
  id: string;
  userId: string;
  text: string;
  createdAt: string;
  read: boolean;
  target: 'loans' | 'approvals' | 'account' | 'history' | 'books' | 'none';
}

export interface LogEntry {
  id: string;
  time: string;
  actor: string;
  actorRole: Role | 'SYSTEM';
  action: string;
  target: string;
  reason?: string;
}

export interface Holiday {
  id: string;
  date: string;
  name: string;
}
