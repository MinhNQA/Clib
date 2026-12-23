import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { ROLE_LABEL, type Role } from '../types';
import { fmtDate, fmtDateTime } from '../lib/date';
import { Button } from './ui';

// ---- Toast ----
type ToastKind = 'ok' | 'error' | 'info';
const ToastCtx = createContext<(msg: string, kind?: ToastKind) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [t, setT] = useState<{ msg: string; kind: ToastKind } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const show = useCallback((msg: string, kind: ToastKind = 'info') => {
    setT({ msg, kind });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setT(null), 3800);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      {t && <div className={`toast ${t.kind}`} role="status" aria-live="polite">{t.msg}</div>}
    </ToastCtx.Provider>
  );
}

// ---- Điều hướng theo vai trò (BRS 8.2) ----
interface NavDef { to: string; label: string; icon: string; roles: Role[] }
const ALL_BORROW: Role[] = ['HSSV', 'CB', 'NV', 'GV'];
export const NAV: NavDef[] = [
  { to: '/', label: 'Bảng điều khiển', icon: '▦', roles: ALL_BORROW },
  { to: '/thu-vien', label: 'Thư viện', icon: '▤', roles: ALL_BORROW },
  { to: '/muon-tra', label: 'Mượn trả sách', icon: '⇄', roles: ALL_BORROW },
  { to: '/lich-su', label: 'Lịch sử', icon: '↺', roles: ALL_BORROW },

  { to: '/', label: 'Bảng điều khiển', icon: '▦', roles: ['TT'] },
  { to: '/quan-ly-sach', label: 'Quản lý sách', icon: '▤', roles: ['TT'] },
  { to: '/phe-duyet', label: 'Phê duyệt mượn trả', icon: '✓', roles: ['TT'] },
  { to: '/thanh-vien', label: 'Thành viên', icon: '👥', roles: ['TT'] },

  { to: '/', label: 'Bảng điều khiển', icon: '▦', roles: ['PHT'] },
  { to: '/thanh-vien', label: 'Duyệt tài khoản', icon: '👥', roles: ['PHT'] },
  { to: '/sach-xem', label: 'Quản lý sách', icon: '▤', roles: ['PHT'] },

  { to: '/', label: 'Bảng điều khiển', icon: '▦', roles: ['AD'] },
  { to: '/sach-xem', label: 'Quản lý sách', icon: '▤', roles: ['AD'] },
  { to: '/nhat-ky', label: 'Nhật ký hành động', icon: '↺', roles: ['AD'] },
  { to: '/phan-quyen', label: 'Quản trị tài khoản', icon: '👥', roles: ['AD'] },
];

export function navFor(role: Role) {
  return NAV.filter((n) => n.roles.includes(role));
}

export function RequireRole({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { me, state } = useStore();
  if (state.authLoading) return <div className="empty"><div className="empty-title">Đang tải dữ liệu…</div></div>;
  if (!me) return <Navigate to="/dang-nhap" replace />;
  if (!roles.includes(me.role)) return <Navigate to="/" replace />; // BRS BR-37, UAT-020
  return <>{children}</>;
}

export function AppShell() {
  const { me, state, logout, markRead, markAllRead } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const [bellOpen, setBellOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement>(null);
  const toast = useToast();

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  if (state.authLoading) return <div className="empty"><div className="empty-title">Đang tải dữ liệu…</div></div>;
  if (!me) return <Navigate to="/dang-nhap" replace />;
  if (me.mustChangePassword && loc.pathname !== '/ho-so') {
    return <Navigate to="/ho-so" replace />;
  }

  const mine = state.notifications.filter((n) => n.userId === me.id);
  const unread = mine.filter((n) => !n.read).length;
  const pendingRoute = (n: (typeof mine)[number]) => {
    const map: Record<string, string> = {
      loans: me.role === 'TT' ? '/phe-duyet' : '/muon-tra',
      approvals: '/thanh-vien',
      account: '/ho-so',
      history: '/lich-su',
      books:
        me.role === 'TT'
          ? '/quan-ly-sach'
          : me.role === 'PHT' || me.role === 'AD'
            ? '/sach-xem'
            : '/thu-vien',
      none: '/',
    };
    return map[n.target] ?? '/';
  };

  const onLogout = () => {
    logout();
    toast('Đã đăng xuất.', 'ok');
    nav('/dang-nhap');
  };

  const items = navFor(me.role);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">C-Libary</div>
          <div className="logo-sub">THƯ VIỆN SỐ</div>
        </div>
        <nav className="nav" aria-label="Menu chính">
          {items.map((n) => (
            <NavLink
              key={n.to + n.label}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon" aria-hidden>{n.icon}</span>
              {n.label}
            </NavLink>
          ))}
          <NavLink to="/ho-so" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon" aria-hidden>◉</span>Hồ sơ cá nhân
          </NavLink>
          <NavLink to="/cai-dat" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon" aria-hidden>⚙</span>Cài đặt
          </NavLink>
        </nav>
        <div className="sidebar-foot">
          <button className="nav-item" onClick={onLogout}>⎋ Đăng xuất</button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="who">
            <strong>{me.name}</strong>
            <span>{ROLE_LABEL[me.role]}</span>
          </div>
          <div className="spacer" />
          <div className="anchor" ref={bellRef}>
            <button className="icon-btn" aria-label="Thông báo" onClick={() => setBellOpen((v) => !v)}>
              🔔
              {unread > 0 && <span className="bell-dot">{unread}</span>}
            </button>
            {bellOpen && (
              <div className="notif-panel" role="dialog" aria-label="Danh sách thông báo">
                <div className="notif-head">
                  <span>Thông báo</span>
                  <Button variant="ghost" className="btn-sm" onClick={() => markAllRead()}>Đánh dấu tất cả đã đọc</Button>
                </div>
                {mine.length === 0 && <div className="empty">Chưa có thông báo.</div>}
                {mine.map((n) => (
                  <button
                    key={n.id}
                    className={`notif-item ${n.read ? '' : 'unread'}`}
                    onClick={() => {
                      markRead(n.id);
                      setBellOpen(false);
                      nav(pendingRoute(n));
                    }}
                  >
                    <span>{!n.read && <span className="dot" />}{n.text}</span>
                    <span className="time">{fmtDateTime(n.createdAt)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link to="/ho-so" className="icon-btn" aria-label="Hồ sơ cá nhân">◉</Link>
          <button
            className="icon-btn mobile-logout-btn"
            aria-label="Đăng xuất"
            title="Đăng xuất"
            onClick={onLogout}
          >
            ⎋
          </button>
          <div className="clock">
            <strong>{state.today.split('-').reverse().join('/')}</strong>
            <span>Ngày hệ thống · {fmtDate(state.today)}</span>
          </div>
        </header>

        <main className="content" key={loc.pathname}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
