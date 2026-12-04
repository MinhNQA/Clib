import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Book, BookInput, LogEntry, Loan, Notification, Role, User, AccountStatus, BorrowerRole } from '../types';
import { OPEN_LOAN_STATUSES, ROLE_LABEL } from '../types';
import { SEED_BOOKS, SEED_LOANS, SEED_LOGS, SEED_NOTIFICATIONS, SEED_USERS } from '../data/seed';
import { addDays, diffDays, nextWorkday, todayISO } from '../lib/date';
import { validateCCCD, validatePassword, validateReason } from '../lib/validation';

const KEY = 'clib-demo-v1';

// Giờ thật trong ngày (ngày được giả lập qua st.today).
const nowTime = () => new Date().toTimeString().slice(0, 8);

export interface State {
  users: User[];
  books: Book[];
  loans: Loan[];
  notifications: Notification[];
  logs: LogEntry[];
  today: string; // Ngày hệ thống (giả lập được, NFR-11)
  sessionUserId: string | null;
  failures: Record<string, { count: number; lockUntil: number | null }>;
  seq: number;
}

export interface Result {
  ok: boolean;
  error?: string;
}

const initial = (): State => ({
  users: SEED_USERS,
  books: SEED_BOOKS,
  loans: SEED_LOANS,
  notifications: SEED_NOTIFICATIONS,
  logs: SEED_LOGS,
  today: todayISO(),
  sessionUserId: null,
  failures: {},
  seq: 100,
});

function normalizeSavedBook(raw: Partial<Book> & { location?: string }, idx: number): Book {
  return {
    id: raw.id ?? `B${idx + 1}`,
    code: raw.code || raw.id || `MS-${String(idx + 1).padStart(3, '0')}`,
    column: raw.column || raw.location || 'Cột A1',
    title: raw.title ?? '',
    type: raw.type ?? 'Khác',
    total: typeof raw.total === 'number' ? raw.total : 0,
    note: raw.note ?? '',
  };
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const fresh = initial();
      const saved = JSON.parse(raw) as Partial<State>;
      const mergeRows = <T extends { id: string }>(seedRows: T[], savedRows?: T[]) => {
        const rows = new Map(seedRows.map((row) => [row.id, row]));
        savedRows?.forEach((row) => rows.set(row.id, row));
        return [...rows.values()];
      };
      return {
        ...fresh,
        ...saved,
        users: mergeRows(fresh.users, saved.users),
        books: mergeRows(fresh.books, saved.books?.map(normalizeSavedBook)),
        loans: mergeRows(fresh.loans, saved.loans),
        logs: mergeRows(fresh.logs, saved.logs),
        notifications: mergeRows(fresh.notifications, saved.notifications),
      }; // Giữ thay đổi đã lưu và bổ sung bản ghi demo mới.
    }
  } catch {
    /* bỏ qua dữ liệu hỏng */
  }
  return initial();
}

// ---- Dẫn xuất (derived) ----
export const openCount = (s: State, bookId: string) =>
  s.loans.filter((l) => l.bookId === bookId && OPEN_LOAN_STATUSES.includes(l.status)).length;

export const available = (s: State, bookId: string) => {
  const b = s.books.find((x) => x.id === bookId);
  return b ? Math.max(0, b.total - openCount(s, bookId)) : 0;
};

// Số ngày trễ (BR-25). Yêu cầu trả gửi đúng hạn không bị tính trễ.
export function lateDays(s: State, loan: Loan): number {
  if (!loan.dueDate) return 0;
  if (loan.status === 'Đang mượn') return Math.max(0, diffDays(loan.dueDate, s.today));
  if (loan.status === 'Chờ duyệt trả' && loan.returnRequestedAt)
    return Math.max(0, diffDays(loan.dueDate, loan.returnRequestedAt.slice(0, 10)));
  if (loan.status === 'Đã trả' && loan.returnedAt)
    return Math.max(0, diffDays(loan.dueDate, loan.returnedAt.slice(0, 10)));
  return 0;
}

