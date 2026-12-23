import { useRef, useState } from 'react';
import { api, APP_MODE } from '../lib/api';
import type { ImportSummary } from '../lib/excel';
import { useToast } from './shell';
import { Button, Dialog, Field } from './ui';

export function ExcelImportDialog({
  open,
  title,
  description,
  columnsHint,
  maxSizeMB = 5,
  onClose,
  onDownloadTemplate,
  onPreview,
  onImport,
  onDownloadTempPasswords,
}: {
  open: boolean;
  title: string;
  description: string;
  columnsHint: string;
  maxSizeMB?: number;
  onClose: () => void;
  onDownloadTemplate: () => Promise<{ ok: boolean; error?: string }>;
  onPreview?: (
    file: File
  ) => Promise<{ ok: boolean; error?: string; message?: string; summary?: ImportSummary }>;
  onImport: (
    file: File
  ) => Promise<{ ok: boolean; error?: string; summary?: ImportSummary }>;
  onDownloadTempPasswords?: (
    token: string
  ) => Promise<{ ok: boolean; error?: string }>;
}) {
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState<'select' | 'confirm'>('select');
  const [previewMsg, setPreviewMsg] = useState<string | null>(null);
  const [previewSummary, setPreviewSummary] = useState<ImportSummary | null>(null);
  const [busy, setBusy] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadingPw, setDownloadingPw] = useState(false);
  const [tempPwDownloaded, setTempPwDownloaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<ImportSummary | null>(null);

  const maxBytes = maxSizeMB * 1024 * 1024;

  const resetAndClose = () => {
    setFile(null);
    setStep('select');
    setPreviewMsg(null);
    setPreviewSummary(null);
    setError(null);
    setSummary(null);
    setTempPwDownloaded(false);
    if (inputRef.current) inputRef.current.value = '';
    onClose();
  };

  const handleFileChange = (f: File | null) => {
    setError(null);
    setSummary(null);
    setPreviewMsg(null);
    setPreviewSummary(null);
    setStep('select');
    setTempPwDownloaded(false);
    if (f && f.size > maxBytes) {
      setFile(null);
      if (inputRef.current) inputRef.current.value = '';
      setError(`Tệp vượt quá dung lượng tối đa ${maxSizeMB} MB.`);
      return;
    }
    setFile(f);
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

  const handlePrepareConfirm = async () => {
    if (!file) return;
    if (file.size > maxBytes) {
      setError(`Tệp vượt quá dung lượng tối đa ${maxSizeMB} MB.`);
      return;
    }
    setError(null);
    setSummary(null);
    if (onPreview) {
      setBusy(true);
      const r = await onPreview(file);
      setBusy(false);
      if (!r.ok) {
        setError(r.error ?? 'Không thể xem trước tệp Excel');
        return;
      }
      setPreviewMsg(r.message ?? null);
      setPreviewSummary(r.summary ?? null);
    }
    setStep('confirm');
  };

  const handleImport = async () => {
    if (!file) return;
    if (file.size > maxBytes) {
      setError(`Tệp vượt quá dung lượng tối đa ${maxSizeMB} MB.`);
      return;
    }
    setBusy(true);
    setError(null);
    setSummary(null);
    const r = await onImport(file);
    setBusy(false);
    if (!r.ok) {
      setError(r.error ?? 'Nhập dữ liệu thất bại');
      return;
    }
    setStep('select');
    setPreviewMsg(null);
    setPreviewSummary(null);
    if (r.summary) {
      setSummary(r.summary);
      setTempPwDownloaded(false);
      toast(
        `Đã nhập Excel: ${r.summary.createdCount} tạo mới, ${r.summary.updatedCount} cập nhật`,
        r.summary.skippedCount > 0 ? 'info' : 'ok'
      );
    }
  };

  const handleDownloadTempPasswords = async () => {
    const token = summary?.tempPasswordToken;
    if (!token || tempPwDownloaded) return;
    setDownloadingPw(true);
    try {
      if (onDownloadTempPasswords) {
        const r = await onDownloadTempPasswords(token);
        if (!r.ok) {
          toast(r.error ?? 'Không thể tải tệp mật khẩu tạm', 'error');
          return;
        }
      } else if (APP_MODE === 'live') {
        await api.download(
          `/staff/accounts/import-passwords/${encodeURIComponent(token)}`,
          'mat-khau-tam-clib.xlsx'
        );
      }
      setTempPwDownloaded(true);
      toast('Đã tải tệp mật khẩu tạm (liên kết đã hết hiệu lực sau 1 lần tải)', 'ok');
    } catch (err) {
      toast(
        err instanceof Error ? err.message : 'Không thể tải tệp mật khẩu tạm',
        'error'
      );
    } finally {
      setDownloadingPw(false);
    }
  };

  const fmtSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <Dialog
      open={open}
      title={title}
      onClose={resetAndClose}
      footer={
        <>
          <Button variant="outline" disabled={busy} onClick={resetAndClose}>
            Đóng
          </Button>
          {step === 'confirm' ? (
            <>
              <Button
                variant="outline"
                disabled={busy}
                onClick={() => setStep('select')}
              >
                Quay lại
              </Button>
              <Button disabled={!file || busy} onClick={handleImport}>
                {busy ? 'Đang nhập…' : '✓ Xác nhận nhập'}
              </Button>
            </>
          ) : (
            <Button disabled={!file || busy} onClick={handlePrepareConfirm}>
              {busy ? 'Đang kiểm tra…' : 'Tiếp tục → Xem trước & Xác nhận'}
            </Button>
          )}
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
          hint={`Chỉ hỗ trợ định dạng .xlsx, tối đa ${maxSizeMB} MB`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
          />
        </Field>

        {step === 'confirm' && file && (
          <div className="notice warn">
            <div className="notice-body">
              <strong>Xác nhận nhập tệp Excel</strong>
              <div>
                Tệp: <strong>{file.name}</strong> ({fmtSize(file.size)})
              </div>
              {previewMsg && <div>{previewMsg}</div>}
              {previewSummary && (
                <div>
                  Dự kiến ({previewSummary.totalRows} dòng): Tạo mới{' '}
                  {previewSummary.createdCount} · Cập nhật {previewSummary.updatedCount} · Bỏ qua{' '}
                  {previewSummary.skippedCount}
                </div>
              )}
              <div className="hint-line">
                Nhấn <strong>Xác nhận nhập</strong> để thực hiện ghi dữ liệu vào hệ thống.
              </div>
            </div>
          </div>
        )}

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
            {summary.tempPasswordToken && (
              <div>
                <Button
                  type="button"
                  variant="primary"
                  className="btn-sm"
                  disabled={tempPwDownloaded || downloadingPw}
                  onClick={handleDownloadTempPasswords}
                >
                  {tempPwDownloaded
                    ? '✓ Đã tải tệp mật khẩu tạm'
                    : downloadingPw
                      ? 'Đang tải…'
                      : '⬇ Tải tệp mật khẩu tạm (chỉ tải 1 lần)'}
                </Button>
              </div>
            )}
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
