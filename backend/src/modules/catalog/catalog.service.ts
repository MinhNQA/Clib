import mongoose from 'mongoose';
import { BookModel, BookType } from './book.model.js';
import { LoanModel, OPEN_LOAN_STATUSES } from '../loans/loan.model.js';
import { Errors } from '../../shared/errors.js';
import { auditService } from '../audit/audit.service.js';
import { Role } from '../accounts/user.model.js';
import {
  buildWorkbookBuffer,
  normalizeHeader,
  parseFirstSheet,
  type ExcelColumnDef,
  type ImportRowError,
  type ImportSummary,
} from '../../shared/excel.js';

const BOOK_TYPE_TO_VI: Record<BookType, string> = {
  TEXTBOOK: 'Giáo trình',
  REFERENCE: 'Tham khảo',
  NOVEL: 'Tiểu thuyết',
  OTHER: 'Khác',
};

function parseBookType(raw: string): { type?: BookType; error?: string } {
  const key = normalizeHeader(raw);
  if (!key) return { error: 'Thiếu loại sách' };
  if (key === 'giao trinh' || key === 'textbook') return { type: 'TEXTBOOK' };
  if (key === 'tham khao' || key === 'reference') return { type: 'REFERENCE' };
  if (key === 'tieu thuyet' || key === 'novel') return { type: 'NOVEL' };
  if (key === 'khac' || key === 'other') return { type: 'OTHER' };
  return { error: `Loại sách không hợp lệ: "${raw}"` };
}

function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function pickBookField(values: Record<string, string>, aliases: string[]): string {
  for (const alias of aliases) {
    if (values[alias] !== undefined && values[alias] !== '') {
      return values[alias];
    }
  }
  return '';
}

function hasBookHeader(headers: string[], aliases: string[]): boolean {
  return aliases.some((a) => headers.includes(a));
}

