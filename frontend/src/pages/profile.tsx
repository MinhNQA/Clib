import { useRef, useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { Badge, Button, Field, PageHeader, PasswordInput } from '../components/ui';
import { useToast } from '../components/shell';
import { maskCCCD } from '../lib/text';
import { readAsDataURL, validateBirthYear, validateCCCD, validateImage, validatePassword, validatePhone } from '../lib/validation';
import { BORROWER_ROLES, ROLE_LABEL, type Role } from '../types';

// Hồ sơ cá nhân (SCR-04): xem, sửa và gửi duyệt lại khi bị từ chối (BR-14), bắt buộc đổi mật khẩu tạm (BR-41).
export function ProfilePage() {
  const { me, changePassword } = useStore();
  const toast = useToast();
  if (!me) return null;

  return (
    <>
      <PageHeader
        title="Hồ sơ cá nhân"
        actions={
          !me.mustChangePassword && (
            <Link className="btn btn-outline btn-sm" to="/cai-dat">
              ⚙ Cài đặt tài khoản
            </Link>
          )
        }
      />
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
            <dt>Tên đăng nhập</dt><dd>{me.username || '—'}</dd>
            <dt>Số CCCD</dt><dd>{maskCCCD(me.cccd)}</dd>
            <dt>SĐT</dt><dd>{me.phone}</dd>
            {me.role === 'HSSV' && <><dt>Lớp</dt><dd>{me.className}</dd><dt>Năm sinh</dt><dd>{me.birthYear}</dd></>}
            {me.role !== 'HSSV' && me.dept && <><dt>Khoa/Đơn vị</dt><dd>{me.dept}</dd></>}
          </dl>
          <div className="muted">Tên đăng nhập không thể thay đổi sau khi tạo (BR-71). Thành viên có thể gửi yêu cầu đổi ảnh đại diện trong trang Cài đặt (cần Thủ thư duyệt).</div>
          {me.status === 'Bị từ chối' && me.rejectReason && (
            <div className="error-banner">Lý do từ chối hồ sơ: {me.rejectReason}</div>
          )}
          {me.avatarStatus === 'PENDING' && (
            <div className="notice warn">
              <div className="notice-body">
                <strong>Yêu cầu đổi ảnh đại diện đang chờ Thủ thư duyệt</strong>
                Ảnh đại diện hiện tại sẽ tiếp tục hiển thị cho đến khi ảnh mới được chấp nhận.
              </div>
              {!me.mustChangePassword && (
                <Link className="btn btn-outline btn-sm" to="/cai-dat">Xem</Link>
              )}
            </div>
          )}
          {me.avatarStatus === 'REJECTED' && (
            <div className="notice alert">
              <div className="notice-body">
                <strong>Yêu cầu đổi ảnh đại diện bị từ chối</strong>
                {me.avatarRejectReason ? `Lý do: ${me.avatarRejectReason}. ` : ''}Hệ thống vẫn đang giữ ảnh đại diện trước đó của bạn.
              </div>
              {!me.mustChangePassword && (
                <Link className="btn btn-outline btn-sm" to="/cai-dat">Tải ảnh khác</Link>
              )}
            </div>
          )}
        </div>

        <div className="stack">
          {me.mustChangePassword && (
            <div className="notice warn">
              <div className="notice-body">
                <strong>Bắt buộc đổi mật khẩu tạm (BR-41)</strong>
                Vui lòng đổi sang mật khẩu mới trước khi sử dụng Cài đặt tài khoản.
              </div>
            </div>
          )}
          {me.status === 'Bị từ chối' && (BORROWER_ROLES as Role[]).includes(me.role) && (
            <ResubmitForm key={me.id} onDone={() => toast('Đã gửi lại hồ sơ, chờ duyệt', 'ok')} />
          )}
          {me.mustChangePassword ? (
            <PasswordForm key={`pw-force-${me.id}`} onDone={() => toast('Đã đổi mật khẩu', 'ok')} changePassword={changePassword} />
          ) : (
            <div className="card stack">
              <div className="card-title" style={{ marginBottom: 0 }}>Bảo mật & ảnh đại diện</div>
              <p className="muted" style={{ margin: 0 }}>
                Để tự đổi mật khẩu hoặc gửi yêu cầu đổi ảnh đại diện, vui lòng mở trang Cài đặt tài khoản (SCR-29).
              </p>
              <div>
                <Link className="btn btn-primary btn-sm" to="/cai-dat">
                  ⚙ Mở Cài đặt
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// Cài đặt tài khoản (SCR-29, UC-26, BR-72): đổi mật khẩu và gửi yêu cầu đổi ảnh đại diện.
export function SettingsPage() {
  const { me, changePassword } = useStore();
  const toast = useToast();
  if (!me) return null;
  if (me.mustChangePassword) return <Navigate to="/ho-so" replace />;

  const canShowAvatarSection =
    (BORROWER_ROLES as Role[]).includes(me.role) &&
    (me.status === 'Đã duyệt' || me.status === 'Bị từ chối');

  return (
    <>
      <PageHeader title="Cài đặt tài khoản" />
      <div className="two-col">
        {canShowAvatarSection && (
          <AvatarChangeCard key={`avatar-${me.id}`} />
        )}

        <PasswordForm
          key={`settings-pw-${me.id}`}
          onDone={() => toast('Đã đổi mật khẩu', 'ok')}
          changePassword={changePassword}
          showCancel
        />
      </div>
    </>
  );
}

function AvatarChangeCard() {
  const { me, requestAvatarChange, cancelAvatarChange } = useStore();
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cancelBusy, setCancelBusy] = useState(false);

  if (!me) return null;

  const onFile = async (f: File | null) => {
    setFile(f);
    if (!f) {
      setPreview(null);
      setErr(null);
      return;
    }
    const validationErr = validateImage(f);
    if (validationErr) {
      setPreview(null);
      setErr(validationErr);
      return;
    }
    setErr(null);
    setPreview(await readAsDataURL(f));
  };

  const clearSelection = () => {
    setFile(null);
    setPreview(null);
    setErr(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!preview) {
      setErr('Vui lòng chọn ảnh mới (JPG hoặc PNG, tối đa 5 MB).');
      return;
    }
    setBusy(true);
    const r = await requestAvatarChange(preview);
    setBusy(false);
    if (!r.ok) {
      setErr(r.error ?? 'Không thể gửi yêu cầu đổi ảnh đại diện.');
      return;
    }
    clearSelection();
    toast('Đã gửi yêu cầu đổi ảnh đại diện, chờ Thủ thư duyệt.', 'ok');
  };

  const handleCancelPending = async () => {
    setCancelBusy(true);
    const r = await cancelAvatarChange();
    setCancelBusy(false);
    if (!r.ok) {
      toast(r.error ?? 'Không thể hủy yêu cầu đổi ảnh đại diện.', 'error');
      return;
    }
    toast('Đã hủy yêu cầu đổi ảnh đại diện.', 'ok');
  };

  return (
    <form className="card stack" onSubmit={submit} noValidate>
      <div className="card-title" style={{ marginBottom: 0 }}>
        <span>Ảnh đại diện</span>
        {me.avatarStatus === 'PENDING' && <Badge>Chờ duyệt ảnh</Badge>}
        {me.avatarStatus === 'REJECTED' && <Badge>Đã từ chối ảnh</Badge>}
        {me.avatarStatus === 'APPROVED' && <Badge>Đã duyệt</Badge>}
      </div>

      <div className="grid-2">
        <div className="stack" style={{ gap: 6 }}>
          <span className="field-label">Ảnh đại diện hiện tại</span>
          <div className="avatar-pick">
            {me.avatar ? (
              <img src={me.avatar} alt={`Ảnh hiện tại của ${me.name}`} />
            ) : (
              <span className="thumb" style={{ width: 72, height: 72 }} aria-hidden />
            )}
            <div className="muted">
              {me.avatar ? 'Đang được hiển thị' : 'Chưa có ảnh'}
            </div>
          </div>
        </div>

        {(me.avatarStatus === 'PENDING' || me.avatarStatus === 'REJECTED') && me.pendingAvatar && (
          <div className="stack" style={{ gap: 6 }}>
            <span className="field-label">
              {me.avatarStatus === 'PENDING' ? 'Ảnh mới đang chờ duyệt' : 'Ảnh mới bị từ chối'}
            </span>
            <div className="avatar-pick">
              <img src={me.pendingAvatar} alt="Ảnh đại diện mới đề xuất" />
              <div className="muted">
                {me.avatarStatus === 'PENDING'
                  ? 'Chờ Thủ thư xem xét'
                  : 'Không được chấp nhận'}
              </div>
            </div>
          </div>
        )}
      </div>

      {me.avatarStatus === 'REJECTED' && (
        <div className="error-banner" role="alert">
          Yêu cầu đổi ảnh gần nhất bị từ chối
          {me.avatarRejectReason ? `: ${me.avatarRejectReason}` : ''}. Hệ thống vẫn giữ nguyên ảnh đại diện trước đó — bạn có thể chọn và gửi lại ảnh khác.
        </div>
      )}

      {me.avatarStatus === 'PENDING' && (
        <div className="stack" style={{ gap: 8 }}>
          <div className="hint-line">
            Ảnh đại diện hiện tại vẫn được sử dụng cho đến khi Thủ thư chấp nhận ảnh mới. Bạn có thể gửi ảnh khác nếu muốn thay thế yêu cầu đang chờ.
          </div>
          <div>
            <Button
              type="button"
              variant="outline"
              className="btn-sm"
              disabled={cancelBusy || busy}
              onClick={handleCancelPending}
            >
              {cancelBusy ? 'Đang hủy…' : 'Hủy yêu cầu đổi ảnh'}
            </Button>
          </div>
        </div>
      )}

      <Field
        label="Chọn ảnh đại diện mới"
        error={err}
        hint="Chấp nhận JPG hoặc PNG, tối đa 5 MB. Thủ thư sẽ duyệt trước khi áp dụng."
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
        />
      </Field>

      {preview && (
        <div className="avatar-pick">
          <img src={preview} alt="Xem trước ảnh mới" />
          <div className="stack" style={{ gap: 4 }}>
            <strong>{file?.name ?? 'Ảnh đã chọn'}</strong>
            <button type="button" className="link" style={{ textAlign: 'left' }} onClick={clearSelection}>
              Hủy chọn ảnh
            </button>
          </div>
        </div>
      )}

      <Button type="submit" disabled={busy || !preview || !!err}>
        {busy ? 'Đang gửi…' : 'Gửi Thủ thư duyệt'}
      </Button>
    </form>
  );
}

function PasswordForm({
  changePassword,
  onDone,
  showCancel = false,
}: {
  changePassword: (o: string, n: string) => Promise<{ ok: boolean; error?: string }>;
  onDone: () => void;
  showCancel?: boolean;
}) {
  const [oldPw, setOld] = useState('');
  const [newPw, setNew] = useState('');
  const [conf, setConf] = useState('');
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const canSubmit = oldPw !== '' && newPw !== '' && conf !== '' && !busy;

  const clearAll = () => {
    setOld('');
    setNew('');
    setConf('');
    setErrs({});
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!oldPw) er.oldPw = 'Nhập mật khẩu cũ';
    const p = validatePassword(newPw);
    if (p) er.newPw = p;
    else if (newPw === oldPw) er.newPw = 'Mật khẩu mới phải khác mật khẩu cũ (BR-72)';
    if (conf !== newPw) er.conf = 'Xác nhận mật khẩu không khớp';
    setErrs(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    const r = await changePassword(oldPw, newPw);
    setBusy(false);
    if (!r.ok) return setErrs({ oldPw: r.error ?? 'Lỗi' });
    clearAll();
    onDone();
  };

  return (
    <form className="card stack" onSubmit={submit} noValidate>
      <div className="card-title" style={{ marginBottom: 0 }}>Đổi mật khẩu</div>
      <Field label="Mật khẩu cũ" required error={errs.oldPw}>
        <PasswordInput value={oldPw} onChange={setOld} autoComplete="current-password" />
      </Field>
      <Field label="Mật khẩu mới" required error={errs.newPw} hint="Tối thiểu 8 ký tự, có cả chữ và số, khác mật khẩu cũ (BR-06, BR-72)">
        <PasswordInput value={newPw} onChange={setNew} placeholder="Tối thiểu 8 ký tự, có cả chữ và số" autoComplete="new-password" />
      </Field>
      <Field label="Xác nhận mật khẩu mới" required error={errs.conf}>
        <PasswordInput value={conf} onChange={setConf} placeholder="Nhập lại mật khẩu mới" autoComplete="new-password" />
      </Field>
      <div className={showCancel ? 'grid-2' : undefined}>
        {showCancel && (
          <Button type="button" variant="outline" onClick={clearAll}>
            Hủy
          </Button>
        )}
        <Button type="submit" disabled={!canSubmit}>
          {busy ? 'Đang lưu…' : 'Lưu mật khẩu'}
        </Button>
      </div>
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
