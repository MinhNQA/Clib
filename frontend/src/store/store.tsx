import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  Book,
  BookInput,
  BorrowerRole,
  Loan,
  LogEntry,
  Notification,
  Role,
  User,
} from '../types';
import { OPEN_LOAN_STATUSES } from '../types';
import { diffDays, todayISO } from '../lib/date';
import { api, ApiError, APP_MODE } from '../lib/api';
import {
  SEED_BOOKS,
  SEED_LOANS,
  SEED_LOGS,
  SEED_NOTIFICATIONS,
  SEED_USERS,
} from '../data/seed';
import {
  BOOK_TYPE_TO_API,
  mapAudit,
  mapBook,
  mapLoan,
  mapNotification,
  mapUser,
  type BackendAuditDto,
  type BackendBookDto,
  type BackendLoanDto,
  type BackendNotificationDto,
  type BackendUserDto,
} from '../lib/mappers';

export interface State {
  users: User[];
  books: Book[];
  loans: Loan[];
  notifications: Notification[];
  logs: LogEntry[];
  sessionUserId: string | null;
  today: string;
  loading: boolean;
  authLoading: boolean;
  error: string | null;
}

export type Result = { ok: true } | { ok: false; error: string };

const emptyState = (): State => ({
  users: [],
  books: [],
  loans: [],
  notifications: [],
  logs: [],
  sessionUserId: null,
  today: todayISO(),
  loading: false,
  authLoading: true,
  error: null,
});

export const openCount = (s: State, bookId: string) => {
  const b = s.books.find((x) => x.id === bookId);
  if (b && APP_MODE === 'live' && b.availableCopies !== undefined) {
    return Math.max(0, b.total - b.availableCopies);
  }
  return s.loans.filter(
    (l) => l.bookId === bookId && OPEN_LOAN_STATUSES.includes(l.status)
  ).length;
};

export const available = (s: State, bookId: string) => {
  const b = s.books.find((x) => x.id === bookId);
  if (!b) return 0;
  if (APP_MODE === 'live' && b.availableCopies !== undefined) {
    return b.availableCopies;
  }
  return Math.max(0, b.total - openCount(s, bookId));
};

export function lateDays(s: State, loan: Loan): number {
  if (!loan.dueDate) return 0;
  if (loan.status === 'Đang mượn')
    return Math.max(0, diffDays(loan.dueDate.slice(0, 10), s.today));
  if (loan.status === 'Chờ duyệt trả' && loan.returnRequestedAt)
    return Math.max(
      0,
      diffDays(loan.dueDate.slice(0, 10), loan.returnRequestedAt.slice(0, 10))
    );
  if (loan.status === 'Đã trả' && loan.returnedAt)
    return Math.max(
      0,
      diffDays(loan.dueDate.slice(0, 10), loan.returnedAt.slice(0, 10))
    );
  return 0;
}

export const isOverdue = (s: State, loan: Loan) =>
  (loan.status === 'Đang mượn' || loan.status === 'Chờ duyệt trả') &&
  lateDays(s, loan) > 0;

export const isDueSoon = (s: State, loan: Loan) => {
  if (loan.status !== 'Đang mượn' || !loan.dueDate) return false;
  const d = diffDays(s.today, loan.dueDate.slice(0, 10));
  return d >= 0 && d <= 2;
};

export const userHasOverdue = (s: State, userId: string) =>
  s.loans.some((l) => l.userId === userId && isOverdue(s, l));

export const userOpenLoans = (s: State, userId: string) =>
  s.loans.filter(
    (l) => l.userId === userId && OPEN_LOAN_STATUSES.includes(l.status)
  );

export const borrowerRoles: Role[] = ['HSSV', 'CB', 'NV', 'GV'];

export const canBorrow = (u: User | null) =>
  !!u && u.status === 'Đã duyệt' && borrowerRoles.includes(u.role);

export const statusOf = (u: User) => u.status;

