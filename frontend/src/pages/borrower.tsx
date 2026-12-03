import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore, available, canBorrow, isDueSoon, isOverdue, lateDays, userHasOverdue, userOpenLoans } from '../store/store';
import type { Book, Loan, User } from '../types';
import { OPEN_LOAN_STATUSES } from '../types';
import { Badge, Button, Dialog, Empty, PAGE_SIZE, PageHeader, Pager, Tabs } from '../components/ui';
import { useToast } from '../components/shell';
import { addDays, fmtDate, diffDays } from '../lib/date';
import { normalize } from '../lib/text';

// ---------- Helpers ----------
export function loanStatusBadge(s: ReturnType<typeof useStore>['state'], l: Loan) {
  if (isOverdue(s, l)) return <Badge>Quá hạn {lateDays(s, l)} ngày</Badge>;
  if (l.status === 'Đang mượn' && isDueSoon(s, l)) return <Badge>Còn {diffDays(s.today, l.dueDate!)} ngày</Badge>;
  return <Badge>{l.status}</Badge>;
}

// Lý do nút Mượn bị khóa (SCR-11, UC-05 E1–E5)
export function borrowBlockReason(s: ReturnType<typeof useStore>['state'], u: User, book: Book): string | null {
  if (!canBorrow(u)) return u.status === 'Bị từ chối' ? 'Hồ sơ bị từ chối — sửa và gửi lại' : 'Tài khoản đang chờ duyệt';
  if (userHasOverdue(s, u.id)) return 'Đang có sách quá hạn — trả trước khi mượn';
  if (userOpenLoans(s, u.id).length >= 2) return 'Đã đạt giới hạn 2 quyển';
  if (s.loans.some((l) => l.userId === u.id && l.bookId === book.id && OPEN_LOAN_STATUSES.includes(l.status))) return 'Bạn đang giữ đầu sách này';
  if (available(s, book.id) < 1) return 'Sách đã hết';
  return null;
}

