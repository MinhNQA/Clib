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
  CatalogOption,
  CatalogOptionKind,
  Holiday,
  Loan,
  LogEntry,
  Notification,
  Role,
  User,
} from '../types';
import { OPEN_LOAN_STATUSES } from '../types';
import { addDays, addWorkingDays, diffDays, nextWorkday, todayISO } from '../lib/date';
import { api, ApiError, APP_MODE } from '../lib/api';
import {
  canonicalBookCodeKey,
  cleanBookCode,
  cleanCatalogName,
  hasVietnameseDiacritics,
  normalize,
  normalizeCatalogKey,
  validateBookCodeColumnMatch,
} from '../lib/text';
import {
  SEED_BOOKS,
  SEED_LOANS,
  SEED_LOGS,
  SEED_NOTIFICATIONS,
  SEED_USERS,
} from '../data/seed';
import {
  mapAudit,
  mapBook,
  mapCatalogOption,
  mapHoliday,
  mapLoan,
  mapNotification,
  mapUser,
  type BackendAuditDto,
  type BackendBookDto,
  type BackendCatalogOptionDto,
  type BackendHolidayDto,
  type BackendLoanDto,
  type BackendNotificationDto,
  type BackendUserDto,
} from '../lib/mappers';
import {
  exportAccountsExcelDemo,
  exportBooksExcelDemo,
  importAccountsExcelDemo,
  importBooksExcelDemo,
  type ImportSummary,
} from '../lib/excel';
import {
  clearDemoState,
  loadDemoState,
  saveDemoState,
} from '../lib/demoStorage';

export interface State {
  users: User[];
  books: Book[];
  columns: CatalogOption[];
  genres: CatalogOption[];
  loans: Loan[];
  notifications: Notification[];
  logs: LogEntry[];
  holidays: Holiday[];
  sessionUserId: string | null;
  sessionExpiredNotice: string | null;
  today: string;
  loading: boolean;
  authLoading: boolean;
  error: string | null;
}

export type Result = { ok: true } | { ok: false; error: string };

