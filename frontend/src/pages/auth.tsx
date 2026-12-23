import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { SEED_USERS } from '../data/seed';
import { APP_MODE } from '../lib/api';
import { Button, Field, PasswordInput } from '../components/ui';
import { useToast } from '../components/shell';
import {
  readAsDataURL,
  validateBirthYear,
  validateCCCD,
  validateImage,
  validateName,
  validatePassword,
  validatePhone,
  validateUsername,
} from '../lib/validation';
import { BORROWER_ROLES, ROLE_LABEL, type BorrowerRole } from '../types';

const DEPTS = ['Khoa CNTT', 'Khoa Kinh tế', 'Khoa Điện tử', 'Khoa QTKD', 'Phòng Đào tạo', 'Phòng Hành chính', 'Thư viện'];

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth">
      <div className="auth-brand">
        <div className="logo-big">C-Libary</div>
        <div className="logo-sub">THƯ VIỆN SỐ</div>
      </div>
      <div className="auth-form-wrap">
        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const { login, state } = useStore();
  const nav = useNavigate();
  const toast = useToast();
  const [identifier, setIdentifier] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [fieldErr, setFieldErr] = useState<{ identifier?: string; pw?: string }>({});

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const fe: typeof fieldErr = {};
    if (!identifier.trim()) fe.identifier = 'Vui lòng nhập tên đăng nhập';
    else {
      const idErr = validateUsername(identifier);
      if (idErr) fe.identifier = idErr;
    }
    if (!pw) fe.pw = 'Vui lòng nhập mật khẩu';
    setFieldErr(fe);
    if (fe.identifier || fe.pw) return;
    const r = await login(identifier.trim(), pw);
    if (!r.ok) {
      setErr(r.error ?? 'Đăng nhập thất bại');
      return;
    }
    setErr(null);
    toast('Đăng nhập thành công', 'ok');
    nav('/');
  };

  const quick = (id: string) => {
    const u = SEED_USERS.find((x) => x.id === id);
    if (!u) return;
    setIdentifier(u.username);
    setPw(u.password);
    setErr(null);
    setFieldErr({});
  };

  return (
    <AuthLayout>
      <h2>Đăng nhập</h2>
      <form className="stack" onSubmit={submit} noValidate>
        {state.sessionExpiredNotice && !err && (
          <div className="error-banner" role="alert">{state.sessionExpiredNotice}</div>
        )}
        {err && <div className="error-banner" role="alert">{err}</div>}
        <Field
          label="Tên đăng nhập"
          required
          error={fieldErr.identifier}
          hint="4–30 ký tự (chữ không dấu, số, ., _, -)"
        >
          <input
            maxLength={30}
            autoComplete="username"
            placeholder="VD: thuthu"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
        </Field>
        <Field label="Mật khẩu" required error={fieldErr.pw}>
          <PasswordInput value={pw} onChange={setPw} autoComplete="current-password" />
        </Field>
        <Button type="submit" full>ĐĂNG NHẬP</Button>
      </form>
      <div className="auth-links">
        <Link className="link" to="/dang-ky">Đăng ký tài khoản</Link>
        <span className="muted">Quên mật khẩu? Người mượn liên hệ Thủ thư; tài khoản nội bộ liên hệ Admin</span>
      </div>

      {APP_MODE === 'demo' && (
        <div className="demo-box" aria-label="Chế độ demo">
          <div className="demo-title">Chế độ demo — đăng nhập nhanh theo vai trò</div>
          <div className="demo-row">
            <Button variant="outline" className="btn-sm" onClick={() => quick('U1')}>Người mượn (HSSV)</Button>
            <Button variant="outline" className="btn-sm" onClick={() => quick('PH')}>Phó hiệu trưởng</Button>
            <Button variant="outline" className="btn-sm" onClick={() => quick('TT')}>Thủ thư</Button>
            <Button variant="outline" className="btn-sm" onClick={() => quick('AD')}>Admin</Button>
          </div>
          <div className="muted" style={{ marginTop: 8 }}>
            Mật khẩu demo: <strong>demo1234</strong>. Tài khoản đang lưu: {state.users.length}.
          </div>
        </div>
      )}
    </AuthLayout>
  );
}

