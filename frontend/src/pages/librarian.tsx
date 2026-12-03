import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useStore, available, isOverdue, openCount } from '../store/store';
import type { Book } from '../types';
import { Badge, Button, Dialog, Empty, Field, Kpi, PAGE_SIZE, PageHeader, Pager } from '../components/ui';
import { useToast } from '../components/shell';
import { fmtDate } from '../lib/date';
import { normalize } from '../lib/text';

// ---------- Dashboard Thủ thư (SCR-20) ----------
export function LibrarianDashboard() {
  const { state } = useStore();
  const holding = state.loans.filter((l) => l.status === 'Đang mượn' || l.status === 'Chờ duyệt trả');
  const total = state.books.reduce((a, b) => a + b.total, 0);
  const pendingBorrow = state.loans.filter((l) => l.status === 'Chờ duyệt mượn');
  const pendingReturn = state.loans.filter((l) => l.status === 'Chờ duyệt trả');
  const overdue = state.loans.filter((l) => isOverdue(state, l));
  const members = state.users.filter((u) => ['HSSV', 'CB', 'NV', 'GV'].includes(u.role) && u.status === 'Đã duyệt').length;
  const actions = state.loans.filter((l) => l.approvedBy || l.returnApprovedBy).length;
  const recent = [...pendingBorrow, ...pendingReturn].sort((a, b) => (a.requestedAt < b.requestedAt ? 1 : -1)).slice(0, 5);
  const nameOf = (uid: string) => state.users.find((u) => u.id === uid)?.name ?? '—';

  return (
    <>
      <PageHeader title="Bảng điều khiển Thủ thư" />
      <div className="kpis">
        <Kpi ico="▤" val={total.toLocaleString('vi-VN')} lbl="Tổng đầu sách (bản)" />
        <Kpi ico="⇄" val={holding.length} lbl="Sách đang mượn" />
        <Kpi ico="▣" val={total - holding.length} lbl="Sách hiện có" />
        <Kpi ico="👥" val={members} lbl="Thành viên đã duyệt" />
        <Link to="/phe-duyet" className="kpi kpi-click" aria-label="Yêu cầu chờ duyệt">
          <div className="kpi-ico" aria-hidden>✉</div>
          <div><div className="kpi-val">{pendingBorrow.length + pendingReturn.length}</div><div className="kpi-lbl">Yêu cầu chờ duyệt</div></div>
        </Link>
        <Link to="/phe-duyet?tab=overdue" className="kpi kpi-click" aria-label="Sách quá hạn">
          <div className="kpi-ico" aria-hidden>!</div>
          <div><div className="kpi-val warn-text">{overdue.length}</div><div className="kpi-lbl">Sách quá hạn</div></div>
        </Link>
        <Kpi ico="↺" val={actions} lbl="Số lần duyệt mượn/trả" />
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-title"><span>Đơn chờ duyệt gần đây</span><Link className="btn btn-outline btn-sm" to="/phe-duyet">Xem tất cả →</Link></div>
          {recent.length === 0 ? <Empty title="Không có yêu cầu chờ duyệt" /> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Người mượn</th><th>Tên sách</th><th>Loại yêu cầu</th><th>Ngày yêu cầu</th><th>Trạng thái</th></tr></thead>
                <tbody>
                  {recent.map((l) => (
                    <tr key={l.id}>
                      <td>{nameOf(l.userId)}</td>
                      <td>{l.bookTitle}</td>
                      <td><Badge>{l.status === 'Chờ duyệt trả' ? 'Trả sách' : 'Mượn sách'}</Badge></td>
                      <td>{fmtDate(l.requestedAt.slice(0, 10))}</td>
                      <td><Badge>{l.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="card">
          <div className="card-title"><span>Tóm tắt thư viện</span></div>
          <div className="stack">
            <div><span className="muted">Thành viên</span><div className="kpi-val">{members}</div></div>
            <div><span className="muted">Đầu sách</span><div className="kpi-val">{state.books.length}</div></div>
            <div><span className="muted">Quá hạn</span><div className="kpi-val warn-text">{overdue.length}</div></div>
          </div>
        </div>
      </div>
    </>
  );
}

// ---------- Quản lý sách (SCR-21 / SCR-32 chỉ xem) ----------
const BOOK_TYPES: Book['type'][] = ['Giáo trình', 'Tham khảo', 'Tiểu thuyết', 'Khác'];

export function BooksPage({ editable }: { editable: boolean }) {
  const { state, addBook, updateBook, deleteBook } = useStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Book | 'new' | null>(null);
  const [del, setDel] = useState<Book | null>(null);

  const rows = useMemo(() => state.books.filter((b) => !q || normalize(b.title).includes(normalize(q))), [state.books, q]);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <PageHeader
        title={editable ? 'Quản lý sách' : 'Sách (chỉ xem)'}
        actions={editable && <Button onClick={() => setEditing('new')}>+ Thêm sách</Button>}
      />
      <div className="card toolbar">
        <input className="search" placeholder="Tìm tên sách…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
      </div>
      <div className="card">
        {rows.length === 0 ? <Empty title="Không tìm thấy sách" /> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Mã</th><th>Tên sách</th><th>Loại sách</th><th>Vị trí</th>
                  <th className="num">Số lượng</th><th className="num">Khả dụng</th>
                  {editable && <th>Thao tác</th>}
                </tr>
              </thead>
              <tbody>
                {slice.map((b) => {
                  const av = available(state, b.id);
                  return (
                    <tr key={b.id}>
                      <td>{b.id}</td>
                      <td><strong>{b.title}</strong></td>
                      <td><Badge>{b.type}</Badge></td>
                      <td>{b.location}</td>
                      <td className="num">{b.total}</td>
                      <td className="num"><Badge>{av > 0 ? `Còn ${av} bản` : '0 bản'}</Badge></td>
                      {editable && (
                        <td className="actions">
                          <Button variant="outline" className="btn-sm" onClick={() => setEditing(b)}>✎ Sửa</Button>{' '}
                          <Button variant="outline" className="btn-sm" onClick={() => setDel(b)}>🗑 Xóa</Button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <Pager page={page} pages={pages} onChange={setPage} />
      </div>

      {editable && editing && (
        <BookForm
          initial={editing === 'new' ? null : editing}
          openCount={editing === 'new' ? 0 : openCount(state, editing.id)}
          onClose={() => setEditing(null)}
          onSave={async (b) => {
            const r = editing === 'new' ? await addBook(b) : await updateBook((editing as Book).id, b);
            if (r.ok) {
              setEditing(null);
              toast(editing === 'new' ? 'Đã thêm sách' : 'Đã lưu thay đổi', 'ok');
            }
            return r;
          }}
        />
      )}

      <Dialog
        open={!!del}
        danger
        title={del ? `Xóa "${del.title}"?` : ''}
        onClose={() => setDel(null)}
        footer={<>
          <Button variant="outline" onClick={() => setDel(null)}>Hủy</Button>
          <Button variant="danger" disabled={!!del && openCount(state, del.id) > 0} onClick={async () => {
            if (!del) return;
            const r = await deleteBook(del.id);
            setDel(null);
            toast(r.ok ? 'Đã xóa sách' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
          }}>Xác nhận xóa</Button>
        </>}
      >
        <p>Dữ liệu sẽ bị xóa vĩnh viễn khỏi CSDL và không thể khôi phục.</p>
        {del && openCount(state, del.id) > 0 && (
          <div className="error-banner">Không thể xóa: sách còn {openCount(state, del.id)} giao dịch mở (BR-32).</div>
        )}
      </Dialog>
    </>
  );
}

function BookForm({
  initial,
  openCount: open,
  onClose,
  onSave,
}: {
  initial: Book | null;
  openCount: number;
  onClose: () => void;
  onSave: (b: Omit<Book, 'id'>) => Promise<{ ok: boolean; error?: string }>;
}) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [location, setLocation] = useState(initial?.location ?? '');
  const [total, setTotal] = useState(initial ? String(initial.total) : '');
  const [type, setType] = useState<Book['type'] | ''>(initial?.type ?? '');
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [formErr, setFormErr] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!title.trim()) er.title = 'Vui lòng nhập tên sách';
    if (!location.trim()) er.location = 'Vui lòng nhập vị trí';
    if (!/^\d+$/.test(total)) er.total = 'Số lượng là số nguyên ≥ 0';
    else if (Number(total) < open) er.total = `Không được nhỏ hơn số giao dịch mở (${open})`;
    if (!type) er.type = 'Vui lòng chọn loại sách';
    setErrs(er);
    if (Object.keys(er).length) return;
    const r = await onSave({ title: title.trim(), location: location.trim(), total: Number(total), type: type as Book['type'] });
    if (!r.ok) setFormErr(r.error ?? 'Lỗi');
  };

  return (
    <Dialog open title={initial ? 'Sửa sách' : 'Thêm sách'} onClose={onClose} footer={null}>
      <form className="stack" onSubmit={submit} noValidate>
        {formErr && <div className="error-banner">{formErr}</div>}
        <Field label="Tên sách" required error={errs.title}><input value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <Field label="Vị trí sách" required error={errs.location}><input value={location} onChange={(e) => setLocation(e.target.value)} /></Field>
        <Field label="Số lượng" required error={errs.total}><input inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value.replace(/[^\d]/g, ''))} /></Field>
        <Field label="Loại sách" required error={errs.type}>
          <select value={type} onChange={(e) => setType(e.target.value as Book['type'])}>
            <option value="">Chọn loại</option>
            {BOOK_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <div className="grid-2">
          <Button type="button" variant="outline" onClick={onClose}>Hủy</Button>
          <Button type="submit">Lưu</Button>
        </div>
      </form>
    </Dialog>
  );
}
