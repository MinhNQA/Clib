import type { Book, LogEntry, Notification, User, Loan } from '../types';

// Dữ liệu demo theo bảng "Dữ liệu kiểm thử" (BRS 11.4). Mật khẩu chỉ dùng cho demo.
export const SEED_PASSWORD = 'demo1234';

export const SEED_USERS: User[] = [
  { id: 'U1', name: 'Nguyễn Văn An', phone: '0901000001', cccd: '000000000001', password: SEED_PASSWORD, role: 'HSSV', className: 'CNTT-K46', birthYear: 2004, avatar: null, status: 'Đã duyệt', consentAt: '2026-08-01T08:00:00', createdAt: '2026-08-01T08:00:00' },
  { id: 'U2', name: 'Trần Thị Mai', phone: '0901000002', cccd: '000000000002', password: SEED_PASSWORD, role: 'GV', dept: 'Khoa CNTT', avatar: null, status: 'Đã duyệt', consentAt: '2026-08-01T08:00:00', createdAt: '2026-08-01T08:00:00' },
  { id: 'U3', name: 'Lê Minh Quân', phone: '0901000003', cccd: '000000000003', password: SEED_PASSWORD, role: 'HSSV', className: 'Kinh tế-K45', birthYear: 2005, avatar: null, status: 'Chờ duyệt', consentAt: '2026-11-27T09:00:00', createdAt: '2026-11-27T09:00:00' },
  { id: 'U4', name: 'Phạm Đức Minh', phone: '0901000004', cccd: '000000000004', password: SEED_PASSWORD, role: 'NV', dept: 'Phòng Đào tạo', avatar: null, status: 'Chờ duyệt', consentAt: '2026-11-27T10:00:00', createdAt: '2026-11-27T10:00:00' },
  { id: 'TT', name: 'Nguyễn Thị Hoa', phone: '0901000011', cccd: '000000000011', password: SEED_PASSWORD, role: 'TT', avatar: null, status: 'Đã duyệt', consentAt: '2026-07-01T08:00:00', createdAt: '2026-07-01T08:00:00' },
  { id: 'PH', name: 'Trần Thị Mai (PHT)', phone: '0901000012', cccd: '000000000012', password: SEED_PASSWORD, role: 'PHT', avatar: null, status: 'Đã duyệt', consentAt: '2026-07-01T08:00:00', createdAt: '2026-07-01T08:00:00' },
  { id: 'AD', name: 'Admin C-Libary', phone: '0901000013', cccd: '000000000013', password: SEED_PASSWORD, role: 'AD', avatar: null, status: 'Đã duyệt', consentAt: '2026-07-01T08:00:00', createdAt: '2026-07-01T08:00:00' },
  ...Array.from({ length: 15 }, (_, i) => {
    const seq = i + 5;
    const role = (['HSSV', 'CB', 'NV', 'GV'] as const)[i % 4];
    const status = (['Đã duyệt', 'Đã duyệt', 'Chờ duyệt', 'Bị từ chối'] as const)[i % 4];
    return {
      id: `U${seq}`,
      name: `Thành viên mẫu ${String(seq).padStart(2, '0')}`,
      phone: `090100${String(seq).padStart(4, '0')}`,
      cccd: String(seq).padStart(12, '0'),
      password: SEED_PASSWORD,
      role,
      ...(role === 'HSSV' ? { className: `CNTT-K${44 + (i % 4)}`, birthYear: 2002 + (i % 6) } : { dept: ['Khoa CNTT', 'Khoa Kinh tế', 'Phòng Đào tạo'][i % 3] }),
      avatar: null,
      status,
      ...(status === 'Bị từ chối'
        ? { rejectReason: 'Ảnh chân dung bị mờ, vui lòng tải lại ảnh rõ nét.' }
        : {}),
      consentAt: `2026-11-${String(10 + (i % 18)).padStart(2, '0')}T08:00:00`,
      createdAt: `2026-11-${String(10 + (i % 18)).padStart(2, '0')}T08:00:00`,
    };
  }),
];