interface Ctx {
  state: State;
  me: User | null;
  refresh: () => Promise<void>;
  login: (cccd: string, password: string) => Promise<Result>;
  logout: () => Promise<void>;
  registerAccount: (
    data: Omit<
      User,
      'id' | 'status' | 'createdAt' | 'consentAt' | 'avatar' | 'password'
    > & { password: string; avatar: string | null }
  ) => Promise<Result & { id?: string }>;
  approveAccount: (userId: string) => Promise<Result>;
  rejectAccount: (userId: string, reason: string) => Promise<Result>;
  resubmitAccount: (
    userId: string,
    patch: Partial<
      Pick<User, 'avatar' | 'className' | 'dept' | 'birthYear' | 'phone' | 'cccd'>
    >
  ) => Promise<Result>;
  setAccountLock: (userId: string, locked: boolean) => Promise<Result>;
  changePassword: (oldPw: string, newPw: string) => Promise<Result>;
  adminSetPassword: (userId: string, newPw: string) => Promise<Result>;
  createLoanRequest: (bookId: string) => Promise<Result>;
  cancelLoanRequest: (loanId: string) => Promise<Result>;
  approveLoan: (loanId: string) => Promise<Result>;
  rejectLoan: (loanId: string, reason: string) => Promise<Result>;
  requestReturn: (loanId: string) => Promise<Result>;
  approveReturn: (loanId: string) => Promise<Result>;
  rejectReturn: (loanId: string, reason: string) => Promise<Result>;
  addBook: (b: BookInput) => Promise<Result>;
  updateBook: (id: string, b: BookInput) => Promise<Result>;
  deleteBook: (id: string) => Promise<Result>;
  markRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
  setToday: (iso: string) => void;
  resetDemo: () => void;
  createInternalUser: (u: {
    name: string;
    phone: string;
    cccd: string;
    role: Role;
  }) => Promise<Result>;
  setRole: (userId: string, role: Role) => Promise<Result>;
  resetPassword: (userId: string) => Promise<Result>;
}

const StoreCtx = createContext<Ctx | null>(null);

function toErrorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return 'Đã xảy ra lỗi không xác định.';
}

const DEMO_KEY = 'clib_demo_state';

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

