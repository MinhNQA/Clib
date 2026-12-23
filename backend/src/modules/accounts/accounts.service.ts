import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { UserModel, Role, AccountStatus, BorrowerRole } from './user.model.js';
import { LoanModel, OPEN_LOAN_STATUSES } from '../loans/loan.model.js';
import { AppError, assertValidObjectId, Errors } from '../../shared/errors.js';
import { hashCccd, USERNAME_REGEX } from '../auth/auth.service.js';
import { auditService } from '../audit/audit.service.js';
import { AuditEventModel } from '../audit/audit.model.js';
import { notificationService } from '../notifications/notification.service.js';
import { NotificationModel } from '../notifications/notification.model.js';
import {
  buildWorkbookBuffer,
  normalizeHeader,
  parseFirstSheet,
  type ExcelColumnDef,
  type ImportRowError,
  type ImportSummary,
} from '../../shared/excel.js';

const BORROWER_ROLES: BorrowerRole[] = ['HSSV', 'CB', 'NV', 'GV'];
const MAX_MEMBER_IMPORT_ROWS = 2000;
const TEMP_PASSWORD_TTL_MS = 15 * 60 * 1000;

interface TempPasswordEntry {
  buffer: Buffer;
  expiresAt: number;
}

const tempPasswordStore = new Map<string, TempPasswordEntry>();

function sweepExpiredTempPasswords(): void {
  const now = Date.now();
  for (const [token, entry] of tempPasswordStore.entries()) {
    if (entry.expiresAt <= now) {
      tempPasswordStore.delete(token);
    }
  }
}

function generateTempPassword(): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const digits = '23456789';
  const all = upper + lower + digits;
  const bytes = crypto.randomBytes(10);
  const chars = [
    upper[bytes[0] % upper.length],
    lower[bytes[1] % lower.length],
    digits[bytes[2] % digits.length],
    ...Array.from(bytes.slice(3), (b) => all[b % all.length]),
  ];
  const shuffleBytes = crypto.randomBytes(chars.length);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = shuffleBytes[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export interface AccountImportSummary extends ImportSummary {
  tempPasswordToken?: string;
}

export interface AccountImportPreviewRow {
  row: number;
  name: string;
  username: string;
  role: string;
  phone: string;
  status: string;
  action: 'CREATE' | 'UPDATE' | 'ERROR';
  error?: string;
}

export interface AccountImportPreviewResult {
  totalRows: number;
  validCount: number;
  errorCount: number;
  errors: ImportRowError[];
  previewRows: AccountImportPreviewRow[];
}

const ROLE_TO_VI: Record<Role, string> = {
  HSSV: 'Học sinh sinh viên',
  CB: 'Cán bộ',
  NV: 'Nhân viên',
  GV: 'Giảng viên',
  TT: 'Thủ thư',
  PHT: 'Phó hiệu trưởng',
  AD: 'Admin',
};

const ACCOUNT_STATUS_TO_VI: Record<AccountStatus, string> = {
  PENDING: 'Chờ duyệt',
  APPROVED: 'Đã duyệt',
  REJECTED: 'Bị từ chối',
};

function parseBorrowerRole(raw: string): { role?: BorrowerRole; error?: string } {
  const key = normalizeHeader(raw);
  if (!key) return { error: 'Thiếu vai trò' };
  if (key === 'hssv' || key === 'hoc sinh sinh vien') return { role: 'HSSV' };
  if (key === 'cb' || key === 'can bo') return { role: 'CB' };
  if (key === 'nv' || key === 'nhan vien') return { role: 'NV' };
  if (key === 'gv' || key === 'giang vien') return { role: 'GV' };
  if (
    key === 'tt' ||
    key === 'thu thu' ||
    key === 'pht' ||
    key === 'pho hieu truong' ||
    key === 'ad' ||
    key === 'admin'
  ) {
    return { error: 'PHT chỉ được nhập tài khoản người mượn (HSSV, CB, NV, GV)' };
  }
  return { error: `Vai trò không hợp lệ: "${raw}"` };
}

function parseAccountStatus(raw: string): { status?: AccountStatus; error?: string } {
  const key = normalizeHeader(raw);
  if (!key || key === 'cho duyet' || key === 'pending') return { status: 'PENDING' };
  if (key === 'da duyet' || key === 'approved') return { status: 'APPROVED' };
  if (key === 'bi tu choi' || key === 'rejected') return { status: 'REJECTED' };
  if (key === 'bi khoa' || key === 'locked') {
    return { error: 'Không thể đặt trạng thái Bị khóa khi nhập tài khoản từ Excel' };
  }
  return { error: `Trạng thái không hợp lệ: "${raw}"` };
}

function normalizePhoneCell(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (/^\d{9}$/.test(digits) && !digits.startsWith('0')) {
    return `0${digits}`;
  }
  return digits;
}

function normalizeCccdCell(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length > 0 && digits.length < 12 && /^\d+$/.test(trimmed)) {
    return digits.padStart(12, '0');
  }
  return digits;
}

function pickField(values: Record<string, string>, aliases: string[]): string {
  for (const alias of aliases) {
    if (values[alias] !== undefined && values[alias] !== '') {
      return values[alias];
    }
  }
  return '';
}

function hasHeader(headers: string[], aliases: string[]): boolean {
  return aliases.some((a) => headers.includes(a));
}

const PRIVATE_USER_PROJECTION =
  '-passwordHash -cccdHash -sessionVersion -passwordChangeFailures -passwordChangeLockedUntil -loginFailures -loginLockedUntil -lastActivityAt';

