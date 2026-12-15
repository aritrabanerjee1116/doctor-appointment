import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  Headphones,
  LogOut,
  Menu,
  ShieldCheck,
  Stethoscope,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ children }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-teal-600 text-white shadow-xs'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* User Summary */}
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <UserIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>
        <span className="mt-3 inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide bg-teal-50 text-teal-700">
          {isAdmin ? 'Admin Account' : 'Patient Account'}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        <NavLink
          to="/my-appointments"
          className={linkClass}
          onClick={() => setMobileOpen(false)}
        >
          <CalendarCheck className="w-4 h-4" />
          <span>My Appointments</span>
        </NavLink>

        {isAdmin && (
          <NavLink to="/admin" className={linkClass} onClick={() => setMobileOpen(false)}>
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Dashboard</span>
          </NavLink>
        )}

        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <Stethoscope className="w-4 h-4" />
          <span>Browse Doctors</span>
        </Link>

        <Link
          to="/contact"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <Headphones className="w-4 h-4" />
          <span>Support</span>
        </Link>
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden mb-4 flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-2.5">
        <span className="text-sm font-semibold text-slate-800">Dashboard Menu</span>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
          aria-label="Toggle dashboard sidebar"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0 bg-white rounded-2xl border border-slate-200 shadow-xs sticky top-22">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <aside className="md:hidden w-full bg-white rounded-2xl border border-slate-200 shadow-xs">
            {sidebarContent}
          </aside>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0 w-full">{children}</div>
      </div>
    </div>
  );
}
