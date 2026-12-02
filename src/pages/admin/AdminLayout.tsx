import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import {
  CalendarDays,
  ExternalLink,
  ClipboardList,
  FileText,
  Flag,
  Images,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Menu,
  Settings,
  ShieldAlert,
  Sparkles,
  Users,
  Video,
  X,
} from 'lucide-react';
import { SetupNotice } from '../../components/admin/SetupNotice';
import { Brand } from '../../components/public/Navbar';
import { Button } from '../../components/ui/Button';
import { PageSpinner } from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured } from '../../lib/supabase';

type NavItem = { to: string; label: string; icon: typeof FileText; end?: boolean };
const NAV: Array<{ heading?: string; items: NavItem[] }> = [
  { items: [{ to: '/admin', label: 'Tổng quan', icon: LayoutDashboard, end: true }] },
  {
    heading: 'Sản phẩm',
    items: [
      { to: '/admin/product', label: 'Thông tin sản phẩm', icon: FileText },
      { to: '/admin/features', label: 'Tính năng sản phẩm', icon: Sparkles },
      { to: '/admin/gallery', label: 'Poster & thư viện ảnh', icon: Images },
      { to: '/admin/process', label: 'Hành trình phát triển', icon: ListOrdered },
      { to: '/admin/videos', label: 'Quản lý video', icon: Video },
    ],
  },
  {
    heading: 'Nhóm',
    items: [
      { to: '/admin/group', label: 'Thông tin nhóm', icon: Flag },
      { to: '/admin/team', label: 'Thành viên nhóm', icon: Users },
      { to: '/admin/activities', label: 'Hoạt động nhóm', icon: CalendarDays },
      { to: '/admin/documents', label: 'Văn bản nhóm', icon: ClipboardList },
    ],
  },
  { items: [{ to: '/admin/settings', label: 'Cài đặt website', icon: Settings }] },
];

export default function AdminLayout() {
  const { session, isAdmin, loading, email, signOut } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [location.pathname]);
  useEffect(() => {
    document.title = 'Quản trị – LUMIN';
  }, []);

  if (!isSupabaseConfigured) return <SetupNotice />;
  if (loading) return <PageSpinner label="Đang kiểm tra quyền truy cập…" />;
  if (!session) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream px-5">
        <div className="max-w-md rounded-2xl border border-beige bg-white p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-amber" aria-hidden />
          <h1 className="mt-4 text-lg font-semibold text-charcoal">Không có quyền quản trị</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Tài khoản <strong className="text-ink">{email}</strong> đã đăng nhập nhưng chưa có trong danh sách quản trị viên.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link to="/" className="inline-flex h-10 items-center rounded-full border border-stone-300 px-4 text-sm">
              Về trang chủ
            </Link>
            <Button onClick={signOut} icon={<LogOut className="h-4 w-4" />}>
              Đăng xuất
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Link to="/admin" className="flex items-center gap-2">
          <Brand name="LUMIN" light />
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-stone-300 uppercase">
            Admin
          </span>
        </Link>
        <button
          type="button"
          className="rounded-lg p-1.5 text-stone-400 hover:text-white lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Đóng menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3" aria-label="Menu quản trị">
        {NAV.map((section, i) => (
          <div key={i} className={i ? 'pt-3' : ''}>
            {section.heading && (
              <p className="px-3 pb-1 text-[10px] font-semibold tracking-[0.18em] text-stone-500 uppercase">
                {section.heading}
              </p>
            )}
            {section.items.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive ? 'bg-white/10 font-medium text-white' : 'text-stone-400 hover:bg-white/5 hover:text-stone-100'
                  }`
                }
              >
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
                {label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="border-t border-white/10 p-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-stone-400 hover:bg-white/5 hover:text-stone-100"
        >
          <ExternalLink className="h-[18px] w-[18px]" aria-hidden /> Xem website
        </a>
        <button
          type="button"
          onClick={signOut}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-stone-400 hover:bg-white/5 hover:text-stone-100"
        >
          <LogOut className="h-[18px] w-[18px]" aria-hidden /> Đăng xuất
        </button>
        <p className="mt-2 truncate px-3 text-xs text-stone-500" title={email ?? ''}>
          {email}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-charcoal lg:block">{sidebar}</aside>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-charcoal/50" onClick={() => setMenuOpen(false)} aria-hidden />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-charcoal shadow-xl">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-stone-200 bg-white/90 px-4 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="rounded-lg p-1.5 text-charcoal"
            aria-label="Mở menu quản trị"
          >
            <Menu className="h-6 w-6" />
          </button>
          <span className="font-medium text-charcoal">Quản trị LUMIN</span>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
