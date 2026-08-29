import {
  Bell,
  FolderGit2,
  Home,
  LogIn,
  LogOut,
  Menu,
  Network,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/profile', label: 'My profile', icon: User },
  { to: '/my-connections', label: 'My network', icon: Network },
  { to: '/connection-requests', label: 'Requests', icon: UserPlus },
  { to: '/notifications', label: 'Alerts', icon: Bell },
];
const authRoutes = ['/login', '/register'];

const Brand = () => (
  <Link
    className="inline-flex items-center gap-3 text-lg font-black tracking-tight text-white"
    to="/"
  >
    <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-violet-500/15 text-violet-200">
      <FolderGit2 size={20} />
    </span>
    <span>
      dev<span className="text-violet-300">connect</span>
    </span>
  </Link>
);

export const AppLayout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const token = localStorage.getItem('token');
  const isAuthPage = authRoutes.includes(pathname);
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
  const navClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors border ${isActive ? 'border-violet-400/30 bg-violet-500/10 text-violet-200' : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-white'}`;

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-[#080d1b] text-slate-100">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-violet-600/20 blur-[130px]" />
          <div className="absolute -bottom-32 right-0 h-[30rem] w-[30rem] rounded-full bg-cyan-500/12 blur-[120px]" />
        </div>
        <header className="relative mx-auto flex w-[min(1180px,calc(100%_-_2rem))] items-center justify-between py-7">
          <Brand />
          <Link to="/login" className="text-sm font-semibold text-slate-400 hover:text-white">
            {pathname === '/login' ? 'New here? Create account' : 'Already a member? Sign in'}
          </Link>
        </header>
        <main className="relative mx-auto w-[min(1120px,calc(100%_-_2rem))] py-10 md:py-20">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080d1b] text-slate-100">
      <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between gap-4 border-b border-white/8 bg-[#080d1b]/80 px-4 backdrop-blur-xl md:px-9">
        <Brand />

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={navClass}>
              <Icon size={17} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {token ? (
            <button
              onClick={logout}
              className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-300 md:flex"
            >
              <LogOut size={17} /> Sign out
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 text-sm font-semibold text-slate-300"
            >
              <LogIn size={17} /> Sign in
            </Link>
          )}
          <button
            className="rounded-xl p-2.5 text-slate-400 hover:bg-white/5 hover:text-white md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <nav className="fixed inset-x-4 top-20 z-40 grid gap-1 rounded-2xl border border-white/10 bg-slate-950 p-3 shadow-2xl md:hidden">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={() => setIsMenuOpen(false)} className={navClass}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-300"
          >
            <LogOut size={18} /> Sign out
          </button>
        </nav>
      )}

      <main className="mx-auto w-[min(1440px,calc(100%_-_2rem))] pb-16 md:px-9">{children}</main>
    </div>
  );
};
