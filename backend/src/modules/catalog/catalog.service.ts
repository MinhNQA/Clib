import { BookModel, BookType } from './book.model.js';
import { LoanModel, OPEN_LOAN_STATUSES } from '../loans/loan.model.js';
import { Errors } from '../../shared/errors.js';
import { auditService } from '../audit/audit.service.js';
import { Role } from '../accounts/user.model.js';

function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
};
