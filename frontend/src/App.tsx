import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useStore } from './store/store';
import { AppShell, RequireRole, ToastProvider } from './components/shell';
import { LoginPage, RegisterPage } from './pages/auth';
import { BorrowerDashboard, BorrowReturnPage, HistoryPage, LibraryPage } from './pages/borrower';
import { BooksPage, LibrarianDashboard } from './pages/librarian';
import { ApprovalsPage, MembersPage } from './pages/approvals';
import { AdminDashboard, LogsPage, PermissionsPage, PhtDashboard } from './pages/admin';
import { ProfilePage, SettingsPage } from './pages/profile';
import { SEED_USERS } from './data/seed';
import { APP_MODE } from './lib/api';
import { Button } from './components/ui';
import { BORROWER_ROLES, type Role } from './types';

function Home() {
  const { me, state } = useStore();
  if (state.authLoading) return <div className="empty"><div className="empty-title">Đang tải dữ liệu…</div></div>;
  if (!me) return <Navigate to="/dang-nhap" replace />;
  if ((BORROWER_ROLES as Role[]).includes(me.role)) return <BorrowerDashboard />;
  if (me.role === 'TT') return <LibrarianDashboard />;
  if (me.role === 'PHT') return <PhtDashboard />;
  return <AdminDashboard />;
}

const BORROW: Role[] = BORROWER_ROLES;

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/dang-nhap" element={<LoginPage />} />
        <Route path="/dang-ky" element={<RegisterPage />} />
        <Route element={<AppShellWithDemo />}>
          <Route path="/" element={<Home />} />
          <Route path="/thu-vien" element={<RequireRole roles={BORROW}><LibraryPage /></RequireRole>} />
          <Route path="/muon-tra" element={<RequireRole roles={BORROW}><BorrowReturnPage /></RequireRole>} />
          <Route path="/lich-su" element={<RequireRole roles={BORROW}><HistoryPage /></RequireRole>} />
          <Route path="/quan-ly-sach" element={<RequireRole roles={['TT']}><BooksPage editable canExcel /></RequireRole>} />
          <Route path="/phe-duyet" element={<RequireRole roles={['TT']}><ApprovalsPage /></RequireRole>} />
          <Route path="/thanh-vien" element={<RequireRole roles={['TT', 'PHT']}><MembersPageRoute /></RequireRole>} />
          <Route path="/sach-xem" element={<RequireRole roles={['PHT', 'AD']}><BooksViewRoute /></RequireRole>} />
          <Route path="/nhat-ky" element={<RequireRole roles={['AD']}><LogsPage /></RequireRole>} />
          <Route path="/phan-quyen" element={<RequireRole roles={['AD']}><PermissionsPage /></RequireRole>} />
          <Route path="/ho-so" element={<ProfilePage />} />
          <Route path="/cai-dat" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ToastProvider>
  );
}

function MembersPageRoute() {
  const { me } = useStore();
  return (
    <MembersPage
      canApprove={me?.role === 'PHT'}
      canBorrowForMember={me?.role === 'TT'}
      canReviewAvatar={me?.role === 'TT'}
    />
  );
}

function BooksViewRoute() {
  const { me } = useStore();
  return <BooksPage editable={false} canExcel={me?.role === 'PHT'} />;
}

// Khung ứng dụng kèm bảng demo (chỉ dữ liệu giả, nhãn rõ ràng).
function AppShellWithDemo() {
  return (
    <>
      <AppShell />
      {APP_MODE === 'demo' && <DemoPanel />}
    </>
  );
}

function DemoPanel() {
  const { state, me, setToday, resetDemo, login, logout } = useStore();
  const [open, setOpen] = useState(false);
  const demoUsers = state.users.length > 0 ? state.users : SEED_USERS;
  if (!open) return (
    <button className="demo-fab" onClick={() => setOpen(true)} aria-label="Mở bảng demo">Demo</button>
  );
  return (
    <div className="demo-panel" role="region" aria-label="Chế độ demo">
      <div className="demo-panel-head">
        <strong>Chế độ demo</strong>
        <button className="link" onClick={() => setOpen(false)}>Đóng</button>
      </div>
      <label className="field">
        <span className="field-label">Ngày hệ thống (giả lập)</span>
        <input type="date" value={state.today} onChange={(e) => e.target.value && setToday(e.target.value)} />
      </label>
      <label className="field">
        <span className="field-label">Đổi tài khoản demo</span>
        <select
          value={me?.id ?? ''}
          onChange={async (e) => {
            const u = demoUsers.find((x) => x.id === e.target.value);
            if (!u) return;
            await logout();
            await login(u.username, u.password);
          }}
        >
          <option value="">— Chọn tài khoản —</option>
          {demoUsers.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
      </label>
      <div className="demo-row">
        <Button variant="outline" className="btn-sm" onClick={() => { resetDemo(); }}>Đặt lại dữ liệu demo</Button>
        <Button variant="outline" className="btn-sm" onClick={() => { logout(); }}>Đăng xuất</Button>
      </div>
      <div className="hint-line">Dữ liệu chỉ lưu trên trình duyệt này.</div>
    </div>
  );
}
