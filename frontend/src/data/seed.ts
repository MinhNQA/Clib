import type { Book, LogEntry, Notification, User, Loan } from '../types';

// Tài khoản tối thiểu cho từng vai trò trong chế độ demo (không có dữ liệu mẫu sách/mượn trả).
export const SEED_PASSWORD = 'demo1234';

export const SEED_USERS: User[] = [
  { id: 'U1', name: 'Học sinh sinh viên', username: 'hssv01', phone: '0901000001', cccd: '000000000001', password: SEED_PASSWORD, role: 'HSSV', className: 'CNTT-K46', birthYear: 2004, avatar: null, status: 'Đã duyệt', consentAt: '2026-08-01T08:00:00', createdAt: '2026-08-01T08:00:00' },
  { id: 'TT', name: 'Thủ thư', username: 'thuthu', phone: '0901000011', cccd: '000000000011', password: SEED_PASSWORD, role: 'TT', avatar: null, status: 'Đã duyệt', consentAt: '2026-07-01T08:00:00', createdAt: '2026-07-01T08:00:00' },
  { id: 'PH', name: 'Phó hiệu trưởng', username: 'pht01', phone: '0901000012', cccd: '000000000012', password: SEED_PASSWORD, role: 'PHT', avatar: null, status: 'Đã duyệt', consentAt: '2026-07-01T08:00:00', createdAt: '2026-07-01T08:00:00' },
  { id: 'AD', name: 'Admin', username: 'admin', phone: '0901000013', cccd: '000000000013', password: SEED_PASSWORD, role: 'AD', avatar: null, status: 'Đã duyệt', consentAt: '2026-07-01T08:00:00', createdAt: '2026-07-01T08:00:00' },
];

export const SEED_BOOKS: Book[] = [];

export const SEED_LOANS: Loan[] = [];

export const SEED_NOTIFICATIONS: Notification[] = [];

export const SEED_LOGS: LogEntry[] = [];
