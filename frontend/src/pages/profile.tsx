import { useRef, useState, type FormEvent } from 'react';
import { useStore } from '../store/store';
import { Badge, Button, Field, PageHeader, PasswordInput } from '../components/ui';
import { useToast } from '../components/shell';
import { readAsDataURL, validateBirthYear, validateCCCD, validateImage, validatePassword, validatePhone } from '../lib/validation';
import { BORROWER_ROLES, ROLE_LABEL, type Role } from '../types';

// Hồ sơ cá nhân (SCR-04): xem, đổi mật khẩu, sửa và gửi duyệt lại khi bị từ chối (BR-14).
export function ProfilePage() {
  const { me, changePassword, resubmitAccount } = useStore();
  const toast = useToast();
  if (!me) return null;

  return (
    <>
      <PageHeader title="Hồ sơ cá nhân" />
      <div className="two-col">
        <div className="card stack">
          <div className="avatar-pick">
            {me.avatar ? <img src={me.avatar} alt={`Ảnh của ${me.name}`} /> : <span className="thumb" style={{ width: 72, height: 72 }} />}
            <div>
              <strong style={{ fontSize: 18 }}>{me.name}</strong>
              <div className="muted">{ROLE_LABEL[me.role]}</div>
              <Badge>{me.status}</Badge>
            </div>
          </div>
          <dl className="detail-grid">
            <dt>Số CCCD</dt><dd>{me.cccd}</dd>
            <dt>SĐT</dt><dd>{me.phone}</dd>
            {me.role === 'HSSV' && <><dt>Lớp</dt><dd>{me.className}</dd><dt>Năm sinh</dt><dd>{me.birthYear}</dd></>}
            {me.role !== 'HSSV' && me.dept && <><dt>Khoa/Đơn vị</dt><dd>{me.dept}</dd></>}
          </dl>
          <div className="muted">Ảnh chân dung, SĐT và CCCD có thể chỉnh sửa và gửi duyệt lại khi hồ sơ bị từ chối.</div>
          {me.status === 'Bị từ chối' && me.rejectReason && (
            <div className="error-banner">Lý do từ chối: {me.rejectReason}</div>
          )}
        </div>

        <div className="stack">
          {me.status === 'Bị từ chối' && (BORROWER_ROLES as Role[]).includes(me.role) && (
            <ResubmitForm key={me.id} onDone={() => toast('Đã gửi lại hồ sơ, chờ duyệt', 'ok')} />
          )}
          {(BORROWER_ROLES as Role[]).includes(me.role) || ['TT', 'PHT'].includes(me.role) ? (
            <PasswordForm key={`pw-${me.id}`} onDone={() => toast('Đã đổi mật khẩu', 'ok')} changePassword={changePassword} />
          ) : (
            <div className="card">
              <div className="card-title">Đổi mật khẩu</div>
              <p className="muted" style={{ margin: 0 }}>
                {me.role === 'AD'
                  ? 'Admin đổi mật khẩu của mọi tài khoản tại Quản trị tài khoản. Thao tác được ghi vào nhật ký.'
                  : 'Thủ thư và Phó hiệu trưởng có thể tự đổi mật khẩu tại đây.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function PasswordForm({
  changePassword,
  onDone,
}: {
  changePassword: (o: string, n: string) => Promise<{ ok: boolean; error?: string }>;
  onDone: () => void;
}) {
  const [oldPw, setOld] = useState('');
  const [newPw, setNew] = useState('');
  const [conf, setConf] = useState('');
  const [errs, setErrs] = useState<Record<string, string>>({});

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!oldPw) er.oldPw = 'Nhập mật khẩu cũ';
    const p = validatePassword(newPw); if (p) er.newPw = p;
    if (conf !== newPw) er.conf = 'Xác nhận mật khẩu không khớp';
    setErrs(er);
    if (Object.keys(er).length) return;
    const r = await changePassword(oldPw, newPw);
    if (!r.ok) return setErrs({ oldPw: r.error ?? 'Lỗi' });
    setOld(''); setNew(''); setConf('');
    onDone();
  };

  return (
    <form className="card stack" onSubmit={submit} noValidate>
      <div className="card-title" style={{ marginBottom: 0 }}>Đổi mật khẩu</div>
      <Field label="Mật khẩu cũ" required error={errs.oldPw}><PasswordInput value={oldPw} onChange={setOld} autoComplete="current-password" /></Field>
      <Field label="Mật khẩu mới" required error={errs.newPw}><PasswordInput value={newPw} onChange={setNew} placeholder="Tối thiểu 8 ký tự, có cả chữ và số" autoComplete="new-password" /></Field>
      <Field label="Xác nhận mật khẩu mới" required error={errs.conf}><PasswordInput value={conf} onChange={setConf} placeholder="Nhập lại mật khẩu" autoComplete="new-password" /></Field>
      <Button type="submit">Lưu mật khẩu</Button>
    </form>
  );
}

function ResubmitForm({ onDone }: { onDone: () => void }) {
  const { me, resubmitAccount } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cccd, setCccd] = useState(me?.cccd ?? '');
  const [phone, setPhone] = useState(me?.phone ?? '');
  const [className, setClassName] = useState(me?.className ?? '');
  const [dept, setDept] = useState(me?.dept ?? '');
  const [birth, setBirth] = useState(me?.birthYear ? String(me.birthYear) : '');
  const [file, setFile] = useState<File | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [formErr, setFormErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!me) return null;

  const requireCccd = Boolean(me.cccd);
  const displayAvatar = avatar ?? me.avatar;

  const onFile = async (f: File | null) => {
    setFile(f);
    if (!f) {
      setAvatar(null);
      setErrs((s) => {
        const next = { ...s };
        delete next.avatar;
        return next;
      });
      return;
    }
    const err = validateImage(f);
    if (err) {
      setAvatar(null);
      setErrs((s) => ({ ...s, avatar: err }));
      return;
    }
    setErrs((s) => {
      const next = { ...s };
      delete next.avatar;
      return next;
    });
    setAvatar(await readAsDataURL(f));
  };

  const clearNewImage = () => {
    setFile(null);
    setAvatar(null);
    setErrs((s) => {
      const next = { ...s };
      delete next.avatar;
      return next;
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setFormErr(null);
    const er: Record<string, string> = {};
    if (requireCccd || cccd.trim().length > 0) {
      const c = validateCCCD(cccd.trim());
      if (c) er.cccd = c;
    }
    const p = validatePhone(phone); if (p) er.phone = p;
    if (me.role === 'HSSV') {
      if (!className.trim()) er.className = 'Vui lòng nhập lớp';
      const b = validateBirthYear(birth); if (b) er.birth = b;
    } else if (!dept) er.dept = 'Vui lòng chọn khoa/đơn vị';
    if (errs.avatar) er.avatar = errs.avatar;
    setErrs(er);
    if (Object.keys(er).length) return;

    setBusy(true);
    const result = await resubmitAccount(me.id, {
      ...(cccd.trim() ? { cccd: cccd.trim() } : {}),
      phone,
      className: me.role === 'HSSV' ? className.trim() : undefined,
      birthYear: me.role === 'HSSV' ? Number(birth) : undefined,
      dept: me.role !== 'HSSV' ? dept : undefined,
      avatar: avatar ?? me.avatar,
    });
    setBusy(false);
    if (!result.ok) {
      setFormErr(result.error ?? 'Không thể gửi lại hồ sơ.');
      return;
    }
    onDone();
  };

  return (
    <form className="card stack" onSubmit={submit} noValidate>
      <div className="card-title" style={{ marginBottom: 0 }}>Sửa hồ sơ và gửi duyệt lại</div>
      {formErr && <div className="error-banner" role="alert">{formErr}</div>}
      <Field
        label="Số CCCD"
        required={requireCccd}
        error={errs.cccd}
        hint={
          requireCccd
            ? 'Dùng để đăng nhập; gồm đúng 12 chữ số'
            : 'Để trống nếu giữ nguyên số CCCD cũ; nhập 12 chữ số nếu muốn đổi'
        }
      >
        <input inputMode="numeric" maxLength={12} value={cccd} onChange={(e) => setCccd(e.target.value.replace(/\D/g, ''))} />
      </Field>
      <Field label="SĐT" required error={errs.phone}><input inputMode="numeric" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} /></Field>
      {me.role === 'HSSV' ? (
        <div className="grid-2">
          <Field label="Lớp" required error={errs.className}><input value={className} onChange={(e) => setClassName(e.target.value)} /></Field>
          <Field label="Năm sinh" required error={errs.birth}><input inputMode="numeric" maxLength={4} value={birth} onChange={(e) => setBirth(e.target.value.replace(/\D/g, ''))} /></Field>
        </div>
      ) : (
        <Field label="Khoa / Đơn vị" required error={errs.dept}>
          <select value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="">Chọn khoa</option>
            {['Khoa CNTT', 'Khoa Kinh tế', 'Khoa Điện tử', 'Khoa QTKD', 'Phòng Đào tạo', 'Phòng Hành chính', 'Thư viện'].map((d) => <option key={d}>{d}</option>)}
          </select>
        </Field>
      )}
      <Field label="Ảnh chân dung (tải lên ảnh mới nếu bị từ chối do ảnh)" error={errs.avatar} hint="JPG hoặc PNG, tối đa 5 MB">
        <div className="avatar-pick">
          {displayAvatar ? (
            <img src={displayAvatar} alt={avatar ? 'Ảnh mới' : 'Ảnh hiện tại'} />
          ) : (
            <span className="thumb" style={{ width: 72, height: 72 }} aria-hidden />
          )}
          <div className="stack" style={{ gap: 6, flex: 1 }}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={(e) => onFile(e.target.files?.[0] ?? null)}
            />
            <div className="hint-line">
              {avatar ? 'Ảnh mới đã chọn (sẽ cập nhật khi gửi duyệt lại)' : me.avatar ? 'Đang dùng ảnh hiện tại' : 'Chưa có ảnh chân dung'}
              {avatar && (
                <>
                  {' · '}
                  <button type="button" className="link" onClick={clearNewImage}>
                    Hủy chọn ảnh mới
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </Field>
      {file && !errs.avatar && <div className="hint-line">Đã chọn tệp: {file.name}</div>}
      <Button type="submit" disabled={busy || !!errs.avatar}>
        {busy ? 'Đang gửi…' : 'Gửi duyệt lại'}
      </Button>
    </form>
  );
}