const initialDemoState = (): State => {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<State>;
      return {
        ...emptyState(),
        users: parsed.users ?? SEED_USERS,
        books: parsed.books ? parsed.books.map(normalizeSavedBook) : SEED_BOOKS,
        loans: parsed.loans ?? SEED_LOANS,
        notifications: parsed.notifications ?? SEED_NOTIFICATIONS,
        logs: parsed.logs ?? SEED_LOGS,
        sessionUserId: parsed.sessionUserId ?? null,
        today: parsed.today ?? todayISO(),
        authLoading: false,
      };
    }
  } catch {
    // Ignore corrupted demo state
  }
  return {
    ...emptyState(),
    users: SEED_USERS,
    books: SEED_BOOKS,
    loans: SEED_LOANS,
    notifications: SEED_NOTIFICATIONS,
    logs: SEED_LOGS,
    authLoading: false,
  };
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(() =>
    APP_MODE === 'demo' ? initialDemoState() : emptyState()
  );
  const [meUser, setMeUser] = useState<User | null>(() => {
    if (APP_MODE !== 'demo') return null;
    const init = initialDemoState();
    return init.users.find((u) => u.id === init.sessionUserId) ?? null;
  });
  const busyRef = useRef(false);

  useEffect(() => {
    if (APP_MODE === 'demo') {
      localStorage.setItem(DEMO_KEY, JSON.stringify(state));
    }
  }, [state]);

  const loadForUser = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setState((prev) => ({
        ...emptyState(),
        today: prev.today,
        authLoading: false,
      }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const isBorrower = borrowerRoles.includes(currentUser.role);
      const isTT = currentUser.role === 'TT';
      const isPHT = currentUser.role === 'PHT';
      const isAD = currentUser.role === 'AD';

      const [booksRes, notifRes, loansRes, accountsRes, logsRes] =
        await Promise.all([
          api.get<{ data: BackendBookDto[] }>(
            isTT || isPHT || isAD ? '/staff/books?limit=100' : '/books?limit=100'
          ),
          api.get<{ data: BackendNotificationDto[] }>('/notifications?limit=100'),
          isBorrower
            ? api.get<{ data: BackendLoanDto[] }>('/loans/me?limit=100')
            : isTT
              ? api.get<{ data: BackendLoanDto[] }>('/staff/loans?limit=100')
              : Promise.resolve({ data: [] as BackendLoanDto[] }),
          isTT || isPHT || isAD
            ? api.get<{ data: BackendUserDto[] }>(
                isAD ? '/admin/users?limit=100' : '/staff/accounts?limit=100'
              )
              : Promise.resolve({ data: [] as BackendUserDto[] }),
          isAD
            ? api.get<{ data: BackendAuditDto[] }>(
                '/admin/audit-events?limit=100'
              )
            : Promise.resolve({ data: [] as BackendAuditDto[] }),
        ]);

      const mappedUsers = accountsRes.data.map(mapUser);
      if (!mappedUsers.some((u) => u.id === currentUser.id)) {
        mappedUsers.unshift(currentUser);
      }

      setState((prev) => ({
        ...prev,
        users: mappedUsers,
        books: booksRes.data.map(mapBook),
        loans: loansRes.data.map(mapLoan),
        notifications: notifRes.data.map(mapNotification),
        logs: logsRes.data.map(mapAudit),
        sessionUserId: currentUser.id,
        loading: false,
        authLoading: false,
        error: null,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        authLoading: false,
        error: toErrorMessage(err),
      }));
    }
  }, []);

  const refresh = useCallback(async () => {
    try {
      const res = await api.get<{ data: BackendUserDto }>('/auth/me');
      const user = mapUser(res.data);
      setMeUser(user);
      await loadForUser(user);
    } catch {
      setMeUser(null);
      await loadForUser(null);
    }
  }, [loadForUser]);

  useEffect(() => {
    if (APP_MODE === 'live') {
      void refresh();
    }
  }, [refresh]);

  const runMutation = async (fn: () => Promise<void>): Promise<Result> => {
    if (busyRef.current) {
      return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
    }
    busyRef.current = true;
    try {
      await fn();
      await loadForUser(meUser);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: toErrorMessage(err) };
    } finally {
      busyRef.current = false;
    }
  };

  const ctx: Ctx = {
    state,
    me: meUser,
    refresh,

    login: async (cccd, password) => {
      if (APP_MODE === 'demo') {
        const u = state.users.find(
          (x) => (x.cccd === cccd || x.phone === cccd) && x.password === password
        );
        if (!u) return { ok: false, error: 'Số CCCD hoặc mật khẩu không đúng.' };
        if (u.status === 'Bị khóa') return { ok: false, error: 'Tài khoản đã bị khóa.' };
        setMeUser(u);
        setState((prev) => ({ ...prev, sessionUserId: u.id }));
        return { ok: true };
      }
      try {
        const res = await api.post<{ data: { user: BackendUserDto } }>(
          '/auth/login',
          { identifier: cccd, password }
        );
        const user = mapUser(res.data.user);
        setMeUser(user);
        await loadForUser(user);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      }
    },

    logout: async () => {
      if (APP_MODE === 'demo') {
        setMeUser(null);
        setState((prev) => ({ ...prev, sessionUserId: null }));
        return;
      }
      try {
        await api.post('/auth/logout');
      } finally {
        setMeUser(null);
        await loadForUser(null);
      }
    },

    registerAccount: async (data) => {
      try {
        const res = await api.post<{ data: BackendUserDto }>('/auth/register', {
          name: data.name,
          phone: data.phone,
          cccd: data.cccd,
          password: data.password,
          role: data.role,
          className: data.className,
          birthYear: data.birthYear,
          department: data.dept,
        });
        return { ok: true, id: res.data._id };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      }
    },

    approveAccount: (userId) =>
      runMutation(async () => {
        await api.post(`/staff/accounts/${userId}/review`, {
          decision: 'APPROVE',
        });
      }),

    rejectAccount: (userId, reason) =>
      runMutation(async () => {
        await api.post(`/staff/accounts/${userId}/review`, {
          decision: 'REJECT',
          reason,
        });
      }),

    resubmitAccount: (_userId, patch) =>
      runMutation(async () => {
        const res = await api.patch<{ data: BackendUserDto }>('/me/profile', {
          className: patch.className,
          department: patch.dept,
          birthYear: patch.birthYear,
        });
        setMeUser(mapUser(res.data));
      }),

    setAccountLock: (userId, locked) =>
      runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { isLocked: locked });
      }),

    changePassword: (oldPw, newPw) =>
      runMutation(async () => {
        await api.patch('/me/password', {
          currentPassword: oldPw,
          newPassword: newPw,
        });
      }),

    adminSetPassword: (userId, newPw) =>
      runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { resetPassword: newPw });
      }),

    createLoanRequest: async (bookId) => {
      if (APP_MODE === 'demo') {
        if (!meUser) return { ok: false, error: 'Chưa đăng nhập.' };
        const book = state.books.find((x) => x.id === bookId);
        if (!book) return { ok: false, error: 'Không tìm thấy sách.' };
        if (available(state, bookId) < 1) return { ok: false, error: 'Sách đã hết.' };
        const newLoan: Loan = {
          id: `G${Date.now()}`,
          userId: meUser.id,
          bookId: book.id,
          bookTitle: book.title,
          bookLocation: book.column,
          requestedAt: `${state.today}T09:00:00`,
          borrowDate: null,
          dueDate: null,
          returnRequestedAt: null,
          returnedAt: null,
          status: 'Chờ duyệt mượn',
        };
        setState((prev) => ({ ...prev, loans: [newLoan, ...prev.loans] }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/loans', { bookId });
      });
    },

    cancelLoanRequest: (loanId) =>
      runMutation(async () => {
        await api.post(`/loans/${loanId}/cancel`);
      }),

    approveLoan: (loanId) =>
      runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/approve`);
      }),

    rejectLoan: (loanId, reason) =>
      runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/reject`, { reason });
      }),

    requestReturn: (loanId) =>
      runMutation(async () => {
        await api.post(`/loans/${loanId}/return-request`);
      }),

    approveReturn: (loanId) =>
      runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/return/approve`);
      }),

    rejectReturn: (loanId, reason) =>
      runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/return/reject`, { reason });
      }),

    addBook: async (b) => {
      if (APP_MODE === 'demo') {
        const dup = state.books.some(
          (x) => x.code.trim().toLowerCase() === b.code.trim().toLowerCase()
        );
        if (dup) return { ok: false, error: 'Mã sách này đã tồn tại, vui lòng nhập mã khác.' };
        const nextBook: Book = {
          id: `B${Date.now()}`,
          code: b.code.trim(),
          column: b.column.trim(),
          title: b.title.trim(),
          type: b.type,
          total: b.total,
          note: b.note.trim(),
        };
        setState((prev) => ({ ...prev, books: [nextBook, ...prev.books] }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/staff/books', {
          code: b.code.trim(),
          column: b.column.trim(),
          title: b.title.trim(),
          type: BOOK_TYPE_TO_API[b.type],
          totalCopies: b.total,
          note: b.note.trim(),
        });
      });
    },

    updateBook: async (id, b) => {
      if (APP_MODE === 'demo') {
        const dup = state.books.some(
          (x) => x.id !== id && x.code.trim().toLowerCase() === b.code.trim().toLowerCase()
        );
        if (dup) return { ok: false, error: 'Mã sách này đã tồn tại, vui lòng nhập mã khác.' };
        const open = openCount(state, id);
        if (b.total < open) {
          return { ok: false, error: `Số lượng không được nhỏ hơn số giao dịch mở (${open}).` };
        }
        setState((prev) => ({
          ...prev,
          books: prev.books.map((x) =>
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
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.patch(`/staff/books/${id}`, {
          code: b.code.trim(),
          column: b.column.trim(),
          title: b.title.trim(),
          type: BOOK_TYPE_TO_API[b.type],
          totalCopies: b.total,
          note: b.note.trim(),
        });
      });
    },

    deleteBook: async (id) => {
      if (APP_MODE === 'demo') {
        const open = openCount(state, id);
        if (open > 0) {
          return { ok: false, error: `Không thể xóa: sách còn ${open} giao dịch mở.` };
        }
        setState((prev) => ({
          ...prev,
          books: prev.books.filter((x) => x.id !== id),
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.patch(`/staff/books/${id}`, { active: false });
      });
    },

    markRead: async (id) => {
      await api.patch(`/notifications/${id}`);
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.id === id ? { ...n, read: true } : n
        ),
      }));
    },

    markAllRead: async () => {
      const unread = state.notifications.filter((n) => !n.read);
      await Promise.all(
        unread.map((n) => api.patch(`/notifications/${n.id}`))
      );
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => ({ ...n, read: true })),
      }));
    },

    setToday: (iso) => {
      setState((prev) => ({ ...prev, today: iso }));
    },

    resetDemo: () => {
      if (APP_MODE === 'demo') {
        localStorage.removeItem(DEMO_KEY);
        const fresh = initialDemoState();
        setMeUser(null);
        setState(fresh);
        return;
      }
      void refresh();
    },

    createInternalUser: (u) =>
      runMutation(async () => {
        await api.post('/admin/users', {
          name: u.name,
          phone: u.phone,
          cccd: u.cccd,
          password: 'tam1234',
          role: u.role,
        });
      }),

    setRole: (userId, role) =>
      runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { role });
      }),

    resetPassword: (userId) =>
      runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { resetPassword: 'tam1234' });
      }),
  };

  return <StoreCtx.Provider value={ctx}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('useStore phải nằm trong StoreProvider');
  return c;
}

export type { BorrowerRole };
