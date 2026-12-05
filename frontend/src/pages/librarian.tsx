import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useStore, available, isOverdue, openCount } from '../store/store';
import type { Book, BookInput } from '../types';
import { Badge, Button, Dialog, Empty, Field, Kpi, PAGE_SIZE, PageHeader, Pager } from '../components/ui';
import { ExcelImportDialog } from '../components/ExcelImportDialog';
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

// ---------- Bảng danh mục sách dùng chung (Cột | Mã | Tên | Loại | Số lượng | Ghi chú) ----------
export const BOOK_TYPES: Book['type'][] = ['Giáo trình', 'Tham khảo', 'Tiểu thuyết', 'Khác'];

export function BookCatalogSection({
  renderActions,
}: {
  renderActions?: (book: Book, avail: number) => ReactNode;
}) {
  const { state } = useStore();
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [col, setCol] = useState('');
  const [page, setPage] = useState(1);

  const columns = useMemo(
    () =>
      Array.from(
        new Set(state.books.map((b) => b.column.trim()).filter(Boolean))
      ).sort((a, b) => a.localeCompare(b, 'vi')),
    [state.books]
  );

  const rows = useMemo(() => {
    const nq = normalize(q);
    return state.books.filter((b) => {
      if (type && b.type !== type) return false;
      if (col && b.column.trim() !== col) return false;
      if (nq) {
        const hay = normalize(`${b.column} ${b.code} ${b.title} ${b.type} ${b.note}`);
        if (!hay.includes(nq)) return false;
      }
      return true;
    });
  }, [state.books, q, type, col]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, pages);
  const slice = rows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <>
      <div className="card toolbar">
        <input
          className="search"
          placeholder="Tìm theo cột, mã, tên sách, ghi chú…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
        />
        <select
          value={col}
          onChange={(e) => {
            setCol(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Cột: Tất cả</option>
          {columns.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Loại: Tất cả</option>
          {BOOK_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="card">
        {rows.length === 0 ? (
          <Empty
            title="Không tìm thấy sách phù hợp"
            hint="Thử từ khóa khác hoặc bỏ bộ lọc Cột / Loại."
          />
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Cột</th>
                  <th>Mã</th>
                  <th>Tên</th>
                  <th>Loại</th>
                  <th className="num">Số lượng</th>
                  <th>Ghi chú</th>
                  {renderActions && <th>Thao tác</th>}
                </tr>
              </thead>
              <tbody>
                {slice.map((b) => {
                  const av = available(state, b.id);
                  return (
                    <tr key={b.id}>
                      <td className="book-col">{b.column || '—'}</td>
                      <td>
                        <span className="book-code">{b.code}</span>
                      </td>
                      <td>
                        <strong>{b.title}</strong>
                      </td>
                      <td>
                        <Badge>{b.type}</Badge>
                      </td>
                      <td className="num">
                        <Badge>
                          {av > 0 ? `Còn ${av}/${b.total}` : `0/${b.total} (Hết)`}
                        </Badge>
                      </td>
                      <td>
                        {b.note ? (
                          <span className="book-note">{b.note}</span>
                        ) : (
                          <span className="muted">—</span>
                        )}
                      </td>
                      {renderActions && (
                        <td className="actions">{renderActions(b, av)}</td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <Pager page={safePage} pages={pages} onChange={setPage} />
      </div>
    </>
  );
}

// ---------- Quản lý sách (SCR-21 Thủ thư / SCR-32 PHT & Admin chỉ xem) ----------
export function BooksPage({
  editable,
  canExcel = false,
}: {
  editable: boolean;
  canExcel?: boolean;
}) {
  const {
    state,
    addBook,
    updateBook,
    deleteBook,
    exportBooksExcel,
    importBooksExcel,
  } = useStore();
  const toast = useToast();
  const [editing, setEditing] = useState<Book | 'new' | null>(null);
  const [del, setDel] = useState<Book | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportBusy, setExportBusy] = useState(false);

  const handleExport = async () => {
    setExportBusy(true);
    const r = await exportBooksExcel();
    setExportBusy(false);
    toast(
      r.ok ? 'Đã xuất danh mục sách ra Excel' : r.error ?? 'Không thể xuất Excel',
      r.ok ? 'ok' : 'error'
    );
  };

  return (
    <>
      <PageHeader
        title={editable ? 'Quản lý sách' : canExcel ? 'Danh mục sách' : 'Quản lý sách (Chỉ xem)'}
        actions={
          (editable || canExcel) && (
            <>
              {canExcel && (
                <>
                  <Button variant="outline" disabled={exportBusy} onClick={handleExport}>
                    {exportBusy ? 'Đang xuất…' : '⬇ Xuất Excel'}
                  </Button>
                  <Button variant="outline" onClick={() => setImportOpen(true)}>
                    ⬆ Nhập Excel
                  </Button>
                </>
              )}
              {editable && <Button onClick={() => setEditing('new')}>+ Thêm sách</Button>}
            </>
          )
        }
      />

      <BookCatalogSection
        renderActions={
          editable
            ? (b) => (
                <>
                  <Button variant="outline" className="btn-sm" onClick={() => setEditing(b)}>
                    ✎ Sửa
                  </Button>{' '}
                  <Button variant="outline" className="btn-sm" onClick={() => setDel(b)}>
                    🗑 Xóa
                  </Button>
                </>
              )
            : undefined
        }
      />

      {editable && editing && (
        <BookForm
          initial={editing === 'new' ? null : editing}
          existingBooks={state.books}
          openCount={editing === 'new' ? 0 : openCount(state, editing.id)}
          onClose={() => setEditing(null)}
          onSave={async (b) => {
            const r =
              editing === 'new'
                ? await addBook(b)
                : await updateBook((editing as Book).id, b);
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
        title={del ? `Xóa "${del.title}" (${del.code})?` : ''}
        onClose={() => setDel(null)}
        footer={
          <>
            <Button variant="outline" onClick={() => setDel(null)}>
              Hủy
            </Button>
            <Button
              variant="danger"
              disabled={!!del && openCount(state, del.id) > 0}
              onClick={async () => {
                if (!del) return;
                const r = await deleteBook(del.id);
                setDel(null);
                toast(r.ok ? 'Đã xóa sách' : r.error ?? 'Lỗi', r.ok ? 'ok' : 'error');
              }}
            >
              Xác nhận xóa
            </Button>
          </>
        }
      >
        <p>Sách sẽ bị xóa khỏi danh mục thư viện.</p>
        {del && openCount(state, del.id) > 0 && (
          <div className="error-banner">
            Không thể xóa: sách còn {openCount(state, del.id)} giao dịch mở (BR-32).
          </div>
        )}
      </Dialog>

      {canExcel && (
        <ExcelImportDialog
          open={importOpen}
          title="Nhập danh mục sách từ Excel"
          description="Tải lên tệp .xlsx để thêm sách mới hoặc cập nhật thông tin đầu sách hiện có (khớp theo Mã sách)."
          columnsHint="Cột*, Mã sách*, Tên sách*, Loại sách* (Giáo trình / Tham khảo / Tiểu thuyết / Khác), Số lượng*, Ghi chú"
          onClose={() => setImportOpen(false)}
          onDownloadTemplate={() => exportBooksExcel({ template: true })}
          onImport={(file) => importBooksExcel(file)}
        />
      )}
    </>
  );
}

function BookForm({
  initial,
  existingBooks,
  openCount: open,
  onClose,
  onSave,
}: {
  initial: Book | null;
  existingBooks: Book[];
  openCount: number;
  onClose: () => void;
  onSave: (b: BookInput) => Promise<{ ok: boolean; error?: string }>;
}) {
  const [column, setColumn] = useState(initial?.column ?? '');
  const [code, setCode] = useState(initial?.code ?? '');
  const [title, setTitle] = useState(initial?.title ?? '');
  const [type, setType] = useState<Book['type'] | ''>(initial?.type ?? '');
  const [total, setTotal] = useState(initial ? String(initial.total) : '');
  const [note, setNote] = useState(initial?.note ?? '');
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [formErr, setFormErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setFormErr(null);
    const er: Record<string, string> = {};
    if (!column.trim()) er.column = 'Vui lòng nhập cột / kệ sách';
    if (!code.trim()) {
      er.code = 'Vui lòng nhập mã sách';
    } else {
      const lower = code.trim().toLowerCase();
      const dup = existingBooks.some(
        (x) => x.id !== initial?.id && x.code.trim().toLowerCase() === lower
      );
      if (dup) er.code = 'Mã sách đã tồn tại, vui lòng nhập mã khác';
    }
    if (!title.trim()) er.title = 'Vui lòng nhập tên sách';
    if (!type) er.type = 'Vui lòng chọn loại sách';
    if (!/^\d+$/.test(total)) er.total = 'Số lượng là số nguyên ≥ 0';
    else if (Number(total) < open) er.total = `Không được nhỏ hơn số giao dịch mở (${open})`;
    setErrs(er);
    if (Object.keys(er).length) return;

    setSaving(true);
    const r = await onSave({
      column: column.trim(),
      code: code.trim(),
      title: title.trim(),
      type: type as Book['type'],
      total: Number(total),
      note: note.trim(),
    });
    setSaving(false);
    if (!r.ok) setFormErr(r.error ?? 'Lỗi');
  };

  return (
    <Dialog open title={initial ? 'Sửa sách' : 'Thêm sách'} onClose={onClose} footer={null}>
      <form className="stack" onSubmit={submit} noValidate>
        {formErr && <div className="error-banner">{formErr}</div>}
        <div className="grid-2">
          <Field label="Cột" required error={errs.column}>
            <input
              placeholder="VD: Cột A1"
              value={column}
              onChange={(e) => setColumn(e.target.value)}
            />
          </Field>
          <Field label="Mã" required error={errs.code}>
            <input
              placeholder="VD: GT-001"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </Field>
        </div>
        <Field label="Tên" required error={errs.title}>
          <input
            placeholder="Nhập tên sách"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Field>
        <div className="grid-2">
          <Field label="Loại" required error={errs.type}>
            <select value={type} onChange={(e) => setType(e.target.value as Book['type'])}>
              <option value="">Chọn loại</option>
              {BOOK_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Số lượng" required error={errs.total}>
            <input
              inputMode="numeric"
              placeholder="0"
              value={total}
              onChange={(e) => setTotal(e.target.value.replace(/[^\d]/g, ''))}
            />
          </Field>
        </div>
        <Field label="Ghi chú" error={errs.note}>
          <textarea
            rows={2}
            placeholder="Tình trạng sách, ấn bản, lưu ý khi mượn (không bắt buộc)…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </Field>
        <div className="grid-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Đang lưu…' : 'Lưu'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