export const catalogService = {
  async listBooks(options: {
    search?: string;
    activeOnly?: boolean;
    limit?: number;
    cursor?: string;
  }) {
    const limit = options.limit ?? 50;
    const query: Record<string, unknown> = {};
    if (options.activeOnly) {
      query.active = true;
    }
    if (options.search) {
      const rx = { $regex: escapeRegex(options.search.trim()), $options: 'i' };
      query.$or = [
        { title: rx },
        { code: rx },
        { column: rx },
        { location: rx },
        { note: rx },
      ];
    }
    if (options.cursor) {
      query._id = { $lt: options.cursor };
    }

    const items = await BookModel.find(query)
      .sort({ _id: -1 })
      .limit(limit + 1)
      .lean();

    const hasMore = items.length > limit;
    const books = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? String(books[books.length - 1]._id) : null;

    const bookIds = books.map((b) => b._id);
    const openCounts = await LoanModel.aggregate([
      {
        $match: {
          bookId: { $in: bookIds },
          status: { $in: OPEN_LOAN_STATUSES },
        },
      },
      { $group: { _id: '$bookId', count: { $sum: 1 } } },
    ]);

    const countMap = new Map<string, number>(
      openCounts.map((row) => [String(row._id), row.count])
    );

    const data = books.map((b) => {
      const openLoans = countMap.get(String(b._id)) ?? 0;
      const col = b.column || b.location || '';
      const code = b.code || b.legacyId || String(b._id).slice(-6).toUpperCase();
      return {
        ...b,
        code,
        column: col,
        location: col,
        note: b.note ?? '',
        availableCopies: Math.max(0, b.totalCopies - openLoans),
      };
    });

    return { data, nextCursor };
  },

  async createBook(
    input: {
      code: string;
      column: string;
      title: string;
      type: BookType;
      totalCopies: number;
      note?: string;
    },
    actorId: string,
    actorRole: Role
  ) {
    const trimmedCode = input.code.trim();
    const duplicate = await BookModel.findOne({
      active: true,
      code: { $regex: `^${escapeRegex(trimmedCode)}$`, $options: 'i' },
    }).lean();
    if (duplicate) {
      throw Errors.conflict('DUPLICATE_BOOK_CODE', 'Book code already exists');
    }

    const col = input.column.trim();
    const book = await BookModel.create({
      code: trimmedCode,
      column: col,
      location: col,
      title: input.title.trim(),
      type: input.type,
      totalCopies: input.totalCopies,
      note: (input.note ?? '').trim(),
      active: true,
    });

    await auditService.log({
      actorId,
      actorRole,
      action: 'BOOK_CREATED',
      targetType: 'Book',
      targetId: String(book._id),
    });

    return book;
  },

  async updateBook(
    bookId: string,
    updates: {
      code?: string;
      column?: string;
      title?: string;
      type?: BookType;
      totalCopies?: number;
      note?: string;
      active?: boolean;
    },
    actorId: string,
    actorRole: Role
  ) {
    const existing = await BookModel.findById(bookId);
    if (!existing) throw Errors.notFound('Book');

    const openLoans = await LoanModel.countDocuments({
      bookId: existing._id,
      status: { $in: OPEN_LOAN_STATUSES },
    });

    if (updates.active === false && openLoans > 0) {
      throw Errors.conflict(
        'BOOK_HAS_OPEN_LOANS',
        'Cannot delete book while open loans exist'
      );
    }

    if (updates.totalCopies !== undefined && updates.totalCopies < openLoans) {
      throw Errors.conflict(
        'TOTAL_BELOW_OPEN_LOANS',
        'Total copies cannot be less than open loans count'
      );
    }

    const setFields: Record<string, unknown> = {};

    if (updates.code !== undefined) {
      const trimmedCode = updates.code.trim();
      const duplicate = await BookModel.findOne({
        _id: { $ne: existing._id },
        active: true,
        code: { $regex: `^${escapeRegex(trimmedCode)}$`, $options: 'i' },
      }).lean();
      if (duplicate) {
        throw Errors.conflict('DUPLICATE_BOOK_CODE', 'Book code already exists');
      }
      setFields.code = trimmedCode;
    }

    if (updates.column !== undefined) {
      const col = updates.column.trim();
      setFields.column = col;
      setFields.location = col;
    }
    if (updates.title !== undefined) setFields.title = updates.title.trim();
    if (updates.type !== undefined) setFields.type = updates.type;
    if (updates.totalCopies !== undefined) setFields.totalCopies = updates.totalCopies;
    if (updates.note !== undefined) setFields.note = updates.note.trim();
    if (updates.active !== undefined) setFields.active = updates.active;

    const book = await BookModel.findByIdAndUpdate(
      bookId,
      { $set: setFields },
      { new: true }
    );
    if (!book) throw Errors.notFound('Book');

    await auditService.log({
      actorId,
      actorRole,
      action: updates.active === false ? 'BOOK_DELETED' : 'BOOK_UPDATED',
      targetType: 'Book',
      targetId: bookId,
    });

    return book;
  },

  async exportBooksExcel(options: {
    template?: boolean;
    actorId: string;
    actorRole: Role;
  }): Promise<Buffer> {
    if (options.template) {
      const templateColumns: ExcelColumnDef[] = [
        { header: 'Cột', key: 'column', width: 18 },
        { header: 'Mã sách', key: 'code', width: 18 },
        { header: 'Tên sách', key: 'title', width: 34 },
        { header: 'Loại sách', key: 'type', width: 18 },
        { header: 'Số lượng', key: 'totalCopies', width: 12 },
        { header: 'Ghi chú', key: 'note', width: 30 },
      ];
      const sampleRows = [
        {
          column: 'Cột A1',
          code: 'GT-101',
          title: 'Giải tích 12',
          type: 'Giáo trình',
          totalCopies: 5,
          note: 'Ấn bản mới',
        },
        {
          column: 'Cột C3',
          code: 'TT-102',
          title: 'Nhà giả kim',
          type: 'Tiểu thuyết',
          totalCopies: 3,
          note: '',
        },
      ];
      return buildWorkbookBuffer('Sach', templateColumns, sampleRows);
    }

    const columns: ExcelColumnDef[] = [
      { header: 'ID', key: 'id', width: 26 },
      { header: 'Cột', key: 'column', width: 18 },
      { header: 'Mã sách', key: 'code', width: 18 },
      { header: 'Tên sách', key: 'title', width: 34 },
      { header: 'Loại sách', key: 'type', width: 18 },
      { header: 'Số lượng', key: 'totalCopies', width: 12 },
      { header: 'Khả dụng', key: 'availableCopies', width: 12 },
      { header: 'Ghi chú', key: 'note', width: 30 },
    ];

    const books = await BookModel.find({ active: true }).sort({ _id: -1 }).lean();
    const bookIds = books.map((b) => b._id);
    const openCounts = bookIds.length
      ? await LoanModel.aggregate([
          {
            $match: {
              bookId: { $in: bookIds },
              status: { $in: OPEN_LOAN_STATUSES },
            },
          },
          { $group: { _id: '$bookId', count: { $sum: 1 } } },
        ])
      : [];

    const countMap = new Map<string, number>(
      openCounts.map((row) => [String(row._id), row.count])
    );

    const rows = books.map((b) => {
      const openLoans = countMap.get(String(b._id)) ?? 0;
      const col = b.column || b.location || '';
      const code = b.code || b.legacyId || String(b._id).slice(-6).toUpperCase();
      return {
        id: String(b._id),
        column: col,
        code,
        title: b.title,
        type: BOOK_TYPE_TO_VI[b.type as BookType] ?? b.type,
        totalCopies: b.totalCopies,
        availableCopies: Math.max(0, b.totalCopies - openLoans),
        note: b.note ?? '',
      };
    });

    await auditService.log({
      actorId: options.actorId,
      actorRole: options.actorRole,
      action: 'BOOKS_EXPORTED',
      targetType: 'Book',
      targetId: `count:${rows.length}`,
    });

    return buildWorkbookBuffer('Sach', columns, rows);
  },

  async importBooksExcel(
    buffer: Buffer,
    actorId: string,
    actorRole: Role
  ): Promise<ImportSummary> {
    const { headers, rows } = await parseFirstSheet(buffer);
    if (rows.length === 0) {
      throw Errors.validation('Tệp Excel không có dữ liệu sách để nhập');
    }

    const hasColumn = hasBookHeader(headers, ['cot', 'column', 'vi tri', 'location']);
    const hasCode = hasBookHeader(headers, ['ma sach', 'ma', 'code']);
    const hasTitle = hasBookHeader(headers, ['ten sach', 'ten', 'title']);
    const hasType = hasBookHeader(headers, ['loai sach', 'loai', 'type']);
    const hasTotal = hasBookHeader(headers, ['so luong', 'total', 'totalcopies']);
    if (!hasColumn || !hasCode || !hasTitle || !hasType || !hasTotal) {
      throw Errors.validation(
        'Thiếu cột bắt buộc trong tệp Excel (cần có: Cột, Mã sách, Tên sách, Loại sách, Số lượng)'
      );
    }

    const errors: ImportRowError[] = [];
    let createdCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;

    for (const { rowNumber, values } of rows) {
      const idRaw = pickBookField(values, ['id']);
      const column = pickBookField(values, ['cot', 'column', 'vi tri', 'location']);
      const code = pickBookField(values, ['ma sach', 'ma', 'code']);
      const title = pickBookField(values, ['ten sach', 'ten', 'title']);
      const typeRaw = pickBookField(values, ['loai sach', 'loai', 'type']);
      const totalRaw = pickBookField(values, ['so luong', 'total', 'totalcopies']);
      const note = pickBookField(values, ['ghi chu', 'note']);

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
      const totalCopies = Number(totalRaw);

      let existing = null;
      if (idRaw) {
        if (mongoose.Types.ObjectId.isValid(idRaw)) {
          existing = await BookModel.findById(idRaw);
        }
        if (!existing) {
          existing = await BookModel.findOne({ legacyId: idRaw });
        }
      }
      if (!existing) {
        existing = await BookModel.findOne({
          active: true,
          code: { $regex: `^${escapeRegex(code)}$`, $options: 'i' },
        });
      }

      if (existing) {
        const duplicateCode = await BookModel.findOne({
          _id: { $ne: existing._id },
          active: true,
          code: { $regex: `^${escapeRegex(code)}$`, $options: 'i' },
        }).lean();
        if (duplicateCode) {
          errors.push({
            row: rowNumber,
            message: `Mã sách "${code}" đã thuộc về đầu sách khác`,
          });
          skippedCount++;
          continue;
        }

        const openLoans = await LoanModel.countDocuments({
          bookId: existing._id,
          status: { $in: OPEN_LOAN_STATUSES },
        });
        if (totalCopies < openLoans) {
          errors.push({
            row: rowNumber,
            message: `Số lượng (${totalCopies}) không được nhỏ hơn số giao dịch đang mở (${openLoans}) (BR-30)`,
          });
          skippedCount++;
          continue;
        }

        existing.code = code;
        existing.column = column;
        existing.location = column;
        existing.title = title;
        existing.type = parsedType.type;
        existing.totalCopies = totalCopies;
        existing.note = note;
        existing.active = true;
        await existing.save();
        updatedCount++;
        continue;
      }

      await BookModel.create({
        code,
        column,
        location: column,
        title,
        type: parsedType.type,
        totalCopies,
        note,
        active: true,
      });
      createdCount++;
    }

    await auditService.log({
      actorId,
      actorRole,
      action: 'BOOKS_IMPORTED',
      targetType: 'Book',
      targetId: `total:${rows.length}`,
      reason: `Tạo mới: ${createdCount}, Cập nhật: ${updatedCount}, Bỏ qua: ${skippedCount}`,
    });

    return {
      totalRows: rows.length,
      createdCount,
      updatedCount,
      skippedCount,
      errors,
    };
  },
};