// ---------- Dashboard người mượn (SCR-10) ----------
export function BorrowerDashboard() {
  const { me, state } = useStore();
  if (!me) return null;
  const mine = state.loans.filter((l) => l.userId === me.id);
  const holding = mine.filter((l) => l.status === 'Đang mượn' || l.status === 'Chờ duyệt trả');
  const overdue = mine.filter((l) => isOverdue(state, l));
  const dueSoon = mine.filter((l) => isDueSoon(state, l));
  const borrowedTimes = mine.filter((l) => !['Chờ duyệt mượn', 'Từ chối mượn', 'Đã hủy'].includes(l.status)).length;
  const returned = mine.filter((l) => l.status === 'Đã trả').length;

  return (
    <>
      <PageHeader title="Bảng điều khiển người mượn" />
      {overdue.length > 0 && (
        <div className="notice alert">
          <div className="notice-body">
            <strong>Bạn có {overdue.length} sách quá hạn. Vui lòng trả sớm.</strong>
          </div>
          <Link className="btn btn-primary" to="/muon-tra">Trả sách ngay →</Link>
        </div>
      )}
      <AccountNotice me={me} />
      <div className="kpis">
        <Kpi ico="▤" val={holding.length} lbl="Số sách đang mượn" />
        <Kpi ico="◷" val={dueSoon.length} lbl="Số sách sắp đến hạn trả" />
        <Kpi ico="⎘" val={borrowedTimes} lbl="Số lần mượn" />
        <Kpi ico="↺" val={returned} lbl="Số lần trả sách" />
      </div>
      <div className="card">
        <div className="card-title">
          <span>Sách đang mượn</span>
          <Link className="btn btn-outline btn-sm" to="/muon-tra">Xem tất cả →</Link>
        </div>
        {holding.length === 0 ? (
          <Empty title="Bạn chưa mượn sách nào" hint="Vào Thư viện để tìm và gửi yêu cầu mượn." />
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Tên sách</th><th>Ngày mượn</th><th>Hạn trả</th><th>Trạng thái</th></tr></thead>
              <tbody>
                {holding.slice(0, 5).map((l) => (
                  <tr key={l.id}>
                    <td>{l.bookTitle}</td>
                    <td>{fmtDate(l.borrowDate)}</td>
                    <td className={isOverdue(state, l) ? 'warn-text' : ''}>{fmtDate(l.dueDate)}</td>
                    <td>{loanStatusBadge(state, l)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

function AccountNotice({ me }: { me: User }) {
  if (me.status === 'Đã duyệt')
    return (
      <div className="notice ok">
        <div className="notice-body"><strong>Tài khoản đã được duyệt</strong>Bạn có thể mượn, đặt mượn và sử dụng đầy đủ các tính năng của C-Libary.</div>
      </div>
    );
  if (me.status === 'Chờ duyệt')
    return (
      <div className="notice warn">
        <div className="notice-body"><strong>Tài khoản đang chờ duyệt</strong>Bạn vẫn xem được Thư viện, nhưng chưa thể mượn sách cho đến khi Phó hiệu trưởng duyệt.</div>
      </div>
    );
  if (me.status === 'Bị từ chối')
    return (
      <div className="notice alert">
        <div className="notice-body">
          <strong>Hồ sơ bị từ chối</strong>Lý do: {me.rejectReason}
        </div>
        <Link className="btn btn-primary" to="/ho-so">Sửa hồ sơ và gửi lại</Link>
      </div>
    );
  return (
    <div className="notice alert">
      <div className="notice-body"><strong>Tài khoản đang bị khóa</strong>Vui lòng liên hệ quản trị viên.</div>
    </div>
  );
}

function Kpi({ ico, val, lbl }: { ico: string; val: number; lbl: string }) {
  return (
    <div className="kpi">
      <div className="kpi-ico" aria-hidden>{ico}</div>
      <div><div className="kpi-val">{val}</div><div className="kpi-lbl">{lbl}</div></div>
    </div>
  );
}

// ---------- Thư viện (SCR-11) ----------
export function LibraryPage() {
  const { me, state, createLoanRequest } = useStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [pick, setPick] = useState<Book | null>(null);
  const [busy, setBusy] = useState(false);

  const rows = useMemo(
    () =>
      state.books.filter(
        (b) => (!type || b.type === type) && (!q || normalize(b.title).includes(normalize(q))),
      ),
    [state.books, q, type],
  );
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const confirm = async () => {
    if (!pick) return;
    setBusy(true);
    const r = await createLoanRequest(pick.id);
    setBusy(false);
    setPick(null);
    toast(r.ok ? 'Đã gửi yêu cầu, chờ Thủ thư duyệt' : r.error ?? 'Không thể gửi yêu cầu', r.ok ? 'ok' : 'error');
  };

  const canSee = !!me && me.role !== 'PHT';

  return (
    <>
      <PageHeader title="Thư viện" />
      <div className="notice">
        <div className="notice-body"><strong>Tìm kiếm và khám phá kho sách của C-Libary.</strong></div>
      </div>
      <div className="card toolbar">
        <input className="search" placeholder="Tìm tên sách…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
          <option value="">Loại sách: Tất cả</option>
          <option>Giáo trình</option><option>Tham khảo</option><option>Tiểu thuyết</option><option>Khác</option>
        </select>
      </div>
      <div className="card">
        {rows.length === 0 ? (
          <Empty title="Không tìm thấy sách phù hợp" hint="Thử từ khóa khác hoặc bỏ bộ lọc loại sách." />
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Tên sách</th><th>Loại sách</th><th>Vị trí</th><th>Còn</th><th>Thao tác</th></tr></thead>
              <tbody>
                {slice.map((b) => {
                  const av = available(state, b.id);
                  const reason = me && canSee ? borrowBlockReason(state, me, b) : 'Không áp dụng cho tài khoản này';
                  return (
                    <tr key={b.id}>
                      <td><span className="book-ico" aria-hidden>▤</span><strong>{b.title}</strong></td>
                      <td>{b.type}</td>
                      <td>{b.location}</td>
                      <td><Badge>{av > 0 ? `Còn ${av} bản` : '0 bản'}</Badge></td>
                      <td className="actions">
                        {av === 0 ? (
                          <Button variant="outline" disabled>Hết sách</Button>
                        ) : (
                          <Button disabled={!!reason || !canSee} title={reason ?? ''} onClick={() => setPick(b)}>⇄ Mượn</Button>
                        )}
                        {reason && av > 0 && <div className="disabled-reason">{reason}</div>}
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

      <Dialog
        open={!!pick}
        title="Phiếu mượn sách"
        onClose={() => setPick(null)}
        footer={<>
          <Button variant="outline" onClick={() => setPick(null)}>Hủy</Button>
          <Button disabled={busy} onClick={confirm}>Xác nhận</Button>
        </>}
      >
        {pick && me && <BorrowSlip user={me} book={pick} today={state.today} />}
      </Dialog>
    </>
  );
}

export function BorrowSlip({ user, book, today }: { user: User; book: Book; today: string }) {
  return (
    <dl className="detail-grid">
      <dt>Họ và tên</dt><dd>{user.name}</dd>
      <dt>{user.role === 'HSSV' ? 'Lớp' : 'Khoa'}</dt><dd>{user.role === 'HSSV' ? user.className : user.dept}</dd>
      <dt>Số điện thoại</dt><dd>{user.phone}</dd>
      <dt>Tên sách</dt><dd>{book.title}</dd>
      <dt>Vị trí</dt><dd>{book.location}</dd>
      <dt>Thời gian mượn</dt><dd>{fmtDate(today)}</dd>
      <dt>Thời gian trả</dt><dd>{fmtDate(addDays(today, 7))} <span className="muted">(dự kiến)</span></dd>
    </dl>
  );
}

// ---------- Mượn trả sách (SCR-12) ----------
export function BorrowReturnPage() {
  const { me, state, cancelLoanRequest, requestReturn } = useStore();
  const toast = useToast();
  const [tab, setTab] = useState<'pending' | 'holding'>('holding');
  const [returnPick, setReturnPick] = useState<Loan | null>(null);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  const mine = state.loans.filter((l) => l.userId === me?.id);
  const pending = mine.filter((l) => l.status === 'Chờ duyệt mượn').filter(match(q));
  const holding = mine.filter((l) => l.status === 'Đang mượn' || l.status === 'Chờ duyệt trả').filter(match(q));
  const list = tab === 'pending' ? pending : holding;
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const slice = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function match(s: string) {
    const nq = normalize(s);
    return (l: Loan) => !nq || normalize(l.bookTitle + ' ' + l.bookLocation).includes(nq);
  }

  const confirmReturn = async () => {
    if (!returnPick) return;
    const r = await requestReturn(returnPick.id);
    setReturnPick(null);
    toast(r.ok ? 'Đã gửi yêu cầu trả, chờ Thủ thư xác nhận' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
  };

  return (
    <>
      <PageHeader title="Mượn trả sách" />
      <div className="toolbar">
        <Tabs
          value={tab}
          onChange={(k) => { setTab(k); setPage(1); }}
          items={[
            { key: 'pending', label: 'Chờ duyệt mượn', count: pending.length },
            { key: 'holding', label: 'Đang mượn', count: holding.length },
          ]}
        />
        <input className="search" style={{ maxWidth: 360 }} placeholder="Tìm theo tên sách, vị trí…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
      </div>
      <div className="notice">
        <div className="notice-body">
          <strong>Danh sách sách bạn đang mượn tại C-Libary.</strong>
          Bạn có thể yêu cầu trả sách khi đã sử dụng xong. Vui lòng trả đúng hạn để tránh bị ghi nhận quá hạn.
        </div>
      </div>
      <div className="card">
        {list.length === 0 ? (
          <Empty
            title={tab === 'pending' ? 'Không có yêu cầu nào đang chờ duyệt' : 'Bạn chưa mượn sách nào'}
            hint={tab === 'pending' ? 'Yêu cầu gửi từ Thư viện sẽ hiện tại đây.' : 'Đây là danh sách sách đang mượn.'}
          />
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tên sách</th><th>Vị trí</th>
                  {tab === 'pending' ? <th>Ngày yêu cầu</th> : <><th>Ngày mượn</th><th>Hạn trả</th></>}
                  <th>Trạng thái</th><th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((l) => (
                  <tr key={l.id}>
                    <td><strong>{l.bookTitle}</strong></td>
                    <td>{l.bookLocation}</td>
                    {tab === 'pending' ? (
                      <td>{fmtDate(l.requestedAt.slice(0, 10))}</td>
                    ) : (
                      <>
                        <td>{fmtDate(l.borrowDate)}</td>
                        <td className={isOverdue(state, l) ? 'warn-text' : ''}>{fmtDate(l.dueDate)}</td>
                      </>
                    )}
                    <td>
                      {tab === 'pending' ? <Badge>Chờ duyệt mượn</Badge> : loanStatusBadge(state, l)}
                      {l.returnRejectReason && l.status === 'Đang mượn' && (
                        <div className="disabled-reason">Yêu cầu trả bị từ chối: {l.returnRejectReason}</div>
                      )}
                    </td>
                    <td className="actions">
                      {tab === 'pending' ? (
                        <Button variant="outline" className="btn-sm" onClick={async () => {
                          const r = await cancelLoanRequest(l.id);
                          toast(r.ok ? 'Đã hủy yêu cầu' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
                        }}>Hủy yêu cầu</Button>
                      ) : l.status === 'Đang mượn' ? (
                        <Button className="btn-sm" onClick={() => setReturnPick(l)}>↺ Trả sách</Button>
                      ) : (
                        <span className="muted">Đang chờ Thủ thư xác nhận</span>
                      )}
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
        open={!!returnPick}
        title="Phiếu trả sách"
        onClose={() => setReturnPick(null)}
        footer={<>
          <Button variant="outline" onClick={() => setReturnPick(null)}>Hủy</Button>
          <Button onClick={confirmReturn}>Xác nhận</Button>
        </>}
      >
        {returnPick && me && (
          <dl className="detail-grid">
            <dt>Họ và tên</dt><dd>{me.name}</dd>
            <dt>{me.role === 'HSSV' ? 'Lớp' : 'Khoa'}</dt><dd>{me.role === 'HSSV' ? me.className : me.dept}</dd>
            <dt>Số điện thoại</dt><dd>{me.phone}</dd>
            <dt>Tên sách</dt><dd>{returnPick.bookTitle}</dd>
            <dt>Vị trí</dt><dd>{returnPick.bookLocation}</dd>
            <dt>Thời gian mượn</dt><dd>{fmtDate(returnPick.borrowDate)}</dd>
            <dt>Hạn trả</dt><dd>{fmtDate(returnPick.dueDate)}</dd>
            <dt>Ngày yêu cầu trả</dt><dd>{fmtDate(state.today)}</dd>
            {returnPick.dueDate && diffDays(returnPick.dueDate, state.today) > 0 && (
              <><dt>Số ngày trễ</dt><dd className="warn-text">{diffDays(returnPick.dueDate, state.today)} ngày</dd></>
            )}
          </dl>
        )}
        <div className="hint-line">Mang sách đến thư viện để Thủ thư đối chiếu trước khi sách được ghi nhận đã trả.</div>
      </Dialog>
    </>
  );
}

// ---------- Lịch sử (SCR-13) ----------
export function HistoryPage() {
  const { me, state } = useStore();
  const [status, setStatus] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);

  const rows = state.loans
    .filter((l) => l.userId === me?.id)
    .filter((l) => !status || l.status === status)
    .filter((l) => (!from || (l.borrowDate ?? l.requestedAt.slice(0, 10)) >= from) && (!to || (l.borrowDate ?? l.requestedAt.slice(0, 10)) <= to))
    .sort((a, b) => (a.requestedAt < b.requestedAt ? 1 : -1));
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <PageHeader title="Lịch sử mượn trả" />
      <div className="card toolbar">
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">Trạng thái: Tất cả</option>
          {(['Chờ duyệt mượn', 'Đang mượn', 'Chờ duyệt trả', 'Đã trả', 'Từ chối mượn', 'Đã hủy'] as const).map((s) => <option key={s}>{s}</option>)}
        </select>
        <input type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} aria-label="Từ ngày" />
        <input type="date" value={to} onChange={(e) => { setTo(e.target.value); setPage(1); }} aria-label="Đến ngày" />
      </div>
      <div className="card">
        {rows.length === 0 ? (
          <Empty title="Chưa có giao dịch nào" hint="Các yêu cầu mượn và trả của bạn sẽ hiện tại đây." />
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Tên sách</th><th>Ngày mượn</th><th>Hạn trả</th><th>Ngày trả</th><th>Trạng thái</th><th>Trả trễ</th><th>Lý do từ chối</th></tr></thead>
              <tbody>
                {slice.map((l) => {
                  const late = l.status === 'Đã trả' ? lateDays(state, l) : 0;
                  return (
                    <tr key={l.id}>
                      <td>{l.bookTitle}</td>
                      <td>{fmtDate(l.borrowDate)}</td>
                      <td>{fmtDate(l.dueDate)}</td>
                      <td>{fmtDate(l.returnedAt?.slice(0, 10))}</td>
                      <td>{loanStatusBadge(state, l)}</td>
                      <td>{l.status === 'Đã trả' ? (late > 0 ? <span className="warn-text">Có ({late} ngày)</span> : 'Không') : '—'}</td>
                      <td>{l.rejectReason ?? l.returnRejectReason ?? '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <Pager page={page} pages={pages} onChange={setPage} />
      </div>
    </>
  );
}
