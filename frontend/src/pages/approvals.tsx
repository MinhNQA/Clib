import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore, available, isOverdue, lateDays, userHasOverdue, userOpenLoans } from '../store/store';
import type { Book, Loan, User } from '../types';
import { BORROWER_ROLES, OPEN_LOAN_STATUSES, ROLE_LABEL } from '../types';
import { Badge, Button, Dialog, Empty, Field, PAGE_SIZE, PageHeader, Pager, PasswordInput, ReasonInput, Tabs } from '../components/ui';
import { ExcelImportDialog } from '../components/ExcelImportDialog';
import { useToast } from '../components/shell';
import { fmtDate } from '../lib/date';
import { maskCCCD, normalize } from '../lib/text';
import { validatePassword, validateReason } from '../lib/validation';
import { borrowBlockReason, loanStatusBadge } from './borrower';

type TabKey = 'borrow' | 'borrowing' | 'return' | 'overdue' | 'history';
const VALID_TABS: TabKey[] = ['borrow', 'borrowing', 'return', 'overdue', 'history'];

// ---------- Phê duyệt mượn trả (SCR-22 / SCR-22a) — Thủ thư ----------
export function ApprovalsPage() {
  const { state, approveLoan, rejectLoan, approveReturn, rejectReturn, createDirectReturn } = useStore();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const rawTab = params.get('tab') as TabKey | null;
  const tab: TabKey = rawTab && VALID_TABS.includes(rawTab) ? rawTab : 'borrow';
  const setTab = (t: TabKey) => { setParams(t === 'borrow' ? {} : { tab: t }); setPage(1); setSel(new Set()); };

  const [q, setQ] = useState('');
  const [role, setRole] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<Loan | null>(null);
  const [mode, setMode] = useState<'view' | 'reject'>('view');
  const [reason, setReason] = useState('');
  const [bulkOpen, setBulkOpen] = useState(false);
  const [directReturnPick, setDirectReturnPick] = useState<Loan | null>(null);
  const [directReturnBusy, setDirectReturnBusy] = useState(false);

  const userOf = (uid: string) => state.users.find((u) => u.id === uid);
  const isBorrowTab = tab === 'borrow';
  const isReturnTab = tab === 'return';

  const base = useMemo(() => {
    const nq = normalize(q);
    return state.loans.filter((l) => {
      const u = userOf(l.userId);
      if (!u) return false;
      if (nq && !normalize(u.name).includes(nq)) return false;
      if (role && u.role !== role) return false;
      const d = (l.requestedAt ?? '').slice(0, 10);
      if (from && d < from) return false;
      if (to && d > to) return false;
      return true;
    });
  }, [state.loans, state.users, q, role, from, to]); // eslint-disable-line react-hooks/exhaustive-deps

  const rows = useMemo(() => {
    if (tab === 'borrow') return base.filter((l) => l.status === 'Chờ duyệt mượn').sort((a, b) => (a.requestedAt > b.requestedAt ? 1 : -1));
    if (tab === 'borrowing') return base.filter((l) => l.status === 'Đang mượn').sort((a, b) => ((b.borrowDate ?? b.requestedAt) > (a.borrowDate ?? a.requestedAt) ? 1 : -1));
    if (tab === 'return') return base.filter((l) => l.status === 'Chờ duyệt trả').sort((a, b) => (a.returnRequestedAt! > b.returnRequestedAt! ? 1 : -1));
    if (tab === 'overdue') return base.filter((l) => isOverdue(state, l)).sort((a, b) => lateDays(state, b) - lateDays(state, a));
    return base.filter((l) => !OPEN_LOAN_STATUSES.includes(l.status) || l.status === 'Đã trả' || l.status === 'Từ chối mượn' || l.status === 'Đã hủy').sort((a, b) => (a.requestedAt < b.requestedAt ? 1 : -1));
  }, [base, tab, state]);

  const counts = {
    borrow: state.loans.filter((l) => l.status === 'Chờ duyệt mượn').length,
    borrowing: state.loans.filter((l) => l.status === 'Đang mượn').length,
    return: state.loans.filter((l) => l.status === 'Chờ duyệt trả').length,
    overdue: state.loans.filter((l) => isOverdue(state, l)).length,
  };
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const approve = async (l: Loan) => {
    const r = l.status === 'Chờ duyệt trả' ? await approveReturn(l.id) : await approveLoan(l.id);
    toast(r.ok ? (l.status === 'Chờ duyệt trả' ? 'Đã xác nhận trả sách' : 'Đã duyệt mượn sách') : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
    if (r.ok) setOpen(null);
  };

  const doReject = async () => {
    if (!open) return;
    const err = validateReason(reason);
    if (err) return toast(err, 'error');
    const r = open.status === 'Chờ duyệt trả' ? await rejectReturn(open.id, reason) : await rejectLoan(open.id, reason);
    toast(r.ok ? 'Đã từ chối, người mượn sẽ được thông báo' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
    if (r.ok) { setOpen(null); setReason(''); setMode('view'); }
  };

  const bulkApprove = async () => {
    let n = 0;
    for (const id of sel) {
      const l = state.loans.find((x) => x.id === id);
      if (!l) continue;
      const r = l.status === 'Chờ duyệt trả' ? await approveReturn(id) : await approveLoan(id);
      if (r.ok) n++;
    }
    setSel(new Set());
    setBulkOpen(false);
    toast(`Đã phê duyệt ${n} yêu cầu`, 'ok');
  };

  const doDirectReturn = async () => {
    if (!directReturnPick) return;
    setDirectReturnBusy(true);
    const r = await createDirectReturn(directReturnPick.id);
    setDirectReturnBusy(false);
    toast(
      r.ok ? 'Đã ghi nhận trả sách tại quầy' : r.error ?? 'Lỗi',
      r.ok ? 'ok' : 'error'
    );
    if (r.ok) {
      setDirectReturnPick(null);
      if (open?.id === directReturnPick.id) setOpen(null);
    }
  };

  const toggle = (id: string) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const allOn = slice.length > 0 && slice.every((l) => sel.has(l.id));

  const showCheck = isBorrowTab || isReturnTab;

  return (
    <>
      <PageHeader
        title="Phê duyệt mượn trả"
        actions={showCheck && (
          <Button disabled={sel.size === 0} onClick={() => setBulkOpen(true)}>✓ Phê duyệt đã chọn ({sel.size})</Button>
        )}
      />
      <Tabs<TabKey>
        value={tab}
        onChange={setTab}
        items={[
          { key: 'borrow', label: 'Chờ duyệt mượn', count: counts.borrow },
          { key: 'borrowing', label: 'Đang mượn', count: counts.borrowing },
          { key: 'return', label: 'Chờ duyệt trả', count: counts.return },
          { key: 'overdue', label: 'Quá hạn', count: counts.overdue },
          { key: 'history', label: 'Lịch sử' },
        ]}
      />
      <div className="card toolbar">
        <input className="search" placeholder="Tên người mượn…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}>
          <option value="">Vai trò: Tất cả</option>
          {BORROWER_ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
        </select>
        <input type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} aria-label="Từ ngày" />
        <input type="date" value={to} onChange={(e) => { setTo(e.target.value); setPage(1); }} aria-label="Đến ngày" />
      </div>

      <div className="card">
        {rows.length === 0 ? (
          <Empty title="Không có mục nào" hint="Danh sách đang trống cho bộ lọc hiện tại." />
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {showCheck && <th><input type="checkbox" style={{ width: 'auto' }} checked={allOn} onChange={() => setSel(allOn ? new Set() : new Set(slice.map((l) => l.id)))} aria-label="Chọn tất cả" /></th>}
                  <th>Người mượn</th><th>Vai trò</th><th>Lớp/Khoa</th><th>SĐT</th><th>Tên sách</th><th>Cột</th>
                  <th>Ngày mượn</th><th>Hạn trả</th><th>Ngày yêu cầu</th><th>Ngày trễ</th><th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((l) => {
                  const u = userOf(l.userId)!;
                  const late = lateDays(state, l);
                  return (
                    <tr key={l.id} className="row-click" onClick={() => { setOpen(l); setMode('view'); setReason(''); }}>
                      {showCheck && (
                        <td onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" style={{ width: 'auto' }} checked={sel.has(l.id)} onChange={() => toggle(l.id)} aria-label={`Chọn ${u.name}`} />
                        </td>
                      )}
                      <td>{u.name}</td>
                      <td><Badge>{ROLE_LABEL[u.role]}</Badge></td>
                      <td>{u.role === 'HSSV' ? u.className : u.dept}</td>
                      <td>{u.phone}</td>
                      <td>{l.bookTitle}</td>
                      <td>{l.bookLocation}</td>
                      <td>{fmtDate(l.borrowDate ?? l.requestedAt.slice(0, 10))}</td>
                      <td>{fmtDate(l.dueDate)}</td>
                      <td>{fmtDate((l.returnRequestedAt ?? l.requestedAt).slice(0, 10))}</td>
                      <td>{late > 0 ? <span className="warn-text">{late} ngày</span> : '—'}</td>
                      <td className="actions" onClick={(e) => e.stopPropagation()}>
                        {isBorrowTab || isReturnTab ? (
                          <>
                            <Button className="btn-sm" onClick={() => approve(l)}>✓ Xác nhận</Button>{' '}
                            <Button variant="outline" className="btn-sm" onClick={() => { setOpen(l); setMode('reject'); setReason(''); }}>✕ Từ chối</Button>
                          </>
                        ) : tab === 'borrowing' ? (
                          <>
                            {loanStatusBadge(state, l)}{' '}
                            {l.status === 'Đang mượn' && (
                              <Button
                                variant="outline"
                                className="btn-sm"
                                onClick={() => setDirectReturnPick(l)}
                              >
                                ↺ Ghi nhận trả
                              </Button>
                            )}
                          </>
                        ) : tab === 'overdue' ? (
                          l.status === 'Đang mượn' ? (
                            <Button
                              variant="outline"
                              className="btn-sm"
                              onClick={() => setDirectReturnPick(l)}
                            >
                              ↺ Ghi nhận trả
                            </Button>
                          ) : (
                            <span className="muted">Đang chờ duyệt trả</span>
                          )
                        ) : (
                          <Badge>{l.status}</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <Pager page={page} pages={pages} onChange={setPage} />
      </div>

      {/* SCR-22a: chi tiết */}
      <Dialog
        open={!!open}
        title={mode === 'reject' ? 'Từ chối yêu cầu' : 'Chi tiết yêu cầu'}
        onClose={() => setOpen(null)}
        footer={open && (
          mode === 'reject' ? (
            <>
              <Button variant="outline" onClick={() => setMode('view')}>Quay lại</Button>
              <Button variant="danger" disabled={validateReason(reason) !== null} onClick={doReject}>Gửi từ chối</Button>
            </>
          ) : isBorrowTab || isReturnTab ? (
            <>
              <Button variant="outline" onClick={() => { setMode('reject'); setReason(''); }}>✕ Từ chối</Button>
              <Button onClick={() => approve(open)}>✓ Xác nhận</Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => setOpen(null)}>Đóng</Button>
          )
        )}
      >
        {open && userOf(open.userId) && (
          <>
            <dl className="detail-grid">
              <dt>Người mượn</dt><dd>{userOf(open.userId)!.name}</dd>
              <dt>Vai trò</dt><dd>{ROLE_LABEL[userOf(open.userId)!.role]}</dd>
              <dt>Lớp/Khoa</dt><dd>{userOf(open.userId)!.role === 'HSSV' ? userOf(open.userId)!.className : userOf(open.userId)!.dept}</dd>
              <dt>SĐT</dt><dd>{userOf(open.userId)!.phone}</dd>
              <dt>Tên sách</dt><dd>{open.bookTitle}</dd>
              <dt>Cột</dt><dd>{open.bookLocation}</dd>
              <dt>Ngày mượn</dt><dd>{fmtDate(open.borrowDate)}</dd>
              <dt>Hạn trả</dt><dd>{fmtDate(open.dueDate)}</dd>
              <dt>Ngày yêu cầu</dt><dd>{fmtDate((open.returnRequestedAt ?? open.requestedAt).slice(0, 10))}</dd>
              <dt>Đang giữ</dt><dd>{userOpenLoans(state, open.userId).length} quyển</dd>
            </dl>
            {mode === 'reject' && <ReasonInput value={reason} onChange={setReason} label="Lý do từ chối" />}
          </>
        )}
      </Dialog>

      <Dialog
        open={bulkOpen}
        title="Phê duyệt các mục đã chọn?"
        onClose={() => setBulkOpen(false)}
        footer={<>
          <Button variant="outline" onClick={() => setBulkOpen(false)}>Hủy</Button>
          <Button onClick={bulkApprove}>Xác nhận ({sel.size})</Button>
        </>}
      >
        <p>Các yêu cầu được chọn sẽ được xử lý và người mượn sẽ nhận thông báo.</p>
      </Dialog>

      <Dialog
        open={!!directReturnPick}
        title="Ghi nhận trả sách tại quầy?"
        onClose={() => {
          if (!directReturnBusy) setDirectReturnPick(null);
        }}
        footer={
          <>
            <Button
              variant="outline"
              disabled={directReturnBusy}
              onClick={() => setDirectReturnPick(null)}
            >
              Hủy
            </Button>
            <Button disabled={directReturnBusy} onClick={doDirectReturn}>
              {directReturnBusy ? 'Đang xử lý…' : '✓ Xác nhận trả sách'}
            </Button>
          </>
        }
      >
        {directReturnPick && userOf(directReturnPick.userId) && (
          <div className="stack">
            <p style={{ margin: 0 }}>
              Xác nhận đã nhận lại sách trực tiếp tại quầy từ người mượn?
            </p>
            <dl className="detail-grid">
              <dt>Người mượn</dt>
              <dd>{userOf(directReturnPick.userId)!.name}</dd>
              <dt>Tên sách</dt>
              <dd>{directReturnPick.bookTitle}</dd>
              <dt>Cột</dt>
              <dd>{directReturnPick.bookLocation}</dd>
              <dt>Hạn trả</dt>
              <dd>{fmtDate(directReturnPick.dueDate)}</dd>
              {lateDays(state, directReturnPick) > 0 && (
                <>
                  <dt>Số ngày trễ</dt>
                  <dd className="warn-text">
                    {lateDays(state, directReturnPick)} ngày
                  </dd>
                </>
              )}
            </dl>
          </div>
        )}
      </Dialog>
    </>
  );
}

// ---------- Thành viên (SCR-23 chỉ xem & duyệt đổi ảnh / SCR-31 Phó hiệu trưởng duyệt) ----------
export function MembersPage({
  canApprove,
  canBorrowForMember = false,
  canReviewAvatar = false,
}: {
  canApprove: boolean;
  canBorrowForMember?: boolean;
  canReviewAvatar?: boolean;
}) {
  const {
    state,
    approveAccount,
    rejectAccount,
    bulkRejectAccounts,
    reviewAvatarChange,
    exportAccountsExcel,
    importAccountsExcel,
    createLoanForBorrower,
    librarianResetPassword,
  } = useStore();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const rawMemberTab = params.get('tab');
  const ttTab: 'all' | 'avatar' =
    canReviewAvatar && rawMemberTab === 'avatar' ? 'avatar' : 'all';
  const setTtTab = (t: 'all' | 'avatar') => {
    setParams(t === 'all' ? {} : { tab: t });
    setPage(1);
  };

  const [tab, setTab] = useState<'Chờ duyệt' | 'Đã duyệt' | 'Bị từ chối' | 'all'>(canApprove ? 'Chờ duyệt' : 'all');
  const [avatarFilter, setAvatarFilter] = useState<'ALL' | 'PENDING' | 'REJECTED'>('ALL');
  const [q, setQ] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pick, setPick] = useState<User | null>(null);
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const [mode, setMode] = useState<'view' | 'reject' | 'avatar-reject'>('view');
  const [reason, setReason] = useState('');
  const [confirmApprove, setConfirmApprove] = useState(false);
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkReason, setBulkReason] = useState('');
  const [bulkBusy, setBulkBusy] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exportBusy, setExportBusy] = useState(false);
  const [borrowTarget, setBorrowTarget] = useState<User | null>(null);
  const [bookQuery, setBookQuery] = useState('');
  const [borrowBusyId, setBorrowBusyId] = useState<string | null>(null);
  const [resetTarget, setResetTarget] = useState<User | null>(null);
  const [resetVerified, setResetVerified] = useState(false);
  const [resetPw, setResetPw] = useState('');
  const [resetConf, setResetConf] = useState('');
  const [resetErrs, setResetErrs] = useState<Record<string, string>>({});
  const [resetBusy, setResetBusy] = useState(false);

  const canExcelMembers = canApprove || canBorrowForMember;

  const members = state.users.filter((u) => u.role !== 'AD' && u.role !== 'PHT' && u.role !== 'TT');
  const avatarRequests = members.filter(
    (u) =>
      Boolean(u.pendingAvatar) &&
      (u.avatarStatus === 'PENDING' || u.avatarStatus === 'REJECTED')
  );
  const pendingAvatarCount = avatarRequests.filter(
    (u) => u.avatarStatus === 'PENDING'
  ).length;
  const isAvatarTab = canReviewAvatar && ttTab === 'avatar';

  const rows = (isAvatarTab ? avatarRequests : members).filter((u) => {
    if (isAvatarTab && avatarFilter !== 'ALL' && u.avatarStatus !== avatarFilter) {
      return false;
    }
    if (canApprove && tab !== 'all') {
      if (u.status !== tab) return false;
    }
    if (!canApprove && !isAvatarTab && status && u.status !== status) return false;
    if (role && u.role !== role) return false;
    if (q) {
      const nq = normalize(q);
      const hit =
        normalize(u.name).includes(nq) ||
        normalize(u.username ?? '').includes(nq) ||
        normalize(u.phone).includes(nq);
      if (!hit) return false;
    }
    return true;
  });
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const cnt = (s: User['status']) => members.filter((u) => u.status === s).length;
  const showBulkCheck = canApprove && tab === 'Chờ duyệt';
  const allOn = slice.length > 0 && slice.every((u) => sel.has(u.id));
  const toggleSel = (id: string) =>
    setSel((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const borrowCount = (u: User) => userOpenLoans(state, u.id).length;

  const doApproveAvatar = async () => {
    if (!pick) return;
    setAvatarBusy(true);
    const r = await reviewAvatarChange(pick.id, 'APPROVE');
    setAvatarBusy(false);
    toast(
      r.ok ? 'Đã chấp nhận ảnh đại diện mới' : r.error ?? 'Lỗi',
      r.ok ? 'ok' : 'error'
    );
    if (r.ok) {
      setPick(null);
      setMode('view');
    }
  };

  const doRejectAvatar = async () => {
    if (!pick) return;
    const err = validateReason(reason);
    if (err) return toast(err, 'error');
    setAvatarBusy(true);
    const r = await reviewAvatarChange(pick.id, 'REJECT', reason);
    setAvatarBusy(false);
    toast(
      r.ok
        ? 'Đã từ chối ảnh mới — hệ thống giữ nguyên ảnh đại diện trước đó'
        : r.error ?? 'Lỗi',
      r.ok ? 'ok' : 'error'
    );
    if (r.ok) {
      setPick(null);
      setReason('');
      setMode('view');
    }
  };

  const doApprove = async () => {
    if (!pick) return;
    const r = await approveAccount(pick.id);
    setConfirmApprove(false);
    toast(r.ok ? 'Đã duyệt tài khoản' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
    if (r.ok) setPick(null);
  };
  const doReject = async () => {
    if (!pick) return;
    const err = validateReason(reason);
    if (err) return toast(err, 'error');
    const r = await rejectAccount(pick.id, reason);
    toast(r.ok ? 'Đã từ chối, người đăng ký sẽ được thông báo' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
    if (r.ok) { setPick(null); setReason(''); setMode('view'); }
  };

  const doBulkReject = async () => {
    const err = validateReason(bulkReason);
    if (err) return toast(err, 'error');
    const ids = Array.from(sel);
    setBulkBusy(true);
    const r = await bulkRejectAccounts(ids, bulkReason);
    setBulkBusy(false);
    if (!r.ok) {
      toast(r.error ?? 'Không thể từ chối hàng loạt', 'error');
      return;
    }
    setSel(new Set());
    setBulkReason('');
    setBulkOpen(false);
    toast(`Đã từ chối ${r.updatedCount ?? ids.length} hồ sơ, người đăng ký sẽ được thông báo`, 'ok');
  };

  const handleExport = async () => {
    setExportBusy(true);
    const r = await exportAccountsExcel();
    setExportBusy(false);
    toast(r.ok ? 'Đã xuất danh sách tài khoản ra Excel' : r.error ?? 'Không thể xuất Excel', r.ok ? 'ok' : 'error');
  };

  const selectedNames = members
    .filter((u) => sel.has(u.id))
    .map((u) => u.name);

  const filteredBooks = useMemo(() => {
    const nq = normalize(bookQuery);
    if (!nq) return state.books;
    return state.books.filter((b) =>
      normalize(`${b.code} ${b.title} ${b.column}`).includes(nq)
    );
  }, [state.books, bookQuery]);

  const handleBorrowForMember = async (book: Book) => {
    if (!borrowTarget) return;
    setBorrowBusyId(book.id);
    const r = await createLoanForBorrower(borrowTarget.id, book.id);
    setBorrowBusyId(null);
    if (r.ok) {
      toast(`Đã tạo phiếu mượn "${book.title}" cho ${borrowTarget.name}`, 'ok');
      setBorrowTarget(null);
    } else {
      toast(r.error ?? 'Không thể tạo phiếu mượn', 'error');
    }
  };

  const openResetPassword = (u: User) => {
    setResetTarget(u);
    setResetVerified(false);
    setResetPw('');
    setResetConf('');
    setResetErrs({});
  };

  const submitResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    const er: Record<string, string> = {};
    if (!resetVerified) {
      er.verified = 'Cần xác nhận đã xác minh danh tính người mượn trực tiếp.';
    }
    const pErr = validatePassword(resetPw);
    if (pErr) er.pw = pErr;
    if (resetConf !== resetPw) er.conf = 'Mật khẩu xác nhận không khớp';
    setResetErrs(er);
    if (Object.keys(er).length) return;

    setResetBusy(true);
    const r = await librarianResetPassword(resetTarget.id, resetPw);
    setResetBusy(false);
    if (!r.ok) {
      setResetErrs({ form: r.error ?? 'Không thể đặt lại mật khẩu' });
      return;
    }
    toast(`Đã đặt lại mật khẩu tạm cho ${resetTarget.name}. Người mượn sẽ phải đổi mật khẩu khi đăng nhập.`, 'ok');
    setResetTarget(null);
  };

  return (
    <>
      <PageHeader
        title={canApprove ? 'Quản lý thành viên' : 'Thành viên'}
        actions={
          (showBulkCheck || canExcelMembers) && (
            <>
              {showBulkCheck && (
                <Button
                  variant="danger"
                  disabled={sel.size === 0}
                  onClick={() => {
                    setBulkReason('');
                    setBulkOpen(true);
                  }}
                >
                  ✕ Từ chối hàng loạt ({sel.size})
                </Button>
              )}
              {canExcelMembers && (
                <>
                  <Button variant="outline" disabled={exportBusy} onClick={handleExport}>
                    {exportBusy ? 'Đang xuất…' : '⬇ Xuất Excel'}
                  </Button>
                  <Button variant="outline" onClick={() => setImportOpen(true)}>
                    ⬆ Nhập Excel
                  </Button>
                </>
              )}
            </>
          )
        }
      />
      {canApprove && (
        <Tabs
          value={tab as 'Chờ duyệt'}
          onChange={(k) => { setTab(k); setPage(1); setSel(new Set()); }}
          items={[
            { key: 'Chờ duyệt', label: 'Chờ duyệt', count: cnt('Chờ duyệt') },
            { key: 'Đã duyệt', label: 'Đã duyệt', count: cnt('Đã duyệt') },
            { key: 'Bị từ chối', label: 'Bị từ chối', count: cnt('Bị từ chối') },
          ]}
        />
      )}
      {canReviewAvatar && (
        <Tabs<'all' | 'avatar'>
          value={ttTab}
          onChange={setTtTab}
          items={[
            { key: 'all', label: 'Tất cả thành viên', count: members.length },
            {
              key: 'avatar',
              label: 'Duyệt đổi ảnh đại diện',
              count: pendingAvatarCount,
            },
          ]}
        />
      )}
      <div className="card toolbar">
        <input className="search" placeholder="Tìm theo họ tên, tên đăng nhập, SĐT…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}>
          <option value="">Vai trò: Tất cả</option>
          {BORROWER_ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
        </select>
        {isAvatarTab ? (
          <select
            value={avatarFilter}
            onChange={(e) => {
              setAvatarFilter(e.target.value as 'ALL' | 'PENDING' | 'REJECTED');
              setPage(1);
            }}
          >
            <option value="ALL">Yêu cầu ảnh: Tất cả</option>
            <option value="PENDING">Chờ duyệt ảnh</option>
            <option value="REJECTED">Đã từ chối ảnh</option>
          </select>
        ) : !canApprove ? (
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">Trạng thái: Tất cả</option>
            <option>Chờ duyệt</option><option>Đã duyệt</option><option>Bị từ chối</option><option>Bị khóa</option>
          </select>
        ) : null}
      </div>
      <div className="card">
        {rows.length === 0 ? <Empty title="Không có thành viên nào" /> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {showBulkCheck && (
                    <th>
                      <input
                        type="checkbox"
                        style={{ width: 'auto' }}
                        checked={allOn}
                        onChange={() =>
                          setSel(allOn ? new Set() : new Set(slice.map((u) => u.id)))
                        }
                        aria-label="Chọn tất cả hồ sơ trên trang"
                      />
                    </th>
                  )}
                  <th>Họ tên</th><th>Vai trò</th><th>Lớp/Khoa</th><th>SĐT</th>
                  {isAvatarTab ? (
                    <>
                      <th>Ảnh hiện tại</th>
                      <th>Ảnh mới</th>
                      <th>Trạng thái ảnh</th>
                    </>
                  ) : (
                    <>
                      <th>Trạng thái</th>
                      <th>Ngày đăng ký</th>
                      {!canApprove && <th className="num">Số sách đang mượn</th>}
                    </>
                  )}
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((u) => (
                  <tr key={u.id} className="row-click" onClick={() => { setPick(u); setMode('view'); setReason(''); }}>
                    {showBulkCheck && (
                      <td onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          style={{ width: 'auto' }}
                          checked={sel.has(u.id)}
                          onChange={() => toggleSel(u.id)}
                          aria-label={`Chọn ${u.name}`}
                        />
                      </td>
                    )}
                    <td>
                      {u.avatar ? <img className="thumb" src={u.avatar} alt="" /> : <span className="thumb" aria-hidden />}{' '}
                      {u.name}
                    </td>
                    <td><Badge>{ROLE_LABEL[u.role]}</Badge></td>
                    <td>{u.role === 'HSSV' ? u.className : u.dept}</td>
                    <td>{u.phone}</td>
                    {isAvatarTab ? (
                      <>
                        <td>
                          {u.avatar ? <img className="thumb" src={u.avatar} alt="Ảnh cũ" /> : <span className="muted">Chưa có</span>}
                        </td>
                        <td>
                          {u.pendingAvatar ? <img className="thumb" src={u.pendingAvatar} alt="Ảnh mới" /> : '—'}
                        </td>
                        <td>
                          <Badge>
                            {u.avatarStatus === 'PENDING' ? 'Chờ duyệt ảnh' : 'Đã từ chối ảnh'}
                          </Badge>
                        </td>
                      </>
                    ) : (
                      <>
                        <td><Badge>{u.status}</Badge></td>
                        <td>{fmtDate(u.createdAt.slice(0, 10))}</td>
                        {!canApprove && <td className="num">{borrowCount(u)}</td>}
                      </>
                    )}
                    <td className="actions" onClick={(e) => e.stopPropagation()}>
                      {!isAvatarTab && canBorrowForMember && (
                        <>
                          <Button
                            className="btn-sm"
                            disabled={u.status !== 'Đã duyệt'}
                            title={
                              u.status !== 'Đã duyệt'
                                ? 'Chỉ tài khoản đã duyệt mới được mượn sách'
                                : undefined
                            }
                            onClick={() => {
                              setBorrowTarget(u);
                              setBookQuery('');
                            }}
                          >
                            📖 Mượn sách
                          </Button>{' '}
                          <Button
                            variant="outline"
                            className="btn-sm"
                            disabled={u.status === 'Bị khóa'}
                            title={
                              u.status === 'Bị khóa'
                                ? 'Không thể đặt lại mật khẩu cho tài khoản đang bị khóa'
                                : 'Đặt lại mật khẩu tạm cho người mượn (UC-17)'
                            }
                            onClick={() => openResetPassword(u)}
                          >
                            🔑 Đặt lại MK
                          </Button>{' '}
                        </>
                      )}
                      <Button
                        variant={isAvatarTab ? 'primary' : 'outline'}
                        className="btn-sm"
                        onClick={() => {
                          setPick(u);
                          setMode('view');
                          setReason('');
                        }}
                      >
                        {isAvatarTab ? '👁 Duyệt ảnh' : '👁 Xem hồ sơ'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pager page={page} pages={pages} onChange={setPage} />
      </div>

      <Dialog
        open={!!pick}
        title={mode === 'avatar-reject' ? 'Từ chối ảnh đại diện mới' : 'Chi tiết hồ sơ'}
        onClose={() => {
          if (!avatarBusy) setPick(null);
        }}
        footer={pick && mode === 'avatar-reject' ? (
          <>
            <Button variant="outline" disabled={avatarBusy} onClick={() => setMode('view')}>Quay lại</Button>
            <Button
              variant="danger"
              disabled={avatarBusy || !!validateReason(reason)}
              onClick={doRejectAvatar}
            >
              {avatarBusy ? 'Đang xử lý…' : 'Gửi từ chối ảnh'}
            </Button>
          </>
        ) : pick && canApprove && pick.status === 'Chờ duyệt' ? (
          mode === 'reject' ? (
            <>
              <Button variant="outline" onClick={() => setMode('view')}>Quay lại</Button>
              <Button variant="danger" disabled={!!validateReason(reason)} onClick={doReject}>Gửi từ chối</Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => { setMode('reject'); setReason(''); }}>✕ Từ chối</Button>
              <Button onClick={() => setConfirmApprove(true)}>✓ Duyệt</Button>
            </>
          )
        ) : (
          <>
            {canReviewAvatar &&
              pick?.pendingAvatar &&
              (pick.avatarStatus === 'PENDING' || pick.avatarStatus === 'REJECTED') && (
                <>
                  <Button
                    variant="outline"
                    disabled={avatarBusy}
                    onClick={() => {
                      setMode('avatar-reject');
                      setReason(pick.avatarRejectReason ?? '');
                    }}
                  >
                    ✕ Từ chối ảnh
                  </Button>
                  <Button disabled={avatarBusy} onClick={doApproveAvatar}>
                    {avatarBusy ? 'Đang xử lý…' : '✓ Chấp nhận ảnh mới'}
                  </Button>
                </>
              )}
            {!canApprove && canBorrowForMember && pick?.status === 'Đã duyệt' && (
              <Button
                variant="outline"
                onClick={() => {
                  const target = pick;
                  setPick(null);
                  setBorrowTarget(target);
                  setBookQuery('');
                }}
              >
                📖 Mượn sách
              </Button>
            )}
            <Button variant="outline" disabled={avatarBusy} onClick={() => setPick(null)}>Đóng</Button>
          </>
        )}
      >
        {pick && (
          <>
            <div className="avatar-pick">
              {pick.avatar ? (
                <button className="link" onClick={() => setZoomSrc(pick.avatar)} aria-label="Phóng to ảnh">
                  <img src={pick.avatar} alt={`Ảnh của ${pick.name}`} />
                </button>
              ) : <span className="thumb" style={{ width: 72, height: 72 }} />}
              <div>
                <strong>{pick.name}</strong>
                <div className="muted">{ROLE_LABEL[pick.role]} · <Badge>{pick.status}</Badge></div>
              </div>
            </div>
            {canReviewAvatar &&
              pick.pendingAvatar &&
              (pick.avatarStatus === 'PENDING' || pick.avatarStatus === 'REJECTED') && (
                <div className="notice" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <strong>Yêu cầu đổi ảnh đại diện</strong>
                    <Badge>
                      {pick.avatarStatus === 'PENDING' ? 'Chờ duyệt ảnh' : 'Đã từ chối ảnh'}
                    </Badge>
                  </div>
                  <div className="grid-2">
                    <div className="stack" style={{ gap: 4 }}>
                      <span className="muted">Ảnh hiện tại (trước đó)</span>
                      {pick.avatar ? (
                        <button className="link" onClick={() => setZoomSrc(pick.avatar)} aria-label="Phóng to ảnh hiện tại">
                          <img src={pick.avatar} alt="Ảnh hiện tại" style={{ width: 88, height: 88, borderRadius: 10, objectFit: 'cover', border: '1px solid var(--line)' }} />
                        </button>
                      ) : (
                        <span className="muted">Chưa có ảnh trước đó</span>
                      )}
                    </div>
                    <div className="stack" style={{ gap: 4 }}>
                      <span className="muted">Ảnh mới đề xuất</span>
                      <button className="link" onClick={() => setZoomSrc(pick.pendingAvatar ?? null)} aria-label="Phóng to ảnh mới">
                        <img src={pick.pendingAvatar} alt="Ảnh mới đề xuất" style={{ width: 88, height: 88, borderRadius: 10, objectFit: 'cover', border: '1px solid var(--line)' }} />
                      </button>
                    </div>
                  </div>
                  {pick.avatarStatus === 'REJECTED' && pick.avatarRejectReason && (
                    <div className="error-banner">
                      Lý do từ chối hiện tại: {pick.avatarRejectReason}
                    </div>
                  )}
                  <div className="hint-line">
                    Nếu từ chối, hệ thống sẽ giữ nguyên ảnh đại diện trước đó của thành viên. Thủ thư vẫn có thể chấp nhận lại ảnh đã từ chối tại đây.
                  </div>
                </div>
              )}
            <dl className="detail-grid">
              <dt>{pick.role === 'HSSV' ? 'Lớp' : 'Khoa'}</dt><dd>{pick.role === 'HSSV' ? pick.className : pick.dept}</dd>
              {pick.role === 'HSSV' && <><dt>Năm sinh</dt><dd>{pick.birthYear}</dd></>}
              <dt>Tên đăng nhập</dt><dd>{pick.username || '—'}</dd>
              <dt>SĐT</dt><dd>{pick.phone}</dd>
              <dt>Số CCCD</dt><dd>{maskCCCD(pick.cccd)}</dd>
              <dt>Ngày đăng ký</dt><dd>{fmtDate(pick.createdAt.slice(0, 10))}</dd>
              {pick.rejectReason && <><dt>Lý do từ chối</dt><dd>{pick.rejectReason}</dd></>}
            </dl>
            {mode === 'reject' && <ReasonInput value={reason} onChange={setReason} label="Lý do từ chối" />}
            {mode === 'avatar-reject' && (
              <ReasonInput
                value={reason}
                onChange={setReason}
                label="Lý do từ chối ảnh đại diện"
              />
            )}
          </>
        )}
      </Dialog>

      <Dialog open={!!zoomSrc} title="Ảnh chân dung" onClose={() => setZoomSrc(null)} footer={<Button variant="outline" onClick={() => setZoomSrc(null)}>Đóng</Button>}>
        {zoomSrc && <img src={zoomSrc} alt="" style={{ width: '100%', borderRadius: 10 }} />}
      </Dialog>

      <Dialog
        open={confirmApprove}
        title="Xác nhận duyệt tài khoản?"
        onClose={() => setConfirmApprove(false)}
        footer={<>
          <Button variant="outline" onClick={() => setConfirmApprove(false)}>Hủy</Button>
          <Button onClick={doApprove}>Xác nhận duyệt</Button>
        </>}
      >
        <p>Tài khoản sẽ được mở chức năng mượn/trả và nhận thông báo.</p>
      </Dialog>

      <Dialog
        open={bulkOpen}
        danger
        title={`Từ chối hàng loạt (${sel.size} hồ sơ)`}
        onClose={() => setBulkOpen(false)}
        footer={
          <>
            <Button variant="outline" onClick={() => setBulkOpen(false)}>
              Hủy
            </Button>
            <Button
              variant="danger"
              disabled={bulkBusy || !!validateReason(bulkReason)}
              onClick={doBulkReject}
            >
              {bulkBusy ? 'Đang xử lý…' : `Xác nhận từ chối (${sel.size})`}
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Các hồ sơ đã chọn sẽ chuyển sang trạng thái <strong>Bị từ chối</strong> và người đăng ký sẽ nhận thông báo kèm lý do chung bên dưới.
        </p>
        {selectedNames.length > 0 && (
          <div className="hint-line">
            Đã chọn: {selectedNames.slice(0, 5).join(', ')}
            {selectedNames.length > 5 ? ` (+${selectedNames.length - 5} hồ sơ khác)` : ''}
          </div>
        )}
        <ReasonInput
          value={bulkReason}
          onChange={setBulkReason}
          label="Lý do từ chối chung"
        />
      </Dialog>

      <ExcelImportDialog
        open={importOpen}
        title="Nhập tài khoản từ Excel"
        description="Tải lên tệp .xlsx để thêm mới hoặc cập nhật tài khoản người mượn (HSSV, CB, NV, GV)."
        columnsHint="Mã tài khoản (tùy chọn), Họ tên*, Tên đăng nhập*, Vai trò*, Lớp/Năm sinh (HSSV) hoặc Khoa/Đơn vị (CB/NV/GV), SĐT*, Số CCCD* (khi tạo mới), Trạng thái, Lý do từ chối"
        maxSizeMB={5}
        onClose={() => setImportOpen(false)}
        onDownloadTemplate={() => exportAccountsExcel({ template: true })}
        onImport={(file) => importAccountsExcel(file)}
      />

      <Dialog
        open={!!resetTarget}
        title={`Đặt lại mật khẩu — ${resetTarget?.name ?? ''}`}
        onClose={() => {
          if (!resetBusy) setResetTarget(null);
        }}
        footer={null}
      >
        {resetTarget && (
          <form className="stack" onSubmit={submitResetPassword} noValidate>
            {resetErrs.form && (
              <div className="error-banner" role="alert">
                {resetErrs.form}
              </div>
            )}
            <div className="notice warn">
              <div className="notice-body">
                <strong>Xác minh danh tính bắt buộc (UC-17)</strong>
                Mật khẩu mới là mật khẩu tạm; người mượn sẽ bắt buộc đổi mật khẩu ngay sau khi đăng nhập (BR-41).
              </div>
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={resetVerified}
                onChange={(e) => {
                  setResetVerified(e.target.checked);
                  if (resetErrs.verified) {
                    setResetErrs((s) => {
                      const next = { ...s };
                      delete next.verified;
                      return next;
                    });
                  }
                }}
              />
              <span>
                Tôi đã xác minh danh tính người mượn trực tiếp qua CCCD/thẻ{' '}
                <span className="req">*</span>
              </span>
            </label>
            {resetErrs.verified && (
              <div className="field-msg" role="alert">
                {resetErrs.verified}
              </div>
            )}
            <Field
              label="Mật khẩu mới (tạm)"
              required
              error={resetErrs.pw}
              hint="Tối thiểu 8 ký tự, có cả chữ và số (BR-06)"
            >
              <PasswordInput
                value={resetPw}
                onChange={setResetPw}
                placeholder="Nhập mật khẩu tạm mới"
                autoComplete="new-password"
              />
            </Field>
            <Field
              label="Xác nhận mật khẩu mới"
              required
              error={resetErrs.conf}
            >
              <PasswordInput
                value={resetConf}
                onChange={setResetConf}
                placeholder="Nhập lại mật khẩu tạm"
                autoComplete="new-password"
              />
            </Field>
            <div className="grid-2">
              <Button
                type="button"
                variant="outline"
                disabled={resetBusy}
                onClick={() => setResetTarget(null)}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={resetBusy || !resetVerified}>
                {resetBusy ? 'Đang xử lý…' : 'Xác nhận đặt lại'}
              </Button>
            </div>
          </form>
        )}
      </Dialog>

      <Dialog
        open={!!borrowTarget}
        title="Mượn sách cho thành viên"
        onClose={() => {
          if (!borrowBusyId) setBorrowTarget(null);
        }}
        footer={
          <Button
            variant="outline"
            disabled={borrowBusyId !== null}
            onClick={() => setBorrowTarget(null)}
          >
            Đóng
          </Button>
        }
      >
        {borrowTarget && (
          <>
            <div className="stack" style={{ gap: 6 }}>
              <div>
                <strong>{borrowTarget.name}</strong> ·{' '}
                <Badge>{ROLE_LABEL[borrowTarget.role]}</Badge> ·{' '}
                <span className="muted">
                  {borrowTarget.role === 'HSSV' ? borrowTarget.className : borrowTarget.dept}
                </span>
              </div>
              <div className="muted">
                Đang giữ: <strong>{userOpenLoans(state, borrowTarget.id).length}/2</strong> quyển
              </div>
            </div>

            {userHasOverdue(state, borrowTarget.id) ? (
              <div className="error-banner">
                Thành viên đang có sách quá hạn — cần trả trước khi mượn thêm.
              </div>
            ) : userOpenLoans(state, borrowTarget.id).length >= 2 ? (
              <div className="error-banner">
                Thành viên đã đạt giới hạn tối đa 2 quyển đang mượn.
              </div>
            ) : null}

            <input
              className="search"
              placeholder="Tìm theo mã, tên sách, cột…"
              value={bookQuery}
              onChange={(e) => setBookQuery(e.target.value)}
            />

            <div style={{ maxHeight: 320, overflow: 'auto' }}>
              {filteredBooks.length === 0 ? (
                <Empty title="Không tìm thấy sách phù hợp" />
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Mã</th>
                        <th>Tên sách</th>
                        <th>Cột</th>
                        <th className="num">Còn</th>
                        <th>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBooks.map((b) => {
                        const av = available(state, b.id);
                        const block = borrowBlockReason(state, borrowTarget, b);
                        return (
                          <tr key={b.id}>
                            <td>
                              <span className="book-code">{b.code}</span>
                            </td>
                            <td>{b.title}</td>
                            <td>{b.column || '—'}</td>
                            <td className="num">
                              <Badge>{av > 0 ? `${av}/${b.total}` : `0/${b.total}`}</Badge>
                            </td>
                            <td className="actions">
                              <Button
                                className="btn-sm"
                                disabled={!!block || borrowBusyId !== null}
                                title={block ?? undefined}
                                onClick={() => handleBorrowForMember(b)}
                              >
                                {borrowBusyId === b.id ? 'Đang xử lý…' : 'Mượn'}
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </Dialog>
    </>
  );
}