const emptyState = (): State => ({
  users: [],
  books: [],
  columns: [],
  genres: [],
  loans: [],
  notifications: [],
  logs: [],
  holidays: [],
  sessionUserId: null,
  sessionExpiredNotice: null,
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
  login: (identifier: string, password: string) => Promise<Result>;
  logout: () => Promise<void>;
  registerAccount: (
    data: Omit<
      User,
      'id' | 'status' | 'createdAt' | 'consentAt' | 'avatar' | 'password'
    > & { password: string; avatar: string | null }
  ) => Promise<Result & { id?: string }>;
  approveAccount: (userId: string) => Promise<Result>;
  rejectAccount: (userId: string, reason: string) => Promise<Result>;
  bulkRejectAccounts: (
    userIds: string[],
    reason: string
  ) => Promise<Result & { updatedCount?: number; skippedCount?: number }>;
  resubmitAccount: (
    userId: string,
    patch: Partial<
      Pick<User, 'avatar' | 'className' | 'dept' | 'birthYear' | 'phone' | 'cccd'>
    >
  ) => Promise<Result>;
  requestAvatarChange: (avatarDataUrl: string) => Promise<Result>;
  cancelAvatarChange: () => Promise<Result>;
  reviewAvatarChange: (
    userId: string,
    decision: 'APPROVE' | 'REJECT',
    reason?: string
  ) => Promise<Result>;
  createCatalogOption: (kind: CatalogOptionKind, name: string) => Promise<Result>;
  updateCatalogOption: (
    id: string,
    kind: CatalogOptionKind,
    name: string
  ) => Promise<Result>;
  deleteCatalogOption: (id: string, kind: CatalogOptionKind) => Promise<Result>;
  deduplicateCatalogOptions: () => Promise<Result & { removedCount?: number }>;
  exportAccountsExcel: (options?: {
    status?: string;
    template?: boolean;
  }) => Promise<Result>;
  importAccountsExcel: (
    file: File
  ) => Promise<Result & { summary?: ImportSummary }>;
  exportBooksExcel: (options?: { template?: boolean }) => Promise<Result>;
  importBooksExcel: (
    file: File
  ) => Promise<Result & { summary?: ImportSummary }>;
  setAccountLock: (userId: string, locked: boolean) => Promise<Result>;
  changePassword: (oldPw: string, newPw: string) => Promise<Result>;
  adminSetPassword: (userId: string, newPw: string) => Promise<Result>;
  librarianResetPassword: (userId: string, newPassword: string) => Promise<Result>;
  createLoanRequest: (bookId: string) => Promise<Result>;
  createLoanForBorrower: (borrowerId: string, bookId: string) => Promise<Result>;
  cancelLoanRequest: (loanId: string) => Promise<Result>;
  approveLoan: (loanId: string) => Promise<Result>;
  rejectLoan: (loanId: string, reason: string) => Promise<Result>;
  requestReturn: (loanId: string) => Promise<Result>;
  createDirectReturn: (loanId: string) => Promise<Result>;
  approveReturn: (loanId: string) => Promise<Result>;
  rejectReturn: (loanId: string, reason: string) => Promise<Result>;
  addHoliday: (date: string, name: string) => Promise<Result>;
  deleteHoliday: (id: string) => Promise<Result>;
  addBook: (b: BookInput) => Promise<Result>;
  updateBook: (id: string, b: BookInput) => Promise<Result>;
  deleteBook: (id: string) => Promise<Result>;
  bulkUpdateBooks: (
    ids: string[],
    patch: {
      column?: string;
      type?: Book['type'];
      total?: number;
      note?: string;
    }
  ) => Promise<Result & { updatedCount?: number; skippedCount?: number }>;
  bulkDeleteBooks: (
    ids: string[]
  ) => Promise<Result & { deletedCount?: number; skippedCount?: number }>;
  markRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
  setToday: (iso: string) => void;
  resetDemo: () => void;
  createInternalUser: (u: {
    name: string;
    username: string;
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

function buildOpenCountMap(loans: Loan[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const l of loans) {
    if (l.bookId && OPEN_LOAN_STATUSES.includes(l.status)) {
      map.set(l.bookId, (map.get(l.bookId) ?? 0) + 1);
    }
  }
  return map;
}

function normalizeSavedUser(raw: User): User {
  const seed = SEED_USERS.find((s) => s.id === raw.id);
  if (raw.username && raw.username.trim()) {
    if (seed && raw.id === 'PH' && raw.username.trim().toLowerCase() === 'pht') {
      return { ...raw, username: seed.username };
    }
    return raw;
  }
  return {
    ...raw,
    username: seed?.username ?? raw.id.toLowerCase(),
  };
}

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

const INITIAL_DEMO_GENRES: string[] = [
  'QLKD',
  'QLNS',
  'Giáo trình CNOT',
  'TIN',
  'PL',
  'T.A',
  'tiếng anh',
  'tiếng trung',
  'tiếng nga',
  'tiếng pháp',
  'tiếng nhật',
  'CNOT',
  'CĐT',
  'UDPM',
  'TKĐH',
  'Giáo trình',
  'nấu ăn',
  'Y tế sức khỏe',
  'Lý luận VH',
  'Luật và NC',
  'VH - DL',
  'Nhân vật lịch sử',
  'Hồ Chí Minh',
  'VHVN',
  'VH - Âu Mỹ',
  'VH Đông Á',
  'Tạp chí',
  'nông nghiệp',
  'VH',
  'Khéo tay',
  'Đảng',
  'SGK 9',
  'tiếng hàn',
];

function buildCatalogOptionId(kind: CatalogOptionKind, key: string): string {
  return `${kind === 'COLUMN' ? 'COL' : 'GEN'}_${key}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

function deduplicateDemoOptions(
  existing: CatalogOption[],
  kind: CatalogOptionKind,
  books: Book[]
): { options: CatalogOption[]; canonicalMap: Map<string, string>; removedCount: number } {
  const groups = new Map<string, CatalogOption[]>();
  let removedCount = 0;

  for (const opt of existing) {
    const cleaned = cleanCatalogName(opt.name);
    const key = normalizeCatalogKey(cleaned);
    if (!cleaned || !key) {
      removedCount++;
      continue;
    }
    const list = groups.get(key) ?? [];
    list.push({ ...opt, kind, name: cleaned, normalizedKey: key });
    groups.set(key, list);
  }

  const options: CatalogOption[] = [];
  const canonicalMap = new Map<string, string>();

  for (const [key, list] of groups.entries()) {
    const winner = list.find((o) => hasVietnameseDiacritics(o.name)) ?? list[0];
    if (list.length > 1) removedCount += list.length - 1;
    options.push(winner);
    canonicalMap.set(key, winner.name);
  }

  const bookVariants = new Map<string, string[]>();
  for (const b of books) {
    const raw = kind === 'COLUMN' ? b.column : b.type;
    const cleaned = cleanCatalogName(raw);
    const key = normalizeCatalogKey(cleaned);
    if (!cleaned || !key || canonicalMap.has(key)) continue;
    const variants = bookVariants.get(key) ?? [];
    variants.push(cleaned);
    bookVariants.set(key, variants);
  }

  for (const [key, variants] of bookVariants.entries()) {
    const winnerName = variants.find((v) => hasVietnameseDiacritics(v)) ?? variants[0];
    canonicalMap.set(key, winnerName);
    options.push({
      id: buildCatalogOptionId(kind, key),
      kind,
      name: winnerName,
      normalizedKey: key,
    });
  }

  options.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  return { options, canonicalMap, removedCount };
}

function buildInitialDemoGenres(): CatalogOption[] {
  const seedOptions: CatalogOption[] = INITIAL_DEMO_GENRES.map((name, idx) => {
    const cleaned = cleanCatalogName(name);
    const key = normalizeCatalogKey(cleaned);
    return {
      id: `GEN_SEED_${idx}_${key}`,
      kind: 'GENRE',
      name: cleaned,
      normalizedKey: key,
    };
  });
  return deduplicateDemoOptions(seedOptions, 'GENRE', SEED_BOOKS).options;
}

function ensureDemoOption(
  list: CatalogOption[],
  kind: CatalogOptionKind,
  rawName: string
): { canonicalName: string; nextList: CatalogOption[] } {
  const cleaned = cleanCatalogName(rawName);
  const key = normalizeCatalogKey(cleaned);
  if (!cleaned || !key) return { canonicalName: cleaned, nextList: list };
  const existing = list.find(
    (o) => (o.normalizedKey || normalizeCatalogKey(o.name)) === key
  );
  if (existing) {
    return { canonicalName: existing.name, nextList: list };
  }
  const nextList = [
    ...list,
    {
      id: buildCatalogOptionId(kind, key),
      kind,
      name: cleaned,
      normalizedKey: key,
    },
  ].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  return { canonicalName: cleaned, nextList };
}

const defaultDemoState = (): State => ({
  ...emptyState(),
  users: SEED_USERS,
  books: SEED_BOOKS,
  columns: deduplicateDemoOptions([], 'COLUMN', SEED_BOOKS).options,
  genres: buildInitialDemoGenres(),
  loans: SEED_LOANS,
  notifications: SEED_NOTIFICATIONS,
  logs: SEED_LOGS,
  today: todayISO(),
  authLoading: false,
});

function autoCancelDemoLoans(
  prev: State,
  refISO: string
): State {
  const holidayDates = prev.holidays.map((h) => h.date);
  const expired = prev.loans.filter((l) => {
    if (l.status !== 'Chờ duyệt mượn') return false;
    const deadline = addWorkingDays(l.requestedAt.slice(0, 10), 2, holidayDates);
    return refISO > deadline;
  });
  if (expired.length === 0) return prev;

  const expiredIds = new Set(expired.map((l) => l.id));
  const nowIso = `${refISO}T00:00:00`;
  const newNotifs: Notification[] = expired.map((l, idx) => ({
    id: `N_AUTO_${Date.now()}_${idx}`,
    userId: l.userId,
    text: `Yêu cầu mượn sách "${l.bookTitle}" đã tự động hủy do quá 2 ngày làm việc chưa được duyệt.`,
    createdAt: nowIso,
    read: false,
    target: 'history',
  }));
  const newLogs: LogEntry[] = expired.map((l, idx) => ({
    id: `L_AUTO_${Date.now()}_${idx}`,
    time: nowIso,
    actor: 'Hệ thống',
    actorRole: 'SYSTEM',
    action: 'Tự động hủy yêu cầu mượn quá hạn chờ',
    target: l.bookTitle,
    reason: 'Quá 2 ngày làm việc chưa được Thủ thư duyệt (BR-67)',
  }));
  return {
    ...prev,
    loans: prev.loans.map((l) =>
      expiredIds.has(l.id)
        ? {
            ...l,
            status: 'Đã hủy',
            rejectReason:
              'Tự động hủy do quá 2 ngày làm việc chưa được duyệt (BR-67)',
          }
        : l
    ),
    notifications: [...newNotifs, ...prev.notifications],
    logs: [...newLogs, ...prev.logs],
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(() => emptyState());
  const [meUser, setMeUser] = useState<User | null>(null);
  const busyRef = useRef(false);
  const demoHydratedRef = useRef(false);

  useEffect(() => {
    if (APP_MODE !== 'demo') return;
    let active = true;
    void (async () => {
      const saved = await loadDemoState<Partial<State>>();
      if (!active) return;
      let hydrated: State;
      if (saved) {
        const savedBooks = saved.books ? saved.books.map(normalizeSavedBook) : SEED_BOOKS;
        const rawColumns = Array.isArray(saved.columns) ? saved.columns : [];
        const rawGenres = Array.isArray(saved.genres)
          ? saved.genres
          : buildInitialDemoGenres();
        const colSync = deduplicateDemoOptions(rawColumns, 'COLUMN', savedBooks);
        const genSync = deduplicateDemoOptions(rawGenres, 'GENRE', savedBooks);
        const normalizedBooks = savedBooks.map((b) => {
          const ck = normalizeCatalogKey(b.column);
          const gk = normalizeCatalogKey(b.type);
          return {
            ...b,
            column: (ck && colSync.canonicalMap.get(ck)) || b.column,
            type: (gk && genSync.canonicalMap.get(gk)) || b.type,
          };
        });
        hydrated = autoCancelDemoLoans(
          {
            ...emptyState(),
            users:
              saved.users && saved.users.length > 0
                ? saved.users.map(normalizeSavedUser)
                : SEED_USERS,
            books: normalizedBooks,
            columns: colSync.options,
            genres: genSync.options,
            loans: saved.loans ?? SEED_LOANS,
            notifications: saved.notifications ?? SEED_NOTIFICATIONS,
            logs: saved.logs ?? SEED_LOGS,
            holidays: Array.isArray(saved.holidays) ? saved.holidays : [],
            sessionUserId: saved.sessionUserId ?? null,
            today: saved.today ?? todayISO(),
            authLoading: false,
          },
          saved.today ?? todayISO()
        );
      } else {
        hydrated = defaultDemoState();
      }
      demoHydratedRef.current = true;
      setMeUser(
        hydrated.users.find((u) => u.id === hydrated.sessionUserId) ?? null
      );
      setState(hydrated);
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (APP_MODE === 'demo' && demoHydratedRef.current) {
      void saveDemoState({
        users: state.users,
        books: state.books,
        columns: state.columns,
        genres: state.genres,
        loans: state.loans,
        notifications: state.notifications,
        logs: state.logs,
        holidays: state.holidays,
        sessionUserId: state.sessionUserId,
        today: state.today,
      });
    }
  }, [
    state.users,
    state.books,
    state.columns,
    state.genres,
    state.loans,
    state.notifications,
    state.logs,
    state.holidays,
    state.sessionUserId,
    state.today,
  ]);

  const loadForUser = useCallback(async (currentUser: User | null) => {
    if (APP_MODE === 'demo') return;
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

      const [booksRes, optionsRes, notifRes, loansRes, accountsRes, logsRes, holidaysRes] =
        await Promise.all([
          api.get<{ data: BackendBookDto[] }>(
            isTT || isPHT || isAD ? '/staff/books?limit=10000' : '/books?limit=10000'
          ),
          api.get<{
            data: {
              columns: BackendCatalogOptionDto[];
              genres: BackendCatalogOptionDto[];
            };
          }>('/catalog/options'),
          api.get<{ data: BackendNotificationDto[] }>('/notifications?limit=100'),
          isBorrower
            ? api.get<{ data: BackendLoanDto[] }>('/loans/me?limit=100')
            : isTT
              ? api.get<{ data: BackendLoanDto[] }>('/staff/loans?limit=100')
              : Promise.resolve({ data: [] as BackendLoanDto[] }),
          isTT || isPHT || isAD
            ? api.get<{ data: BackendUserDto[] }>(
                isAD ? '/admin/users?limit=500' : '/staff/accounts?limit=500'
              )
              : Promise.resolve({ data: [] as BackendUserDto[] }),
          isAD
            ? api.get<{ data: BackendAuditDto[] }>(
                '/admin/audit-events?limit=100'
              )
            : Promise.resolve({ data: [] as BackendAuditDto[] }),
          api
            .get<{ data: BackendHolidayDto[] }>('/holidays')
            .catch(() => ({ data: [] as BackendHolidayDto[] })),
        ]);

      const mappedUsers = accountsRes.data.map(mapUser);
      if (!mappedUsers.some((u) => u.id === currentUser.id)) {
        mappedUsers.unshift(currentUser);
      }

      setState((prev) => ({
        ...prev,
        users: mappedUsers,
        books: booksRes.data.map(mapBook),
        columns: (optionsRes.data?.columns ?? []).map(mapCatalogOption),
        genres: (optionsRes.data?.genres ?? []).map(mapCatalogOption),
        loans: loansRes.data.map(mapLoan),
        notifications: notifRes.data.map(mapNotification),
        logs: logsRes.data.map(mapAudit),
        holidays: (holidaysRes.data ?? []).map(mapHoliday),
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
    if (APP_MODE === 'demo') return;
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

  // Tự động đăng xuất sau 30 phút không hoạt động (BRS bảo mật phiên)
  const lastActivityRef = useRef<number>(Date.now());
  const lastThrottleRef = useRef<number>(0);

  useEffect(() => {
    if (!meUser) return;
    lastActivityRef.current = Date.now();

    const onActivity = () => {
      const now = Date.now();
      if (now - lastThrottleRef.current >= 5000) {
        lastThrottleRef.current = now;
        lastActivityRef.current = now;
      }
    };

    const events: Array<keyof WindowEventMap> = [
      'mousemove',
      'keydown',
      'click',
      'touchstart',
      'scroll',
    ];
    for (const ev of events) {
      window.addEventListener(ev, onActivity, { passive: true });
    }

    const IDLE_LIMIT_MS = 30 * 60 * 1000;
    const timer = window.setInterval(() => {
      if (Date.now() - lastActivityRef.current > IDLE_LIMIT_MS) {
        window.clearInterval(timer);
        const expiredMsg =
          'Phiên đăng nhập đã hết hạn do không hoạt động trong 30 phút. Vui lòng đăng nhập lại.';
        if (APP_MODE === 'demo') {
          setMeUser(null);
          setState((prev) => ({
            ...prev,
            sessionUserId: null,
            sessionExpiredNotice: expiredMsg,
          }));
        } else {
          void api
            .post('/auth/logout')
            .catch(() => {})
            .finally(() => {
              setMeUser(null);
              setState((prev) => ({
                ...emptyState(),
                today: prev.today,
                authLoading: false,
                sessionExpiredNotice: expiredMsg,
              }));
            });
        }
      }
    }, 30000);

    return () => {
      window.clearInterval(timer);
      for (const ev of events) {
        window.removeEventListener(ev, onActivity);
      }
    };
  }, [meUser]);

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

    login: async (identifier, password) => {
      const clean = identifier.trim();
      if (APP_MODE === 'demo') {
        const lower = clean.toLowerCase();
        const u = state.users.find(
          (x) => (x.username ?? '').toLowerCase() === lower
        );
        if (!u) return { ok: false, error: 'Tên đăng nhập hoặc mật khẩu không đúng.' };
        if (u.status === 'Bị khóa') return { ok: false, error: 'Tài khoản đã bị khóa.' };

        const nowMs = Date.now();
        if (
          u.loginLockedUntil &&
          new Date(u.loginLockedUntil).getTime() > nowMs
        ) {
          const remainingMin = Math.max(
            1,
            Math.ceil((new Date(u.loginLockedUntil).getTime() - nowMs) / 60000)
          );
          return {
            ok: false,
            error: `Bạn đã đăng nhập sai 5 lần liên tiếp. Tài khoản tạm khóa đăng nhập, vui lòng thử lại sau ${remainingMin} phút.`,
          };
        }

        if (u.password !== password) {
          const baseFailures =
            u.loginLockedUntil && new Date(u.loginLockedUntil).getTime() <= nowMs
              ? 0
              : (u.loginFailures ?? 0);
          const nextFailures = baseFailures + 1;
          const lockedUntil =
            nextFailures >= 5
              ? new Date(nowMs + 15 * 60 * 1000).toISOString()
              : null;
          const failedUser: User = {
            ...u,
            loginFailures: nextFailures >= 5 ? 0 : nextFailures,
            loginLockedUntil: lockedUntil,
          };
          setState((prev) => ({
            ...prev,
            users: prev.users.map((x) => (x.id === u.id ? failedUser : x)),
          }));
          if (lockedUntil) {
            return {
              ok: false,
              error:
                'Bạn đã đăng nhập sai 5 lần liên tiếp. Tài khoản bị tạm khóa đăng nhập trong 15 phút.',
            };
          }
          return { ok: false, error: 'Tên đăng nhập hoặc mật khẩu không đúng.' };
        }

        const loggedUser: User =
          (u.loginFailures ?? 0) > 0 || u.loginLockedUntil
            ? { ...u, loginFailures: 0, loginLockedUntil: null }
            : u;
        setMeUser(loggedUser);
        setState((prev) => ({
          ...prev,
          users: prev.users.map((x) => (x.id === u.id ? loggedUser : x)),
          sessionUserId: loggedUser.id,
          sessionExpiredNotice: null,
        }));
        return { ok: true };
      }
      try {
        const res = await api.post<{ data: { user: BackendUserDto } }>(
          '/auth/login',
          { identifier: clean, password }
        );
        const user = mapUser(res.data.user);
        setMeUser(user);
        setState((prev) => ({ ...prev, sessionExpiredNotice: null }));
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
      const cleanUsername = data.username.trim();
      if (APP_MODE === 'demo') {
        if (
          state.users.some(
            (u) => (u.username ?? '').toLowerCase() === cleanUsername.toLowerCase()
          )
        ) {
          return {
            ok: false,
            error: 'Tên đăng nhập đã được sử dụng.',
          };
        }
        const cleanCccd = data.cccd.trim();
        const dup = state.users.some(
          (u) => u.phone === data.phone || (cleanCccd !== '' && u.cccd === cleanCccd)
        );
        if (dup) {
          return {
            ok: false,
            error: 'Số điện thoại hoặc CCCD đã được đăng ký.',
          };
        }
        const newId = `U${Date.now()}`;
        const nowIso = `${state.today}T09:00:00`;
        const newUser: User = {
          id: newId,
          name: data.name,
          username: cleanUsername,
          phone: data.phone,
          cccd: cleanCccd,
          password: data.password,
          role: data.role,
          className: data.className,
          birthYear: data.birthYear,
          dept: data.dept,
          avatar: data.avatar,
          status: 'Chờ duyệt',
          consentAt: nowIso,
          createdAt: nowIso,
        };
        const phtIds = state.users
          .filter((u) => u.role === 'PHT')
          .map((u) => u.id);
        const newNotifs: Notification[] = phtIds.map((pid, idx) => ({
          id: `N${Date.now()}_${idx}`,
          userId: pid,
          text: `Có hồ sơ đăng ký chờ duyệt: ${data.name}`,
          createdAt: nowIso,
          read: false,
          target: 'approvals',
        }));
        setState((prev) => ({
          ...prev,
          users: [newUser, ...prev.users],
          notifications: [...newNotifs, ...prev.notifications],
        }));
        return { ok: true, id: newId };
      }
      try {
        const cleanCccd = data.cccd.trim();
        const res = await api.post<{ data: BackendUserDto }>('/auth/register', {
          name: data.name,
          username: cleanUsername,
          phone: data.phone,
          ...(cleanCccd ? { cccd: cleanCccd } : {}),
          password: data.password,
          role: data.role,
          className: data.className,
          birthYear: data.birthYear,
          department: data.dept,
          avatarRef: data.avatar,
        });
        return { ok: true, id: res.data._id };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      }
    },

    approveAccount: async (userId) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === userId
              ? { ...u, status: 'Đã duyệt', rejectReason: undefined }
              : u
          ),
          notifications: [
            {
              id: `N${Date.now()}`,
              userId,
              text: 'Tài khoản của bạn đã được phê duyệt.',
              createdAt: nowIso,
              read: false,
              target: 'account',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Phó hiệu trưởng',
              actorRole: meUser?.role ?? 'PHT',
              action: 'Duyệt tài khoản',
              target: target.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/accounts/${userId}/review`, {
          decision: 'APPROVE',
        });
      });
    },

    rejectAccount: async (userId, reason) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        const clean = reason.trim();
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === userId
              ? { ...u, status: 'Bị từ chối', rejectReason: clean }
              : u
          ),
          notifications: [
            {
              id: `N${Date.now()}`,
              userId,
              text: `Tài khoản của bạn bị từ chối: ${clean}`,
              createdAt: nowIso,
              read: false,
              target: 'account',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Phó hiệu trưởng',
              actorRole: meUser?.role ?? 'PHT',
              action: 'Từ chối tài khoản',
              target: target.name,
              reason: clean,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/accounts/${userId}/review`, {
          decision: 'REJECT',
          reason,
        });
      });
    },

    bulkRejectAccounts: async (userIds, reason) => {
      const clean = reason.trim();
      if (clean.length < 10) {
        return { ok: false, error: 'Lý do từ chối cần tối thiểu 10 ký tự.' };
      }
      if (APP_MODE === 'demo') {
        const uniqueIds = Array.from(new Set(userIds));
        const matched = state.users.filter(
          (u) =>
            uniqueIds.includes(u.id) &&
            u.status === 'Chờ duyệt' &&
            borrowerRoles.includes(u.role)
        );
        const matchedSet = new Set(matched.map((u) => u.id));
        const nowIso = `${state.today}T10:00:00`;
        const newNotifs: Notification[] = matched.map((u, idx) => ({
          id: `N${Date.now()}_${idx}`,
          userId: u.id,
          text: `Tài khoản của bạn bị từ chối: ${clean}`,
          createdAt: nowIso,
          read: false,
          target: 'account',
        }));
        const newLogs: LogEntry[] = matched.map((u, idx) => ({
          id: `L${Date.now()}_${idx}`,
          time: nowIso,
          actor: meUser?.name ?? 'Phó hiệu trưởng',
          actorRole: meUser?.role ?? 'PHT',
          action: 'Từ chối hàng loạt tài khoản',
          target: u.name,
          reason: clean,
        }));
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            matchedSet.has(u.id)
              ? { ...u, status: 'Bị từ chối', rejectReason: clean }
              : u
          ),
          notifications: [...newNotifs, ...prev.notifications],
          logs: [...newLogs, ...prev.logs],
        }));
        return {
          ok: true,
          updatedCount: matched.length,
          skippedCount: uniqueIds.length - matched.length,
        };
      }
      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        const res = await api.post<{
          data: { updatedCount: number; skippedCount: number };
        }>('/staff/accounts/bulk-review', {
          userIds,
          decision: 'REJECT',
          reason: clean,
        });
        await loadForUser(meUser);
        return {
          ok: true,
          updatedCount: res.data.updatedCount,
          skippedCount: res.data.skippedCount,
        };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    resubmitAccount: async (userId, patch) => {
      if (APP_MODE === 'demo') {
        const current = state.users.find((u) => u.id === userId);
        if (!current) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        if (current.status !== 'Bị từ chối') {
          return {
            ok: false,
            error: 'Chỉ hồ sơ bị từ chối mới có thể chỉnh sửa và gửi duyệt lại.',
          };
        }
        if (
          patch.phone &&
          state.users.some((u) => u.id !== userId && u.phone === patch.phone)
        ) {
          return { ok: false, error: 'Số điện thoại đã được sử dụng.' };
        }
        if (
          patch.cccd &&
          state.users.some((u) => u.id !== userId && u.cccd === patch.cccd)
        ) {
          return { ok: false, error: 'Số CCCD đã được sử dụng.' };
        }
        const updatedUser: User = {
          ...current,
          ...patch,
          status: 'Chờ duyệt',
          rejectReason: undefined,
        };
        const nowIso = `${state.today}T10:00:00`;
        const phtNotifs: Notification[] = state.users
          .filter((u) => u.role === 'PHT')
          .map((pht, idx) => ({
            id: `N${Date.now()}_${idx}`,
            userId: pht.id,
            text: `Hồ sơ ${updatedUser.name} đã cập nhật và gửi duyệt lại.`,
            createdAt: nowIso,
            read: false,
            target: 'approvals',
          }));
        setMeUser(updatedUser);
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) => (u.id === userId ? updatedUser : u)),
          notifications: [...phtNotifs, ...prev.notifications],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: updatedUser.name,
              actorRole: updatedUser.role,
              action: 'Gửi duyệt lại hồ sơ',
              target: updatedUser.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        const res = await api.patch<{ data: BackendUserDto }>('/me/profile', {
          avatarRef: patch.avatar,
          phone: patch.phone,
          ...(patch.cccd ? { cccd: patch.cccd } : {}),
          className: patch.className,
          department: patch.dept,
          birthYear: patch.birthYear,
          resubmit: true,
        });
        const updatedUser = mapUser(res.data);
        setMeUser(updatedUser);
        await loadForUser(updatedUser);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    requestAvatarChange: async (avatarDataUrl) => {
      if (APP_MODE === 'demo') {
        if (!meUser) return { ok: false, error: 'Chưa đăng nhập.' };
        if (
          !borrowerRoles.includes(meUser.role) ||
          (meUser.status !== 'Đã duyệt' && meUser.status !== 'Bị từ chối')
        ) {
          return {
            ok: false,
            error: 'Chỉ thành viên được phép gửi yêu cầu đổi ảnh đại diện.',
          };
        }
        const nowIso = `${state.today}T10:00:00`;
        const updatedUser: User = {
          ...meUser,
          pendingAvatar: avatarDataUrl,
          avatarStatus: 'PENDING',
          avatarRejectReason: undefined,
        };
        const ttNotifs: Notification[] = state.users
          .filter((u) => u.role === 'TT' && u.status !== 'Bị khóa')
          .map((tt, idx) => ({
            id: `N${Date.now()}_${idx}`,
            userId: tt.id,
            text: `Thành viên ${meUser.name} đã gửi yêu cầu đổi ảnh đại diện chờ duyệt.`,
            createdAt: nowIso,
            read: false,
            target: 'approvals',
          }));
        setMeUser(updatedUser);
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) => (u.id === meUser.id ? updatedUser : u)),
          notifications: [...ttNotifs, ...prev.notifications],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser.name,
              actorRole: meUser.role,
              action: 'Gửi yêu cầu đổi ảnh đại diện',
              target: meUser.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        const res = await api.post<{ data: BackendUserDto }>('/me/avatar-request', {
          avatarRef: avatarDataUrl,
        });
        const updatedUser = mapUser(res.data);
        setMeUser(updatedUser);
        await loadForUser(updatedUser);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    cancelAvatarChange: async () => {
      if (APP_MODE === 'demo') {
        if (!meUser) return { ok: false, error: 'Chưa đăng nhập.' };
        if (meUser.avatarStatus !== 'PENDING') {
          return { ok: false, error: 'Không có yêu cầu đổi ảnh đang chờ duyệt để hủy.' };
        }
        const updatedUser: User = {
          ...meUser,
          pendingAvatar: null,
          avatarStatus: 'NONE',
          avatarRejectReason: undefined,
        };
        setMeUser(updatedUser);
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) => (u.id === meUser.id ? updatedUser : u)),
        }));
        return { ok: true };
      }
      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        const res = await api.delete<{ data?: BackendUserDto }>('/me/avatar-request');
        if (res?.data) {
          const updatedUser = mapUser(res.data);
          setMeUser(updatedUser);
          await loadForUser(updatedUser);
        } else {
          await refresh();
        }
        return { ok: true };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    reviewAvatarChange: async (userId, decision, reason) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        if (
          !target.pendingAvatar ||
          (target.avatarStatus !== 'PENDING' && target.avatarStatus !== 'REJECTED')
        ) {
          return {
            ok: false,
            error: 'Không có yêu cầu đổi ảnh đại diện hợp lệ để xử lý.',
          };
        }
        const nowIso = `${state.today}T10:00:00`;
        if (decision === 'APPROVE') {
          const updatedTarget: User = {
            ...target,
            avatar: target.pendingAvatar,
            pendingAvatar: null,
            avatarStatus: 'APPROVED',
            avatarRejectReason: undefined,
          };
          setState((prev) => ({
            ...prev,
            users: prev.users.map((u) => (u.id === userId ? updatedTarget : u)),
            notifications: [
              {
                id: `N${Date.now()}`,
                userId,
                text: 'Yêu cầu đổi ảnh đại diện của bạn đã được Thủ thư phê duyệt.',
                createdAt: nowIso,
                read: false,
                target: 'account',
              },
              ...prev.notifications,
            ],
            logs: [
              {
                id: `L${Date.now()}`,
                time: nowIso,
                actor: meUser?.name ?? 'Thủ thư',
                actorRole: meUser?.role ?? 'TT',
                action: 'Duyệt đổi ảnh đại diện',
                target: target.name,
              },
              ...prev.logs,
            ],
          }));
          if (meUser?.id === userId) setMeUser(updatedTarget);
          return { ok: true };
        }

        const clean = (reason ?? '').trim();
        if (clean.length < 10) {
          return { ok: false, error: 'Lý do từ chối cần tối thiểu 10 ký tự.' };
        }
        // Keep target.avatar untouched so the previous avatar stays active.
        const updatedTarget: User = {
          ...target,
          avatarStatus: 'REJECTED',
          avatarRejectReason: clean,
        };
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) => (u.id === userId ? updatedTarget : u)),
          notifications: [
            {
              id: `N${Date.now()}`,
              userId,
              text: `Yêu cầu đổi ảnh đại diện bị từ chối: ${clean}. Hệ thống vẫn giữ ảnh đại diện trước đó của bạn.`,
              createdAt: nowIso,
              read: false,
              target: 'account',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Từ chối đổi ảnh đại diện',
              target: target.name,
              reason: clean,
            },
            ...prev.logs,
          ],
        }));
        if (meUser?.id === userId) setMeUser(updatedTarget);
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/accounts/${userId}/avatar-review`, {
          decision,
          ...(decision === 'REJECT' ? { reason: reason?.trim() } : {}),
        });
      });
    },

    createCatalogOption: async (kind, rawName) => {
      const name = cleanCatalogName(rawName);
      if (!name || name.length > 50) {
        return { ok: false, error: 'Tên cột/thể loại phải từ 1 đến 50 ký tự.' };
      }
      if (APP_MODE === 'demo') {
        const key = normalizeCatalogKey(name);
        if (!key) return { ok: false, error: 'Tên cột/thể loại không hợp lệ.' };
        const list = kind === 'COLUMN' ? state.columns : state.genres;
        const dup = list.find(
          (o) => (o.normalizedKey || normalizeCatalogKey(o.name)) === key
        );
        if (dup) {
          return {
            ok: false,
            error:
              kind === 'COLUMN'
                ? `Cột "${dup.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`
                : `Thể loại "${dup.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`,
          };
        }
        const created: CatalogOption = {
          id: buildCatalogOptionId(kind, key),
          kind,
          name,
          normalizedKey: key,
        };
        const nextList = [...list, created].sort((a, b) =>
          a.name.localeCompare(b.name, 'vi')
        );
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          ...(kind === 'COLUMN' ? { columns: nextList } : { genres: nextList }),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: kind === 'COLUMN' ? 'Tạo cột sách' : 'Tạo thể loại sách',
              target: name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/staff/catalog/options', { kind, name });
      });
    },

    updateCatalogOption: async (id, kind, rawName) => {
      const name = cleanCatalogName(rawName);
      if (!name || name.length > 50) {
        return { ok: false, error: 'Tên cột/thể loại phải từ 1 đến 50 ký tự.' };
      }
      if (APP_MODE === 'demo') {
        const key = normalizeCatalogKey(name);
        if (!key) return { ok: false, error: 'Tên cột/thể loại không hợp lệ.' };
        const list = kind === 'COLUMN' ? state.columns : state.genres;
        const target = list.find((o) => o.id === id);
        if (!target) return { ok: false, error: 'Không tìm thấy mục cần sửa.' };
        const dup = list.find(
          (o) =>
            o.id !== id &&
            (o.normalizedKey || normalizeCatalogKey(o.name)) === key
        );
        if (dup) {
          return {
            ok: false,
            error:
              kind === 'COLUMN'
                ? `Cột "${dup.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`
                : `Thể loại "${dup.name}" đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).`,
          };
        }
        const oldKey = target.normalizedKey || normalizeCatalogKey(target.name);
        const nextList = list
          .map((o) =>
            o.id === id ? { ...o, name, normalizedKey: key } : o
          )
          .sort((a, b) => a.name.localeCompare(b.name, 'vi'));
        const nextBooks = state.books.map((b) => {
          const val = kind === 'COLUMN' ? b.column : b.type;
          if (normalizeCatalogKey(val) !== oldKey) return b;
          return kind === 'COLUMN'
            ? { ...b, column: name }
            : { ...b, type: name };
        });
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          books: nextBooks,
          ...(kind === 'COLUMN' ? { columns: nextList } : { genres: nextList }),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: kind === 'COLUMN' ? 'Sửa cột sách' : 'Sửa thể loại sách',
              target: `${target.name} → ${name}`,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.patch(`/staff/catalog/options/${id}`, { name });
      });
    },

    deleteCatalogOption: async (id, kind) => {
      if (APP_MODE === 'demo') {
        const list = kind === 'COLUMN' ? state.columns : state.genres;
        const target = list.find((o) => o.id === id);
        if (!target) return { ok: false, error: 'Không tìm thấy mục cần xóa.' };
        const targetKey = target.normalizedKey || normalizeCatalogKey(target.name);
        const bookCount = state.books.filter((b) =>
          normalizeCatalogKey(kind === 'COLUMN' ? b.column : b.type) === targetKey
        ).length;
        if (bookCount > 0) {
          return {
            ok: false,
            error: `Không thể xóa "${target.name}" vì đang có ${bookCount} đầu sách sử dụng. Hãy sửa tên hoặc chuyển sách trước.`,
          };
        }
        const nextList = list.filter((o) => o.id !== id);
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          ...(kind === 'COLUMN' ? { columns: nextList } : { genres: nextList }),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: kind === 'COLUMN' ? 'Xóa cột sách' : 'Xóa thể loại sách',
              target: target.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.delete(`/staff/catalog/options/${id}`);
      });
    },

    deduplicateCatalogOptions: async () => {
      if (APP_MODE === 'demo') {
        const colSync = deduplicateDemoOptions(state.columns, 'COLUMN', state.books);
        const genSync = deduplicateDemoOptions(state.genres, 'GENRE', state.books);
        const nextBooks = state.books.map((b) => {
          const ck = normalizeCatalogKey(b.column);
          const gk = normalizeCatalogKey(b.type);
          return {
            ...b,
            column: (ck && colSync.canonicalMap.get(ck)) || b.column,
            type: (gk && genSync.canonicalMap.get(gk)) || b.type,
          };
        });
        const removedCount = colSync.removedCount + genSync.removedCount;
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          books: nextBooks,
          columns: colSync.options,
          genres: genSync.options,
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Gộp trùng lặp cột & thể loại',
              target: `Đã xóa ${removedCount} mục trùng`,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true, removedCount };
      }
      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        const res = await api.post<{
          data: { removedColumns: number; removedGenres: number; updatedBooks: number };
        }>('/staff/catalog/options/deduplicate');
        await loadForUser(meUser);
        return {
          ok: true,
          removedCount: res.data.removedColumns + res.data.removedGenres,
        };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    exportAccountsExcel: async (options) => {
      try {
        if (APP_MODE === 'demo') {
          await exportAccountsExcelDemo(
            state.users,
            Boolean(options?.template)
          );
          return { ok: true };
        }
        const params = new URLSearchParams();
        if (options?.template) params.set('template', 'true');
        if (options?.status) params.set('status', options.status);
        const qs = params.toString();
        await api.download(
          `/staff/accounts/export${qs ? `?${qs}` : ''}`,
          options?.template
            ? 'mau-nhap-tai-khoan-clib.xlsx'
            : 'tai-khoan-clib.xlsx'
        );
        return { ok: true };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      }
    },

    importAccountsExcel: async (file) => {
      try {
        if (APP_MODE === 'demo') {
          const { users, summary } = await importAccountsExcelDemo(
            file,
            state.users,
            state.today
          );
          const nowIso = `${state.today}T10:00:00`;
          setState((prev) => ({
            ...prev,
            users,
            logs: [
              {
                id: `L${Date.now()}`,
                time: nowIso,
                actor: meUser?.name ?? 'Phó hiệu trưởng',
                actorRole: meUser?.role ?? 'PHT',
                action: 'Nhập tài khoản từ Excel',
                target: `${summary.totalRows} dòng`,
                reason: `Tạo mới: ${summary.createdCount}, Cập nhật: ${summary.updatedCount}, Bỏ qua: ${summary.skippedCount}`,
              },
              ...prev.logs,
            ],
          }));
          return { ok: true, summary };
        }
        const formData = new FormData();
        formData.append('file', file);
        const res = await api.upload<{ data: ImportSummary }>(
          '/staff/accounts/import',
          formData
        );
        await loadForUser(meUser);
        return { ok: true, summary: res.data };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      }
    },

    exportBooksExcel: async (options) => {
      try {
        if (APP_MODE === 'demo') {
          const openMap = buildOpenCountMap(state.loans);
          const availMap = new Map<string, number>();
          for (const b of state.books) {
            availMap.set(b.id, Math.max(0, b.total - (openMap.get(b.id) ?? 0)));
          }
          await exportBooksExcelDemo(
            state.books,
            (bookId) => availMap.get(bookId) ?? 0,
            Boolean(options?.template)
          );
          return { ok: true };
        }
        const qs = options?.template ? '?template=true' : '';
        await api.download(
          `/staff/books/export${qs}`,
          options?.template
            ? 'mau-nhap-sach-clib.xlsx'
            : 'danh-muc-sach-clib.xlsx'
        );
        return { ok: true };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      }
    },

    importBooksExcel: async (file) => {
      try {
        if (APP_MODE === 'demo') {
          const openMap = buildOpenCountMap(state.loans);
          const { books, summary } = await importBooksExcelDemo(
            file,
            state.books,
            (bookId) => openMap.get(bookId) ?? 0
          );
          const colSync = deduplicateDemoOptions(state.columns, 'COLUMN', books);
          const genSync = deduplicateDemoOptions(state.genres, 'GENRE', books);
          const normalizedBooks = books.map((b) => {
            const ck = normalizeCatalogKey(b.column);
            const gk = normalizeCatalogKey(b.type);
            return {
              ...b,
              column: (ck && colSync.canonicalMap.get(ck)) || b.column,
              type: (gk && genSync.canonicalMap.get(gk)) || b.type,
            };
          });
          const nowIso = `${state.today}T10:00:00`;
          setState((prev) => ({
            ...prev,
            books: normalizedBooks,
            columns: colSync.options,
            genres: genSync.options,
            logs: [
              {
                id: `L${Date.now()}`,
                time: nowIso,
                actor: meUser?.name ?? 'Thủ thư',
                actorRole: meUser?.role ?? 'TT',
                action: 'Nhập danh mục sách từ Excel',
                target: `${summary.totalRows} dòng`,
                reason: `Tạo mới: ${summary.createdCount}, Cập nhật: ${summary.updatedCount}, Bỏ qua: ${summary.skippedCount}`,
              },
              ...prev.logs,
            ],
          }));
          return { ok: true, summary };
        }
        const formData = new FormData();
        formData.append('file', file);
        const res = await api.upload<{ data: ImportSummary }>(
          '/staff/books/import',
          formData
        );
        await loadForUser(meUser);
        return { ok: true, summary: res.data };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      }
    },

    setAccountLock: async (userId, locked) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        if (target.id === meUser?.id) {
          return { ok: false, error: 'Không thể tự khóa tài khoản của chính mình.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === userId
              ? { ...u, status: locked ? 'Bị khóa' : 'Đã duyệt' }
              : u
          ),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Admin',
              actorRole: meUser?.role ?? 'AD',
              action: locked ? 'Khóa tài khoản' : 'Mở khóa tài khoản',
              target: target.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { isLocked: locked });
      });
    },

    changePassword: async (oldPw, newPw) => {
      if (APP_MODE === 'demo') {
        if (!meUser) return { ok: false, error: 'Chưa đăng nhập.' };
        const nowMs = Date.now();
        if (
          meUser.passwordChangeLockedUntil &&
          new Date(meUser.passwordChangeLockedUntil).getTime() > nowMs
        ) {
          return {
            ok: false,
            error:
              'Bạn đã nhập sai mật khẩu cũ 5 lần liên tiếp. Chức năng đổi mật khẩu tạm khóa 15 phút.',
          };
        }
        if (meUser.password !== oldPw) {
          const nextFailures = (meUser.passwordChangeFailures ?? 0) + 1;
          const lockedUntil =
            nextFailures >= 5
              ? new Date(nowMs + 15 * 60 * 1000).toISOString()
              : null;
          const failedUser: User = {
            ...meUser,
            passwordChangeFailures: nextFailures >= 5 ? 0 : nextFailures,
            passwordChangeLockedUntil: lockedUntil,
          };
          setMeUser(failedUser);
          setState((prev) => ({
            ...prev,
            users: prev.users.map((u) => (u.id === meUser.id ? failedUser : u)),
          }));
          return {
            ok: false,
            error: lockedUntil
              ? 'Bạn đã nhập sai mật khẩu cũ 5 lần liên tiếp. Chức năng đổi mật khẩu tạm khóa 15 phút.'
              : 'Mật khẩu cũ không đúng.',
          };
        }
        if (newPw === oldPw) {
          return {
            ok: false,
            error: 'Mật khẩu mới phải khác mật khẩu cũ (BR-72).',
          };
        }
        const nowIso = `${state.today}T10:00:00`;
        const updatedMe: User = {
          ...meUser,
          password: newPw,
          mustChangePassword: false,
          passwordChangeFailures: 0,
          passwordChangeLockedUntil: null,
        };
        setMeUser(updatedMe);
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) => (u.id === meUser.id ? updatedMe : u)),
          notifications: [
            {
              id: `N${Date.now()}`,
              userId: meUser.id,
              text: 'Mật khẩu của bạn vừa được thay đổi. Nếu không phải bạn, hãy liên hệ Thủ thư ngay.',
              createdAt: nowIso,
              read: false,
              target: 'account',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser.name,
              actorRole: meUser.role,
              action: 'Đổi mật khẩu',
              target: meUser.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        await api.patch('/me/password', {
          currentPassword: oldPw,
          newPassword: newPw,
        });
        const meRes = await api.get<{ data: BackendUserDto }>('/auth/me');
        const updatedUser = mapUser(meRes.data);
        setMeUser(updatedUser);
        await loadForUser(updatedUser);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    adminSetPassword: async (userId, newPw) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === userId
              ? { ...u, password: newPw, mustChangePassword: false }
              : u
          ),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Admin',
              actorRole: meUser?.role ?? 'AD',
              action: 'Đặt lại mật khẩu',
              target: target.name,
            },
            ...prev.logs,
          ],
        }));
        if (meUser?.id === userId) {
          setMeUser({ ...meUser, password: newPw, mustChangePassword: false });
        }
        return { ok: true };
      }
      return runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { resetPassword: newPw });
      });
    },

    librarianResetPassword: async (userId, newPassword) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        if (!borrowerRoles.includes(target.role)) {
          return { ok: false, error: 'Thủ thư chỉ được đặt lại mật khẩu cho người mượn.' };
        }
        if (target.status === 'Bị khóa') {
          return { ok: false, error: 'Không thể đặt lại mật khẩu cho tài khoản đang bị khóa.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  password: newPassword,
                  mustChangePassword: true,
                  loginFailures: 0,
                  loginLockedUntil: null,
                  passwordChangeFailures: 0,
                  passwordChangeLockedUntil: null,
                }
              : u
          ),
          notifications: [
            {
              id: `N${Date.now()}`,
              userId,
              text: 'Thủ thư đã đặt lại mật khẩu tạm cho tài khoản của bạn. Vui lòng đổi mật khẩu ngay sau khi đăng nhập.',
              createdAt: nowIso,
              read: false,
              target: 'account',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Đặt lại mật khẩu người mượn',
              target: target.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/accounts/${userId}/reset-password`, {
          newPassword,
          identityVerified: true,
        });
      });
    },

    createLoanRequest: async (bookId) => {
      if (APP_MODE === 'demo') {
        if (!meUser) return { ok: false, error: 'Chưa đăng nhập.' };
        const book = state.books.find((x) => x.id === bookId);
        if (!book) return { ok: false, error: 'Không tìm thấy sách.' };
        const openLoans = userOpenLoans(state, meUser.id);
        const normTitle = normalize(book.title);
        const normCol = normalize(book.column);
        if (
          openLoans.some(
            (l) =>
              l.bookId === book.id ||
              (normalize(l.bookTitle) === normTitle &&
                normalize(l.bookLocation) === normCol)
          )
        ) {
          return {
            ok: false,
            error: 'Bạn đang có yêu cầu hoặc đang mượn tựa sách này.',
          };
        }
        if (available(state, bookId) < 1) return { ok: false, error: 'Sách đã hết.' };
        const nowIso = `${state.today}T09:00:00`;
        const newLoan: Loan = {
          id: `G${Date.now()}`,
          userId: meUser.id,
          bookId: book.id,
          bookTitle: book.title,
          bookLocation: book.column,
          requestedAt: nowIso,
          borrowDate: null,
          dueDate: null,
          returnRequestedAt: null,
          returnedAt: null,
          status: 'Chờ duyệt mượn',
        };
        const ttNotifs: Notification[] = state.users
          .filter((u) => u.role === 'TT' && u.status !== 'Bị khóa')
          .map((tt, idx) => ({
            id: `N${Date.now()}_${idx}`,
            userId: tt.id,
            text: `Có yêu cầu mượn sách mới từ ${meUser.name}: "${book.title}".`,
            createdAt: nowIso,
            read: false,
            target: 'loans',
          }));
        setState((prev) => ({
          ...prev,
          loans: [newLoan, ...prev.loans],
          notifications: [...ttNotifs, ...prev.notifications],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/loans', { bookId });
      });
    },

    createLoanForBorrower: async (borrowerId, bookId) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === borrowerId);
        if (!target || !canBorrow(target)) {
          return {
            ok: false,
            error: 'Chỉ tài khoản đã duyệt và không bị khóa mới được mượn sách.',
          };
        }
        const book = state.books.find((b) => b.id === bookId);
        if (!book) return { ok: false, error: 'Không tìm thấy sách.' };
        if (userHasOverdue(state, borrowerId)) {
          return {
            ok: false,
            error: 'Thành viên đang có sách quá hạn, không thể mượn thêm.',
          };
        }
        const openLoans = userOpenLoans(state, borrowerId);
        if (openLoans.length >= 2) {
          return {
            ok: false,
            error: 'Thành viên đã đạt giới hạn tối đa 2 phiếu mượn đang mở.',
          };
        }
        const normTitle = normalize(book.title);
        const normCol = normalize(book.column);
        if (
          openLoans.some(
            (l) =>
              l.bookId === bookId ||
              (normalize(l.bookTitle) === normTitle &&
                normalize(l.bookLocation) === normCol)
          )
        ) {
          return {
            ok: false,
            error: 'Thành viên đang mượn hoặc có yêu cầu cho tựa sách này.',
          };
        }
        if (available(state, bookId) < 1) {
          return { ok: false, error: 'Sách này hiện đã hết bản có sẵn.' };
        }
        const nowIso = `${state.today}T09:00:00`;
        const holidayDates = state.holidays.map((h) => h.date);
        const newLoan: Loan = {
          id: `G${Date.now()}`,
          userId: borrowerId,
          bookId: book.id,
          bookTitle: book.title,
          bookLocation: book.column,
          requestedAt: nowIso,
          borrowDate: state.today,
          dueDate: nextWorkday(addDays(state.today, 7), holidayDates),
          returnRequestedAt: null,
          returnedAt: null,
          status: 'Đang mượn',
          approvedBy: meUser?.id,
        };
        const notif: Notification = {
          id: `N${Date.now()}`,
          userId: borrowerId,
          text: `Thủ thư đã tạo phiếu mượn sách "${book.title}" cho bạn.`,
          createdAt: nowIso,
          read: false,
          target: 'loans',
        };
        const log: LogEntry = {
          id: `L${Date.now()}`,
          time: nowIso,
          actor: meUser?.name ?? 'Thủ thư',
          actorRole: meUser?.role ?? 'TT',
          action: 'Tạo phiếu mượn cho thành viên',
          target: `${target.name} — ${book.title}`,
        };
        setState((prev) => ({
          ...prev,
          loans: [newLoan, ...prev.loans],
          notifications: [notif, ...prev.notifications],
          logs: [log, ...prev.logs],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/staff/loans', { borrowerId, bookId });
      });
    },

    cancelLoanRequest: async (loanId) => {
      if (APP_MODE === 'demo') {
        const target = state.loans.find((l) => l.id === loanId);
        if (!target || target.status !== 'Chờ duyệt mượn') {
          return { ok: false, error: 'Không thể hủy yêu cầu ở trạng thái hiện tại.' };
        }
        setState((prev) => ({
          ...prev,
          loans: prev.loans.map((l) =>
            l.id === loanId ? { ...l, status: 'Đã hủy' } : l
          ),
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/loans/${loanId}/cancel`);
      });
    },

    approveLoan: async (loanId) => {
      if (APP_MODE === 'demo') {
        const target = state.loans.find((l) => l.id === loanId);
        if (!target || target.status !== 'Chờ duyệt mượn') {
          return { ok: false, error: 'Phiếu mượn không ở trạng thái chờ duyệt.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        const dueDate = nextWorkday(
          addDays(state.today, 7),
          state.holidays.map((h) => h.date)
        );
        const approver = meUser?.name ?? meUser?.id ?? 'Thủ thư';
        setState((prev) => ({
          ...prev,
          loans: prev.loans.map((l) =>
            l.id === loanId
              ? {
                  ...l,
                  status: 'Đang mượn',
                  borrowDate: state.today,
                  dueDate,
                  approvedBy: approver,
                }
              : l
          ),
          notifications: [
            {
              id: `N${Date.now()}_${loanId}`,
              userId: target.userId,
              text: `Yêu cầu mượn "${target.bookTitle}" đã được duyệt.`,
              createdAt: nowIso,
              read: false,
              target: 'loans',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}_${loanId}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Duyệt mượn sách',
              target: target.bookTitle,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/approve`);
      });
    },

    rejectLoan: async (loanId, reason) => {
      if (APP_MODE === 'demo') {
        const clean = reason.trim();
        if (!clean) return { ok: false, error: 'Vui lòng nhập lý do từ chối.' };
        const target = state.loans.find((l) => l.id === loanId);
        if (!target || target.status !== 'Chờ duyệt mượn') {
          return { ok: false, error: 'Phiếu mượn không ở trạng thái chờ duyệt.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          loans: prev.loans.map((l) =>
            l.id === loanId
              ? { ...l, status: 'Từ chối mượn', rejectReason: clean }
              : l
          ),
          notifications: [
            {
              id: `N${Date.now()}_${loanId}`,
              userId: target.userId,
              text: `Yêu cầu mượn "${target.bookTitle}" bị từ chối: ${clean}`,
              createdAt: nowIso,
              read: false,
              target: 'loans',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}_${loanId}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Từ chối mượn sách',
              target: target.bookTitle,
              reason: clean,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/reject`, { reason });
      });
    },

    requestReturn: async (loanId) => {
      if (APP_MODE === 'demo') {
        const target = state.loans.find((l) => l.id === loanId);
        if (!target || target.status !== 'Đang mượn') {
          return { ok: false, error: 'Chỉ phiếu đang mượn mới có thể yêu cầu trả.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        const borrowerName =
          meUser?.name ??
          state.users.find((u) => u.id === target.userId)?.name ??
          'Người mượn';
        const ttNotifs: Notification[] = state.users
          .filter((u) => u.role === 'TT' && u.status !== 'Bị khóa')
          .map((tt, idx) => ({
            id: `N${Date.now()}_${idx}`,
            userId: tt.id,
            text: `Có yêu cầu trả sách từ ${borrowerName}: "${target.bookTitle}".`,
            createdAt: nowIso,
            read: false,
            target: 'loans',
          }));
        setState((prev) => ({
          ...prev,
          loans: prev.loans.map((l) =>
            l.id === loanId
              ? { ...l, status: 'Chờ duyệt trả', returnRequestedAt: nowIso }
              : l
          ),
          notifications: [...ttNotifs, ...prev.notifications],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/loans/${loanId}/return-request`);
      });
    },

    createDirectReturn: async (loanId) => {
      if (APP_MODE === 'demo') {
        const target = state.loans.find((l) => l.id === loanId);
        if (!target || target.status !== 'Đang mượn') {
          return { ok: false, error: 'Chỉ phiếu đang mượn mới có thể ghi nhận trả tại quầy.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        const approver = meUser?.name ?? meUser?.id ?? 'Thủ thư';
        setState((prev) => ({
          ...prev,
          loans: prev.loans.map((l) =>
            l.id === loanId
              ? {
                  ...l,
                  status: 'Đã trả',
                  returnedAt: nowIso,
                  returnApprovedBy: approver,
                }
              : l
          ),
          notifications: [
            {
              id: `N${Date.now()}_${loanId}`,
              userId: target.userId,
              text: `Thủ thư đã ghi nhận trả sách "${target.bookTitle}" tại quầy.`,
              createdAt: nowIso,
              read: false,
              target: 'history',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}_${loanId}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Ghi nhận trả sách tại quầy',
              target: target.bookTitle,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/return-direct`);
      });
    },

    approveReturn: async (loanId) => {
      if (APP_MODE === 'demo') {
        const target = state.loans.find((l) => l.id === loanId);
        if (!target || target.status !== 'Chờ duyệt trả') {
          return { ok: false, error: 'Phiếu không ở trạng thái chờ duyệt trả.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        const approver = meUser?.name ?? meUser?.id ?? 'Thủ thư';
        setState((prev) => ({
          ...prev,
          loans: prev.loans.map((l) =>
            l.id === loanId
              ? {
                  ...l,
                  status: 'Đã trả',
                  returnedAt: nowIso,
                  returnApprovedBy: approver,
                }
              : l
          ),
          notifications: [
            {
              id: `N${Date.now()}_${loanId}`,
              userId: target.userId,
              text: `Trả sách "${target.bookTitle}" đã được xác nhận.`,
              createdAt: nowIso,
              read: false,
              target: 'history',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}_${loanId}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Xác nhận trả sách',
              target: target.bookTitle,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/return/approve`);
      });
    },

    rejectReturn: async (loanId, reason) => {
      if (APP_MODE === 'demo') {
        const clean = reason.trim();
        if (!clean) return { ok: false, error: 'Vui lòng nhập lý do từ chối.' };
        const target = state.loans.find((l) => l.id === loanId);
        if (!target || target.status !== 'Chờ duyệt trả') {
          return { ok: false, error: 'Phiếu không ở trạng thái chờ duyệt trả.' };
        }
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          loans: prev.loans.map((l) =>
            l.id === loanId
              ? { ...l, status: 'Đang mượn', returnRejectReason: clean }
              : l
          ),
          notifications: [
            {
              id: `N${Date.now()}_${loanId}`,
              userId: target.userId,
              text: `Yêu cầu trả "${target.bookTitle}" bị từ chối: ${clean}`,
              createdAt: nowIso,
              read: false,
              target: 'loans',
            },
            ...prev.notifications,
          ],
          logs: [
            {
              id: `L${Date.now()}_${loanId}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Từ chối trả sách',
              target: target.bookTitle,
              reason: clean,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post(`/staff/loans/${loanId}/return/reject`, { reason });
      });
    },

    addBook: async (b) => {
      const cleanedCode = cleanBookCode(b.code);
      if (APP_MODE === 'demo') {
        const colErr = validateBookCodeColumnMatch(cleanedCode, b.column);
        if (colErr) return { ok: false, error: colErr };
        const codeKey = canonicalBookCodeKey(cleanedCode);
        const dup = state.books.some(
          (x) => canonicalBookCodeKey(x.code) === codeKey
        );
        if (dup) return { ok: false, error: 'Mã sách này đã tồn tại (BR-44), vui lòng nhập mã khác.' };
        const colRes = ensureDemoOption(state.columns, 'COLUMN', b.column);
        const genRes = ensureDemoOption(state.genres, 'GENRE', b.type);
        const nextBook: Book = {
          id: `B${Date.now()}`,
          code: cleanedCode,
          column: colRes.canonicalName,
          title: b.title.trim(),
          type: genRes.canonicalName,
          total: b.total,
          note: b.note.trim(),
        };
        setState((prev) => ({
          ...prev,
          books: [nextBook, ...prev.books],
          columns: colRes.nextList,
          genres: genRes.nextList,
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/staff/books', {
          code: cleanedCode,
          column: b.column.trim(),
          title: b.title.trim(),
          type: b.type.trim(),
          totalCopies: b.total,
          note: b.note.trim(),
        });
      });
    },

    updateBook: async (id, b) => {
      const cleanedCode = cleanBookCode(b.code);
      if (APP_MODE === 'demo') {
        const colErr = validateBookCodeColumnMatch(cleanedCode, b.column);
        if (colErr) return { ok: false, error: colErr };
        const codeKey = canonicalBookCodeKey(cleanedCode);
        const dup = state.books.some(
          (x) => x.id !== id && canonicalBookCodeKey(x.code) === codeKey
        );
        if (dup) return { ok: false, error: 'Mã sách này đã tồn tại (BR-44), vui lòng nhập mã khác.' };
        const open = openCount(state, id);
        if (b.total < open) {
          return { ok: false, error: `Số lượng không được nhỏ hơn số giao dịch mở (${open}).` };
        }
        const colRes = ensureDemoOption(state.columns, 'COLUMN', b.column);
        const genRes = ensureDemoOption(state.genres, 'GENRE', b.type);
        setState((prev) => ({
          ...prev,
          columns: colRes.nextList,
          genres: genRes.nextList,
          books: prev.books.map((x) =>
            x.id === id
              ? {
                  ...x,
                  code: cleanedCode,
                  column: colRes.canonicalName,
                  title: b.title.trim(),
                  type: genRes.canonicalName,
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
          code: cleanedCode,
          column: b.column.trim(),
          title: b.title.trim(),
          type: b.type.trim(),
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

    bulkUpdateBooks: async (ids, patch) => {
      const uniqueIds = Array.from(new Set(ids));
      if (uniqueIds.length === 0) {
        return { ok: false, error: 'Chưa chọn đầu sách nào.' };
      }
      if (APP_MODE === 'demo') {
        const idSet = new Set(uniqueIds);
        const openMap = buildOpenCountMap(state.loans);
        let updatedCount = 0;
        let skippedCount = 0;

        let nextColumns = state.columns;
        let nextGenres = state.genres;
        let canonicalCol: string | undefined;
        let canonicalType: string | undefined;
        if (patch.column !== undefined) {
          const res = ensureDemoOption(nextColumns, 'COLUMN', patch.column);
          canonicalCol = res.canonicalName;
          nextColumns = res.nextList;
        }
        if (patch.type !== undefined) {
          const res = ensureDemoOption(nextGenres, 'GENRE', patch.type);
          canonicalType = res.canonicalName;
          nextGenres = res.nextList;
        }

        const nextBooks = state.books.map((b) => {
          if (!idSet.has(b.id)) return b;
          const open = openMap.get(b.id) ?? 0;
          if (patch.total !== undefined && patch.total < open) {
            skippedCount++;
            return b;
          }
          updatedCount++;
          return {
            ...b,
            ...(canonicalCol !== undefined ? { column: canonicalCol } : {}),
            ...(canonicalType !== undefined ? { type: canonicalType } : {}),
            ...(patch.total !== undefined ? { total: patch.total } : {}),
            ...(patch.note !== undefined ? { note: patch.note.trim() } : {}),
          };
        });

        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          books: nextBooks,
          columns: nextColumns,
          genres: nextGenres,
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Cập nhật hàng loạt sách',
              target: `${updatedCount} đầu sách`,
              reason: skippedCount > 0 ? `Bỏ qua ${skippedCount} sách do số lượng nhỏ hơn giao dịch mở` : undefined,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true, updatedCount, skippedCount };
      }

      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        const res = await api.post<{
          data: { updatedCount: number; skippedCount: number };
        }>('/staff/books/bulk-update', {
          bookIds: uniqueIds,
          ...(patch.column !== undefined ? { column: patch.column.trim() } : {}),
          ...(patch.type !== undefined ? { type: patch.type.trim() } : {}),
          ...(patch.total !== undefined ? { totalCopies: patch.total } : {}),
          ...(patch.note !== undefined ? { note: patch.note.trim() } : {}),
        });
        await loadForUser(meUser);
        return {
          ok: true,
          updatedCount: res.data.updatedCount,
          skippedCount: res.data.skippedCount,
        };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    bulkDeleteBooks: async (ids) => {
      const uniqueIds = Array.from(new Set(ids));
      if (uniqueIds.length === 0) {
        return { ok: false, error: 'Chưa chọn đầu sách nào.' };
      }
      if (APP_MODE === 'demo') {
        const idSet = new Set(uniqueIds);
        const openMap = buildOpenCountMap(state.loans);
        let deletedCount = 0;
        let skippedCount = 0;

        const nextBooks = state.books.filter((b) => {
          if (!idSet.has(b.id)) return true;
          const open = openMap.get(b.id) ?? 0;
          if (open > 0) {
            skippedCount++;
            return true;
          }
          deletedCount++;
          return false;
        });

        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          books: nextBooks,
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Thủ thư',
              actorRole: meUser?.role ?? 'TT',
              action: 'Xóa hàng loạt sách',
              target: `${deletedCount} đầu sách`,
              reason: skippedCount > 0 ? `Bỏ qua ${skippedCount} sách đang có giao dịch mở` : undefined,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true, deletedCount, skippedCount };
      }

      if (busyRef.current) {
        return { ok: false, error: 'Đang xử lý yêu cầu trước đó, vui lòng đợi.' };
      }
      busyRef.current = true;
      try {
        const res = await api.post<{
          data: { deletedCount: number; skippedCount: number };
        }>('/staff/books/bulk-delete', {
          bookIds: uniqueIds,
        });
        await loadForUser(meUser);
        return {
          ok: true,
          deletedCount: res.data.deletedCount,
          skippedCount: res.data.skippedCount,
        };
      } catch (err) {
        return { ok: false, error: toErrorMessage(err) };
      } finally {
        busyRef.current = false;
      }
    },

    markRead: async (id) => {
      if (APP_MODE !== 'demo') {
        await api.patch(`/notifications/${id}`);
      }
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.id === id ? { ...n, read: true } : n
        ),
      }));
    },

    markAllRead: async () => {
      if (APP_MODE !== 'demo') {
        const unread = state.notifications.filter((n) => !n.read);
        await Promise.all(
          unread.map((n) => api.patch(`/notifications/${n.id}`))
        );
      }
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          APP_MODE === 'demo' && meUser && n.userId !== meUser.id
            ? n
            : { ...n, read: true }
        ),
      }));
    },

    setToday: (iso) => {
      setState((prev) =>
        APP_MODE === 'demo'
          ? autoCancelDemoLoans({ ...prev, today: iso }, iso)
          : { ...prev, today: iso }
      );
    },

    resetDemo: () => {
      if (APP_MODE === 'demo') {
        void clearDemoState();
        const fresh = defaultDemoState();
        setMeUser(null);
        setState(fresh);
        return;
      }
      void refresh();
    },

    createInternalUser: async (u) => {
      const cleanUsername = u.username.trim();
      if (APP_MODE === 'demo') {
        if (
          state.users.some(
            (x) => (x.username ?? '').toLowerCase() === cleanUsername.toLowerCase()
          )
        ) {
          return { ok: false, error: 'Tên đăng nhập đã được sử dụng.' };
        }
        const dup = state.users.some(
          (x) => x.phone === u.phone || x.cccd === u.cccd
        );
        if (dup) {
          return {
            ok: false,
            error: 'Số điện thoại hoặc CCCD đã được đăng ký.',
          };
        }
        const nowIso = `${state.today}T10:00:00`;
        const newUser: User = {
          id: `U${Date.now()}`,
          name: u.name.trim(),
          username: cleanUsername,
          phone: u.phone.trim(),
          cccd: u.cccd.trim(),
          password: 'tam12345',
          role: u.role,
          avatar: null,
          status: 'Đã duyệt',
          consentAt: nowIso,
          createdAt: nowIso,
          mustChangePassword: true,
        };
        setState((prev) => ({
          ...prev,
          users: [newUser, ...prev.users],
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Admin',
              actorRole: meUser?.role ?? 'AD',
              action: 'Tạo tài khoản nội bộ',
              target: `${newUser.name} (${newUser.role})`,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/admin/users', {
          name: u.name,
          username: cleanUsername,
          phone: u.phone,
          cccd: u.cccd,
          password: 'tam12345',
          role: u.role,
        });
      });
    },

    setRole: async (userId, role) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === userId ? { ...u, role } : u
          ),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Admin',
              actorRole: meUser?.role ?? 'AD',
              action: 'Đổi vai trò',
              target: `${target.name} → ${role}`,
            },
            ...prev.logs,
          ],
        }));
        if (meUser?.id === userId) {
          setMeUser({ ...meUser, role });
        }
        return { ok: true };
      }
      return runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { role });
      });
    },

    resetPassword: async (userId) => {
      if (APP_MODE === 'demo') {
        const target = state.users.find((u) => u.id === userId);
        if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  password: 'tam12345',
                  mustChangePassword: true,
                  loginFailures: 0,
                  loginLockedUntil: null,
                  passwordChangeFailures: 0,
                  passwordChangeLockedUntil: null,
                }
              : u
          ),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Admin',
              actorRole: meUser?.role ?? 'AD',
              action: 'Đặt lại mật khẩu mặc định',
              target: target.name,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.patch(`/admin/users/${userId}`, { resetPassword: 'tam12345' });
      });
    },

    addHoliday: async (date, name) => {
      const cleanDate = date.trim().slice(0, 10);
      const cleanName = name.trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
        return { ok: false, error: 'Ngày nghỉ không hợp lệ (định dạng YYYY-MM-DD).' };
      }
      if (!cleanName || cleanName.length > 100) {
        return { ok: false, error: 'Tên ngày nghỉ phải từ 1 đến 100 ký tự.' };
      }
      if (APP_MODE === 'demo') {
        if (state.holidays.some((h) => h.date === cleanDate)) {
          return { ok: false, error: 'Ngày nghỉ này đã được cấu hình.' };
        }
        const newHoliday: Holiday = {
          id: `H${Date.now()}`,
          date: cleanDate,
          name: cleanName,
        };
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          holidays: [...prev.holidays, newHoliday].sort((a, b) =>
            a.date.localeCompare(b.date)
          ),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Admin',
              actorRole: meUser?.role ?? 'AD',
              action: 'Thêm ngày nghỉ',
              target: `${cleanDate} — ${cleanName}`,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.post('/admin/holidays', { date: cleanDate, name: cleanName });
      });
    },

    deleteHoliday: async (id) => {
      if (APP_MODE === 'demo') {
        const target = state.holidays.find((h) => h.id === id);
        if (!target) return { ok: false, error: 'Không tìm thấy ngày nghỉ.' };
        const nowIso = `${state.today}T10:00:00`;
        setState((prev) => ({
          ...prev,
          holidays: prev.holidays.filter((h) => h.id !== id),
          logs: [
            {
              id: `L${Date.now()}`,
              time: nowIso,
              actor: meUser?.name ?? 'Admin',
              actorRole: meUser?.role ?? 'AD',
              action: 'Xóa ngày nghỉ',
              target: `${target.date} — ${target.name}`,
            },
            ...prev.logs,
          ],
        }));
        return { ok: true };
      }
      return runMutation(async () => {
        await api.delete(`/admin/holidays/${id}`);
      });
    },
  };

  return <StoreCtx.Provider value={ctx}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('useStore phải nằm trong StoreProvider');
  return c;
}

export type { BorrowerRole };