function sanitize(user: any) {
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.passwordHash;
  delete obj.cccdHash;
  delete obj.sessionVersion;
  delete obj.passwordChangeFailures;
  delete obj.passwordChangeLockedUntil;
  delete obj.loginFailures;
  delete obj.loginLockedUntil;
  delete obj.lastActivityAt;
  return obj;
}

export const accountsService = {
  async listForReview(
    status?: AccountStatus,
    limit = 50,
    cursor?: string,
    actorRole?: Role
  ) {
    const query: Record<string, unknown> = {};
    if (actorRole === 'TT' || actorRole === 'PHT') {
      query.role = { $in: BORROWER_ROLES };
    }
    if (status) query.status = status;
    if (cursor) {
      assertValidObjectId(cursor, 'cursor');
      query._id = { $lt: cursor };
    }

    const items = await UserModel.find(query)
      .select(PRIVATE_USER_PROJECTION)
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit + 1)
      .lean();

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? String(data[data.length - 1]._id) : null;
    return { data, nextCursor };
  },

  async reviewAccount(
    targetUserId: string,
    decision: 'APPROVE' | 'REJECT',
    reason: string | undefined,
    actorId: string,
    actorRole: Role
  ) {
    assertValidObjectId(targetUserId, 'userId');
    const cleanReason = reason?.trim();
    if (decision === 'REJECT' && (!cleanReason || cleanReason.length < 10)) {
      throw Errors.validation('Lý do từ chối cần tối thiểu 10 ký tự');
    }

    const user = await UserModel.findById(targetUserId);
    if (!user) throw Errors.notFound('User');

    if (!BORROWER_ROLES.includes(user.role as BorrowerRole)) {
      throw Errors.forbidden('Chỉ được duyệt tài khoản người mượn.');
    }
    if (user.status !== 'PENDING') {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Chỉ tài khoản ở trạng thái chờ duyệt mới có thể xét duyệt.'
      );
    }

    user.status = decision === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    user.rejectReason = decision === 'REJECT' ? cleanReason : undefined;
    await user.save();

    await auditService.log({
      actorId,
      actorRole,
      action: decision === 'APPROVE' ? 'ACCOUNT_APPROVED' : 'ACCOUNT_REJECTED',
      targetType: 'User',
      targetId: targetUserId,
      reason: decision === 'REJECT' ? cleanReason : undefined,
    });

    await notificationService.notify(
      targetUserId,
      decision === 'APPROVE' ? 'ACCOUNT_APPROVED' : 'ACCOUNT_REJECTED',
      decision === 'APPROVE'
        ? 'Tài khoản của bạn đã được phê duyệt.'
        : `Tài khoản của bạn bị từ chối: ${cleanReason}`,
      'account'
    );

    return sanitize(user);
  },

  async reviewAvatarChange(
    targetUserId: string,
    decision: 'APPROVE' | 'REJECT',
    reason: string | undefined,
    actorId: string,
    actorRole: Role
  ) {
    assertValidObjectId(targetUserId, 'userId');
    const user = await UserModel.findById(targetUserId);
    if (!user) throw Errors.notFound('User');

    if (
      !BORROWER_ROLES.includes(user.role as BorrowerRole) ||
      !user.pendingAvatarRef ||
      (user.avatarStatus !== 'PENDING' && user.avatarStatus !== 'REJECTED')
    ) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Không có yêu cầu đổi ảnh đại diện hợp lệ để xử lý.'
      );
    }

    if (decision === 'APPROVE') {
      user.avatarRef = user.pendingAvatarRef;
      user.pendingAvatarRef = null;
      user.avatarStatus = 'APPROVED';
      user.avatarRejectReason = undefined;
      await user.save();

      await auditService.log({
        actorId,
        actorRole,
        action: 'AVATAR_CHANGE_APPROVED',
        targetType: 'User',
        targetId: targetUserId,
      });

      await notificationService.notify(
        targetUserId,
        'AVATAR_CHANGE_APPROVED',
        'Yêu cầu đổi ảnh đại diện của bạn đã được Thủ thư phê duyệt.',
        'account'
      );

      return sanitize(user);
    }

    const cleanReason = reason?.trim();
    if (!cleanReason || cleanReason.length < 10) {
      throw Errors.validation('Lý do từ chối cần tối thiểu 10 ký tự');
    }

    // Keep user.avatarRef untouched so the previous avatar remains active.
    // Keep user.pendingAvatarRef so the librarian can inspect, re-accept, or re-reject later.
    user.avatarStatus = 'REJECTED';
    user.avatarRejectReason = cleanReason;
    await user.save();

    await auditService.log({
      actorId,
      actorRole,
      action: 'AVATAR_CHANGE_REJECTED',
      targetType: 'User',
      targetId: targetUserId,
      reason: cleanReason,
    });

    await notificationService.notify(
      targetUserId,
      'AVATAR_CHANGE_REJECTED',
      `Yêu cầu đổi ảnh đại diện bị từ chối: ${cleanReason}. Hệ thống vẫn giữ ảnh đại diện trước đó của bạn.`,
      'account'
    );

    return sanitize(user);
  },

  async bulkReviewAccounts(
    userIds: string[],
    decision: 'APPROVE' | 'REJECT',
    reason: string | undefined,
    actorId: string,
    actorRole: Role
  ) {
    const cleanReason = reason?.trim();
    if (decision === 'REJECT' && (!cleanReason || cleanReason.length < 10)) {
      throw Errors.validation('Lý do từ chối cần tối thiểu 10 ký tự');
    }

    const uniqueIds = Array.from(new Set(userIds));
    const validObjectIds = uniqueIds.filter((id) =>
      mongoose.Types.ObjectId.isValid(id)
    );

    const matchedUsers = validObjectIds.length
      ? await UserModel.find({
          _id: { $in: validObjectIds },
          status: 'PENDING',
          role: { $in: BORROWER_ROLES },
        })
          .select('_id')
          .lean()
      : [];

    const matchedIds = matchedUsers.map((u) => String(u._id));

    if (matchedIds.length > 0) {
      if (decision === 'REJECT') {
        await UserModel.updateMany(
          { _id: { $in: matchedIds } },
          { $set: { status: 'REJECTED', rejectReason: cleanReason } }
        );
      } else {
        await UserModel.updateMany(
          { _id: { $in: matchedIds } },
          { $set: { status: 'APPROVED' }, $unset: { rejectReason: 1 } }
        );
      }

      const now = new Date();
      await AuditEventModel.insertMany(
        matchedIds.map((targetId) => ({
          actorId,
          actorRole,
          action: decision === 'APPROVE' ? 'ACCOUNT_APPROVED' : 'ACCOUNT_REJECTED',
          targetType: 'User',
          targetId,
          timestamp: now,
          reason: decision === 'REJECT' ? cleanReason : undefined,
        }))
      );

      await NotificationModel.insertMany(
        matchedIds.map((recipientId) => ({
          recipientId,
          type: decision === 'APPROVE' ? 'ACCOUNT_APPROVED' : 'ACCOUNT_REJECTED',
          message:
            decision === 'APPROVE'
              ? 'Tài khoản của bạn đã được phê duyệt.'
              : `Tài khoản của bạn bị từ chối: ${cleanReason}`,
          targetResource: 'account',
          readAt: null,
        }))
      );
    }

    return {
      updatedCount: matchedIds.length,
      skippedCount: uniqueIds.length - matchedIds.length,
      updatedIds: matchedIds,
    };
  },

  async exportAccountsExcel(options: {
    status?: AccountStatus;
    template?: boolean;
    actorId: string;
    actorRole: Role;
  }): Promise<Buffer> {
    const columns: ExcelColumnDef[] = [
      { header: 'Mã tài khoản', key: 'id', width: 26 },
      { header: 'Họ tên', key: 'name', width: 26 },
      { header: 'Tên đăng nhập', key: 'username', width: 20 },
      { header: 'Vai trò', key: 'role', width: 22 },
      { header: 'Lớp', key: 'className', width: 16 },
      { header: 'Năm sinh', key: 'birthYear', width: 12 },
      { header: 'Khoa/Đơn vị', key: 'department', width: 24 },
      { header: 'SĐT', key: 'phone', width: 15, numFmt: '@' },
      { header: 'Số CCCD', key: 'cccd', width: 16, numFmt: '@' },
      { header: 'Trạng thái', key: 'status', width: 16 },
      { header: 'Lý do từ chối', key: 'rejectReason', width: 32 },
      { header: 'Ngày đăng ký', key: 'createdAt', width: 16 },
    ];

    if (options.template) {
      const sampleRows = [
        {
          id: '',
          name: 'Nguyễn Minh Khôi',
          username: 'khoinm',
          role: 'HSSV',
          className: 'CNTT-K47',
          birthYear: 2005,
          department: '',
          phone: '0912345678',
          cccd: '079205001234',
          status: 'Chờ duyệt',
          rejectReason: '',
          createdAt: '',
        },
        {
          id: '',
          name: 'Trần Thu Trang',
          username: 'trangtt',
          role: 'GV',
          className: '',
          birthYear: '',
          department: 'Khoa CNTT',
          phone: '0987654321',
          cccd: '',
          status: 'Đã duyệt',
          rejectReason: '',
          createdAt: '',
        },
      ];
      return buildWorkbookBuffer('TaiKhoan', columns, sampleRows);
    }

    const query: Record<string, unknown> = {
      role: { $in: BORROWER_ROLES },
    };
    if (options.status) {
      query.status = options.status;
    }

    const users = await UserModel.find(query)
      .select(PRIVATE_USER_PROJECTION)
      .sort({ createdAt: -1, _id: -1 })
      .lean();

    const rows = users.map((u) => ({
      id: String(u._id),
      name: u.name,
      username: u.username ?? '',
      role: ROLE_TO_VI[u.role as Role] ?? u.role,
      className: u.className ?? '',
      birthYear: u.birthYear ?? '',
      department: u.department ?? '',
      phone: u.phone,
      cccd: u.cccdLast4 ? `••••••••${u.cccdLast4}` : '—',
      status: u.isLocked
        ? 'Bị khóa'
        : ACCOUNT_STATUS_TO_VI[u.status as AccountStatus] ?? u.status,
      rejectReason: u.rejectReason ?? '',
      createdAt: u.createdAt ? new Date(u.createdAt).toISOString().slice(0, 10) : '',
    }));

    await auditService.log({
      actorId: options.actorId,
      actorRole: options.actorRole,
      action: 'ACCOUNTS_EXPORTED',
      targetType: 'User',
      targetId: `count:${rows.length}`,
    });

    return buildWorkbookBuffer('TaiKhoan', columns, rows);
  },

  async previewImportAccountsExcel(
    buffer: Buffer
  ): Promise<AccountImportPreviewResult> {
    const { headers, rows } = await parseFirstSheet(buffer);
    if (rows.length === 0) {
      throw Errors.validation('Tệp Excel không có dữ liệu tài khoản để nhập');
    }
    if (rows.length > MAX_MEMBER_IMPORT_ROWS) {
      throw Errors.validation(
        `Tệp Excel vượt quá giới hạn tối đa ${MAX_MEMBER_IMPORT_ROWS.toLocaleString('vi-VN')} dòng mỗi lần nhập`
      );
    }

    const hasName = hasHeader(headers, ['ho ten', 'ho va ten', 'ten', 'name']);
    const hasUsername = hasHeader(headers, ['ten dang nhap', 'username', 'tai khoan']);
    const hasPhone = hasHeader(headers, ['sdt', 'so dien thoai', 'dien thoai', 'phone']);
    const hasRole = hasHeader(headers, ['vai tro', 'role']);
    if (!hasName || !hasUsername || !hasPhone || !hasRole) {
      throw Errors.validation(
        'Thiếu cột bắt buộc trong tệp Excel (cần có: Họ tên, Tên đăng nhập, SĐT, Vai trò)'
      );
    }

    const errors: ImportRowError[] = [];
    const previewRows: AccountImportPreviewRow[] = [];
    let validCount = 0;
    const currentYear = new Date().getFullYear();

    for (const { rowNumber, values } of rows) {
      const idRaw = pickField(values, ['ma tai khoan', 'ma', 'id']);
      const name = pickField(values, ['ho ten', 'ho va ten', 'ten', 'name']);
      const username = pickField(values, ['ten dang nhap', 'username', 'tai khoan']).trim();
      const roleRaw = pickField(values, ['vai tro', 'role']);
      const className = pickField(values, ['lop', 'classname', 'class']);
      const birthYearRaw = pickField(values, ['nam sinh', 'birthyear']);
      const department = pickField(values, ['khoa don vi', 'khoa', 'don vi', 'department', 'dept']);
      const phone = normalizePhoneCell(
        pickField(values, ['sdt', 'so dien thoai', 'dien thoai', 'phone'])
      );
      const cccd = normalizeCccdCell(pickField(values, ['so cccd', 'cccd']));
      const statusRaw = pickField(values, ['trang thai', 'status']);
      const rejectReason = pickField(values, ['ly do tu choi', 'rejectreason', 'reason']);

      const pushError = (message: string) => {
        errors.push({ row: rowNumber, message });
        previewRows.push({
          row: rowNumber,
          name,
          username,
          role: roleRaw,
          phone,
          status: statusRaw || 'Chờ duyệt',
          action: 'ERROR',
          error: message,
        });
      };

      if (name.length < 2 || name.length > 100) {
        pushError('Họ tên phải từ 2–100 ký tự');
        continue;
      }

      if (!USERNAME_REGEX.test(username)) {
        pushError(
          'Tên đăng nhập gồm 4–30 ký tự không dấu, bắt đầu bằng chữ hoặc số (BR-71)'
        );
        continue;
      }
      const usernameLower = username.toLowerCase();

      if (!/^0\d{9}$/.test(phone)) {
        pushError('SĐT phải gồm 10 chữ số, bắt đầu bằng 0');
        continue;
      }

      const parsedRole = parseBorrowerRole(roleRaw);
      if (!parsedRole.role) {
        pushError(parsedRole.error!);
        continue;
      }
      const role = parsedRole.role;

      const parsedStatus = parseAccountStatus(statusRaw);
      if (!parsedStatus.status) {
        pushError(parsedStatus.error!);
        continue;
      }
      const status = parsedStatus.status;

      if (status === 'REJECTED' && rejectReason.trim().length < 10) {
        pushError(
          'Tài khoản trạng thái Bị từ chối cần lý do từ chối tối thiểu 10 ký tự'
        );
        continue;
      }

      if (role === 'HSSV') {
        if (!className) {
          pushError('Học sinh sinh viên cần nhập Lớp');
          continue;
        }
        if (!/^\d{4}$/.test(birthYearRaw) || Number(birthYearRaw) > currentYear) {
          pushError('Năm sinh gồm 4 chữ số và không lớn hơn năm hiện tại');
          continue;
        }
      } else if (!department) {
        pushError('Vai trò CB/NV/GV cần nhập Khoa/Đơn vị');
        continue;
      }

      if (cccd && !/^\d{12}$/.test(cccd)) {
        pushError('Số CCCD phải gồm đúng 12 chữ số');
        continue;
      }

      const cccdHash = cccd ? hashCccd(cccd) : undefined;

      let existing = null;
      if (idRaw) {
        if (mongoose.Types.ObjectId.isValid(idRaw)) {
          existing = await UserModel.findById(idRaw).lean();
        }
        if (!existing) {
          existing = await UserModel.findOne({ legacyId: idRaw }).lean();
        }
      }
      if (!existing) {
        const lookupOr: Record<string, unknown>[] = [{ usernameLower }, { phone }];
        if (cccdHash) lookupOr.push({ cccdHash });
        existing = await UserModel.findOne({ $or: lookupOr }).lean();
      }

      if (existing) {
        if (!BORROWER_ROLES.includes(existing.role as BorrowerRole)) {
          pushError('Không được phép cập nhật tài khoản nội bộ (TT/PHT/AD)');
          continue;
        }
        const phoneOwner = await UserModel.findOne({
          phone,
          _id: { $ne: existing._id },
        }).lean();
        if (phoneOwner) {
          pushError(`SĐT ${phone} đã thuộc tài khoản khác`);
          continue;
        }
        if (cccdHash) {
          const cccdOwner = await UserModel.findOne({
            cccdHash,
            _id: { $ne: existing._id },
          }).lean();
          if (cccdOwner) {
            pushError('Số CCCD đã thuộc tài khoản khác');
            continue;
          }
        }
        validCount++;
        previewRows.push({
          row: rowNumber,
          name,
          username,
          role,
          phone,
          status,
          action: 'UPDATE',
        });
        continue;
      }

      if (role === 'HSSV' && (!cccd || !cccdHash)) {
        pushError('Học sinh sinh viên tạo mới bắt buộc có Số CCCD gồm đúng 12 chữ số');
        continue;
      }

      validCount++;
      previewRows.push({
        row: rowNumber,
        name,
        username,
        role,
        phone,
        status,
        action: 'CREATE',
      });
    }

    return {
      totalRows: rows.length,
      validCount,
      errorCount: errors.length,
      errors,
      previewRows,
    };
  },

  async importAccountsExcel(
    buffer: Buffer,
    actorId: string,
    actorRole: Role
  ): Promise<AccountImportSummary> {
    const { headers, rows } = await parseFirstSheet(buffer);
    if (rows.length === 0) {
      throw Errors.validation('Tệp Excel không có dữ liệu tài khoản để nhập');
    }
    if (rows.length > MAX_MEMBER_IMPORT_ROWS) {
      throw Errors.validation(
        `Tệp Excel vượt quá giới hạn tối đa ${MAX_MEMBER_IMPORT_ROWS.toLocaleString('vi-VN')} dòng mỗi lần nhập`
      );
    }

    const hasName = hasHeader(headers, ['ho ten', 'ho va ten', 'ten', 'name']);
    const hasUsername = hasHeader(headers, ['ten dang nhap', 'username', 'tai khoan']);
    const hasPhone = hasHeader(headers, ['sdt', 'so dien thoai', 'dien thoai', 'phone']);
    const hasRole = hasHeader(headers, ['vai tro', 'role']);
    if (!hasName || !hasUsername || !hasPhone || !hasRole) {
      throw Errors.validation(
        'Thiếu cột bắt buộc trong tệp Excel (cần có: Họ tên, Tên đăng nhập, SĐT, Vai trò)'
      );
    }

    const errors: ImportRowError[] = [];
    const createdCredentials: Array<{
      name: string;
      username: string;
      phone: string;
      tempPassword: string;
    }> = [];
    const pendingUpdates: Array<{
      filter: Record<string, unknown>;
      setFields: Record<string, unknown>;
      unsetFields: Record<string, 1>;
    }> = [];
    const pendingCreates: Array<Record<string, unknown>> = [];
    const batchUsernames = new Set<string>();
    const batchPhones = new Set<string>();
    const batchCccdHashes = new Set<string>();
    let createdCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;
    const currentYear = new Date().getFullYear();

    for (const { rowNumber, values } of rows) {
      const idRaw = pickField(values, ['ma tai khoan', 'ma', 'id']);
      const name = pickField(values, ['ho ten', 'ho va ten', 'ten', 'name']);
      const username = pickField(values, ['ten dang nhap', 'username', 'tai khoan']).trim();
      const roleRaw = pickField(values, ['vai tro', 'role']);
      const className = pickField(values, ['lop', 'classname', 'class']);
      const birthYearRaw = pickField(values, ['nam sinh', 'birthyear']);
      const department = pickField(values, ['khoa don vi', 'khoa', 'don vi', 'department', 'dept']);
      const phone = normalizePhoneCell(
        pickField(values, ['sdt', 'so dien thoai', 'dien thoai', 'phone'])
      );
      const cccd = normalizeCccdCell(pickField(values, ['so cccd', 'cccd']));
      const statusRaw = pickField(values, ['trang thai', 'status']);
      const rejectReason = pickField(values, ['ly do tu choi', 'rejectreason', 'reason']);
      const password = pickField(values, ['mat khau', 'password']);

      if (name.length < 2 || name.length > 100) {
        errors.push({ row: rowNumber, message: 'Họ tên phải từ 2–100 ký tự' });
        skippedCount++;
        continue;
      }

      if (!USERNAME_REGEX.test(username)) {
        errors.push({
          row: rowNumber,
          message: 'Tên đăng nhập gồm 4–30 ký tự không dấu, bắt đầu bằng chữ hoặc số (BR-71)',
        });
        skippedCount++;
        continue;
      }
      const usernameLower = username.toLowerCase();

      if (!/^0\d{9}$/.test(phone)) {
        errors.push({ row: rowNumber, message: 'SĐT phải gồm 10 chữ số, bắt đầu bằng 0' });
        skippedCount++;
        continue;
      }

      const parsedRole = parseBorrowerRole(roleRaw);
      if (!parsedRole.role) {
        errors.push({ row: rowNumber, message: parsedRole.error! });
        skippedCount++;
        continue;
      }
      const role = parsedRole.role;

      const parsedStatus = parseAccountStatus(statusRaw);
      if (!parsedStatus.status) {
        errors.push({ row: rowNumber, message: parsedStatus.error! });
        skippedCount++;
        continue;
      }
      const status = parsedStatus.status;

      if (status === 'REJECTED' && rejectReason.trim().length < 10) {
        errors.push({
          row: rowNumber,
          message: 'Tài khoản trạng thái Bị từ chối cần lý do từ chối tối thiểu 10 ký tự',
        });
        skippedCount++;
        continue;
      }

      let birthYear: number | undefined;
      if (role === 'HSSV') {
        if (!className) {
          errors.push({ row: rowNumber, message: 'Học sinh sinh viên cần nhập Lớp' });
          skippedCount++;
          continue;
        }
        if (!/^\d{4}$/.test(birthYearRaw) || Number(birthYearRaw) > currentYear) {
          errors.push({
            row: rowNumber,
            message: 'Năm sinh gồm 4 chữ số và không lớn hơn năm hiện tại',
          });
          skippedCount++;
          continue;
        }
        birthYear = Number(birthYearRaw);
      } else if (!department) {
        errors.push({ row: rowNumber, message: 'Vai trò CB/NV/GV cần nhập Khoa/Đơn vị' });
        skippedCount++;
        continue;
      }

      if (cccd && !/^\d{12}$/.test(cccd)) {
        errors.push({ row: rowNumber, message: 'Số CCCD phải gồm đúng 12 chữ số' });
        skippedCount++;
        continue;
      }

      const cccdHash = cccd ? hashCccd(cccd) : undefined;

      let existing = null;
      if (idRaw) {
        if (mongoose.Types.ObjectId.isValid(idRaw)) {
          existing = await UserModel.findById(idRaw);
        }
        if (!existing) {
          existing = await UserModel.findOne({ legacyId: idRaw });
        }
      }
      if (!existing) {
        const lookupOr: Record<string, unknown>[] = [{ usernameLower }, { phone }];
        if (cccdHash) lookupOr.push({ cccdHash });
        existing = await UserModel.findOne({ $or: lookupOr });
      }

      if (existing) {
        if (!BORROWER_ROLES.includes(existing.role as BorrowerRole)) {
          errors.push({
            row: rowNumber,
            message: 'Không được phép cập nhật tài khoản nội bộ (TT/PHT/AD)',
          });
          skippedCount++;
          continue;
        }

        const phoneOwner = await UserModel.findOne({
          phone,
          _id: { $ne: existing._id },
        });
        if (phoneOwner) {
          errors.push({ row: rowNumber, message: `SĐT ${phone} đã thuộc tài khoản khác` });
          skippedCount++;
          continue;
        }

        if (cccdHash) {
          const cccdOwner = await UserModel.findOne({
            cccdHash,
            _id: { $ne: existing._id },
          });
          if (cccdOwner) {
            errors.push({ row: rowNumber, message: 'Số CCCD đã thuộc tài khoản khác' });
            skippedCount++;
            continue;
          }
          existing.cccdHash = cccdHash;
          existing.cccdLast4 = cccd.slice(-4);
        }

        const setFields: Record<string, unknown> = {
          name,
          phone,
          role,
          status,
          className: role === 'HSSV' ? className : undefined,
          birthYear: role === 'HSSV' ? birthYear : undefined,
          department: role === 'HSSV' ? undefined : department,
        };
        const unsetFields: Record<string, 1> = {};
        if (status === 'REJECTED') {
          setFields.rejectReason = rejectReason.trim();
        } else {
          unsetFields.rejectReason = 1;
        }
        if (cccdHash) {
          setFields.cccdHash = cccdHash;
          setFields.cccdLast4 = cccd.slice(-4);
          batchCccdHashes.add(cccdHash);
        }
        if (role === 'HSSV') {
          unsetFields.department = 1;
        } else {
          unsetFields.className = 1;
          unsetFields.birthYear = 1;
        }

        if (batchPhones.has(phone)) {
          errors.push({ row: rowNumber, message: `SĐT ${phone} bị trùng lặp trong tệp Excel` });
          skippedCount++;
          continue;
        }
        batchPhones.add(phone);
        batchUsernames.add(existing.usernameLower || usernameLower);
        pendingUpdates.push({
          filter: { _id: existing._id },
          setFields,
          unsetFields,
        });
        updatedCount++;
        continue;
      }

      if (batchUsernames.has(usernameLower)) {
        errors.push({
          row: rowNumber,
          message: `Tên đăng nhập "${username}" bị trùng lặp trong tệp Excel`,
        });
        skippedCount++;
        continue;
      }
      if (batchPhones.has(phone)) {
        errors.push({
          row: rowNumber,
          message: `SĐT ${phone} bị trùng lặp trong tệp Excel`,
        });
        skippedCount++;
        continue;
      }
      if (cccdHash && batchCccdHashes.has(cccdHash)) {
        errors.push({
          row: rowNumber,
          message: 'Số CCCD bị trùng lặp trong tệp Excel',
        });
        skippedCount++;
        continue;
      }

      if (role === 'HSSV' && (!cccd || !cccdHash)) {
        errors.push({
          row: rowNumber,
          message: 'Học sinh sinh viên tạo mới bắt buộc có Số CCCD gồm đúng 12 chữ số',
        });
        skippedCount++;
        continue;
      }

      let rawPassword = password.trim();
      if (!rawPassword) {
        rawPassword = generateTempPassword();
      } else if (
        rawPassword.length < 8 ||
        !/[A-Za-z]/.test(rawPassword) ||
        !/\d/.test(rawPassword)
      ) {
        errors.push({
          row: rowNumber,
          message: 'Mật khẩu tối thiểu 8 ký tự, phải có cả chữ và số',
        });
        skippedCount++;
        continue;
      }

      const passwordHash = await bcrypt.hash(rawPassword, 10);
      batchUsernames.add(usernameLower);
      batchPhones.add(phone);
      if (cccdHash) batchCccdHashes.add(cccdHash);
      pendingCreates.push({
        name,
        username,
        usernameLower,
        phone,
        ...(cccdHash ? { cccdHash, cccdLast4: cccd.slice(-4) } : {}),
        passwordHash,
        role,
        status,
        isLocked: false,
        className: role === 'HSSV' ? className : undefined,
        birthYear: role === 'HSSV' ? birthYear : undefined,
        department: role === 'HSSV' ? undefined : department,
        rejectReason: status === 'REJECTED' ? rejectReason.trim() : undefined,
        consentAt: new Date(),
        mustChangePassword: true,
        sessionVersion: 0,
      });
      createdCredentials.push({
        name,
        username,
        phone,
        tempPassword: rawPassword,
      });
      createdCount++;
    }

    if (pendingUpdates.length > 0 || pendingCreates.length > 0) {
      const session = await mongoose.startSession();
      try {
        await session.withTransaction(async () => {
          for (const op of pendingUpdates) {
            const updateDoc: Record<string, unknown> = { $set: op.setFields };
            if (Object.keys(op.unsetFields).length > 0) {
              updateDoc.$unset = op.unsetFields;
            }
            await UserModel.updateOne(op.filter, updateDoc, { session });
          }
          if (pendingCreates.length > 0) {
            await UserModel.insertMany(pendingCreates, { session, ordered: true });
          }
        });
      } finally {
        await session.endSession();
      }
    }

    let tempPasswordToken: string | undefined;
    if (createdCredentials.length > 0) {
      sweepExpiredTempPasswords();
      const tempCols: ExcelColumnDef[] = [
        { header: 'Họ tên', key: 'name', width: 26 },
        { header: 'Tên đăng nhập', key: 'username', width: 20 },
        { header: 'SĐT', key: 'phone', width: 15, numFmt: '@' },
        { header: 'Mật khẩu tạm', key: 'tempPassword', width: 18, numFmt: '@' },
      ];
      const tempBuffer = await buildWorkbookBuffer(
        'MatKhauTam',
        tempCols,
        createdCredentials
      );
      tempPasswordToken = crypto.randomBytes(24).toString('hex');
      tempPasswordStore.set(tempPasswordToken, {
        buffer: tempBuffer,
        expiresAt: Date.now() + TEMP_PASSWORD_TTL_MS,
      });
    }

    await auditService.log({
      actorId,
      actorRole,
      action: 'ACCOUNTS_IMPORTED',
      targetType: 'User',
      targetId: `total:${rows.length}`,
      reason: `Tạo mới: ${createdCount}, Cập nhật: ${updatedCount}, Bỏ qua: ${skippedCount}`,
    });

    return {
      totalRows: rows.length,
      createdCount,
      updatedCount,
      skippedCount,
      errors,
      ...(tempPasswordToken ? { tempPasswordToken } : {}),
    };
  },

  consumeTempPasswordFile(token: string): Buffer {
    sweepExpiredTempPasswords();
    const entry = tempPasswordStore.get(token);
    if (!entry) {
      throw new AppError(
        410,
        'TEMP_PASSWORD_TOKEN_EXPIRED',
        'Tệp mật khẩu tạm không tồn tại, đã được tải xuống hoặc đã hết hạn.'
      );
    }
    tempPasswordStore.delete(token);
    return entry.buffer;
  },

  async librarianResetPassword(
    targetUserId: string,
    newPassword: string,
    actorId: string
  ) {
    assertValidObjectId(targetUserId, 'userId');
    const user = await UserModel.findById(targetUserId);
    if (!user) throw Errors.notFound('User');

    if (!BORROWER_ROLES.includes(user.role as BorrowerRole)) {
      throw Errors.forbidden(
        'Thủ thư chỉ được đặt lại mật khẩu cho tài khoản người mượn.'
      );
    }
    if (user.isLocked) {
      throw Errors.conflict(
        'ACCOUNT_LOCKED',
        'Tài khoản đang bị khóa, không thể đặt lại mật khẩu.'
      );
    }
    if (
      newPassword.length < 8 ||
      !/[A-Za-z]/.test(newPassword) ||
      !/\d/.test(newPassword)
    ) {
      throw Errors.validation(
        'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)'
      );
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    user.mustChangePassword = true;
    user.loginFailures = 0;
    user.loginLockedUntil = null;
    user.passwordChangeFailures = 0;
    user.passwordChangeLockedUntil = null;
    user.sessionVersion = (user.sessionVersion ?? 0) + 1;
    await user.save();

    await auditService.log({
      actorId,
      actorRole: 'TT',
      action: 'LIBRARIAN_RESET_PASSWORD',
      targetType: 'User',
      targetId: targetUserId,
    });

    await notificationService.notify(
      targetUserId,
      'PASSWORD_RESET',
      'Thủ thư đã đặt lại mật khẩu tài khoản của bạn. Vui lòng đổi mật khẩu mới sau khi đăng nhập.',
      'account'
    );

    return sanitize(user);
  },

  async adminCreateUser(
    input: {
      name: string;
      username: string;
      phone: string;
      cccd?: string;
      password: string;
      role: Role;
      className?: string;
      department?: string;
    },
    actorId: string
  ) {
    const cleanUsername = input.username.trim();
    if (!USERNAME_REGEX.test(cleanUsername)) {
      throw Errors.validation(
        'Tên đăng nhập gồm 4–30 ký tự không dấu, bắt đầu bằng chữ hoặc số (BR-71)'
      );
    }
    const usernameLower = cleanUsername.toLowerCase();
    const existingUsername = await UserModel.findOne({ usernameLower }).lean();
    if (existingUsername) {
      throw Errors.conflict('USERNAME_ALREADY_EXISTS', 'Tên đăng nhập đã được sử dụng');
    }

    const cleanCccd = input.cccd ? input.cccd.replace(/\s+/g, '').trim() : '';
    if (input.role === 'HSSV' && !cleanCccd) {
      throw Errors.validation(
        'Học sinh sinh viên bắt buộc nhập số CCCD gồm đúng 12 chữ số'
      );
    }
    let cccdHash: string | undefined;
    let cccdLast4: string | undefined;
    if (cleanCccd) {
      if (!/^\d{12}$/.test(cleanCccd)) {
        throw Errors.validation('Số CCCD gồm đúng 12 chữ số');
      }
      cccdHash = hashCccd(cleanCccd);
      cccdLast4 = cleanCccd.slice(-4);
    }

    const orConditions: Record<string, unknown>[] = [{ phone: input.phone }];
    if (cccdHash) orConditions.push({ cccdHash });
    const existing = await UserModel.findOne({
      $or: orConditions,
    });
    if (existing) {
      throw Errors.conflict('ACCOUNT_ALREADY_EXISTS', 'Phone or CCCD already exists');
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await UserModel.create({
      name: input.name,
      username: cleanUsername,
      usernameLower,
      phone: input.phone,
      ...(cccdHash ? { cccdHash, cccdLast4 } : {}),
      passwordHash,
      role: input.role,
      status: 'APPROVED',
      isLocked: false,
      className: input.className,
      department: input.department,
      consentAt: new Date(),
      mustChangePassword: true,
      sessionVersion: 0,
    });

    await auditService.log({
      actorId,
      actorRole: 'AD',
      action: 'ADMIN_CREATE_USER',
      targetType: 'User',
      targetId: String(user._id),
    });

    return sanitize(user);
  },

  async adminUpdateUser(
    targetUserId: string,
    updates: {
      role?: Role;
      isLocked?: boolean;
      resetPassword?: string;
    },
    actorId: string
  ) {
    assertValidObjectId(targetUserId, 'userId');
    const user = await UserModel.findById(targetUserId);
    if (!user) throw Errors.notFound('User');

    if (targetUserId === actorId && updates.isLocked === true) {
      throw Errors.conflict(
        'CANNOT_SELF_LOCK',
        'Không thể tự khóa tài khoản của chính mình.'
      );
    }

    if (
      targetUserId === actorId &&
      updates.role !== undefined &&
      updates.role !== user.role
    ) {
      throw Errors.conflict(
        'CANNOT_SELF_CHANGE_ROLE',
        'Không thể tự đổi vai trò của chính mình.'
      );
    }

    const isLockingAdmin =
      user.role === 'AD' && !user.isLocked && updates.isLocked === true;
    const isDowngradingAdmin =
      user.role === 'AD' &&
      !user.isLocked &&
      updates.role !== undefined &&
      updates.role !== 'AD';
    if (isLockingAdmin || isDowngradingAdmin) {
      const activeAdminCount = await UserModel.countDocuments({
        role: 'AD',
        isLocked: false,
      });
      if (activeAdminCount <= 1) {
        throw Errors.conflict(
          'LAST_ADMIN_PROTECTED',
          'Không thể khóa hoặc hạ quyền quản trị viên hoạt động cuối cùng của hệ thống.'
        );
      }
    }

    if (updates.isLocked === true) {
      const openLoans = await LoanModel.countDocuments({
        borrowerId: user._id,
        status: { $in: OPEN_LOAN_STATUSES },
      });
      if (openLoans > 0) {
        throw Errors.conflict(
          'USER_HAS_OPEN_LOANS',
          'Không thể khóa tài khoản khi còn giao dịch mượn/trả đang mở.'
        );
      }
    }

    let revokeSessions = false;

    if (updates.role !== undefined) {
      user.role = updates.role;
      revokeSessions = true;
    }
    if (updates.isLocked !== undefined) {
      user.isLocked = updates.isLocked;
      if (updates.isLocked) {
        revokeSessions = true;
      } else {
        user.loginFailures = 0;
        user.loginLockedUntil = null;
      }
    }
    if (updates.resetPassword) {
      if (
        updates.resetPassword.length < 8 ||
        !/[A-Za-z]/.test(updates.resetPassword) ||
        !/\d/.test(updates.resetPassword)
      ) {
        throw Errors.validation('Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)');
      }
      user.passwordHash = await bcrypt.hash(updates.resetPassword, 10);
      user.mustChangePassword = true;
      user.loginFailures = 0;
      user.loginLockedUntil = null;
      user.passwordChangeFailures = 0;
      user.passwordChangeLockedUntil = null;
      revokeSessions = true;
    }

    if (revokeSessions) {
      user.sessionVersion = (user.sessionVersion ?? 0) + 1;
    }

    await user.save();

    await auditService.log({
      actorId,
      actorRole: 'AD',
      action: 'ADMIN_UPDATE_USER',
      targetType: 'User',
      targetId: targetUserId,
    });

    return sanitize(user);
  },
};
