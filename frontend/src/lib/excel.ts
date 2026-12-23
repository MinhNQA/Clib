import { readSheet, type CellValue } from 'read-excel-file/browser';
import writeXlsxFile, { type Row, type SheetData } from 'write-excel-file/browser';
import {
  BORROWER_ROLES,
  ROLE_LABEL,
  type AccountStatus,
  type Book,
  type BorrowerRole,
  type Role,
  type User,
} from '../types';
import { SEED_PASSWORD } from '../data/seed';
import { maskCCCD } from './text';
import {
  validateBirthYear,
  validateCCCD,
  validateName,
  validatePassword,
  validatePhone,
  validateReason,
  validateUsername,
} from './validation';

export interface ImportRowError {
  row: number;
  message: string;
}

export interface ImportSummary {
  totalRows: number;
  createdCount: number;
  updatedCount: number;
  skippedCount: number;
  errors: ImportRowError[];
  tempPasswordToken?: string;
}

export function normalizeHeader(value: unknown): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function cellToString(value: CellValue | null | undefined): string {
  if (value === null || value === undefined) return '';
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).trim();
}

async function parseUploadedSheet(file: File): Promise<{
  headers: string[];
  rows: Array<{ rowNumber: number; values: Record<string, string> }>;
}> {
  const sheetRows = await readSheet(file);
  if (!sheetRows || sheetRows.length === 0) {
    return { headers: [], rows: [] };
  }

  const headerRow = sheetRows[0] ?? [];
  const colToHeader = new Map<number, string>();
  const headers: string[] = [];

  headerRow.forEach((cell, idx) => {
    const normalized = normalizeHeader(cellToString(cell));
    if (normalized) {
      colToHeader.set(idx, normalized);
      headers.push(normalized);
    }
  });

  const rows: Array<{ rowNumber: number; values: Record<string, string> }> = [];
  for (let i = 1; i < sheetRows.length; i++) {
    const row = sheetRows[i] ?? [];
    const values: Record<string, string> = {};
    let hasValue = false;

    for (const [colIdx, headerKey] of colToHeader.entries()) {
      const val = cellToString(row[colIdx]);
      values[headerKey] = val;
      if (val !== '') hasValue = true;
    }

    if (hasValue) {
      rows.push({ rowNumber: i + 1, values });
    }
  }

  return { headers, rows };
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

function headerRow(titles: string[]): Row {
  return titles.map((value) => ({
    value,
    fontWeight: 'bold' as const,
    backgroundColor: '#EFEFEF',
  }));
}

const LEGACY_BOOK_TYPE_TO_VI: Record<string, string> = {
  TEXTBOOK: 'Giáo trình',
  REFERENCE: 'Tham khảo',
  NOVEL: 'Tiểu thuyết',
  OTHER: 'Khác',
};

export function parseBookType(raw: string): { type?: Book['type']; error?: string } {
  const clean = raw.trim();
  if (!clean) return { error: 'Thiếu loại sách' };
  if (clean.length > 50) return { error: 'Loại sách tối đa 50 ký tự (BR-46)' };
  const mapped = LEGACY_BOOK_TYPE_TO_VI[clean.toUpperCase()];
  return { type: mapped ?? clean };
}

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
  if (!key || key === 'cho duyet' || key === 'pending') return { status: 'Chờ duyệt' };
  if (key === 'da duyet' || key === 'approved') return { status: 'Đã duyệt' };
  if (key === 'bi tu choi' || key === 'rejected') return { status: 'Bị từ chối' };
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

export async function exportBooksExcelDemo(
  books: Book[],
  availableFn: (bookId: string) => number,
  template = false
): Promise<void> {
  if (template) {
    const sheetData: SheetData = [
      headerRow(['Cột', 'Mã sách', 'Tên sách', 'Loại sách', 'Số lượng', 'Ghi chú']),
      ['Cột A1', 'GT-101', 'Giải tích 12', 'Giáo trình', 5, 'Ấn bản mới'],
      ['Cột C3', 'TT-102', 'Nhà giả kim', 'Tiểu thuyết', 3, ''],
    ];
    await writeXlsxFile(sheetData, {
      sheet: 'Sach',
      columns: [
        { width: 18 },
        { width: 18 },
        { width: 34 },
        { width: 18 },
        { width: 12 },
        { width: 30 },
      ],
    }).toFile('mau-nhap-sach-clib.xlsx');
    return;
  }

  const sheetData: SheetData = [
    headerRow([
      'ID',
      'Cột',
      'Mã sách',
      'Tên sách',
      'Loại sách',
      'Số lượng',
      'Khả dụng',
      'Ghi chú',
    ]),
    ...books.map((b) => [
      b.id,
      b.column,
      b.code,
      b.title,
      b.type,
      b.total,
      availableFn(b.id),
      b.note,
    ]),
  ];

  await writeXlsxFile(sheetData, {
    sheet: 'Sach',
    columns: [
      { width: 14 },
      { width: 18 },
      { width: 18 },
      { width: 34 },
      { width: 18 },
      { width: 12 },
      { width: 12 },
      { width: 30 },
    ],
  }).toFile('danh-muc-sach-clib.xlsx');
}

export async function importBooksExcelDemo(
  file: File,
  existingBooks: Book[],
  openCountFn: (bookId: string) => number
): Promise<{ books: Book[]; summary: ImportSummary }> {
  const { headers, rows } = await parseUploadedSheet(file);
  if (rows.length === 0) {
    throw new Error('Tệp Excel không có dữ liệu sách để nhập');
  }

  const hasColumn = hasHeader(headers, ['cot', 'column', 'vi tri', 'location', 'ke', 'ke sach']);
  const hasCode = hasHeader(headers, ['ma sach', 'ma', 'code']);
  const hasTitle = hasHeader(headers, ['ten sach', 'ten', 'title']);
  const hasType = hasHeader(headers, ['loai sach', 'loai', 'type', 'the loai']);
  const hasTotal = hasHeader(headers, ['so luong', 'total', 'totalcopies', 'sl']);
  if (!hasColumn || !hasCode || !hasTitle || !hasType || !hasTotal) {
    throw new Error(
      'Thiếu cột bắt buộc trong tệp Excel (cần có: Cột, Mã sách, Tên sách, Loại sách, Số lượng)'
    );
  }

  const nextBooks = [...existingBooks];
  const initialLength = nextBooks.length;
  const idToIndex = new Map<string, number>();
  const codeToIndex = new Map<string, number>();
  for (let i = 0; i < nextBooks.length; i++) {
    const b = nextBooks[i];
    idToIndex.set(b.id, i);
    const codeKey = b.code.trim().toLowerCase();
    if (codeKey && !codeToIndex.has(codeKey)) {
      codeToIndex.set(codeKey, i);
    }
  }

  const errors: ImportRowError[] = [];
  let createdCount = 0;
  let updatedCount = 0;
  let skippedCount = 0;

  for (const { rowNumber, values } of rows) {
    const idRaw = pickField(values, ['id']);
    const column = pickField(values, ['cot', 'column', 'vi tri', 'location', 'ke', 'ke sach']);
    const code = pickField(values, ['ma sach', 'ma', 'code']);
    const title = pickField(values, ['ten sach', 'ten', 'title']);
    const typeRaw = pickField(values, ['loai sach', 'loai', 'type', 'the loai']);
    const totalRaw = pickField(values, ['so luong', 'total', 'totalcopies', 'sl']);
    const note = pickField(values, ['ghi chu', 'note']);

    if (!column) {
      errors.push({ row: rowNumber, message: 'Vui lòng nhập Cột / kệ sách' });
      skippedCount++;
      continue;
    }
    if (!code) {
      errors.push({ row: rowNumber, message: 'Vui lòng nhập Mã sách' });
      skippedCount++;
      continue;
    }
    if (!title) {
      errors.push({ row: rowNumber, message: 'Vui lòng nhập Tên sách' });
      skippedCount++;
      continue;
    }
    const parsedType = parseBookType(typeRaw);
    if (!parsedType.type) {
      errors.push({ row: rowNumber, message: parsedType.error! });
      skippedCount++;
      continue;
    }
    if (!/^\d+$/.test(totalRaw)) {
      errors.push({ row: rowNumber, message: 'Số lượng phải là số nguyên >= 0' });
      skippedCount++;
      continue;
    }
    const total = Number(totalRaw);
    const newCodeKey = code.trim().toLowerCase();

    let idx = idRaw ? (idToIndex.get(idRaw) ?? -1) : -1;
    if (idx === -1) {
      idx = codeToIndex.get(newCodeKey) ?? -1;
    }

    if (idx >= 0) {
      const target = nextBooks[idx];
      const existingCodeOwner = codeToIndex.get(newCodeKey);
      if (existingCodeOwner !== undefined && existingCodeOwner !== idx) {
        errors.push({
          row: rowNumber,
          message: `Mã sách "${code}" đã thuộc về đầu sách khác`,
        });
        skippedCount++;
        continue;
      }
      const open = openCountFn(target.id);
      if (total < open) {
        errors.push({
          row: rowNumber,
          message: `Số lượng (${total}) không được nhỏ hơn số giao dịch đang mở (${open}) (BR-30)`,
        });
        skippedCount++;
        continue;
      }
      const oldCodeKey = target.code.trim().toLowerCase();
      if (oldCodeKey !== newCodeKey) {
        if (codeToIndex.get(oldCodeKey) === idx) {
          codeToIndex.delete(oldCodeKey);
        }
        codeToIndex.set(newCodeKey, idx);
      }
      nextBooks[idx] = {
        ...target,
        code,
        column,
        title,
        type: parsedType.type,
        total,
        note,
      };
      updatedCount++;
      continue;
    }

    const newBook: Book = {
      id: `B${Date.now()}_${rowNumber}`,
      code,
      column,
      title,
      type: parsedType.type,
      total,
      note,
    };
    const newIdx = nextBooks.length;
    nextBooks.push(newBook);
    idToIndex.set(newBook.id, newIdx);
    codeToIndex.set(newCodeKey, newIdx);
    createdCount++;
  }

  const orderedBooks =
    nextBooks.length > initialLength
      ? [...nextBooks.slice(initialLength).reverse(), ...nextBooks.slice(0, initialLength)]
      : nextBooks;

  return {
    books: orderedBooks,
    summary: {
      totalRows: rows.length,
      createdCount,
      updatedCount,
      skippedCount,
      errors,
    },
  };
}

export async function exportAccountsExcelDemo(
  users: User[],
  template = false
): Promise<void> {
  if (template) {
    const sheetData: SheetData = [
      headerRow([
        'Mã tài khoản',
        'Họ tên',
        'Tên đăng nhập',
        'Vai trò',
        'Lớp',
        'Năm sinh',
        'Khoa/Đơn vị',
        'SĐT',
        'Số CCCD',
        'Trạng thái',
        'Lý do từ chối',
        'Ngày đăng ký',
      ]),
      [
        '',
        'Nguyễn Minh Khôi',
        'khoinm',
        'HSSV',
        'CNTT-K47',
        2005,
        '',
        { value: '0912345678', type: String, format: '@' },
        { value: '079205001234', type: String, format: '@' },
        'Chờ duyệt',
        '',
        '',
      ],
      [
        '',
        'Trần Thu Trang',
        'trangtt',
        'GV',
        '',
        '',
        'Khoa CNTT',
        { value: '0987654321', type: String, format: '@' },
        { value: '079190005678', type: String, format: '@' },
        'Đã duyệt',
        '',
        '',
      ],
    ];
    await writeXlsxFile(sheetData, {
      sheet: 'TaiKhoan',
      columns: [
        { width: 16 },
        { width: 26 },
        { width: 20 },
        { width: 20 },
        { width: 14 },
        { width: 12 },
        { width: 22 },
        { width: 15 },
        { width: 16 },
        { width: 16 },
        { width: 30 },
        { width: 16 },
      ],
    }).toFile('mau-nhap-tai-khoan-clib.xlsx');
    return;
  }

  const borrowers = users.filter((u) =>
    (BORROWER_ROLES as Role[]).includes(u.role)
  );
  const sheetData: SheetData = [
    headerRow([
      'Mã tài khoản',
      'Họ tên',
      'Tên đăng nhập',
      'Vai trò',
      'Lớp',
      'Năm sinh',
      'Khoa/Đơn vị',
      'SĐT',
      'Số CCCD',
      'Trạng thái',
      'Lý do từ chối',
      'Ngày đăng ký',
    ]),
    ...borrowers.map((u) => [
      u.id,
      u.name,
      u.username ?? '',
      ROLE_LABEL[u.role],
      u.className ?? '',
      u.birthYear ?? '',
      u.dept ?? '',
      { value: u.phone, type: String, format: '@' },
      { value: maskCCCD(u.cccd), type: String, format: '@' },
      u.status,
      u.rejectReason ?? '',
      u.createdAt.slice(0, 10),
    ]),
  ];

  await writeXlsxFile(sheetData, {
    sheet: 'TaiKhoan',
    columns: [
      { width: 16 },
      { width: 26 },
      { width: 20 },
      { width: 20 },
      { width: 14 },
      { width: 12 },
      { width: 22 },
      { width: 15 },
      { width: 16 },
      { width: 16 },
      { width: 30 },
      { width: 16 },
    ],
  }).toFile('tai-khoan-clib.xlsx');
}

export async function importAccountsExcelDemo(
  file: File,
  existingUsers: User[],
  today: string
): Promise<{ users: User[]; summary: ImportSummary }> {
  const { headers, rows } = await parseUploadedSheet(file);
  if (rows.length === 0) {
    throw new Error('Tệp Excel không có dữ liệu tài khoản để nhập');
  }
  if (rows.length > 2000) {
    throw new Error('Tệp Excel vượt quá giới hạn tối đa 2.000 dòng cho mỗi lần nhập.');
  }

  const hasName = hasHeader(headers, ['ho ten', 'ho va ten', 'ten', 'name']);
  const hasUsername = hasHeader(headers, ['ten dang nhap', 'username', 'tai khoan']);
  const hasPhone = hasHeader(headers, ['sdt', 'so dien thoai', 'dien thoai', 'phone']);
  const hasRole = hasHeader(headers, ['vai tro', 'role']);
  if (!hasName || !hasUsername || !hasPhone || !hasRole) {
    throw new Error(
      'Thiếu cột bắt buộc trong tệp Excel (cần có: Họ tên, Tên đăng nhập, SĐT, Vai trò)'
    );
  }

  const nextUsers = [...existingUsers];
  const errors: ImportRowError[] = [];
  let createdCount = 0;
  let updatedCount = 0;
  let skippedCount = 0;

  for (const { rowNumber, values } of rows) {
    const idRaw = pickField(values, ['ma tai khoan', 'ma', 'id']);
    const name = pickField(values, ['ho ten', 'ho va ten', 'ten', 'name']);
    const username = pickField(values, ['ten dang nhap', 'username', 'tai khoan']).trim();
    const roleRaw = pickField(values, ['vai tro', 'role']);
    const className = pickField(values, ['lop', 'classname', 'class']);
    const birthYearRaw = pickField(values, ['nam sinh', 'birthyear']);
    const dept = pickField(values, ['khoa don vi', 'khoa', 'don vi', 'department', 'dept']);
    const phone = normalizePhoneCell(
      pickField(values, ['sdt', 'so dien thoai', 'dien thoai', 'phone'])
    );
    const cccd = normalizeCccdCell(pickField(values, ['so cccd', 'cccd']));
    const statusRaw = pickField(values, ['trang thai', 'status']);
    const rejectReason = pickField(values, ['ly do tu choi', 'rejectreason', 'reason']);
    const password = pickField(values, ['mat khau', 'password']);

    const nameErr = validateName(name);
    if (nameErr) {
      errors.push({ row: rowNumber, message: nameErr });
      skippedCount++;
      continue;
    }

    const userErr = validateUsername(username);
    if (userErr) {
      errors.push({ row: rowNumber, message: userErr });
      skippedCount++;
      continue;
    }
    const usernameLower = username.toLowerCase();

    const phoneErr = validatePhone(phone);
    if (phoneErr) {
      errors.push({ row: rowNumber, message: phoneErr });
      skippedCount++;
      continue;
    }

    const parsedRole = parseBorrowerRole(roleRaw);
    if (!parsedRole.role) {
      errors.push({ row: rowNumber, message: parsedRole.error! });
      skippedCount++;
      continue;
    }
    const role: BorrowerRole = parsedRole.role;

    const parsedStatus = parseAccountStatus(statusRaw);
    if (!parsedStatus.status) {
      errors.push({ row: rowNumber, message: parsedStatus.error! });
      skippedCount++;
      continue;
    }
    const status = parsedStatus.status;

    if (status === 'Bị từ chối') {
      const rErr = validateReason(rejectReason);
      if (rErr) {
        errors.push({ row: rowNumber, message: rErr });
        skippedCount++;
        continue;
      }
    }

    if (role === 'HSSV') {
      if (!className) {
        errors.push({ row: rowNumber, message: 'Học sinh sinh viên cần nhập Lớp' });
        skippedCount++;
        continue;
      }
      const byErr = validateBirthYear(birthYearRaw);
      if (byErr) {
        errors.push({ row: rowNumber, message: byErr });
        skippedCount++;
        continue;
      }
    } else if (!dept) {
      errors.push({ row: rowNumber, message: 'Vai trò CB/NV/GV cần nhập Khoa/Đơn vị' });
      skippedCount++;
      continue;
    }

    if (cccd) {
      const cccdErr = validateCCCD(cccd);
      if (cccdErr) {
        errors.push({ row: rowNumber, message: cccdErr });
        skippedCount++;
        continue;
      }
    }

    let idx = idRaw ? nextUsers.findIndex((u) => u.id === idRaw) : -1;
    if (idx === -1) {
      idx = nextUsers.findIndex(
        (u) =>
          (u.username ?? '').toLowerCase() === usernameLower ||
          u.phone === phone ||
          (cccd !== '' && u.cccd === cccd)
      );
    }

    if (idx >= 0) {
      const target = nextUsers[idx];
      if (!(BORROWER_ROLES as Role[]).includes(target.role)) {
        errors.push({
          row: rowNumber,
          message: 'Không được phép cập nhật tài khoản nội bộ (TT/PHT/AD)',
        });
        skippedCount++;
        continue;
      }
      const phoneDup = nextUsers.some((u, i) => i !== idx && u.phone === phone);
      if (phoneDup) {
        errors.push({ row: rowNumber, message: `SĐT ${phone} đã thuộc tài khoản khác` });
        skippedCount++;
        continue;
      }
      if (cccd) {
        const cccdDup = nextUsers.some((u, i) => i !== idx && u.cccd === cccd);
        if (cccdDup) {
          errors.push({ row: rowNumber, message: `Số CCCD ${cccd} đã thuộc tài khoản khác` });
          skippedCount++;
          continue;
        }
      }

      nextUsers[idx] = {
        ...target,
        name,
        phone,
        cccd: cccd || target.cccd,
        role,
        status,
        rejectReason: status === 'Bị từ chối' ? rejectReason.trim() : undefined,
        className: role === 'HSSV' ? className : undefined,
        birthYear: role === 'HSSV' ? Number(birthYearRaw) : undefined,
        dept: role === 'HSSV' ? undefined : dept,
      };
      updatedCount++;
      continue;
    }

    const cccdErr = validateCCCD(cccd);
    if (cccdErr) {
      errors.push({ row: rowNumber, message: `Tạo mới: ${cccdErr}` });
      skippedCount++;
      continue;
    }

    let finalPassword = password.trim();
    let mustChangePassword = false;
    if (!finalPassword) {
      finalPassword = SEED_PASSWORD;
      mustChangePassword = true;
    } else {
      const pwErr = validatePassword(finalPassword);
      if (pwErr) {
        errors.push({ row: rowNumber, message: pwErr });
        skippedCount++;
        continue;
      }
    }

    const nowIso = `${today}T09:00:00`;
    nextUsers.unshift({
      id: `U${Date.now()}_${rowNumber}`,
      name,
      username,
      phone,
      cccd,
      password: finalPassword,
      role,
      className: role === 'HSSV' ? className : undefined,
      birthYear: role === 'HSSV' ? Number(birthYearRaw) : undefined,
      dept: role === 'HSSV' ? undefined : dept,
      avatar: null,
      status,
      rejectReason: status === 'Bị từ chối' ? rejectReason.trim() : undefined,
      consentAt: nowIso,
      createdAt: nowIso,
      mustChangePassword,
    });
    createdCount++;
  }

  return {
    users: nextUsers,
    summary: {
      totalRows: rows.length,
      createdCount,
      updatedCount,
      skippedCount,
      errors,
    },
  };
}