export const SEED_BOOKS: Book[] = [
  { id: 'B1', column: 'Cột A2', code: 'GT-001', title: 'Cơ sở dữ liệu', type: 'Giáo trình', total: 3, note: 'Giáo trình bắt buộc học kỳ 1' },
  { id: 'B2', column: 'Cột A1', code: 'GT-002', title: 'Lập trình C', type: 'Giáo trình', total: 1, note: 'Kèm bài tập thực hành' },
  { id: 'B3', column: 'Cột A1', code: 'GT-003', title: 'Mạng máy tính', type: 'Giáo trình', total: 0, note: 'Đang chờ nhập bổ sung' },
  { id: 'B4', column: 'Cột B1', code: 'TK-001', title: 'Toán rời rạc', type: 'Tham khảo', total: 2, note: 'Tài liệu ôn thi nền tảng' },
  { id: 'B5', column: 'Cột C1', code: 'KH-001', title: 'Sách thử xóa', type: 'Khác', total: 1, note: 'Bản lưu mẫu kiểm thử' },
  ...Array.from({ length: 20 }, (_, i) => {
    const type = (['Giáo trình', 'Tham khảo', 'Tiểu thuyết', 'Khác'] as const)[i % 4];
    const prefix = (['GT', 'TK', 'TT', 'KH'] as const)[i % 4];
    return {
      id: `B${i + 6}`,
      column: `Cột ${String.fromCharCode(65 + (i % 5))}${1 + (i % 3)}`,
      code: `${prefix}-${String(i + 10).padStart(3, '0')}`,
      title: ['Nhập môn lập trình', 'Cấu trúc dữ liệu và giải thuật', 'Kinh tế vi mô', 'Vật lý đại cương', 'Tiếng Anh học thuật'][i % 5] + ` — Tập ${Math.floor(i / 5) + 1}`,
      type,
      total: 1 + (i % 5),
      note: ['Bản in mới', 'Tái bản chỉnh lý', 'Đọc tại chỗ hoặc mượn 7 ngày', 'Có phụ lục bài tập', ''][i % 5],
    };
  }),
];

export const SEED_LOANS: Loan[] = Array.from({ length: 40 }, (_, i) => {
  const day = String(26 - (i % 25)).padStart(2, '0');
  const overdueCase = i >= 36;
  const status = overdueCase
    ? (i % 2 === 0 ? 'Đang mượn' : 'Chờ duyệt trả')
    : i < 12 ? (['Đã trả', 'Từ chối mượn', 'Đã hủy'] as const)[i % 3] : i < 18 ? (['Chờ duyệt mượn', 'Đang mượn', 'Chờ duyệt trả'] as const)[i % 3] : (['Đã trả', 'Từ chối mượn', 'Đã hủy'] as const)[i % 3];
  const userId = i < 12 ? 'U1' : `U${5 + ((i - 12) % 15)}`;
  return {
    id: `G${200 + i}`,
    userId,
    bookId: `B${(i % 5) + 1}`,
    bookTitle: ['Cơ sở dữ liệu', 'Lập trình C', 'Mạng máy tính', 'Toán rời rạc', 'Sách thử xóa'][i % 5],
    bookLocation: `Cột ${String.fromCharCode(65 + (i % 5))}1`,
    requestedAt: overdueCase ? `2026-11-${i === 36 ? '12' : '18'}T09:00:00` : `2026-11-${day}T09:00:00`,
    borrowDate: status === 'Chờ duyệt mượn' ? null : overdueCase ? `2026-11-${i === 36 ? '12' : '18'}` : `2026-11-${day}`,
    dueDate: status === 'Chờ duyệt mượn' ? null : overdueCase ? (i === 36 ? '2026-11-30' : '2026-11-23') : `2026-12-${String(1 + (i % 20)).padStart(2, '0')}`,
    returnRequestedAt: status === 'Chờ duyệt trả' ? overdueCase ? '2026-11-25T10:00:00' : `2026-11-${day}T10:00:00` : null,
    returnedAt: status === 'Đã trả' ? `2026-11-${String(Math.min(28, 1 + Number(day))).padStart(2, '0')}T10:00:00` : null,
    status,
    ...(status === 'Đã trả' || status === 'Đang mượn' || status === 'Chờ duyệt trả' ? { approvedBy: 'Nguyễn Thị Hoa' } : {}),
  };
});

export const SEED_NOTIFICATIONS: Notification[] = [
  { id: 'N1', userId: 'PH', text: 'Có hồ sơ đăng ký chờ duyệt: Lê Minh Quân', createdAt: '2026-11-27T09:00:00', read: false, target: 'approvals' },
  { id: 'N2', userId: 'PH', text: 'Có hồ sơ đăng ký chờ duyệt: Phạm Đức Minh', createdAt: '2026-11-27T10:00:00', read: true, target: 'approvals' },
];

export const SEED_LOGS: LogEntry[] = [
  { id: 'L1', time: '2026-11-26T10:05:00', actor: 'Trần Thị Mai (PHT)', actorRole: 'PHT', action: 'Duyệt tài khoản', target: 'Nguyễn Văn An', reason: undefined },
  ...Array.from({ length: 35 }, (_, i) => {
    const day = String(26 - (i % 25)).padStart(2, '0');
    const actorRole = (['AD', 'PHT', 'TT'] as const)[i % 3];
    return {
      id: `L${i + 2}`,
      time: `2026-11-${day}T${String(8 + (i % 10)).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}:00`,
      actor: actorRole === 'AD' ? 'Admin C-Libary' : actorRole === 'PHT' ? 'Trần Thị Mai (PHT)' : 'Nguyễn Thị Hoa',
      actorRole,
      action: (['Duyệt tài khoản', 'Duyệt mượn sách', 'Cập nhật sách', 'Đổi mật khẩu'] as const)[i % 4],
      target: `Bản ghi mẫu ${i + 1}`,
    };
  }),
];