type Form = {
  name: string;
  username: string;
  phone: string;
  password: string;
  confirm: string;
  role: BorrowerRole;
  className: string;
  birthYear: string;
  dept: string;
  cccd: string;
  consent: boolean;
};

export function RegisterPage() {
  const { registerAccount, login, state } = useStore();
  const nav = useNavigate();
  const toast = useToast();
  const [f, setF] = useState<Form>({
    name: '', username: '', phone: '', password: '', confirm: '', role: 'HSSV',
    className: '', birthYear: '', dept: '', cccd: '', consent: false,
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [errs, setErrs] = useState<Partial<Record<keyof Form | 'avatar', string>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [formErr, setFormErr] = useState<string | null>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((s) => ({ ...s, [k]: v }));
  const isStudent = f.role === 'HSSV';

  const validate = (): Partial<Record<keyof Form | 'avatar', string>> => {
    const e: typeof errs = {};
    const n = validateName(f.name); if (n) e.name = n;
    const un = validateUsername(f.username); if (un) e.username = un;
    const p = validatePhone(f.phone); if (p) e.phone = p;
    const pw = validatePassword(f.password); if (pw) e.password = pw;
    if (f.confirm !== f.password) e.confirm = 'Mật khẩu xác nhận không khớp';
    if (isStudent) {
      if (!f.className.trim()) e.className = 'Vui lòng nhập lớp';
      const by = validateBirthYear(f.birthYear); if (by) e.birthYear = by;
      const c = validateCCCD(f.cccd); if (c) e.cccd = c;
    } else {
      if (!f.dept) e.dept = 'Vui lòng chọn khoa/đơn vị';
      if (f.cccd.trim()) {
        const c = validateCCCD(f.cccd.trim()); if (c) e.cccd = c;
      }
    }
    const im = validateImage(file); if (im) e.avatar = im;
    if (!f.consent) e.consent = 'Bạn cần đồng ý xử lý dữ liệu cá nhân';
    return e;
  };

  const onFile = async (fl: File | null) => {
    setFile(fl);
    setAvatar(null);
    setPreview(null);
    const err = validateImage(fl);
    setErrs((s) => ({ ...s, avatar: err ?? undefined }));
    if (fl && !err) {
      const url = await readAsDataURL(fl);
      setAvatar(url);
      setPreview(url);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const e2 = validate();
    setErrs(e2);
    setFormErr(null);
    if (Object.keys(e2).length) return;
    setBusy(true);
    setTimeout(async () => {
      const r = await registerAccount({
        name: f.name.trim(),
        username: f.username.trim(),
        phone: f.phone,
        password: f.password,
        cccd: f.cccd,
        role: f.role,
        className: isStudent ? f.className.trim() : undefined,
        birthYear: isStudent ? Number(f.birthYear) : undefined,
        dept: isStudent ? undefined : f.dept,
        avatar,
      });
      setBusy(false);
      if (!r.ok) {
        if (r.error?.includes('Tên đăng nhập')) setErrs((s) => ({ ...s, username: r.error }));
        else if (r.error?.includes('CCCD')) setErrs((s) => ({ ...s, cccd: r.error }));
        else setFormErr(r.error ?? 'Có lỗi hệ thống, vui lòng thử lại. Dữ liệu đã nhập được giữ lại.'); // E4
        return;
      }
      setDone(f.username.trim());
      toast('Đã gửi hồ sơ, chờ duyệt', 'ok');
    }, 400);
  };

  if (done) {
    return (
      <AuthLayout>
        <h2>Đã gửi hồ sơ, chờ duyệt</h2>
        <div className="stack">
          <div className="ok-banner">
            Hồ sơ đã được gửi tới Phó hiệu trưởng. Trong lúc chờ duyệt, bạn vẫn xem được Thư viện, nhưng chưa mượn được sách.
          </div>
          {APP_MODE === 'live' ? (
            <Button full onClick={() => nav('/dang-nhap')}>Đăng nhập ngay</Button>
          ) : (
            <>
              <Button full onClick={() => {
                const u = state.users.find((x) => (x.username ?? '').toLowerCase() === done.toLowerCase());
                if (u) login(u.username, u.password);
                nav('/');
              }}>Vào hệ thống</Button>
              <Link className="link" to="/dang-nhap">Về trang đăng nhập</Link>
            </>
          )}
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h2>Đăng ký tài khoản</h2>
      <form className="stack" onSubmit={submit} noValidate>
        {formErr && <div className="error-banner" role="alert">{formErr}</div>}
        <Field label="Họ và tên" required error={errs.name}>
          <input placeholder="Nhập họ và tên" value={f.name} onChange={(e) => set('name', e.target.value)} />
        </Field>
        <div className="grid-2">
          <Field label="Tên đăng nhập" required error={errs.username}>
            <input
              maxLength={30}
              autoComplete="username"
              placeholder="4–30 ký tự không dấu, không đổi được"
              value={f.username}
              onChange={(e) => set('username', e.target.value)}
            />
          </Field>
          <Field label="Số điện thoại" required error={errs.phone}>
            <input
              inputMode="numeric"
              maxLength={10}
              placeholder="10 chữ số, bắt đầu bằng 0"
              value={f.phone}
              onChange={(e) => set('phone', e.target.value.replace(/\D/g, ''))}
            />
          </Field>
          <Field label="Mật khẩu" required error={errs.password}>
            <PasswordInput value={f.password} onChange={(v) => set('password', v)} placeholder="Tối thiểu 8 ký tự, chữ và số" autoComplete="new-password" />
          </Field>
          <Field label="Xác nhận mật khẩu" required error={errs.confirm}>
            <PasswordInput value={f.confirm} onChange={(v) => set('confirm', v)} placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
          </Field>
        </div>

        <Field label="Vai trò" required>
          <select value={f.role} onChange={(e) => set('role', e.target.value as BorrowerRole)}>
            {BORROWER_ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select>
        </Field>

        {isStudent ? (
          <div className="grid-2">
            <Field label="Lớp" required error={errs.className}>
              <input placeholder="VD: CNTT-K46" value={f.className} onChange={(e) => set('className', e.target.value)} />
            </Field>
            <Field label="Năm sinh" required error={errs.birthYear}>
              <input inputMode="numeric" maxLength={4} placeholder="VD: 2005" value={f.birthYear} onChange={(e) => set('birthYear', e.target.value.replace(/\D/g, ''))} />
            </Field>
          </div>
        ) : (
          <Field label="Khoa / Đơn vị" required error={errs.dept}>
            <select value={f.dept} onChange={(e) => set('dept', e.target.value)}>
              <option value="">Chọn khoa</option>
              {DEPTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
        )}

        <Field
          label="Số CCCD"
          required={isStudent}
          error={errs.cccd}
          hint={isStudent ? undefined : 'Không bắt buộc đối với CB/NV/GV; nếu nhập gồm đúng 12 chữ số'}
        >
          <input inputMode="numeric" maxLength={12} placeholder="Gồm đúng 12 chữ số" value={f.cccd} onChange={(e) => set('cccd', e.target.value.replace(/\D/g, ''))} />
        </Field>

        <Field label="Ảnh chân dung" required error={errs.avatar} hint="JPG hoặc PNG, tối đa 5 MB">
          <div className="avatar-pick">
            {preview && <img src={preview} alt="Xem trước ảnh" />}
            <input type="file" accept="image/jpeg,image/png" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
          </div>
        </Field>

        <label className="checkbox">
          <input type="checkbox" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} />
          <span>Tôi đồng ý cho C-Libary xử lý dữ liệu cá nhân theo <a href="#" onClick={(e) => e.preventDefault()}>chính sách bảo vệ dữ liệu</a>. <span className="req">*</span></span>
        </label>
        {errs.consent && <div className="field-msg" role="alert">{errs.consent}</div>}

        <div className="grid-2">
          <Button type="button" variant="outline" onClick={() => nav('/dang-nhap')}>Hủy</Button>
          <Button type="submit" disabled={busy}>{busy ? 'Đang gửi…' : 'XÁC NHẬN'}</Button>
        </div>
      </form>
    </AuthLayout>
  );
}
