import mongoose from 'mongoose';
import { LoanModel, LoanStatus, OPEN_LOAN_STATUSES } from './loan.model.js';
import { BookModel } from '../catalog/book.model.js';
import { UserModel, Role } from '../accounts/user.model.js';
import { assertValidObjectId, Errors } from '../../shared/errors.js';
import { auditService } from '../audit/audit.service.js';
import { notificationService } from '../notifications/notification.service.js';
import { HolidayModel } from '../holidays/holiday.model.js';

function normalizeLoanBookKey(value: string | undefined): string {
  return (value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

async function loadHolidayDateSet(): Promise<Set<string>> {
  const items = await HolidayModel.find({}).select('date').lean();
  return new Set(items.map((h) => h.date));
}

function computeDueDate(from: Date, holidayDates: Set<string> = new Set()): Date {
  const due = new Date(from.getTime() + 7 * 24 * 60 * 60 * 1000);
  while (
    due.getUTCDay() === 6 ||
    due.getUTCDay() === 0 ||
    holidayDates.has(due.toISOString().slice(0, 10))
  ) {
    due.setUTCDate(due.getUTCDate() + 1);
  }
  return due;
}

export function addWorkingDays(
  fromDate: Date,
  workingDays: number,
  holidayDates: Set<string> = new Set()
): string {
  const vnDate = new Date(fromDate.getTime() + 7 * 60 * 60 * 1000);
  const cur = new Date(
    Date.UTC(vnDate.getUTCFullYear(), vnDate.getUTCMonth(), vnDate.getUTCDate())
  );
  let counted = 0;
  while (counted < workingDays) {
    cur.setUTCDate(cur.getUTCDate() + 1);
    const wd = cur.getUTCDay();
    const iso = cur.toISOString().slice(0, 10);
    if (wd !== 0 && wd !== 6 && !holidayDates.has(iso)) {
      counted++;
    }
  }
  return cur.toISOString().slice(0, 10);
}

async function validateAndCreateLoan(
  borrowerId: string,
  book: { _id: any; title: string; column?: string; location?: string; totalCopies: number },
  buildLoanFields: (now: Date) => Record<string, unknown>
) {
  const session = await mongoose.startSession();
  try {
    let createdLoan: any;
    await session.withTransaction(async () => {
      const openLoans = await LoanModel.find({
        borrowerId,
        status: { $in: OPEN_LOAN_STATUSES },
      }).session(session);

      if (openLoans.length >= 2) {
        throw Errors.conflict(
          'LOAN_LIMIT_REACHED',
          'Maximum of two open loans per borrower'
        );
      }

      const now = new Date();
      const hasOverdue = openLoans.some(
        (l) => l.status === 'BORROWED' && l.dueAt && l.dueAt < now
      );
      if (hasOverdue) {
        throw Errors.conflict(
          'OVERDUE_LOAN_BLOCKS_BORROWING',
          'Overdue active loans block new borrowing requests'
        );
      }

      const targetTitleKey = normalizeLoanBookKey(book.title);
      const targetLocationKey = normalizeLoanBookKey(book.column || book.location || '');
      const duplicate = openLoans.some(
        (l) =>
          String(l.bookId) === String(book._id) ||
          (normalizeLoanBookKey(l.bookTitleSnapshot) === targetTitleKey &&
            normalizeLoanBookKey(l.bookLocationSnapshot) === targetLocationKey)
      );
      if (duplicate) {
        throw Errors.conflict(
          'DUPLICATE_OPEN_LOAN',
          'Borrower already has an open loan for this title'
        );
      }

      const bookOpenCount = await LoanModel.countDocuments({
        bookId: book._id,
        status: { $in: OPEN_LOAN_STATUSES },
      }).session(session);

      if (bookOpenCount >= book.totalCopies) {
        throw Errors.conflict(
          'NO_COPIES_AVAILABLE',
          'No available copies for this book'
        );
      }

      const [loan] = await LoanModel.create(
        [
          {
            borrowerId,
            bookId: book._id,
            bookTitleSnapshot: book.title,
            bookLocationSnapshot: book.column || book.location || '',
            requestedAt: now,
            version: 0,
            ...buildLoanFields(now),
          },
        ],
        { session }
      );
      createdLoan = loan;
    });
    return createdLoan;
  } finally {
    await session.endSession();
  }
}

export const loansService = {
  async createRequest(borrowerId: string, bookId: string) {
    assertValidObjectId(bookId, 'bookId');
    const user = await UserModel.findById(borrowerId);
    if (!user) throw Errors.notFound('User');
    if (user.status !== 'APPROVED' || user.isLocked) {
      throw Errors.conflict(
        'BORROWER_INELIGIBLE',
        'Only approved and unlocked borrowers can request loans'
      );
    }

    const book = await BookModel.findOne({ _id: bookId, active: true });
    if (!book) throw Errors.notFound('Book');

    const createdLoan = await validateAndCreateLoan(borrowerId, book, () => ({
      status: 'PENDING_BORROW',
    }));

    await auditService.log({
      actorId: borrowerId,
      actorRole: user.role,
      action: 'LOAN_REQUESTED',
      targetType: 'Loan',
      targetId: String(createdLoan._id),
    });

    const librarians = await UserModel.find({ role: 'TT', isLocked: false })
      .select('_id')
      .lean();
    await Promise.all(
      librarians.map((tt) =>
        notificationService.notify(
          String(tt._id),
          'LOAN_REQUESTED',
          `${user.name} gửi yêu cầu mượn sách "${book.title}".`,
          'loans'
        )
      )
    );

    return createdLoan;
  },

  async createForBorrower(staffId: string, borrowerId: string, bookId: string) {
    assertValidObjectId(borrowerId, 'borrowerId');
    assertValidObjectId(bookId, 'bookId');
    const user = await UserModel.findById(borrowerId);
    if (!user) throw Errors.notFound('User');
    if (
      !['HSSV', 'CB', 'NV', 'GV'].includes(user.role) ||
      user.status !== 'APPROVED' ||
      user.isLocked
    ) {
      throw Errors.conflict(
        'BORROWER_INELIGIBLE',
        'Only approved and unlocked borrowers can borrow books'
      );
    }

    const book = await BookModel.findOne({ _id: bookId, active: true });
    if (!book) throw Errors.notFound('Book');

    const holidayDates = await loadHolidayDateSet();
    const createdLoan = await validateAndCreateLoan(borrowerId, book, (now) => ({
      status: 'BORROWED',
      borrowedAt: now,
      dueAt: computeDueDate(now, holidayDates),
      approvedBy: staffId,
    }));

    await auditService.log({
      actorId: staffId,
      actorRole: 'TT',
      action: 'LOAN_CREATED_BY_STAFF',
      targetType: 'Loan',
      targetId: String(createdLoan._id),
    });

    await notificationService.notify(
      String(user._id),
      'LOAN_APPROVED',
      `Thủ thư đã tạo phiếu mượn sách "${book.title}" cho bạn.`,
      'loans'
    );

    return createdLoan;
  },

  async listForBorrower(borrowerId: string, limit = 50, cursor?: string) {
    const query: Record<string, unknown> = { borrowerId };
    if (cursor) {
      assertValidObjectId(cursor, 'cursor');
      query._id = { $lt: cursor };
    }

    const items = await LoanModel.find(query)
      .sort({ requestedAt: -1, _id: -1 })
      .limit(limit + 1)
      .lean();

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? String(data[data.length - 1]._id) : null;
    return { data, nextCursor };
  },

  async listForStaff(status?: LoanStatus, limit = 50, cursor?: string) {
    const query: Record<string, unknown> = {};
    if (status) query.status = status;
    if (cursor) {
      assertValidObjectId(cursor, 'cursor');
      query._id = { $lt: cursor };
    }

    const items = await LoanModel.find(query)
      .sort({ requestedAt: -1, _id: -1 })
      .limit(limit + 1)
      .lean();

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? String(data[data.length - 1]._id) : null;
    return { data, nextCursor };
  },

  async cancelPending(loanId: string, borrowerId: string, actorRole: Role = 'HSSV') {
    assertValidObjectId(loanId, 'loanId');
    const updated = await LoanModel.findOneAndUpdate(
      { _id: loanId, borrowerId, status: 'PENDING_BORROW' },
      { $set: { status: 'CANCELLED' }, $inc: { version: 1 } },
      { new: true }
    );
    if (!updated) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Loan cannot be cancelled in its current state'
      );
    }

    await auditService.log({
      actorId: borrowerId,
      actorRole,
      action: 'LOAN_CANCELLED',
      targetType: 'Loan',
      targetId: loanId,
    });

    return updated;
  },

  async requestReturn(loanId: string, borrowerId: string, actorRole: Role = 'HSSV') {
    assertValidObjectId(loanId, 'loanId');
    const updated = await LoanModel.findOneAndUpdate(
      { _id: loanId, borrowerId, status: 'BORROWED' },
      {
        $set: { status: 'PENDING_RETURN', returnRequestedAt: new Date() },
        $inc: { version: 1 },
      },
      { new: true }
    );
    if (!updated) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Return can only be requested for an active borrowed loan'
      );
    }

    await auditService.log({
      actorId: borrowerId,
      actorRole,
      action: 'LOAN_RETURN_REQUESTED',
      targetType: 'Loan',
      targetId: loanId,
    });

    const librarians = await UserModel.find({ role: 'TT', isLocked: false })
      .select('_id')
      .lean();
    await Promise.all(
      librarians.map((tt) =>
        notificationService.notify(
          String(tt._id),
          'LOAN_RETURN_REQUESTED',
          `Có yêu cầu trả sách "${updated.bookTitleSnapshot}" chờ xác nhận.`,
          'loans'
        )
      )
    );

    return updated;
  },

  async approveBorrow(loanId: string, staffId: string) {
    assertValidObjectId(loanId, 'loanId');
    const holidayDates = await loadHolidayDateSet();
    const now = new Date();
    const dueAt = computeDueDate(now, holidayDates);

    const updated = await LoanModel.findOneAndUpdate(
      { _id: loanId, status: 'PENDING_BORROW' },
      {
        $set: {
          status: 'BORROWED',
          borrowedAt: now,
          dueAt,
          approvedBy: staffId,
        },
        $inc: { version: 1 },
      },
      { new: true }
    );
    if (!updated) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Loan is not in PENDING_BORROW state'
      );
    }

    await auditService.log({
      actorId: staffId,
      actorRole: 'TT',
      action: 'LOAN_APPROVED',
      targetType: 'Loan',
      targetId: loanId,
    });

    await notificationService.notify(
      String(updated.borrowerId),
      'LOAN_APPROVED',
      `Yêu cầu mượn "${updated.bookTitleSnapshot}" đã được duyệt.`,
      'loans'
    );

    return updated;
  },

  async rejectBorrow(loanId: string, staffId: string, reason: string) {
    assertValidObjectId(loanId, 'loanId');
    if (!reason || reason.trim().length < 10) {
      throw Errors.validation('Lý do từ chối cần tối thiểu 10 ký tự');
    }

    const updated = await LoanModel.findOneAndUpdate(
      { _id: loanId, status: 'PENDING_BORROW' },
      {
        $set: {
          status: 'BORROW_REJECTED',
          rejectedBy: staffId,
          rejectReason: reason.trim(),
        },
        $inc: { version: 1 },
      },
      { new: true }
    );
    if (!updated) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Loan is not in PENDING_BORROW state'
      );
    }

    await auditService.log({
      actorId: staffId,
      actorRole: 'TT',
      action: 'LOAN_REJECTED',
      targetType: 'Loan',
      targetId: loanId,
      reason: reason.trim(),
    });

    await notificationService.notify(
      String(updated.borrowerId),
      'LOAN_REJECTED',
      `Yêu cầu mượn "${updated.bookTitleSnapshot}" bị từ chối: ${reason.trim()}`,
      'loans'
    );

    return updated;
  },

  async approveReturn(loanId: string, staffId: string) {
    assertValidObjectId(loanId, 'loanId');
    const updated = await LoanModel.findOneAndUpdate(
      { _id: loanId, status: 'PENDING_RETURN' },
      {
        $set: {
          status: 'RETURNED',
          returnedAt: new Date(),
          returnApprovedBy: staffId,
        },
        $inc: { version: 1 },
      },
      { new: true }
    );
    if (!updated) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Loan is not in PENDING_RETURN state'
      );
    }

    await auditService.log({
      actorId: staffId,
      actorRole: 'TT',
      action: 'LOAN_RETURN_APPROVED',
      targetType: 'Loan',
      targetId: loanId,
    });

    await notificationService.notify(
      String(updated.borrowerId),
      'LOAN_RETURN_APPROVED',
      `Trả sách "${updated.bookTitleSnapshot}" đã được xác nhận.`,
      'history'
    );

    return updated;
  },

  async rejectReturn(loanId: string, staffId: string, reason: string) {
    assertValidObjectId(loanId, 'loanId');
    if (!reason || reason.trim().length < 10) {
      throw Errors.validation('Lý do từ chối cần tối thiểu 10 ký tự');
    }

    const updated = await LoanModel.findOneAndUpdate(
      { _id: loanId, status: 'PENDING_RETURN' },
      {
        $set: {
          status: 'BORROWED',
          returnRejectedBy: staffId,
          returnRejectReason: reason.trim(),
        },
        $inc: { version: 1 },
      },
      { new: true }
    );
    if (!updated) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Loan is not in PENDING_RETURN state'
      );
    }

    await auditService.log({
      actorId: staffId,
      actorRole: 'TT',
      action: 'LOAN_RETURN_REJECTED',
      targetType: 'Loan',
      targetId: loanId,
      reason: reason.trim(),
    });

    await notificationService.notify(
      String(updated.borrowerId),
      'LOAN_RETURN_REJECTED',
      `Yêu cầu trả "${updated.bookTitleSnapshot}" bị từ chối: ${reason.trim()}`,
      'loans'
    );

    return updated;
  },

  async returnDirect(loanId: string, staffId: string) {
    assertValidObjectId(loanId, 'loanId');
    const current = await LoanModel.findById(loanId).lean();
    if (!current) {
      throw Errors.notFound('Loan');
    }
    if (current.status === 'PENDING_RETURN') {
      throw Errors.conflict(
        'PENDING_RETURN_EXISTS',
        'Phiếu đang chờ duyệt trả, vui lòng xác nhận ở tab Chờ duyệt trả.'
      );
    }
    if (current.status !== 'BORROWED') {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Chỉ phiếu đang mượn mới có thể tạo đơn trả hộ.'
      );
    }

    const now = new Date();
    const updated = await LoanModel.findOneAndUpdate(
      { _id: loanId, status: 'BORROWED' },
      {
        $set: {
          status: 'RETURNED',
          returnedAt: now,
          returnApprovedBy: staffId,
        },
        $inc: { version: 1 },
      },
      { new: true }
    );
    if (!updated) {
      throw Errors.conflict(
        'INVALID_STATE_TRANSITION',
        'Chỉ phiếu đang mượn mới có thể tạo đơn trả hộ.'
      );
    }

    await auditService.log({
      actorId: staffId,
      actorRole: 'TT',
      action: 'LOAN_RETURN_CREATED_BY_STAFF',
      targetType: 'Loan',
      targetId: loanId,
    });

    await notificationService.notify(
      String(updated.borrowerId),
      'LOAN_RETURN_APPROVED',
      `Thủ thư đã ghi nhận trả sách "${updated.bookTitleSnapshot}" cho bạn.`,
      'history'
    );

    return updated;
  },

  async autoCancelExpiredPendingLoans(referenceDate = new Date()) {
    const holidayDates = await loadHolidayDateSet();
    const vnRef = new Date(referenceDate.getTime() + 7 * 60 * 60 * 1000);
    const refISO = vnRef.toISOString().slice(0, 10);

    const pendingLoans = await LoanModel.find({
      status: 'PENDING_BORROW',
    })
      .select('_id borrowerId bookTitleSnapshot requestedAt')
      .lean();

    const cancelledIds: string[] = [];

    for (const loan of pendingLoans) {
      const deadlineISO = addWorkingDays(
        new Date(loan.requestedAt),
        2,
        holidayDates
      );
      if (refISO <= deadlineISO) continue;

      const updated = await LoanModel.findOneAndUpdate(
        { _id: loan._id, status: 'PENDING_BORROW' },
        {
          $set: {
            status: 'CANCELLED',
            rejectReason: 'Tự động hủy do quá 2 ngày làm việc chưa được duyệt (BR-67)',
          },
          $inc: { version: 1 },
        },
        { new: true }
      );
      if (!updated) continue;

      const idStr = String(loan._id);
      cancelledIds.push(idStr);

      await auditService.log({
        actorId: null,
        actorRole: 'SYSTEM',
        action: 'LOAN_AUTO_CANCELLED',
        targetType: 'Loan',
        targetId: idStr,
        reason: 'Quá 2 ngày làm việc chưa được Thủ thư duyệt (BR-67)',
      });

      await notificationService.notify(
        String(loan.borrowerId),
        'LOAN_AUTO_CANCELLED',
        `Yêu cầu mượn sách "${loan.bookTitleSnapshot}" đã tự động hủy do quá 2 ngày làm việc chưa được duyệt.`,
        'history'
      );
    }

    return {
      cancelledCount: cancelledIds.length,
      cancelledIds,
    };
  },
};
