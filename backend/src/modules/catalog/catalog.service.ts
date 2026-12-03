import { BookModel, BookType } from './book.model.js';
import { LoanModel, OPEN_LOAN_STATUSES } from '../loans/loan.model.js';
import { Errors } from '../../shared/errors.js';
import { auditService } from '../audit/audit.service.js';
import { Role } from '../accounts/user.model.js';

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
      query.title = { $regex: options.search.trim(), $options: 'i' };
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
      return {
        ...b,
        availableCopies: Math.max(0, b.totalCopies - openLoans),
      };
    });

    return { data, nextCursor };
  },

  async createBook(
    input: {
      title: string;
      type: BookType;
      location: string;
      totalCopies: number;
    },
    actorId: string,
    actorRole: Role
  ) {
    const book = await BookModel.create({
      title: input.title,
      type: input.type,
      location: input.location,
      totalCopies: input.totalCopies,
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
      title?: string;
      type?: BookType;
      location?: string;
      totalCopies?: number;
      active?: boolean;
    },
    actorId: string,
    actorRole: Role
  ) {
    const book = await BookModel.findByIdAndUpdate(
      bookId,
      { $set: updates },
      { new: true }
    );
    if (!book) throw Errors.notFound('Book');

    await auditService.log({
      actorId,
      actorRole,
      action: 'BOOK_UPDATED',
      targetType: 'Book',
      targetId: bookId,
    });

    return book;
  },
};
