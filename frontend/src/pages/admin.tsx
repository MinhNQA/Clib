import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useStore, userOpenLoans } from '../store/store';
import type { Role } from '../types';
import { BORROWER_ROLES, ROLE_LABEL } from '../types';
import { Badge, Button, Dialog, Empty, Field, Kpi, PAGE_SIZE, PageHeader, Pager, PasswordInput } from '../components/ui';
import { useToast } from '../components/shell';
import { fmtDate, fmtDateTime } from '../lib/date';
import { normalize } from '../lib/text';
import { validateCCCD, validateName, validatePassword, validatePhone, validateUsername } from '../lib/validation';

// ---------- Bảng điều khiển Phó hiệu trưởng (SCR-30) ----------
export function PhtDashboard() {
  const { state } = useStore();
  const members = state.users.filter((u) => ['HSSV', 'CB', 'NV', 'GV'].includes(u.role));
  const approved = members.filter((u) => u.status === 'Đã duyệt').length;
  const pending = members.filter((u) => u.status === 'Chờ duyệt');
  const locked = members.filter((u) => u.status === 'Bị khóa').length;
  const rejected = members.filter((u) => u.status === 'Bị từ chối').length;
  const borrowingMembers = new Set(
    state.loans.filter((l) => l.status === 'Đang mượn' || l.status === 'Chờ duyệt trả').map((l) => l.userId),
  ).size;
  const totalBooks = state.books.reduce((a, b) => a + b.total, 0);
  const holding = state.loans.filter((l) => l.status === 'Đang mượn' || l.status === 'Chờ duyệt trả').length;

  return (
    <>
      <PageHeader title="Bảng điều khiển Phó hiệu trưởng" />
      <div className="kpis">
        <Kpi ico="▤" val={totalBooks.toLocaleString('vi-VN')} lbl="Tổng số sách" />
        <Kpi ico="👥" val={approved} lbl="Thành viên đã duyệt" />
        <Link to="/thanh-vien" className="kpi kpi-click" aria-label="Số xin duyệt">
          <div className="kpi-ico" aria-hidden>✉</div>
          <div><div className="kpi-val">{pending.length}</div><div className="kpi-lbl">Số xin duyệt</div></div>
        </Link>
        <Kpi ico="⇄" val={borrowingMembers} lbl="Thành viên đang mượn sách" />
        <Kpi ico="▤" val={holding} lbl="Sách đang mượn" />
        <Kpi ico="!" val={locked} lbl="Tài khoản bị khóa" />
      </div>
      <div className="card">
        <div className="card-title"><span>Hồ sơ chờ duyệt gần đây</span><Link className="btn btn-outline btn-sm" to="/thanh-vien">Mở danh sách →</Link></div>
        {pending.length === 0 ? <Empty title="Không có hồ sơ chờ duyệt" /> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Người đăng ký</th><th>Vai trò</th><th>Lớp/Khoa</th><th>Ngày gửi</th><th>Trạng thái</th></tr></thead>
              <tbody>
                {pending.slice(0, 5).map((u) => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{ROLE_LABEL[u.role]}</td>
                    <td>{u.role === 'HSSV' ? u.className : u.dept}</td>
                    <td>{fmtDate(u.createdAt.slice(0, 10))}</td>
                    <td><Badge>{u.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="hint-line" style={{ marginTop: 10 }}>Đã từ chối: {rejected} hồ sơ.</div>
      </div>
    </>
  );
}

// ---------- Bảng điều khiển Admin (SCR-40) ----------
export function AdminDashboard() {
  const { state } = useStore();
  const totalUsers = state.users.length;
  const totalBooks = state.books.reduce((a, b) => a + b.total, 0);
  const pendingAcc = state.users.filter((u) => u.status === 'Chờ duyệt').length;
  const pendingLoans = state.loans.filter((l) => l.status === 'Chờ duyệt mượn' || l.status === 'Chờ duyệt trả').length;
  const actions = state.logs.length;
  const byRole = ([...BORROWER_ROLES, 'TT', 'PHT', 'AD'] as Role[]).map((r) => ({ r, n: state.users.filter((u) => u.role === r).length }));

  return (
    <>
      <PageHeader title="Bảng điều khiển Admin" />
      <div className="kpis">
        <Kpi ico="👥" val={totalUsers} lbl="Tổng người dùng" />
        <Kpi ico="▤" val={totalBooks.toLocaleString('vi-VN')} lbl="Tổng đầu sách (bản)" />
        <Kpi ico="✓" val={pendingAcc} lbl="Tài khoản chờ duyệt" />
        <Kpi ico="✉" val={pendingLoans} lbl="Yêu cầu mượn/trả chờ xử lý" />
        <Kpi ico="↺" val={actions} lbl="Hành động ghi nhận" />
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-title"><span>Hoạt động gần đây</span><Link className="btn btn-outline btn-sm" to="/nhat-ky">Xem nhật ký đầy đủ →</Link></div>
          <LogTable limit={5} />
        </div>
        <div className="card">
          <div className="card-title"><span>Tóm tắt hệ thống</span></div>
          <div className="stack">
            {byRole.map((x) => (
              <div key={x.r}><span className="muted">{ROLE_LABEL[x.r]}</span><div className="kpi-val">{x.n}</div></div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function LogTable({ limit, filterAction }: { limit?: number; filterAction?: string }) {
  const { state } = useStore();
  const rows = state.logs.filter((l) => !filterAction || l.action === filterAction).slice(0, limit ?? Infinity);
  if (rows.length === 0) return <Empty title="Chưa có hành động nào" />;
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Thời gian</th><th>Người thực hiện</th><th>Vai trò</th><th>Hành động</th><th>Đối tượng</th><th>Lý do</th></tr></thead>
        <tbody>
          {rows.map((l) => (
            <tr key={l.id}>
              <td>{fmtDateTime(l.time)}</td>
              <td>{l.actor}</td>
              <td>{l.actorRole === 'SYSTEM' ? 'Hệ thống' : ROLE_LABEL[l.actorRole]}</td>
              <td>{l.action}</td>
              <td>{l.target}</td>
              <td>{l.reason ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- Nhật ký hành động (chỉ đọc, UC-15) ----------
export function LogsPage() {
  const { state } = useStore();
  const actions = Array.from(new Set(state.logs.map((l) => l.action)));
  const [action, setAction] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);

  const rows = state.logs.filter((l) => {
    if (action && l.action !== action) return false;
    const d = l.time.slice(0, 10);
    if (from && d < from) return false;
    if (to && d > to) return false;
    return true;
  });
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <PageHeader title="Nhật ký hành động" />
      <div className="card toolbar">
        <select value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }}>
          <option value="">Hành động: Tất cả</option>
          {actions.map((a) => <option key={a}>{a}</option>)}
        </select>
        <input type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} aria-label="Từ ngày" />
        <input type="date" value={to} onChange={(e) => { setTo(e.target.value); setPage(1); }} aria-label="Đến ngày" />
      </div>
      <div className="card">
        {slice.length === 0 ? <Empty title="Không có nhật ký phù hợp" /> : <LogTableFiltered rows={slice} />}
        <Pager page={page} pages={pages} onChange={setPage} />
        <div className="hint-line">Nhật ký chỉ đọc; không thể sửa hoặc xóa từ giao diện (NFR-10).</div>
      </div>
    </>
  );
}

function LogTableFiltered({ rows }: { rows: ReturnType<typeof useStore>['state']['logs'] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Thời gian</th><th>Người thực hiện</th><th>Vai trò</th><th>Hành động</th><th>Đối tượng</th><th>Lý do</th></tr></thead>
        <tbody>
          {rows.map((l) => (
            <tr key={l.id}>
              <td>{fmtDateTime(l.time)}</td>
              <td>{l.actor}</td>
              <td>{l.actorRole === 'SYSTEM' ? 'Hệ thống' : ROLE_LABEL[l.actorRole]}</td>
              <td>{l.action}</td>
              <td>{l.target}</td>
              <td>{l.reason ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- Quản trị tài khoản ----------
const INTERNAL: Role[] = ['TT', 'PHT', 'AD'];

export function PermissionsPage() {
  const {
    state,
    me,
    createInternalUser,
    setRole,
    adminSetPassword,
    setAccountLock,
    addHoliday,
    deleteHoliday,
  } = useStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [create, setCreate] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  const [roleTo, setRoleTo] = useState<Role | ''>('');
  const [confirm, setConfirm] = useState<{ kind: 'lock' | 'unlock'; id: string } | null>(null);
  const [pwFor, setPwFor] = useState<string | null>(null);
  const [newPw, setNewPw] = useState('');
  const [confPw, setConfPw] = useState('');
  const [pwErr, setPwErr] = useState<Record<string, string>>({});
  const [holidayDate, setHolidayDate] = useState('');
  const [holidayName, setHolidayName] = useState('');
  const [holidayBusy, setHolidayBusy] = useState(false);
  const [holidayErr, setHolidayErr] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      state.users.filter((u) => {
        if (!q) return true;
        const nq = normalize(q);
        return (
          normalize(u.name).includes(nq) ||
          normalize(u.username ?? '').includes(nq) ||
          normalize(u.phone).includes(nq)
        );
      }),
    [state.users, q],
  );
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const target = state.users.find((u) => u.id === pick);

  const runConfirm = async () => {
    if (!confirm) return;
    const r = await setAccountLock(confirm.id, confirm.kind === 'lock');
    setConfirm(null);
    toast(r.ok ? 'Đã cập nhật trạng thái' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
  };

  const openPassword = (id: string) => {
    setPwFor(id);
    setNewPw('');
    setConfPw('');
    setPwErr({});
  };

  const savePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!pwFor) return;
    const er: Record<string, string> = {};
    const p = validatePassword(newPw);
    if (p) er.newPw = p;
    if (confPw !== newPw) er.conf = 'Xác nhận mật khẩu không khớp';
    setPwErr(er);
    if (Object.keys(er).length) return;
    const r = await adminSetPassword(pwFor, newPw);
    if (!r.ok) return setPwErr({ newPw: r.error ?? 'Lỗi' });
    toast('Đã đổi mật khẩu. Thao tác đã ghi vào nhật ký.', 'ok');
    setPwFor(null);
  };

  const handleAddHoliday = async (e: FormEvent) => {
    e.preventDefault();
    setHolidayErr(null);
    if (!holidayDate) {
      setHolidayErr('Vui lòng chọn ngày nghỉ.');
      return;
    }
    if (!holidayName.trim()) {
      setHolidayErr('Vui lòng nhập tên ngày nghỉ.');
      return;
    }
    setHolidayBusy(true);
    const r = await addHoliday(holidayDate, holidayName.trim());
    setHolidayBusy(false);
    if (!r.ok) {
      setHolidayErr(r.error ?? 'Không thể thêm ngày nghỉ.');
      return;
    }
    setHolidayDate('');
    setHolidayName('');
    toast('Đã thêm ngày nghỉ lễ', 'ok');
  };

  const handleDeleteHoliday = async (id: string, name: string) => {
    setHolidayBusy(true);
    const r = await deleteHoliday(id);
    setHolidayBusy(false);
    toast(
      r.ok ? `Đã xóa ngày nghỉ "${name}"` : r.error ?? 'Không thể xóa ngày nghỉ',
      r.ok ? 'ok' : 'error'
    );
  };

  const sortedHolidays = useMemo(
    () => [...state.holidays].sort((a, b) => a.date.localeCompare(b.date)),
    [state.holidays]
  );

  return (
    <>
      <PageHeader
        title="Quản trị tài khoản"
        actions={<Button onClick={() => setCreate(true)}>+ Tạo tài khoản nội bộ</Button>}
      />
      <div className="card toolbar">
        <input className="search" placeholder="Tìm theo họ tên…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Họ tên</th><th>Vai trò</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody>
              {slice.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td><Badge>{ROLE_LABEL[u.role]}</Badge></td>
                  <td><Badge>{u.status}</Badge></td>
                  <td className="actions">
                    <Button variant="outline" className="btn-sm" disabled={u.id === me?.id} onClick={() => { setPick(u.id); setRoleTo(''); }}>Đổi vai trò</Button>{' '}
                    {u.status === 'Bị khóa'
                      ? <Button variant="outline" className="btn-sm" onClick={() => setConfirm({ kind: 'unlock', id: u.id })}>Mở khóa</Button>
                      : <Button variant="outline" className="btn-sm" disabled={u.id === me?.id || userOpenLoans(state, u.id).length > 0} title={userOpenLoans(state, u.id).length > 0 ? 'Không thể khóa khi còn giao dịch đang mở' : undefined} onClick={() => setConfirm({ kind: 'lock', id: u.id })}>Khóa</Button>}{' '}
                    <Button variant="outline" className="btn-sm" onClick={() => openPassword(u.id)}>Đổi mật khẩu</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pager page={page} pages={pages} onChange={setPage} />
      </div>

      <div className="card stack">
        <div className="card-title" style={{ marginBottom: 0 }}>
          <span>Cấu hình ngày nghỉ (BR-66)</span>
          <Badge>{sortedHolidays.length} ngày</Badge>
        </div>
        <div className="hint-line">
          Hạn trả sách rơi vào cuối tuần hoặc các ngày nghỉ lễ được cấu hình dưới đây sẽ tự động dời sang ngày làm việc kế tiếp.
        </div>
        <form className="toolbar" onSubmit={handleAddHoliday} noValidate>
          <input
            type="date"
            aria-label="Ngày nghỉ"
            value={holidayDate}
            onChange={(e) => {
              setHolidayDate(e.target.value);
              if (holidayErr) setHolidayErr(null);
            }}
          />
          <input
            className="search"
            maxLength={100}
            placeholder="Tên ngày nghỉ (VD: Ngày Giải phóng miền Nam 30/4)…"
            value={holidayName}
            onChange={(e) => {
              setHolidayName(e.target.value);
              if (holidayErr) setHolidayErr(null);
            }}
          />
          <Button type="submit" disabled={holidayBusy}>
            {holidayBusy ? 'Đang lưu…' : '+ Thêm ngày nghỉ'}
          </Button>
        </form>
        {holidayErr && (
          <div className="error-banner" role="alert">
            {holidayErr}
          </div>
        )}
        {sortedHolidays.length === 0 ? (
          <Empty
            title="Chưa cấu hình ngày nghỉ nào"
            hint="Thêm ngày nghỉ lễ để hệ thống tự động tính hạn trả sách chính xác."
          />
        ) : (
          <div className="table-wrap">
            <table style={{ minWidth: 420 }}>
              <thead>
                <tr>
                  <th>Ngày</th>
                  <th>Tên ngày nghỉ</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {sortedHolidays.map((h) => (
                  <tr key={h.id}>
                    <td><strong>{fmtDate(h.date)}</strong></td>
                    <td>{h.name}</td>
                    <td className="actions">
                      <Button
                        variant="outline"
                        className="btn-sm"
                        disabled={holidayBusy}
                        onClick={() => handleDeleteHoliday(h.id, h.name)}
                      >
                        🗑 Xóa
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <CreateInternal open={create} onClose={() => setCreate(false)} onSave={createInternalUser} />

      <Dialog
        open={!!pick && !!target}
        title={`Đổi vai trò — ${target?.name ?? ''}`}
        onClose={() => setPick(null)}
        footer={<>
          <Button variant="outline" onClick={() => setPick(null)}>Hủy</Button>
          <Button disabled={!roleTo} onClick={async () => {
            if (!target || !roleTo) return;
            const r = await setRole(target.id, roleTo);
            toast(r.ok ? 'Đã đổi vai trò' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
            setPick(null);
          }}>Lưu</Button>
        </>}
      >
        <Field label="Vai trò mới" required>
          <select value={roleTo} onChange={(e) => setRoleTo(e.target.value as Role)}>
            <option value="">Chọn vai trò</option>
            {(INTERNAL.concat(BORROWER_ROLES)).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select>
        </Field>
      </Dialog>

      <Dialog
        open={!!pwFor}
        title={`Đổi mật khẩu — ${state.users.find((u) => u.id === pwFor)?.name ?? ''}`}
        onClose={() => setPwFor(null)}
        footer={null}
      >
        <form className="stack" onSubmit={savePassword} noValidate>
          <p className="muted" style={{ margin: 0 }}>Mật khẩu mới không hiện trong nhật ký. Nhật ký chỉ ghi ai đổi và cho tài khoản nào.</p>
          <Field label="Mật khẩu mới" required error={pwErr.newPw}>
            <PasswordInput value={newPw} onChange={setNewPw} placeholder="Tối thiểu 8 ký tự, có cả chữ và số" autoComplete="new-password" />
          </Field>
          <Field label="Xác nhận mật khẩu mới" required error={pwErr.conf}>
            <PasswordInput value={confPw} onChange={setConfPw} placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
          </Field>
          <div className="grid-2">
            <Button type="button" variant="outline" onClick={() => setPwFor(null)}>Hủy</Button>
            <Button type="submit">Lưu mật khẩu</Button>
          </div>
        </form>
      </Dialog>

      <Dialog
        open={!!confirm}
        danger={confirm?.kind === 'lock'}
        title={confirm?.kind === 'lock' ? 'Khóa tài khoản này?' : 'Mở khóa tài khoản?'}
        onClose={() => setConfirm(null)}
        footer={<>
          <Button variant="outline" onClick={() => setConfirm(null)}>Hủy</Button>
          <Button variant={confirm?.kind === 'lock' ? 'danger' : 'primary'} onClick={runConfirm}>Xác nhận</Button>
        </>}
      >
        <p>
          {confirm?.kind === 'lock'
            ? 'Người dùng sẽ không đăng nhập được cho đến khi được mở khóa.'
            : 'Người dùng có thể đăng nhập trở lại.'}
        </p>
      </Dialog>
    </>
  );
}

function CreateInternal({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (u: { name: string; username: string; phone: string; cccd: string; role: Role }) => Promise<{ ok: boolean; error?: string }>;
}) {
  const toast = useToast();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [cccd, setCccd] = useState('');
  const [role, setRole] = useState<Role>('TT');
  const [errs, setErrs] = useState<Record<string, string>>({});

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    const n = validateName(name); if (n) er.name = n;
    const un = validateUsername(username); if (un) er.username = un;
    const p = validatePhone(phone); if (p) er.phone = p;
    const c = validateCCCD(cccd); if (c) er.cccd = c;
    setErrs(er);
    if (Object.keys(er).length) return;
    const r = await onSave({ name: name.trim(), username: username.trim(), phone, cccd, role });
    if (!r.ok) {
      if (r.error?.includes('Tên đăng nhập')) return setErrs({ username: r.error });
      return setErrs({ cccd: r.error ?? 'Lỗi' });
    }
    toast('Đã tạo tài khoản. Mật khẩu tạm sẽ được đổi khi đăng nhập lần đầu.', 'ok');
    setName(''); setUsername(''); setPhone(''); setCccd('');
    onClose();
  };

  return (
    <Dialog open={open} title="Tạo tài khoản nội bộ" onClose={onClose} footer={null}>
      <form className="stack" onSubmit={submit} noValidate>
        <Field label="Họ tên" required error={errs.name}><input value={name} onChange={(e) => setName(e.target.value)} /></Field>
        <Field label="Tên đăng nhập" required error={errs.username} hint="4–30 ký tự không dấu (BR-71)"><input maxLength={30} value={username} onChange={(e) => setUsername(e.target.value)} /></Field>
        <Field label="Số CCCD" required error={errs.cccd}><input inputMode="numeric" maxLength={12} value={cccd} onChange={(e) => setCccd(e.target.value.replace(/\D/g, ''))} /></Field>
        <Field label="SĐT" required error={errs.phone}><input inputMode="numeric" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} /></Field>
        <Field label="Vai trò" required>
          <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
            {INTERNAL.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select>
        </Field>
        <div className="grid-2">
          <Button type="button" variant="outline" onClick={onClose}>Hủy</Button>
          <Button type="submit">Tạo tài khoản</Button>
        </div>
      </form>
    </Dialog>
  );
}
