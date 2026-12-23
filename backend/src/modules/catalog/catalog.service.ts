import mongoose from 'mongoose';
import { BookModel, BookType } from './book.model.js';
import {
  CatalogOptionModel,
  CatalogOptionKind,
  canonicalBookCodeKey,
  cleanBookCode,
  cleanCatalogName,
  hasVietnameseDiacritics,
  normalizeCatalogKey,
  validateBookCodeColumnMatch,
} from './catalog-option.model.js';
import { LoanModel, OPEN_LOAN_STATUSES } from '../loans/loan.model.js';
import { assertValidObjectId, Errors } from '../../shared/errors.js';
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

const LEGACY_BOOK_TYPE_TO_VI: Record<string, string> = {
  TEXTBOOK: 'Giáo trình',
  REFERENCE: 'Tham khảo',
  NOVEL: 'Tiểu thuyết',
  OTHER: 'Khác',
};

function parseBookType(raw: string): { type?: BookType; error?: string } {
  const clean = raw.trim();
  if (!clean) return { error: 'Thiếu loại sách' };
  if (clean.length > 50) return { error: 'Loại sách tối đa 50 ký tự (BR-46)' };
  const mapped = LEGACY_BOOK_TYPE_TO_VI[clean.toUpperCase()];
  return { type: mapped ?? clean };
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

function pickCanonicalName(candidates: string[]): string {
  const cleaned = candidates.map(cleanCatalogName).filter(Boolean);
  if (cleaned.length === 0) return '';
  const withDiacritics = cleaned.find((c) => hasVietnameseDiacritics(c));
  return withDiacritics ?? cleaned[0];
}

async function resolveAndEnsureOption(
  kind: CatalogOptionKind,
  rawName: string
): Promise<string> {
  const name = cleanCatalogName(rawName);
  const normalizedKey = normalizeCatalogKey(name);
  if (!name || !normalizedKey) return name;

  const existing = await CatalogOptionModel.findOne({ kind, normalizedKey }).lean();
  if (existing) {
    return existing.name;
  }

  try {
    await CatalogOptionModel.create({ kind, name, normalizedKey });
    return name;
  } catch (err) {
    if ((err as { code?: number }).code === 11000) {
      const winner = await CatalogOptionModel.findOne({ kind, normalizedKey }).lean();
      if (winner) return winner.name;
    }
    throw err;
  }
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
      assertValidObjectId(options.cursor, 'cursor');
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
        type: LEGACY_BOOK_TYPE_TO_VI[b.type] ?? b.type,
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
    const cleanedCode = cleanBookCode(input.code);
    const colMismatch = validateBookCodeColumnMatch(cleanedCode, input.column);
    if (colMismatch) {
      throw Errors.validation(colMismatch);
    }
    const targetCodeKey = canonicalBookCodeKey(cleanedCode);
    const activeCodes = await BookModel.find({ active: true })
      .select('code')
      .lean();
    if (activeCodes.some((b) => canonicalBookCodeKey(b.code) === targetCodeKey)) {
      throw Errors.conflict('DUPLICATE_BOOK_CODE', 'Mã sách đã tồn tại (BR-44)');
    }

    const col = await resolveAndEnsureOption('COLUMN', input.column);
    const bookType = await resolveAndEnsureOption('GENRE', input.type);
    const book = await BookModel.create({
      code: cleanedCode,
      column: col,
      location: col,
      title: input.title.trim(),
      type: bookType,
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
    assertValidObjectId(bookId, 'bookId');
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

    const effectiveCode =
      updates.code !== undefined ? cleanBookCode(updates.code) : existing.code;
    const effectiveColumn =
      updates.column !== undefined ? updates.column : existing.column;

    if (updates.code !== undefined || updates.column !== undefined) {
      const colMismatch = validateBookCodeColumnMatch(
        effectiveCode,
        effectiveColumn
      );
      if (colMismatch) {
        throw Errors.validation(colMismatch);
      }
    }

    if (updates.code !== undefined) {
      const targetCodeKey = canonicalBookCodeKey(effectiveCode);
      const otherBooks = await BookModel.find({
        _id: { $ne: existing._id },
        active: true,
      })
        .select('code')
        .lean();
      if (otherBooks.some((b) => canonicalBookCodeKey(b.code) === targetCodeKey)) {
        throw Errors.conflict('DUPLICATE_BOOK_CODE', 'Mã sách đã tồn tại (BR-44)');
      }
      setFields.code = effectiveCode;
    }

    if (updates.column !== undefined) {
      const col = await resolveAndEnsureOption('COLUMN', updates.column);
      setFields.column = col;
      setFields.location = col;
    }
    if (updates.title !== undefined) setFields.title = updates.title.trim();
    if (updates.type !== undefined) {
      setFields.type = await resolveAndEnsureOption('GENRE', updates.type);
    }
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
        type: LEGACY_BOOK_TYPE_TO_VI[b.type] ?? b.type,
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

    const hasColumn = hasBookHeader(headers, ['cot', 'column', 'vi tri', 'location', 'ke', 'ke sach']);
    const hasCode = hasBookHeader(headers, ['ma sach', 'ma', 'code']);
    const hasTitle = hasBookHeader(headers, ['ten sach', 'ten', 'title']);
    const hasType = hasBookHeader(headers, ['loai sach', 'loai', 'type', 'the loai']);
    const hasTotal = hasBookHeader(headers, ['so luong', 'total', 'totalcopies', 'sl']);
    if (!hasColumn || !hasCode || !hasTitle || !hasType || !hasTotal) {
      throw Errors.validation(
        'Thiếu cột bắt buộc trong tệp Excel (cần có: Cột, Mã sách, Tên sách, Loại sách, Số lượng)'
      );
    }

    const existingBooks = await BookModel.find({})
      .select('_id legacyId code active')
      .lean();
    const idMap = new Map<
      string,
      { _id: mongoose.Types.ObjectId; code: string; active: boolean }
    >();
    const legacyIdMap = new Map<
      string,
      { _id: mongoose.Types.ObjectId; code: string; active: boolean }
    >();
    const codeMap = new Map<string, string>();

    for (const b of existingBooks) {
      const idStr = String(b._id);
      const entry = {
        _id: b._id as mongoose.Types.ObjectId,
        code: b.code || '',
        active: Boolean(b.active),
      };
      idMap.set(idStr, entry);
      if (b.legacyId) {
        legacyIdMap.set(b.legacyId, entry);
      }
      if (b.active && b.code) {
        codeMap.set(canonicalBookCodeKey(b.code), idStr);
      }
    }

    const openCounts = await LoanModel.aggregate([
      { $match: { status: { $in: OPEN_LOAN_STATUSES } } },
      { $group: { _id: '$bookId', count: { $sum: 1 } } },
    ]);
    const openLoansMap = new Map<string, number>(
      openCounts.map((row) => [String(row._id), row.count])
    );

    const existingOptions = await CatalogOptionModel.find({}).lean();
    const columnOptionMap = new Map<string, string>();
    const genreOptionMap = new Map<string, string>();
    for (const opt of existingOptions) {
      const key = opt.normalizedKey || normalizeCatalogKey(opt.name);
      if (!key) continue;
      if (opt.kind === 'COLUMN') columnOptionMap.set(key, opt.name);
      else genreOptionMap.set(key, opt.name);
    }
    const newOptionDocs: Array<{
      kind: CatalogOptionKind;
      name: string;
      normalizedKey: string;
    }> = [];
    const resolveImportOption = (kind: CatalogOptionKind, raw: string): string => {
      const cleaned = cleanCatalogName(raw);
      const key = normalizeCatalogKey(cleaned);
      if (!cleaned || !key) return cleaned;
      const map = kind === 'COLUMN' ? columnOptionMap : genreOptionMap;
      const found = map.get(key);
      if (found) return found;
      map.set(key, cleaned);
      newOptionDocs.push({ kind, name: cleaned, normalizedKey: key });
      return cleaned;
    };

    const errors: ImportRowError[] = [];
    const bulkOps: Record<string, unknown>[] = [];
    let createdCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;

    for (const { rowNumber, values } of rows) {
      const idRaw = pickBookField(values, ['id']);
      const column = pickBookField(values, ['cot', 'column', 'vi tri', 'location', 'ke', 'ke sach']);
      const code = pickBookField(values, ['ma sach', 'ma', 'code']);
      const title = pickBookField(values, ['ten sach', 'ten', 'title']);
      const typeRaw = pickBookField(values, ['loai sach', 'loai', 'type', 'the loai']);
      const totalRaw = pickBookField(values, ['so luong', 'total', 'totalcopies', 'sl']);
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
      const cleanedCode = cleanBookCode(code);
      const colMismatch = validateBookCodeColumnMatch(cleanedCode, column);
      if (colMismatch) {
        errors.push({ row: rowNumber, message: colMismatch });
        skippedCount++;
        continue;
      }
      const codeLower = canonicalBookCodeKey(cleanedCode);
      const canonicalColumn = resolveImportOption('COLUMN', column);
      const canonicalType = resolveImportOption('GENRE', parsedType.type);

      let existing = idRaw
        ? idMap.get(idRaw) ?? legacyIdMap.get(idRaw) ?? null
        : null;
      if (!existing) {
        const ownerId = codeMap.get(codeLower);
        if (ownerId && ownerId.startsWith('__new_')) {
          errors.push({
            row: rowNumber,
            message: `Mã sách "${code}" bị trùng lặp trong tệp Excel`,
          });
          skippedCount++;
          continue;
        }
        if (ownerId) {
          existing = idMap.get(ownerId) ?? null;
        }
      }

      if (existing) {
        const existingIdStr = String(existing._id);
        const ownerId = codeMap.get(codeLower);
        if (ownerId && ownerId !== existingIdStr) {
          errors.push({
            row: rowNumber,
            message: `Mã sách "${code}" đã thuộc về đầu sách khác`,
          });
          skippedCount++;
          continue;
        }

        const openLoans = openLoansMap.get(existingIdStr) ?? 0;
        if (totalCopies < openLoans) {
          errors.push({
            row: rowNumber,
            message: `Số lượng (${totalCopies}) không được nhỏ hơn số giao dịch đang mở (${openLoans}) (BR-30)`,
          });
          skippedCount++;
          continue;
        }

        const oldCodeLower = canonicalBookCodeKey(existing.code);
        if (oldCodeLower && oldCodeLower !== codeLower && codeMap.get(oldCodeLower) === existingIdStr) {
          codeMap.delete(oldCodeLower);
        }
        codeMap.set(codeLower, existingIdStr);
        existing.code = cleanedCode;
        existing.active = true;

        bulkOps.push({
          updateOne: {
            filter: { _id: existing._id },
            update: {
              $set: {
                code: cleanedCode,
                column: canonicalColumn,
                location: canonicalColumn,
                title,
                type: canonicalType,
                totalCopies,
                note,
                active: true,
              },
            },
          },
        });
        updatedCount++;
        continue;
      }

      codeMap.set(codeLower, `__new_${rowNumber}`);
      bulkOps.push({
        insertOne: {
          document: {
            code: cleanedCode,
            column: canonicalColumn,
            location: canonicalColumn,
            title,
            type: canonicalType,
            totalCopies,
            note,
            active: true,
          },
        },
      });
      createdCount++;
    }

    if (newOptionDocs.length > 0) {
      await CatalogOptionModel.bulkWrite(
        newOptionDocs.map((doc) => ({
          updateOne: {
            filter: { kind: doc.kind, normalizedKey: doc.normalizedKey },
            update: { $setOnInsert: doc },
            upsert: true,
          },
        })) as any,
        { ordered: false }
      );
    }

    const CHUNK_SIZE = 1000;
    for (let i = 0; i < bulkOps.length; i += CHUNK_SIZE) {
      const chunk = bulkOps.slice(i, i + CHUNK_SIZE);
      await BookModel.bulkWrite(chunk as any, { ordered: false });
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

  async bulkUpdateBooks(
    bookIds: string[],
    updates: {
      column?: string;
      type?: BookType;
      totalCopies?: number;
      note?: string;
    },
    actorId: string,
    actorRole: Role
  ): Promise<{ updatedCount: number; skippedCount: number }> {
    const uniqueIds = Array.from(new Set(bookIds));
    const hasFields =
      updates.column !== undefined ||
      updates.type !== undefined ||
      updates.totalCopies !== undefined ||
      updates.note !== undefined;
    if (!hasFields) {
      throw Errors.validation('Vui lòng chọn ít nhất một trường để cập nhật');
    }

    const validObjectIds = uniqueIds
      .filter((id) => mongoose.Types.ObjectId.isValid(id))
      .map((id) => new mongoose.Types.ObjectId(id));

    if (validObjectIds.length === 0) {
      return { updatedCount: 0, skippedCount: uniqueIds.length };
    }

    const found = await BookModel.find({
      _id: { $in: validObjectIds },
      active: true,
    })
      .select('_id')
      .lean();
    const foundIds = found.map((b) => b._id as mongoose.Types.ObjectId);

    let eligibleIds = foundIds;
    if (updates.totalCopies !== undefined && foundIds.length > 0) {
      const openCounts = await LoanModel.aggregate([
        {
          $match: {
            bookId: { $in: foundIds },
            status: { $in: OPEN_LOAN_STATUSES },
          },
        },
        { $group: { _id: '$bookId', count: { $sum: 1 } } },
      ]);
      const openMap = new Map<string, number>(
        openCounts.map((row) => [String(row._id), row.count])
      );
      eligibleIds = foundIds.filter(
        (id) => updates.totalCopies! >= (openMap.get(String(id)) ?? 0)
      );
    }

    const setFields: Record<string, unknown> = {};
    if (updates.column !== undefined) {
      const col = await resolveAndEnsureOption('COLUMN', updates.column);
      setFields.column = col;
      setFields.location = col;
    }
    if (updates.type !== undefined) {
      setFields.type = await resolveAndEnsureOption('GENRE', updates.type);
    }
    if (updates.totalCopies !== undefined) setFields.totalCopies = updates.totalCopies;
    if (updates.note !== undefined) setFields.note = updates.note.trim();

    const CHUNK_SIZE = 1000;
    for (let i = 0; i < eligibleIds.length; i += CHUNK_SIZE) {
      const chunk = eligibleIds.slice(i, i + CHUNK_SIZE);
      await BookModel.updateMany({ _id: { $in: chunk } }, { $set: setFields });
    }

    const updatedCount = eligibleIds.length;
    const skippedCount = uniqueIds.length - updatedCount;

    await auditService.log({
      actorId,
      actorRole,
      action: 'BOOKS_BULK_UPDATED',
      targetType: 'Book',
      targetId: `updated:${updatedCount}`,
      reason: skippedCount > 0 ? `Bỏ qua ${skippedCount} đầu sách` : undefined,
    });

    return { updatedCount, skippedCount };
  },

  async bulkDeleteBooks(
    bookIds: string[],
    actorId: string,
    actorRole: Role
  ): Promise<{ deletedCount: number; skippedCount: number }> {
    const uniqueIds = Array.from(new Set(bookIds));
    const validObjectIds = uniqueIds
      .filter((id) => mongoose.Types.ObjectId.isValid(id))
      .map((id) => new mongoose.Types.ObjectId(id));

    if (validObjectIds.length === 0) {
      return { deletedCount: 0, skippedCount: uniqueIds.length };
    }

    const found = await BookModel.find({
      _id: { $in: validObjectIds },
      active: true,
    })
      .select('_id')
      .lean();
    const foundIds = found.map((b) => b._id as mongoose.Types.ObjectId);

    let eligibleIds = foundIds;
    if (foundIds.length > 0) {
      const openCounts = await LoanModel.aggregate([
        {
          $match: {
            bookId: { $in: foundIds },
            status: { $in: OPEN_LOAN_STATUSES },
          },
        },
        { $group: { _id: '$bookId', count: { $sum: 1 } } },
      ]);
      const openMap = new Map<string, number>(
        openCounts.map((row) => [String(row._id), row.count])
      );
      eligibleIds = foundIds.filter(
        (id) => (openMap.get(String(id)) ?? 0) === 0
      );
    }

    const CHUNK_SIZE = 1000;
    for (let i = 0; i < eligibleIds.length; i += CHUNK_SIZE) {
      const chunk = eligibleIds.slice(i, i + CHUNK_SIZE);
      await BookModel.updateMany(
        { _id: { $in: chunk } },
        { $set: { active: false } }
      );
    }

    const deletedCount = eligibleIds.length;
    const skippedCount = uniqueIds.length - deletedCount;

    await auditService.log({
      actorId,
      actorRole,
      action: 'BOOKS_BULK_DELETED',
      targetType: 'Book',
      targetId: `deleted:${deletedCount}`,
      reason: skippedCount > 0 ? `Bỏ qua ${skippedCount} sách còn giao dịch mở` : undefined,
    });

    return { deletedCount, skippedCount };
  },

  async deduplicateAndSyncOptions(actor?: { actorId: string; actorRole: Role }) {
    const [existingOptions, activeBooks] = await Promise.all([
      CatalogOptionModel.find({}).sort({ _id: 1 }).lean(),
      BookModel.find({ active: true }).select('_id column location type').lean(),
    ]);

    let removedColumns = 0;
    let removedGenres = 0;
    const optionIdsToDelete: mongoose.Types.ObjectId[] = [];
    const optionUpdates: Record<string, unknown>[] = [];
    const optionsToInsert: Array<{
      kind: CatalogOptionKind;
      name: string;
      normalizedKey: string;
    }> = [];
    const canonicalMaps: Record<CatalogOptionKind, Map<string, string>> = {
      COLUMN: new Map<string, string>(),
      GENRE: new Map<string, string>(),
    };

    for (const kind of ['COLUMN', 'GENRE'] as CatalogOptionKind[]) {
      const groups = new Map<string, typeof existingOptions>();
      for (const opt of existingOptions) {
        if (opt.kind !== kind) continue;
        const key = normalizeCatalogKey(opt.name);
        if (!key) {
          optionIdsToDelete.push(opt._id as mongoose.Types.ObjectId);
          if (kind === 'COLUMN') removedColumns++;
          else removedGenres++;
          continue;
        }
        const list = groups.get(key) ?? [];
        list.push(opt);
        groups.set(key, list);
      }

      for (const [key, list] of groups.entries()) {
        const winner =
          list.find((o) => hasVietnameseDiacritics(o.name)) ?? list[0];
        const cleanWinnerName = cleanCatalogName(winner.name);
        canonicalMaps[kind].set(key, cleanWinnerName);

        if (winner.name !== cleanWinnerName || winner.normalizedKey !== key) {
          optionUpdates.push({
            updateOne: {
              filter: { _id: winner._id },
              update: {
                $set: { name: cleanWinnerName, normalizedKey: key },
              },
            },
          });
        }

        for (const item of list) {
          if (String(item._id) !== String(winner._id)) {
            optionIdsToDelete.push(item._id as mongoose.Types.ObjectId);
            if (kind === 'COLUMN') removedColumns++;
            else removedGenres++;
          }
        }
      }

      // Collect book values missing from CatalogOptionModel
      const bookVariants = new Map<string, string[]>();
      for (const b of activeBooks) {
        const rawVal =
          kind === 'COLUMN'
            ? b.column || b.location || ''
            : LEGACY_BOOK_TYPE_TO_VI[b.type] ?? b.type ?? '';
        const cleaned = cleanCatalogName(rawVal);
        const key = normalizeCatalogKey(cleaned);
        if (!cleaned || !key) continue;
        if (!canonicalMaps[kind].has(key)) {
          const variants = bookVariants.get(key) ?? [];
          variants.push(cleaned);
          bookVariants.set(key, variants);
        }
      }

      for (const [key, variants] of bookVariants.entries()) {
        const canonical = pickCanonicalName(variants);
        if (!canonical) continue;
        canonicalMaps[kind].set(key, canonical);
        optionsToInsert.push({ kind, name: canonical, normalizedKey: key });
      }
    }

    if (optionIdsToDelete.length > 0) {
      await CatalogOptionModel.deleteMany({ _id: { $in: optionIdsToDelete } });
    }
    if (optionUpdates.length > 0) {
      await CatalogOptionModel.bulkWrite(optionUpdates as any, { ordered: false });
    }
    if (optionsToInsert.length > 0) {
      await CatalogOptionModel.bulkWrite(
        optionsToInsert.map((doc) => ({
          updateOne: {
            filter: { kind: doc.kind, normalizedKey: doc.normalizedKey },
            update: { $setOnInsert: doc },
            upsert: true,
          },
        })) as any,
        { ordered: false }
      );
    }

    const bookBulkOps: Record<string, unknown>[] = [];
    for (const b of activeBooks) {
      const colRaw = b.column || b.location || '';
      const colKey = normalizeCatalogKey(colRaw);
      const canonicalCol = colKey ? canonicalMaps.COLUMN.get(colKey) : undefined;

      const typeRaw = LEGACY_BOOK_TYPE_TO_VI[b.type] ?? b.type ?? '';
      const typeKey = normalizeCatalogKey(typeRaw);
      const canonicalType = typeKey ? canonicalMaps.GENRE.get(typeKey) : undefined;

      const setFields: Record<string, unknown> = {};
      if (canonicalCol && (b.column !== canonicalCol || b.location !== canonicalCol)) {
        setFields.column = canonicalCol;
        setFields.location = canonicalCol;
      }
      if (canonicalType && b.type !== canonicalType) {
        setFields.type = canonicalType;
      }
      if (Object.keys(setFields).length > 0) {
        bookBulkOps.push({
          updateOne: {
            filter: { _id: b._id },
            update: { $set: setFields },
          },
        });
      }
    }

    const CHUNK_SIZE = 1000;
    for (let i = 0; i < bookBulkOps.length; i += CHUNK_SIZE) {
      await BookModel.bulkWrite(bookBulkOps.slice(i, i + CHUNK_SIZE) as any, {
        ordered: false,
      });
    }

    if (actor) {
      await auditService.log({
        actorId: actor.actorId,
        actorRole: actor.actorRole,
        action: 'CATALOG_OPTIONS_DEDUPLICATED',
        targetType: 'CatalogOption',
        targetId: `removed:${removedColumns + removedGenres}`,
        reason: `Cột xóa trùng: ${removedColumns}, Thể loại xóa trùng: ${removedGenres}, Sách chuẩn hóa: ${bookBulkOps.length}`,
      });
    }

    return {
      removedColumns,
      removedGenres,
      updatedBooks: bookBulkOps.length,
    };
  },

  async listCatalogOptions() {
    await this.deduplicateAndSyncOptions();
    const [options, activeBooks] = await Promise.all([
      CatalogOptionModel.find({}).lean(),
      BookModel.find({ active: true }).select('column location type').lean(),
    ]);

    const colCounts = new Map<string, number>();
    const genreCounts = new Map<string, number>();
    for (const b of activeBooks) {
      const colKey = normalizeCatalogKey(b.column || b.location || '');
      if (colKey) colCounts.set(colKey, (colCounts.get(colKey) ?? 0) + 1);
      const genreKey = normalizeCatalogKey(LEGACY_BOOK_TYPE_TO_VI[b.type] ?? b.type ?? '');
      if (genreKey) genreCounts.set(genreKey, (genreCounts.get(genreKey) ?? 0) + 1);
    }

    const columns = options
      .filter((o) => o.kind === 'COLUMN')
      .map((o) => ({
        _id: o._id,
        kind: o.kind,
        name: o.name,
        normalizedKey: o.normalizedKey,
        bookCount: colCounts.get(o.normalizedKey) ?? 0,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, 'vi'));

    const genres = options
      .filter((o) => o.kind === 'GENRE')
      .map((o) => ({
        _id: o._id,
        kind: o.kind,
        name: o.name,
        normalizedKey: o.normalizedKey,
        bookCount: genreCounts.get(o.normalizedKey) ?? 0,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, 'vi'));

    return { columns, genres };
  },

  async createCatalogOption(
    kind: CatalogOptionKind,
    rawName: string,
    actorId: string,
    actorRole: Role
  ) {
    const name = cleanCatalogName(rawName);
    if (!name || name.length > 50) {
      throw Errors.validation('Tên cột/thể loại phải từ 1 đến 50 ký tự');
    }
    const normalizedKey = normalizeCatalogKey(name);
    if (!normalizedKey) {
      throw Errors.validation('Tên cột/thể loại không hợp lệ');
    }

    const existing = await CatalogOptionModel.findOne({
      kind,
      normalizedKey,
    }).lean();
    if (existing) {
      throw Errors.conflict(
        'DUPLICATE_CATALOG_OPTION',
        kind === 'COLUMN'
          ? `Cột "${existing.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`
          : `Thể loại "${existing.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`
      );
    }

    const created = await CatalogOptionModel.create({
      kind,
      name,
      normalizedKey,
    });

    await auditService.log({
      actorId,
      actorRole,
      action: 'CATALOG_OPTION_CREATED',
      targetType: 'CatalogOption',
      targetId: `${kind}:${name}`,
    });

    return {
      _id: created._id,
      kind: created.kind,
      name: created.name,
      normalizedKey: created.normalizedKey,
      bookCount: 0,
    };
  },

  async updateCatalogOption(
    optionId: string,
    rawName: string,
    actorId: string,
    actorRole: Role
  ) {
    assertValidObjectId(optionId, 'optionId');
    const existing = await CatalogOptionModel.findById(optionId);
    if (!existing) throw Errors.notFound('CatalogOption');

    const name = cleanCatalogName(rawName);
    if (!name || name.length > 50) {
      throw Errors.validation('Tên cột/thể loại phải từ 1 đến 50 ký tự');
    }
    const normalizedKey = normalizeCatalogKey(name);
    if (!normalizedKey) {
      throw Errors.validation('Tên cột/thể loại không hợp lệ');
    }

    const duplicate = await CatalogOptionModel.findOne({
      kind: existing.kind,
      normalizedKey,
      _id: { $ne: existing._id },
    }).lean();
    if (duplicate) {
      throw Errors.conflict(
        'DUPLICATE_CATALOG_OPTION',
        existing.kind === 'COLUMN'
          ? `Cột "${duplicate.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`
          : `Thể loại "${duplicate.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`
      );
    }

    const oldName = existing.name;
    const oldKey = existing.normalizedKey;

    const activeBooks = await BookModel.find({ active: true })
      .select('_id column location type')
      .lean();
    const matchingBookIds = activeBooks
      .filter((b) => {
        const val =
          existing.kind === 'COLUMN'
            ? b.column || b.location || ''
            : LEGACY_BOOK_TYPE_TO_VI[b.type] ?? b.type ?? '';
        return normalizeCatalogKey(val) === oldKey;
      })
      .map((b) => b._id);

    if (matchingBookIds.length > 0) {
      const CHUNK_SIZE = 1000;
      const setFields =
        existing.kind === 'COLUMN'
          ? { column: name, location: name }
          : { type: name };
      for (let i = 0; i < matchingBookIds.length; i += CHUNK_SIZE) {
        await BookModel.updateMany(
          { _id: { $in: matchingBookIds.slice(i, i + CHUNK_SIZE) } },
          { $set: setFields }
        );
      }
    }

    existing.name = name;
    existing.normalizedKey = normalizedKey;
    await existing.save();

    await auditService.log({
      actorId,
      actorRole,
      action: 'CATALOG_OPTION_UPDATED',
      targetType: 'CatalogOption',
      targetId: `${existing.kind}:${oldName}->${name}`,
      reason: `Cập nhật ${matchingBookIds.length} đầu sách`,
    });

    return {
      _id: existing._id,
      kind: existing.kind,
      name: existing.name,
      normalizedKey: existing.normalizedKey,
      bookCount: matchingBookIds.length,
    };
  },

  async deleteCatalogOption(
    optionId: string,
    actorId: string,
    actorRole: Role
  ) {
    assertValidObjectId(optionId, 'optionId');
    const existing = await CatalogOptionModel.findById(optionId);
    if (!existing) throw Errors.notFound('CatalogOption');

    const activeBooks = await BookModel.find({ active: true })
      .select('column location type')
      .lean();
    const bookCount = activeBooks.filter((b) => {
      const val =
        existing.kind === 'COLUMN'
          ? b.column || b.location || ''
          : LEGACY_BOOK_TYPE_TO_VI[b.type] ?? b.type ?? '';
      return normalizeCatalogKey(val) === existing.normalizedKey;
    }).length;

    if (bookCount > 0) {
      throw Errors.conflict(
        'CATALOG_OPTION_IN_USE',
        `Không thể xóa "${existing.name}" vì đang có ${bookCount} đầu sách sử dụng. Hãy sửa tên hoặc chuyển sách trước.`
      );
    }

    await CatalogOptionModel.deleteOne({ _id: existing._id });

    await auditService.log({
      actorId,
      actorRole,
      action: 'CATALOG_OPTION_DELETED',
      targetType: 'CatalogOption',
      targetId: `${existing.kind}:${existing.name}`,
    });

    return { deleted: true };
  },
};
