import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { UserModel } from '../modules/accounts/user.model.js';
import { BookModel } from '../modules/catalog/book.model.js';
import { LoanModel } from '../modules/loans/loan.model.js';
import { NotificationModel } from '../modules/notifications/notification.model.js';
import { AuditEventModel } from '../modules/audit/audit.model.js';
import { hashCccd } from '../modules/auth/auth.service.js';

dotenv.config();

async function runSeed() {
  if (process.env.NODE_ENV === 'production') {
    console.error('Refusing to seed in production environment.');
    process.exit(1);
  }

  const force = process.argv.includes('--force');
  await connectDB();

  const existingUsers = await UserModel.countDocuments();
  if (existingUsers > 0 && !force) {
    console.log('Database already contains data. Use --force in dev to reset.');
    await mongoose.disconnect();
    return;
  }

  if (force) {
    await Promise.all([
      UserModel.deleteMany({}),
      BookModel.deleteMany({}),
      LoanModel.deleteMany({}),
      NotificationModel.deleteMany({}),
      AuditEventModel.deleteMany({}),
    ]);
  }

  const demoPasswordHash = await bcrypt.hash('123456', 10);

  const [admin, pht, tt, student1, lecturer, pendingStaff, rejectedEmp] =
    await UserModel.create([
      {
        legacyId: 'u-ad',
        name: 'Quản trị viên',
        username: 'admin',
        usernameLower: 'admin',
        phone: '0900000001',
        cccdHash: hashCccd('000000000001'),
        passwordHash: demoPasswordHash,
        role: 'AD',
        status: 'APPROVED',
        isLocked: false,
        consentAt: new Date(),
        mustChangePassword: false,
      },
      {
        legacyId: 'u-pht',
        name: 'Phó hiệu trưởng',
        username: 'pht01',
        usernameLower: 'pht01',
        phone: '0900000002',
        cccdHash: hashCccd('000000000002'),
        passwordHash: demoPasswordHash,
        role: 'PHT',
        status: 'APPROVED',
        isLocked: false,
        consentAt: new Date(),
        mustChangePassword: false,
      },
      {
        legacyId: 'u-tt',
        name: 'Nguyễn Thị Hoa (Thủ thư)',
        username: 'thuthu',
        usernameLower: 'thuthu',
        phone: '0900000003',
        cccdHash: hashCccd('000000000003'),
        passwordHash: demoPasswordHash,
        role: 'TT',
        status: 'APPROVED',
        isLocked: false,
        consentAt: new Date(),
        mustChangePassword: false,
      },
      {
        legacyId: 'u-hssv-1',
        name: 'Nguyễn Văn An',
        username: 'nguyenvanan',
        usernameLower: 'nguyenvanan',
        phone: '0900000004',
        cccdHash: hashCccd('000000000004'),
        passwordHash: demoPasswordHash,
        role: 'HSSV',
        status: 'APPROVED',
        isLocked: false,
        className: '12A1',
        birthYear: 2008,
        consentAt: new Date(),
        mustChangePassword: false,
      },
      {
        legacyId: 'u-gv-1',
        name: 'Trần Minh Tuấn',
        username: 'tranminhtuan',
        usernameLower: 'tranminhtuan',
        phone: '0900000005',
        cccdHash: hashCccd('000000000005'),
        passwordHash: demoPasswordHash,
        role: 'GV',
        status: 'APPROVED',
        isLocked: false,
        department: 'Khoa Công nghệ thông tin',
        consentAt: new Date(),
        mustChangePassword: false,
      },
      {
        legacyId: 'u-cb-1',
        name: 'Lê Thu Hà',
        username: 'lethuha',
        usernameLower: 'lethuha',
        phone: '0900000006',
        cccdHash: hashCccd('000000000006'),
        passwordHash: demoPasswordHash,
        role: 'CB',
        status: 'PENDING',
        isLocked: false,
        department: 'Phòng Đào tạo',
        consentAt: new Date(),
        mustChangePassword: false,
      },
      {
        legacyId: 'u-nv-1',
        name: 'Phạm Quốc Bảo',
        username: 'phamquocbao',
        usernameLower: 'phamquocbao',
        phone: '0900000007',
        cccdHash: hashCccd('000000000007'),
        passwordHash: demoPasswordHash,
        role: 'NV',
        status: 'REJECTED',
        isLocked: false,
        department: 'Phòng Hành chính',
        rejectReason: 'Ảnh thẻ CCCD bị mờ, vui lòng cập nhật lại.',
        consentAt: new Date(),
        mustChangePassword: false,
      },
    ]);

  const [book1, book2, book3, book4, book5, book6] = await BookModel.create([
    {
      legacyId: 'b-1',
      code: 'GT-001',
      column: 'Cột A1',
      location: 'Cột A1',
      title: 'Giải tích 12',
      type: 'TEXTBOOK',
      totalCopies: 5,
      note: 'Tái bản lần 3, dùng cho học kỳ 1',
      active: true,
    },
    {
      legacyId: 'b-2',
      code: 'TK-001',
      column: 'Cột B2',
      location: 'Cột B2',
      title: 'Lập trình TypeScript hiện đại',
      type: 'REFERENCE',
      totalCopies: 3,
      note: 'Sách chuyên ngành CNTT',
      active: true,
    },
    {
      legacyId: 'b-3',
      code: 'GT-002',
      column: 'Cột B1',
      location: 'Cột B1',
      title: 'Cấu trúc dữ liệu và giải thuật',
      type: 'TEXTBOOK',
      totalCopies: 4,
      note: 'Giáo trình cơ sở ngành',
      active: true,
    },
    {
      legacyId: 'b-4',
      code: 'TT-001',
      column: 'Cột C3',
      location: 'Cột C3',
      title: 'Nhà giả kim',
      type: 'NOVEL',
      totalCopies: 2,
      note: 'Bản dịch tiếng Việt',
      active: true,
    },
    {
      legacyId: 'b-5',
      code: 'TK-002',
      column: 'Cột B4',
      location: 'Cột B4',
      title: 'Thiết kế hệ thống phân tán',
      type: 'REFERENCE',
      totalCopies: 2,
      note: 'Tài liệu tham khảo nâng cao',
      active: true,
    },
    {
      legacyId: 'b-6',
      code: 'KH-001',
      column: 'Cột D1',
      location: 'Cột D1',
      title: 'Kỹ năng giao tiếp học đường',
      type: 'OTHER',
      totalCopies: 3,
      note: 'Kỹ năng mềm cho sinh viên',
      active: true,
    },
  ]);

  const now = new Date();
  const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
  const tenDaysAgo = new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000);
  const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
  const fourDaysLater = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);

  await LoanModel.create([
    {
      legacyId: 'l-1',
      borrowerId: student1._id,
      bookId: book1._id,
      bookTitleSnapshot: book1.title,
      bookLocationSnapshot: book1.location,
      status: 'PENDING_BORROW',
      requestedAt: now,
      version: 0,
    },
    {
      legacyId: 'l-2',
      borrowerId: lecturer._id,
      bookId: book2._id,
      bookTitleSnapshot: book2.title,
      bookLocationSnapshot: book2.location,
      status: 'PENDING_BORROW',
      requestedAt: threeDaysAgo,
      version: 0,
    },
    {
      legacyId: 'l-3',
      borrowerId: student1._id,
      bookId: book3._id,
      bookTitleSnapshot: book3.title,
      bookLocationSnapshot: book3.location,
      status: 'BORROWED',
      requestedAt: threeDaysAgo,
      borrowedAt: threeDaysAgo,
      dueAt: fourDaysLater,
      approvedBy: tt._id,
      version: 1,
    },
    {
      legacyId: 'l-4',
      borrowerId: lecturer._id,
      bookId: book4._id,
      bookTitleSnapshot: book4.title,
      bookLocationSnapshot: book4.location,
      status: 'PENDING_RETURN',
      requestedAt: tenDaysAgo,
      borrowedAt: tenDaysAgo,
      dueAt: twoDaysAgo,
      returnRequestedAt: now,
      approvedBy: tt._id,
      version: 2,
    },
    {
      legacyId: 'l-5',
      borrowerId: lecturer._id,
      bookId: book5._id,
      bookTitleSnapshot: book5.title,
      bookLocationSnapshot: book5.location,
      status: 'RETURNED',
      requestedAt: tenDaysAgo,
      borrowedAt: tenDaysAgo,
      dueAt: threeDaysAgo,
      returnRequestedAt: threeDaysAgo,
      returnedAt: threeDaysAgo,
      approvedBy: tt._id,
      returnApprovedBy: tt._id,
      version: 3,
    },
  ]);

  await NotificationModel.create([
    {
      legacyId: 'n-1',
      recipientId: student1._id,
      type: 'WELCOME',
      message: 'Chào mừng bạn đến với C-Libary.',
      targetResource: 'books',
      readAt: null,
    },
    {
      legacyId: 'n-2',
      recipientId: tt._id,
      type: 'NEW_LOAN_REQUEST',
      message: 'Có 2 yêu cầu mượn sách mới đang chờ duyệt.',
      targetResource: 'approvals',
      readAt: null,
    },
    {
      legacyId: 'n-3',
      recipientId: pht._id,
      type: 'PENDING_ACCOUNT',
      message: `Tài khoản ${pendingStaff.name} đang chờ phê duyệt.`,
      targetResource: 'account',
      readAt: null,
    },
  ]);

  await AuditEventModel.create([
    {
      actorId: admin._id,
      actorRole: 'AD',
      action: 'DEV_SEED',
      targetType: 'System',
      targetId: 'seed',
      timestamp: now,
    },
    {
      actorId: pht._id,
      actorRole: 'PHT',
      action: 'ACCOUNT_REJECTED',
      targetType: 'User',
      targetId: String(rejectedEmp._id),
      reason: 'Ảnh thẻ CCCD bị mờ, vui lòng cập nhật lại.',
      timestamp: threeDaysAgo,
    },
  ]);

  console.log(
    `Seeded dev data: users=${await UserModel.countDocuments()}, books=${await BookModel.countDocuments()}, loans=${await LoanModel.countDocuments()}, book6=${book6._id}`
  );
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
