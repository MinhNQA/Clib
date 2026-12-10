import { useRef, useState } from 'react';
import type { ImportSummary } from '../lib/excel';
import { useToast } from './shell';
import { Button, Dialog, Field } from './ui';

export function ExcelImportDialog({
  open,
  title,
  description,
  columnsHint,
  onClose,
  onDownloadTemplate,
  onImport,
}: {
  open: boolean;
  title: string;
  description: string;
  columnsHint: string;
  onClose: () => void;
  onDownloadTemplate: () => Promise<{ ok: boolean; error?: string }>;
  onImport: (
    file: File
  ) => Promise<{ ok: boolean; error?: string; summary?: ImportSummary }>;
}) {
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<ImportSummary | null>(null);

  const resetAndClose = () => {
    setFile(null);
    setError(null);
    setSummary(null);
    if (inputRef.current) inputRef.current.value = '';
    onClose();
  };

  const handleTemplate = async () => {
    setDownloading(true);
    const r = await onDownloadTemplate();
    setDownloading(false);
    if (!r.ok) {
      toast(r.error ?? 'Không thể tải file mẫu', 'error');
    } else {
      toast('Đã tải xuống file mẫu Excel', 'ok');
    }
  };

  const handleImport = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    setSummary(null);
    const r = await onImport(file);
    setBusy(false);
    if (!r.ok) {
      setError(r.error ?? 'Nhập dữ liệu thất bại');
      return;
    }
    if (r.summary) {
      setSummary(r.summary);
      toast(
        `Đã nhập Excel: ${r.summary.createdCount} tạo mới, ${r.summary.updatedCount} cập nhật`,
        r.summary.skippedCount > 0 ? 'info' : 'ok'
      );
    }
  };

  return (
    <Dialog
      open={open}
      title={title}
      onClose={resetAndClose}
      footer={
        <>
          <Button variant="outline" onClick={resetAndClose}>
            Đóng
          </Button>
          <Button disabled={!file || busy} onClick={handleImport}>
            {busy ? 'Đang nhập…' : '⬆ Nhập dữ liệu'}
          </Button>
        </>
      }
    >
      <div className="stack">
        <p style={{ margin: 0 }}>{description}</p>
        <div className="hint-line">
          <strong>Cột hỗ trợ:</strong> {columnsHint}
        </div>
        <div>
          <Button
            type="button"
            variant="outline"
            className="btn-sm"
            disabled={downloading}
            onClick={handleTemplate}
          >
            {downloading ? 'Đang tải…' : '⬇ Tải file mẫu (.xlsx)'}
          </Button>
        </div>

        <Field
          label="Chọn tệp Excel (.xlsx)"
          required
          hint="Chỉ hỗ trợ định dạng .xlsx, tối đa 25 MB"
        >
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null;
              setFile(f);
              setError(null);
              setSummary(null);
            }}
          />
        </Field>

        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}

        {summary && (
          <div className="stack">
            <div className={summary.skippedCount > 0 ? 'notice warn' : 'ok-banner'}>
              <div className="notice-body">
                <strong>
                  Kết quả nhập ({summary.totalRows} dòng): Tạo mới {summary.createdCount} · Cập nhật{' '}
                  {summary.updatedCount} · Bỏ qua {summary.skippedCount}
                </strong>
              </div>
            </div>
            {summary.errors.length > 0 && (
              <div
                style={{
                  maxHeight: 160,
                  overflowY: 'auto',
                  border: '1px solid var(--line)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  fontSize: 13,
                }}
              >
                {summary.errors.slice(0, 100).map((err, idx) => (
                  <div key={`${err.row}-${idx}`} className="warn-text">
                    Dòng {err.row}: {err.message}
                  </div>
                ))}
                {summary.errors.length > 100 && (
                  <div className="muted" style={{ marginTop: 4 }}>
                    … và còn {summary.errors.length - 100} lỗi khác.
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </Dialog>
  );
}
