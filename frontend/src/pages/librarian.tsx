import { useEffect, useId, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useStore, isOverdue, openCount } from '../store/store';
import { OPEN_LOAN_STATUSES, type Book, type BookInput } from '../types';
import { APP_MODE } from '../lib/api';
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
export const DEFAULT_BOOK_TYPES: string[] = [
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

export function BookCatalogSection({
  renderActions,
  selectable = false,
  selectedIds,
  onSelectionChange,
}: {
  renderActions?: (book: Book, avail: number) => ReactNode;
  selectable?: boolean;
  selectedIds?: Set<string>;
  onSelectionChange?: (next: Set<string>) => void;
}) {
  const { state } = useStore();
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [col, setCol] = useState('');
  const [page, setPage] = useState(1);

  const openMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const l of state.loans) {
      if (l.bookId && OPEN_LOAN_STATUSES.includes(l.status)) {
        map.set(l.bookId, (map.get(l.bookId) ?? 0) + 1);
      }
    }
    return map;
  }, [state.loans]);

  const availOf = (b: Book) =>
    APP_MODE === 'live' && b.availableCopies !== undefined
      ? b.availableCopies
      : Math.max(0, b.total - (openMap.get(b.id) ?? 0));

  const columns = useMemo(
    () =>
      Array.from(
        new Set(state.books.map((b) => b.column.trim()).filter(Boolean))
      ).sort((a, b) => a.localeCompare(b, 'vi')),
    [state.books]
  );

  const bookTypes = useMemo(
    () =>
      Array.from(
        new Set(state.books.map((b) => b.type.trim()).filter(Boolean))
      ).sort((a, b) => a.localeCompare(b, 'vi')),
    [state.books]
  );

  const rows = useMemo(() => {
    const nq = normalize(q);
    return state.books.filter((b) => {
      if (type && b.type.trim() !== type) return false;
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

  const showSelect = selectable && !!selectedIds && !!onSelectionChange;
  const allOnPage = showSelect && slice.length > 0 && slice.every((b) => selectedIds.has(b.id));
  const hasUnselectedFiltered = showSelect && rows.some((r) => !selectedIds.has(r.id));

  const toggleRow = (id: string) => {
    if (!showSelect) return;
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onSelectionChange(next);
  };

  const togglePage = () => {
    if (!showSelect) return;
    const next = new Set(selectedIds);
    if (allOnPage) {
      slice.forEach((b) => next.delete(b.id));
    } else {
      slice.forEach((b) => next.add(b.id));
    }
    onSelectionChange(next);
  };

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
          {bookTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      {showSelect && rows.length > 0 && selectedIds.size > 0 && (
        <div className="card toolbar" style={{ justifyContent: 'space-between' }}>
          <span>
            Đã chọn <strong>{selectedIds.size}</strong> đầu sách
          </span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {hasUnselectedFiltered && (
              <Button
                variant="outline"
                className="btn-sm"
                onClick={() => {
                  const next = new Set(selectedIds);
                  rows.forEach((r) => next.add(r.id));
                  onSelectionChange(next);
                }}
              >
                Chọn tất cả {rows.length} kết quả lọc
              </Button>
            )}
            <Button
              variant="outline"
              className="btn-sm"
              onClick={() => onSelectionChange(new Set())}
            >
              Bỏ chọn
            </Button>
          </div>
        </div>
      )}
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
                  {showSelect && (
                    <th>
                      <input
                        type="checkbox"
                        style={{ width: 'auto' }}
                        checked={allOnPage}
                        onChange={togglePage}
                        aria-label="Chọn tất cả sách trên trang"
                      />
                    </th>
                  )}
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
                  const av = availOf(b);
                  return (
                    <tr key={b.id}>
                      {showSelect && (
                        <td>
                          <input
                            type="checkbox"
                            style={{ width: 'auto' }}
                            checked={selectedIds.has(b.id)}
                            onChange={() => toggleRow(b.id)}
                            aria-label={`Chọn ${b.title}`}
                          />
                        </td>
                      )}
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
    bulkUpdateBooks,
    bulkDeleteBooks,
    exportBooksExcel,
    importBooksExcel,
  } = useStore();
  const toast = useToast();
  const [editing, setEditing] = useState<Book | 'new' | null>(null);
  const [del, setDel] = useState<Book | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportBusy, setExportBusy] = useState(false);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [bulkEditOpen, setBulkEditOpen] = useState(false);
  const [bulkDelOpen, setBulkDelOpen] = useState(false);
  const [bulkBusy, setBulkBusy] = useState(false);

  useEffect(() => {
    setSel((prev) => {
      if (prev.size === 0) return prev;
      const validIds = new Set(state.books.map((b) => b.id));
      let changed = false;
      const next = new Set<string>();
      for (const id of prev) {
        if (validIds.has(id)) next.add(id);
        else changed = true;
      }
      return changed ? next : prev;
    });
  }, [state.books]);

  const openLoansMap = useMemo(() => {
    const map = new Map<string, number>();
    if (APP_MODE === 'live') {
      for (const b of state.books) {
        if (b.availableCopies !== undefined) {
          map.set(b.id, Math.max(0, b.total - b.availableCopies));
        }
      }
      return map;
    }
    for (const l of state.loans) {
      if (l.bookId && OPEN_LOAN_STATUSES.includes(l.status)) {
        map.set(l.bookId, (map.get(l.bookId) ?? 0) + 1);
      }
    }
    return map;
  }, [state.books, state.loans]);

  const blockedDeleteCount = useMemo(() => {
    let blocked = 0;
    for (const id of sel) {
      if ((openLoansMap.get(id) ?? 0) > 0) blocked++;
    }
    return blocked;
  }, [sel, openLoansMap]);
  const deletableCount = sel.size - blockedDeleteCount;

  const typeSuggestions = useMemo(
    () =>
      Array.from(
        new Set([
          ...state.books.map((b) => b.type.trim()).filter(Boolean),
          ...DEFAULT_BOOK_TYPES,
        ])
      ).sort((a, b) => a.localeCompare(b, 'vi')),
    [state.books]
  );

  const handleExport = async () => {
    setExportBusy(true);
    const r = await exportBooksExcel();
    setExportBusy(false);
    toast(
      r.ok ? 'Đã xuất danh mục sách ra Excel' : r.error ?? 'Không thể xuất Excel',
      r.ok ? 'ok' : 'error'
    );
  };

  const handleBulkDelete = async () => {
    setBulkBusy(true);
    const r = await bulkDeleteBooks(Array.from(sel));
    setBulkBusy(false);
    if (!r.ok) {
      toast(r.error ?? 'Không thể xóa hàng loạt', 'error');
      return;
    }
    setSel(new Set());
    setBulkDelOpen(false);
    const deleted = r.deletedCount ?? 0;
    const skipped = r.skippedCount ?? 0;
    toast(
      skipped > 0
        ? `Đã xóa ${deleted} đầu sách (bỏ qua ${skipped} sách đang có giao dịch mở)`
        : `Đã xóa ${deleted} đầu sách`,
      'ok'
    );
  };

  return (
    <>
      <PageHeader
        title={editable ? 'Quản lý sách' : canExcel ? 'Danh mục sách' : 'Quản lý sách (Chỉ xem)'}
        actions={
          (editable || canExcel) && (
            <>
              {editable && sel.size > 0 && (
                <>
                  <Button variant="outline" onClick={() => setBulkEditOpen(true)}>
                    ✎ Sửa hàng loạt ({sel.size})
                  </Button>
                  <Button variant="danger" onClick={() => setBulkDelOpen(true)}>
                    🗑 Xóa hàng loạt ({sel.size})
                  </Button>
                </>
              )}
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
        selectable={editable}
        selectedIds={sel}
        onSelectionChange={setSel}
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
          typeSuggestions={typeSuggestions}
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

      {editable && bulkEditOpen && (
        <BulkBookEditDialog
          count={sel.size}
          typeSuggestions={typeSuggestions}
          onClose={() => setBulkEditOpen(false)}
          onSave={async (patch) => {
            const r = await bulkUpdateBooks(Array.from(sel), patch);
            if (r.ok) {
              setSel(new Set());
              setBulkEditOpen(false);
              const updated = r.updatedCount ?? 0;
              const skipped = r.skippedCount ?? 0;
              toast(
                skipped > 0
                  ? `Đã cập nhật ${updated} sách (bỏ qua ${skipped} sách do số lượng nhỏ hơn giao dịch mở)`
                  : `Đã cập nhật ${updated} đầu sách`,
                'ok'
              );
            }
            return r;
          }}
        />
      )}

      <Dialog
        open={editable && bulkDelOpen}
        danger
        title={`Xóa hàng loạt (${sel.size} đầu sách)?`}
        onClose={() => {
          if (!bulkBusy) setBulkDelOpen(false);
        }}
        footer={
          <>
            <Button variant="outline" disabled={bulkBusy} onClick={() => setBulkDelOpen(false)}>
              Hủy
            </Button>
            <Button
              variant="danger"
              disabled={bulkBusy || deletableCount === 0}
              onClick={handleBulkDelete}
            >
              {bulkBusy ? 'Đang xóa…' : `Xác nhận xóa (${deletableCount})`}
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Các đầu sách được chọn sẽ bị xóa khỏi danh mục thư viện.
        </p>
        {deletableCount === 0 ? (
          <div className="error-banner">
            Tất cả {sel.size} đầu sách đã chọn đều còn giao dịch mở nên không thể xóa (BR-32).
          </div>
        ) : blockedDeleteCount > 0 ? (
          <div className="notice warn">
            <div className="notice-body">
              <strong>Lưu ý:</strong> {blockedDeleteCount} sách còn giao dịch mở sẽ được giữ lại; {deletableCount} sách hợp lệ sẽ bị xóa (BR-32).
            </div>
          </div>
        ) : null}
      </Dialog>

      {canExcel && (
        <ExcelImportDialog
          open={importOpen}
          title="Nhập danh mục sách từ Excel"
          description="Tải lên tệp .xlsx để thêm sách mới hoặc cập nhật thông tin đầu sách hiện có (khớp theo Mã sách)."
          columnsHint="Cột*, Mã sách*, Tên sách*, Loại sách* (tối đa 50 ký tự, VD: QLKD, Giáo trình, TIN…), Số lượng*, Ghi chú"
          onClose={() => setImportOpen(false)}
          onDownloadTemplate={() => exportBooksExcel({ template: true })}
          onImport={async (file) => {
            const res = await importBooksExcel(file);
            if (res.ok) setSel(new Set());
            return res;
          }}
        />
      )}
    </>
  );
}

function BulkBookEditDialog({
  count,
  typeSuggestions,
  onClose,
  onSave,
}: {
  count: number;
  typeSuggestions: string[];
  onClose: () => void;
  onSave: (patch: {
    column?: string;
    type?: Book['type'];
    total?: number;
    note?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
}) {
  const typeListId = useId();
  const [column, setColumn] = useState('');
  const [type, setType] = useState('');
  const [total, setTotal] = useState('');
  const [updateNote, setUpdateNote] = useState(false);
  const [note, setNote] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const hasChanges =
    column.trim() !== '' || type.trim() !== '' || total !== '' || updateNote;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!hasChanges) {
      setErr('Vui lòng nhập hoặc chọn ít nhất một thông tin cần cập nhật.');
      return;
    }
    if (type.trim().length > 50) {
      setErr('Loại sách tối đa 50 ký tự.');
      return;
    }
    if (total !== '' && !/^\d+$/.test(total)) {
      setErr('Số lượng phải là số nguyên >= 0.');
      return;
    }

    setSaving(true);
    const r = await onSave({
      ...(column.trim() ? { column: column.trim() } : {}),
      ...(type.trim() ? { type: type.trim() } : {}),
      ...(total !== '' ? { total: Number(total) } : {}),
      ...(updateNote ? { note: note.trim() } : {}),
    });
    setSaving(false);
    if (!r.ok) setErr(r.error ?? 'Không thể cập nhật hàng loạt');
  };

  return (
    <Dialog
      open
      title={`Sửa hàng loạt (${count} đầu sách)`}
      onClose={() => {
        if (!saving) onClose();
      }}
      footer={null}
    >
      <form className="stack" onSubmit={submit} noValidate>
        <p style={{ margin: 0 }}>
          Chỉ những trường bạn nhập/chọn mới được áp dụng cho các đầu sách đã chọn; các trường để trống sẽ giữ nguyên.
        </p>
        {err && <div className="error-banner">{err}</div>}
        <Field label="Cột" hint="Để trống nếu giữ nguyên cột hiện tại">
          <input
            placeholder="VD: Cột A1"
            value={column}
            onChange={(e) => setColumn(e.target.value)}
          />
        </Field>
        <div className="grid-2">
          <Field label="Loại" hint="Chọn gợi ý hoặc nhập loại mới (≤ 50 ký tự)">
            <input
              list={typeListId}
              maxLength={50}
              placeholder="Giữ nguyên (VD: QLKD)"
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
            <datalist id={typeListId}>
              {typeSuggestions.map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
          </Field>
          <Field label="Số lượng" hint="Sách có giao dịch mở > số mới sẽ bị bỏ qua (BR-30)">
            <input
              inputMode="numeric"
              placeholder="Giữ nguyên"
              value={total}
              onChange={(e) => setTotal(e.target.value.replace(/[^\d]/g, ''))}
            />
          </Field>
        </div>
        <div className="stack" style={{ gap: 6 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <input
              type="checkbox"
              style={{ width: 'auto' }}
              checked={updateNote}
              onChange={(e) => setUpdateNote(e.target.checked)}
            />
            <span>Cập nhật ghi chú</span>
          </label>
          {updateNote && (
            <Field label="Ghi chú mới" hint="Để trống để xóa ghi chú trên các sách đã chọn">
              <textarea
                rows={2}
                placeholder="Nhập ghi chú áp dụng cho các sách đã chọn…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </Field>
          )}
        </div>
        <div className="grid-2">
          <Button type="button" variant="outline" disabled={saving} onClick={onClose}>
            Hủy
          </Button>
          <Button type="submit" disabled={saving || !hasChanges}>
            {saving ? 'Đang cập nhật…' : `Áp dụng (${count})`}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

function BookForm({
  initial,
  existingBooks,
  typeSuggestions,
  openCount: open,
  onClose,
  onSave,
}: {
  initial: Book | null;
  existingBooks: Book[];
  typeSuggestions: string[];
  openCount: number;
  onClose: () => void;
  onSave: (b: BookInput) => Promise<{ ok: boolean; error?: string }>;
}) {
  const typeListId = useId();
  const [column, setColumn] = useState(initial?.column ?? '');
  const [code, setCode] = useState(initial?.code ?? '');
  const [title, setTitle] = useState(initial?.title ?? '');
  const [type, setType] = useState(initial?.type ?? '');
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
    if (!type.trim()) er.type = 'Vui lòng nhập loại sách';
    else if (type.trim().length > 50) er.type = 'Loại sách tối đa 50 ký tự';
    if (!/^\d+$/.test(total)) er.total = 'Số lượng là số nguyên ≥ 0';
    else if (Number(total) < open) er.total = `Không được nhỏ hơn số giao dịch mở (${open})`;
    setErrs(er);
    if (Object.keys(er).length) return;

    setSaving(true);
    const r = await onSave({
      column: column.trim(),
      code: code.trim(),
      title: title.trim(),
      type: type.trim(),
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
          <Field label="Loại" required error={errs.type} hint="Chọn gợi ý hoặc nhập mới">
            <input
              list={typeListId}
              maxLength={50}
              placeholder="VD: QLKD, Giáo trình…"
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
            <datalist id={typeListId}>
              {typeSuggestions.map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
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