export const isOverdue = (s: State, loan: Loan) =>
  (loan.status === 'Đang mượn' || loan.status === 'Chờ duyệt trả') && lateDays(s, loan) > 0;

export const isDueSoon = (s: State, loan: Loan) => {
  if (loan.status !== 'Đang mượn' || !loan.dueDate) return false;
  const d = diffDays(s.today, loan.dueDate);
  return d >= 0 && d <= 2; // BR-27 (OQ-07)
};

export const userHasOverdue = (s: State, userId: string) =>
  s.loans.some((l) => l.userId === userId && isOverdue(s, l));

export const userOpenLoans = (s: State, userId: string) =>
  s.loans.filter((l) => l.userId === userId && OPEN_LOAN_STATUSES.includes(l.status));

export const borrowerRoles: Role[] = ['HSSV', 'CB', 'NV', 'GV'];

export const canBorrow = (u: User | null) => !!u && u.status === 'Đã duyệt' && borrowerRoles.includes(u.role);

export const statusOf = (u: User) => u.status;

interface Ctx {
  state: State;
  me: User | null;
  login: (cccd: string, password: string) => Result;
  logout: () => void;
  registerAccount: (data: Omit<User, 'id' | 'status' | 'createdAt' | 'consentAt' | 'avatar' | 'password'> & { password: string; avatar: string | null }) => Result & { id?: string };
  approveAccount: (userId: string) => Result;
  rejectAccount: (userId: string, reason: string) => Result;
  resubmitAccount: (userId: string, patch: Partial<Pick<User, 'avatar' | 'className' | 'dept' | 'birthYear' | 'phone' | 'cccd'>>) => Result;
  setAccountLock: (userId: string, locked: boolean) => Result;
  changePassword: (oldPw: string, newPw: string) => Result;
  adminSetPassword: (userId: string, newPw: string) => Result;
  createLoanRequest: (bookId: string) => Result;
  cancelLoanRequest: (loanId: string) => Result;
  approveLoan: (loanId: string) => Result;
  rejectLoan: (loanId: string, reason: string) => Result;
  requestReturn: (loanId: string) => Result;
  approveReturn: (loanId: string) => Result;
  rejectReturn: (loanId: string, reason: string) => Result;
  addBook: (b: BookInput) => Result;
  updateBook: (id: string, b: BookInput) => Result;
  deleteBook: (id: string) => Result;
  markRead: (id: string) => void;
  markAllRead: () => void;
  setToday: (iso: string) => void;
  resetDemo: () => void;
  createInternalUser: (u: { name: string; phone: string; cccd: string; role: Role }) => Result;
  setRole: (userId: string, role: Role) => Result;
  resetPassword: (userId: string) => Result;
}

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load);
  const ref = useRef(state);
  ref.current = state;

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  // Cập nhật đồng bộ: mọi màn đọc cùng một nguồn trạng thái.
  const commit = useCallback((fn: (s: State) => State | { error: string }): Result => {
    const out = fn(ref.current);
    if ('error' in out) return { ok: false, error: out.error };
    ref.current = out;
    setState(out);
    return { ok: true };
  }, []);

  const log = (s: State, actor: string, actorRole: LogEntry['actorRole'], action: string, target: string, reason?: string): State => ({
    ...s,
    logs: [{ id: `L${s.seq}`, time: new Date().toISOString(), actor, actorRole, action, target, reason }, ...s.logs],
    seq: s.seq + 1,
  });

  const notify = (s: State, userIds: string[], text: string, target: Notification['target']): State => ({
    ...s,
    notifications: [
      ...userIds.map((uid, i) => ({ id: `N${s.seq}${i}`, userId: uid, text, createdAt: new Date().toISOString(), read: false, target })),
      ...s.notifications,
    ],
    seq: s.seq + 1,
  });

  const idsWithRole = (s: State, role: Role) => s.users.filter((u) => u.role === role).map((u) => u.id);
  const me = state.users.find((u) => u.id === state.sessionUserId) ?? null;

  const actorOf = (s: State) => {
    const u = s.users.find((x) => x.id === s.sessionUserId);
    return u ? { name: u.name, role: u.role as LogEntry['actorRole'] } : { name: 'Hệ thống', role: 'SYSTEM' as const };
  };

  const updateUser = (s: State, id: string, patch: Partial<User>): State => ({
    ...s,
    users: s.users.map((u) => (u.id === id ? { ...u, ...patch } : u)),
  });

  const updateLoan = (s: State, id: string, patch: Partial<Loan>): State => ({
    ...s,
    loans: s.loans.map((l) => (l.id === id ? { ...l, ...patch } : l)),
  });

  const api: Ctx = {
    state,
    me,

    login: (cccd, password) => {
      const s = ref.current;
      const f = s.failures[cccd];
      if (f?.lockUntil && f.lockUntil > Date.now()) {
        return { ok: false, error: 'Tài khoản tạm khóa 15 phút do nhập sai quá 5 lần (BR-09).' };
      }
      const u = s.users.find((x) => x.cccd === cccd && x.password === password);
      if (!u) {
        const count = (f?.count ?? 0) + 1;
        const lockUntil = count >= 5 ? Date.now() + 15 * 60 * 1000 : null;
        commit((st) => ({ ...st, failures: { ...st.failures, [cccd]: { count: lockUntil ? 0 : count, lockUntil } } }));
        return { ok: false, error: 'Số CCCD hoặc mật khẩu không đúng.' }; // E1: thông báo chung
      }
      if (u.status === 'Bị khóa') return { ok: false, error: 'Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.' }; // E3
      commit((st) => ({ ...st, sessionUserId: u.id, failures: { ...st.failures, [cccd]: { count: 0, lockUntil: null } } }));
      return { ok: true };
    },

    logout: () => commit((s) => ({ ...s, sessionUserId: null })),

    registerAccount: (data) => {
      const s = ref.current;
      if (s.users.some((u) => u.cccd === data.cccd)) return { ok: false, error: 'Số CCCD đã được đăng ký. Vui lòng đăng nhập.' }; // E2
      const id = `U${s.seq}`;
      const user: User = {
        id,
        name: data.name,
        phone: data.phone,
        cccd: data.cccd,
        password: data.password,
        role: data.role,
        className: data.className,
        birthYear: data.birthYear,
        dept: data.dept,
        avatar: data.avatar,
        status: 'Chờ duyệt',
        consentAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      commit((st) => {
        let n = { ...st, users: [...st.users, user], seq: st.seq + 1 };
        n = notify(n, idsWithRole(n, 'PHT'), `Có hồ sơ đăng ký mới: ${user.name}`, 'approvals'); // TB-01
        return n;
      });
      return { ok: true, id };
    },

    approveAccount: (userId) => {
      const s = ref.current;
      const u = s.users.find((x) => x.id === userId);
      if (!u) return { ok: false, error: 'Hồ sơ không còn tồn tại.' };
      if (u.status !== 'Chờ duyệt') return { ok: false, error: 'Hồ sơ đã được xử lý ở phiên khác (BR-36).' }; // E2
      return commit((st) => {
        const actor = actorOf(st);
        let n = updateUser(st, userId, { status: 'Đã duyệt', rejectReason: undefined });
        n = notify(n, [userId], 'Tài khoản của bạn đã được duyệt. Bạn có thể mượn sách.', 'account'); // TB-02
        return log(n, actor.name, actor.role, 'Duyệt tài khoản', u.name);
      });
    },

    rejectAccount: (userId, reason) => {
      const err = validateReason(reason);
      if (err) return { ok: false, error: err };
      const s = ref.current;
      const u = s.users.find((x) => x.id === userId);
      if (!u) return { ok: false, error: 'Hồ sơ không còn tồn tại.' };
      if (u.status !== 'Chờ duyệt') return { ok: false, error: 'Hồ sơ đã được xử lý ở phiên khác (BR-36).' };
      return commit((st) => {
        const actor = actorOf(st);
        let n = updateUser(st, userId, { status: 'Bị từ chối', rejectReason: reason.trim() });
        n = notify(n, [userId], `Hồ sơ bị từ chối. Lý do: ${reason.trim()}`, 'account'); // TB-03
        return log(n, actor.name, actor.role, 'Từ chối tài khoản', u.name, reason.trim());
      });
    },

    resubmitAccount: (userId, patch) =>
      commit((st) => {
        const u = st.users.find((x) => x.id === userId);
        if (!u || u.status !== 'Bị từ chối') return { error: 'Chỉ hồ sơ bị từ chối mới được gửi lại.' };
        const nextCccd = patch.cccd ?? u.cccd;
        const cccdError = validateCCCD(nextCccd);
        if (cccdError) return { error: cccdError };
        if (st.users.some((x) => x.id !== userId && x.cccd === nextCccd))
          return { error: 'Số CCCD đã được đăng ký bởi tài khoản khác.' };
        let n = updateUser(st, userId, { ...patch, status: 'Chờ duyệt', rejectReason: undefined });
        n = notify(n, idsWithRole(n, 'PHT'), `Hồ sơ gửi lại để duyệt: ${u.name}`, 'approvals'); // TB-01
        return n;
      }),

    setAccountLock: (userId, locked) =>
      commit((st) => {
        const actor = actorOf(st);
        const u = st.users.find((x) => x.id === userId);
        if (!u) return { error: 'Không tìm thấy tài khoản.' };
        if (locked && userOpenLoans(st, userId).length > 0)
          return { error: `Không thể khóa tài khoản khi còn ${userOpenLoans(st, userId).length} giao dịch đang mở.` };
        if (locked && u.role === 'AD' && st.users.filter((x) => x.role === 'AD' && x.status !== 'Bị khóa').length <= 1)
          return { error: 'Không được khóa Admin cuối cùng (UC-16).' };
        const next: AccountStatus = locked ? 'Bị khóa' : 'Đã duyệt';
        return log(updateUser(st, userId, { status: next }), actor.name, actor.role, locked ? 'Khóa tài khoản' : 'Mở khóa tài khoản', u.name);
      }),

    changePassword: (oldPw, newPw) =>
      commit((st) => {
        const u = st.users.find((x) => x.id === st.sessionUserId);
        if (!u) return { error: 'Bạn chưa đăng nhập.' };
        if (![...borrowerRoles, 'TT', 'PHT'].includes(u.role)) return { error: 'Vai trò này không thể tự đổi mật khẩu.' };
        if (u.password !== oldPw) return { error: 'Mật khẩu cũ không đúng.' };
        const pw = validatePassword(newPw);
        if (pw) return { error: pw };
        const n = updateUser(st, u.id, { password: newPw, mustChangePassword: false });
        return log(n, u.name, u.role, 'Đổi mật khẩu', u.name);
      }),

    adminSetPassword: (userId, newPw) =>
      commit((st) => {
        const actorUser = st.users.find((x) => x.id === st.sessionUserId);
        if (!actorUser || actorUser.role !== 'AD') return { error: 'Chỉ Admin được đổi mật khẩu tài khoản.' };
        const u = st.users.find((x) => x.id === userId);
        if (!u) return { error: 'Không tìm thấy tài khoản.' };
        const pw = validatePassword(newPw);
        if (pw) return { error: pw };
        const n = updateUser(st, userId, { password: newPw, mustChangePassword: false });
        return log(n, actorUser.name, actorUser.role, 'Đổi mật khẩu tài khoản', u.name);
      }),

    createLoanRequest: (bookId) =>
      commit((st) => {
        const u = st.users.find((x) => x.id === st.sessionUserId);
        const b = st.books.find((x) => x.id === bookId);
        if (!u || !b) return { error: 'Không tìm thấy sách.' };
        if (!canBorrow(u)) return { error: 'Tài khoản chưa được duyệt nên chưa mượn được sách.' }; // E1
        if (userHasOverdue(st, u.id)) return { error: 'Bạn đang có sách quá hạn, chưa thể mượn thêm. Vui lòng trả sách trước.' }; // E4
        const open = userOpenLoans(st, u.id);
        if (open.length >= 2) return { error: 'Bạn đã đạt giới hạn 2 quyển.' }; // E2
        if (open.some((l) => l.bookId === bookId)) return { error: 'Bạn đã có yêu cầu hoặc đang mượn đầu sách này.' }; // E5
        if (available(st, bookId) < 1) return { error: 'Sách đã hết.' }; // E3
        const loan: Loan = {
          id: `G${st.seq}`,
          userId: u.id,
          bookId: b.id,
          bookTitle: b.title,
          bookLocation: b.column,
          requestedAt: new Date().toISOString(),
          borrowDate: null,
          dueDate: null,
          returnRequestedAt: null,
          returnedAt: null,
          status: 'Chờ duyệt mượn',
        };
        let n = { ...st, loans: [loan, ...st.loans], seq: st.seq + 1 };
        n = notify(n, idsWithRole(n, 'TT'), `Có yêu cầu mượn: ${u.name} – ${b.title}`, 'loans'); // TB-04
        return log(n, u.name, u.role, 'Gửi yêu cầu mượn', b.title);
      }),

    cancelLoanRequest: (loanId) =>
      commit((st) => {
        const l = st.loans.find((x) => x.id === loanId);
        if (!l || l.status !== 'Chờ duyệt mượn') return { error: 'Chỉ hủy được yêu cầu đang chờ duyệt mượn.' };
        return updateLoan(st, loanId, { status: 'Đã hủy' });
      }),

    approveLoan: (loanId) =>
      commit((st) => {
        const l = st.loans.find((x) => x.id === loanId);
        if (!l) return { error: 'Yêu cầu không còn tồn tại.' };
        if (l.status !== 'Chờ duyệt mượn') return { error: 'Yêu cầu đã được xử lý ở phiên khác (BR-36).' };
        const actor = actorOf(st);
        const borrow = st.today;
        const due = nextWorkday(addDays(borrow, 7)); // BR-17, OQ-04
        let n = updateLoan(st, loanId, { status: 'Đang mượn', borrowDate: borrow, dueDate: due, approvedBy: actor.name });
        n = notify(n, [l.userId], `Yêu cầu mượn "${l.bookTitle}" đã được duyệt. Hạn trả ${due}.`, 'loans'); // TB-06
        return log(n, actor.name, actor.role, 'Duyệt mượn sách', `${l.bookTitle}`);
      }),

    rejectLoan: (loanId, reason) => {
      const err = validateReason(reason);
      if (err) return { ok: false, error: err };
      return commit((st) => {
        const l = st.loans.find((x) => x.id === loanId);
        if (!l) return { error: 'Yêu cầu không còn tồn tại.' };
        if (l.status !== 'Chờ duyệt mượn') return { error: 'Yêu cầu đã được xử lý ở phiên khác (BR-36).' };
        const actor = actorOf(st);
        let n = updateLoan(st, loanId, { status: 'Từ chối mượn', rejectReason: reason.trim() });
        n = notify(n, [l.userId], `Yêu cầu mượn "${l.bookTitle}" bị từ chối. Lý do: ${reason.trim()}`, 'loans'); // TB-06
        return log(n, actor.name, actor.role, 'Từ chối mượn sách', l.bookTitle, reason.trim());
      });
    },

    requestReturn: (loanId) =>
      commit((st) => {
        const l = st.loans.find((x) => x.id === loanId);
        const u = st.users.find((x) => x.id === st.sessionUserId);
        if (!l || !u || l.userId !== u.id) return { error: 'Không tìm thấy giao dịch của bạn.' };
        if (l.status !== 'Đang mượn') return { error: 'Giao dịch này đã gửi yêu cầu trả.' }; // E1 chống spam
        let n = updateLoan(st, loanId, { status: 'Chờ duyệt trả', returnRequestedAt: `${st.today}T${nowTime()}` });
        n = notify(n, idsWithRole(n, 'TT'), `Có yêu cầu trả: ${u.name} – ${l.bookTitle}`, 'loans'); // TB-05
        return log(n, u.name, u.role, 'Gửi yêu cầu trả', l.bookTitle);
      }),

    approveReturn: (loanId) =>
      commit((st) => {
        const l = st.loans.find((x) => x.id === loanId);
        if (!l) return { error: 'Yêu cầu không còn tồn tại.' };
        if (l.status !== 'Chờ duyệt trả') return { error: 'Yêu cầu đã được xử lý ở phiên khác (BR-36).' };
        const actor = actorOf(st);
        const late = lateDays({ ...st, today: st.today }, { ...l, status: 'Chờ duyệt trả' });
        let n = updateLoan(st, loanId, { status: 'Đã trả', returnedAt: `${st.today}T${nowTime()}`, returnApprovedBy: actor.name });
        n = notify(n, [l.userId], `Đã ghi nhận trả "${l.bookTitle}".${late > 0 ? ` Trả trễ ${late} ngày.` : ''}`, 'history'); // TB-07
        return log(n, actor.name, actor.role, 'Duyệt trả sách', l.bookTitle, late > 0 ? `Trả trễ ${late} ngày` : undefined);
      }),

    rejectReturn: (loanId, reason) => {
      const err = validateReason(reason);
      if (err) return { ok: false, error: err };
      return commit((st) => {
        const l = st.loans.find((x) => x.id === loanId);
        if (!l) return { error: 'Yêu cầu không còn tồn tại.' };
        if (l.status !== 'Chờ duyệt trả') return { error: 'Yêu cầu đã được xử lý ở phiên khác (BR-36).' };
        const actor = actorOf(st);
        let n = updateLoan(st, loanId, { status: 'Đang mượn', returnRequestedAt: null, returnRejectReason: reason.trim() });
        n = notify(n, [l.userId], `Yêu cầu trả "${l.bookTitle}" bị từ chối. Lý do: ${reason.trim()}`, 'loans'); // TB-07
        return log(n, actor.name, actor.role, 'Từ chối trả sách', l.bookTitle, reason.trim());
      });
    },

    addBook: (b) =>
      commit((st) => {
        if (!b.title.trim() || !b.column.trim() || !b.code.trim()) {
          return { error: 'Vui lòng nhập đủ Cột, Mã và Tên sách.' };
        }
        const dup = st.books.some(
          (x) => x.code.trim().toLowerCase() === b.code.trim().toLowerCase()
        );
        if (dup) return { error: 'Mã sách này đã tồn tại, vui lòng nhập mã khác.' };
        if (!Number.isInteger(b.total) || b.total < 0) return { error: 'Số lượng phải là số nguyên ≥ 0.' };
        const id = `B${st.seq}`;
        const actor = actorOf(st);
        const created: Book = {
          id,
          code: b.code.trim(),
          column: b.column.trim(),
          title: b.title.trim(),
          type: b.type,
          total: b.total,
          note: b.note.trim(),
        };
        return log({ ...st, books: [...st.books, created], seq: st.seq + 1 }, actor.name, actor.role, 'Thêm sách', b.title);
      }),

    updateBook: (id, b) =>
      commit((st) => {
        if (!b.title.trim() || !b.column.trim() || !b.code.trim()) {
          return { error: 'Vui lòng nhập đủ Cột, Mã và Tên sách.' };
        }
        const dup = st.books.some(
          (x) => x.id !== id && x.code.trim().toLowerCase() === b.code.trim().toLowerCase()
        );
        if (dup) return { error: 'Mã sách này đã tồn tại, vui lòng nhập mã khác.' };
        if (!Number.isInteger(b.total) || b.total < 0) return { error: 'Số lượng phải là số nguyên ≥ 0.' };
        const open = openCount(st, id);
        if (b.total < open) return { error: `Số lượng không được nhỏ hơn số giao dịch mở (${open}).` }; // BR-30
        const actor = actorOf(st);
        return log(
          {
            ...st,
            books: st.books.map((x) =>
              x.id === id
                ? {
                    ...x,
                    code: b.code.trim(),
                    column: b.column.trim(),
                    title: b.title.trim(),
                    type: b.type,
                    total: b.total,
                    note: b.note.trim(),
                  }
                : x
            ),
          },
          actor.name,
          actor.role,
          'Sửa sách',
          b.title,
        );
      }),

    deleteBook: (id) =>
      commit((st) => {
        const open = openCount(st, id);
        if (open > 0) return { error: `Không thể xóa: sách còn ${open} giao dịch mở.` }; // BR-32
        const b = st.books.find((x) => x.id === id);
        if (!b) return { error: 'Sách không còn tồn tại.' };
        const actor = actorOf(st);
        // Lịch sử giữ bản sao tên, vị trí (OQ-11)
        const loans = st.loans.map((l) => (l.bookId === id ? { ...l, bookId: null } : l));
        return log({ ...st, books: st.books.filter((x) => x.id !== id), loans }, actor.name, actor.role, 'Xóa sách', b.title);
      }),

    markRead: (id) =>
      commit((st) => ({ ...st, notifications: st.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),

    markAllRead: () =>
      commit((st) => ({
        ...st,
        notifications: st.notifications.map((n) => (n.userId === st.sessionUserId ? { ...n, read: true } : n)),
      })),

    setToday: (iso) => commit((st) => ({ ...st, today: iso })),

    resetDemo: () => {
      localStorage.removeItem(KEY);
      const fresh = initial();
      ref.current = fresh;
      setState(fresh);
    },

    createInternalUser: (u) =>
      commit((st) => {
        if (st.users.some((x) => x.cccd === u.cccd)) return { error: 'Số CCCD đã tồn tại.' };
        const actor = actorOf(st);
        const user: User = {
          id: `U${st.seq}`,
          name: u.name,
          phone: u.phone,
          cccd: u.cccd,
          password: 'tam1234',
          role: u.role,
          avatar: null,
          status: 'Đã duyệt',
          consentAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          mustChangePassword: true,
        };
        return log({ ...st, users: [...st.users, user], seq: st.seq + 1 }, actor.name, actor.role, 'Tạo tài khoản nội bộ', `${u.name} (${ROLE_LABEL[u.role]})`);
      }),

    setRole: (userId, role) =>
      commit((st) => {
        const u = st.users.find((x) => x.id === userId);
        if (!u) return { error: 'Không tìm thấy tài khoản.' };
        const actor = actorOf(st);
        return log(updateUser(st, userId, { role }), actor.name, actor.role, 'Đổi vai trò', `${u.name}: ${ROLE_LABEL[role]}`);
      }),

    resetPassword: (userId) =>
      commit((st) => {
        const u = st.users.find((x) => x.id === userId);
        if (!u) return { error: 'Không tìm thấy tài khoản.' };
        const actor = actorOf(st);
        return log(updateUser(st, userId, { password: 'tam1234', mustChangePassword: true }), actor.name, actor.role, 'Đặt lại mật khẩu tạm', u.name);
      }),
  };

  return <StoreCtx.Provider value={api}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('useStore phải nằm trong StoreProvider');
  return c;
}

export type { BorrowerRole };
