import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { useEffect, useId, useState } from 'react';

type Variant = 'primary' | 'ghost' | 'danger' | 'outline';

export function Button({
  variant = 'primary',
  full,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; full?: boolean }) {
  return <button {...rest} className={`btn btn-${variant} ${full ? 'btn-full' : ''} ${className}`} />;
}

export function PasswordInput({
  value,
  onChange,
  placeholder,
  autoComplete,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="pw-wrap">
      <input type={visible ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} />
      <button type="button" className="pw-toggle" onClick={() => setVisible((v) => !v)} aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} title={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />{visible && <path d="m4 4 16 16" />}</svg>
      </button>
    </div>
  );
}

// Màu trạng thái luôn đi kèm chữ (BRS 8.1).
export function Badge({ children }: { children: ReactNode }) {
  const text = String(children);
  let tone = 'neutral';
  if (/^(Chờ duyệt|Chờ)/.test(text)) tone = 'warn';
  else if (/^(Đã duyệt|Đã trả|Còn \d+)/.test(text)) tone = 'ok';
  else if (/^(Đang mượn|Sắp đến hạn)/.test(text)) tone = 'info';
  else if (/^(Từ chối|Bị từ chối|Đã từ chối|Quá hạn|Bị khóa|Tạm khóa|Hết sách|0 bản|0\/\d+|Yêu cầu trả bị từ chối)/.test(text)) tone = 'danger';
  else if (/^Đã hủy/.test(text)) tone = 'muted';
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function Dialog({
  open,
  title,
  onClose,
  children,
  footer,
  danger,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  danger?: boolean;
}) {
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={onClose}>
      <div
        className={`dialog ${danger ? 'dialog-danger' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h3 id={id} className="dialog-title">{title}</h3>
        <div className="dialog-body">{children}</div>
        {footer && <div className="dialog-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function Tabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: { key: T; label: string; count?: number }[];
  value: T;
  onChange: (k: T) => void;
}) {
  return (
    <div className="tabs" role="tablist">
      {items.map((t) => (
        <button
          key={t.key}
          role="tab"
          aria-selected={value === t.key}
          className={`tab ${value === t.key ? 'tab-active' : ''}`}
          onClick={() => onChange(t.key)}
        >
          {t.label}
          {t.count !== undefined && <span className="tab-count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="empty">
      <div className="empty-title">{title}</div>
      {hint && <div className="empty-hint">{hint}</div>}
    </div>
  );
}

export function Field({
  label,
  required,
  error,
  children,
  hint,
}: {
  label: string;
  required?: boolean;
  error?: string | null;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className={`field ${error ? 'field-error' : ''}`}>
      <span className="field-label">
        {label}
        {required && <span className="req">*</span>}
      </span>
      {children}
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && <span className="field-msg" role="alert">{error}</span>}
    </label>
  );
}

// Bộ đếm ký tự cho ô lý do từ chối (BR-12).
export function ReasonInput({ value, onChange, label = 'Lý do' }: { value: string; onChange: (v: string) => void; label?: string }) {
  const n = value.trim().length;
  return (
    <Field label={label} required error={n > 0 && n < 10 ? `Còn thiếu ${10 - n} ký tự` : null} hint="Tối thiểu 10 ký tự">
      <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} />
      <span className="counter">{n}/10</span>
    </Field>
  );
}

export function Pager({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  return (
    <div className="pager">
      <Button variant="outline" disabled={page <= 1} onClick={() => onChange(page - 1)}>‹</Button>
      <span>Trang {page}/{pages}</span>
      <Button variant="outline" disabled={page >= pages} onClick={() => onChange(page + 1)}>›</Button>
    </div>
  );
}

export function PageHeader({ title, actions }: { title: string; actions?: ReactNode }) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

export const PAGE_SIZE = 10; // 10 mục mỗi trang

export function Kpi({ ico, val, lbl }: { ico: string; val: ReactNode; lbl: string }) {
  return (
    <div className="kpi">
      <div className="kpi-ico" aria-hidden>{ico}</div>
      <div><div className="kpi-val">{val}</div><div className="kpi-lbl">{lbl}</div></div>
    </div>
  );
}
