import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { uiActions } from '../store';
import {
  LayoutDashboard, Route, MapPin, DollarSign, Settings,
  LogOut, Bell, HelpCircle, Search, Menu, X, Bus,
  ChevronRight, AlertTriangle, Plus
} from 'lucide-react';

const adminNavItems = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { path: '/admin/routes', label: 'Routes', icon: Route },
  { path: '/admin/bus-stops', label: 'Bus Stops', icon: MapPin },
  { path: '/admin/fares', label: 'Fares', icon: DollarSign },
  { path: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { sidebarOpen } = useSelector(s => s.ui);
  const { user } = useSelector(s => s.auth);

  return (
    <div className="min-h-screen bg-surface">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => dispatch(uiActions.toggleSidebar())}
        />
      )}

      {/* Admin Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
            <Bus size={18} className="text-navy-800" />
          </div>
          <div>
            <h1 className="text-base font-bold text-gold leading-tight">Lagos Transit</h1>
          </div>
          <button
            className="ml-auto lg:hidden text-white/60 hover:text-white"
            onClick={() => dispatch(uiActions.toggleSidebar())}
          >
            <X size={20} />
          </button>
        </div>

        {/* Admin Profile */}
        <div className="mx-4 mb-4 p-3 rounded-xl bg-white/5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy-400 to-navy-600 flex items-center justify-center text-white font-bold text-sm ring-2 ring-gold/30">
            AP
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Admin Profile</p>
            <p className="text-[10px] text-gold font-medium tracking-wide uppercase">SUPER ADMINISTRATOR</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-2 overflow-y-auto hide-scrollbar">
          {adminNavItems.map((item) => {
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`sidebar-nav-item ${isActive ? 'sidebar-nav-item-active' : ''}`}
                onClick={() => { if (window.innerWidth < 1024) dispatch(uiActions.toggleSidebar()); }}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto opacity-60" />}
              </NavLink>
            );
          })}
        </nav>

        {/* System Alert */}
        <div className="p-4 space-y-2">
          <button className="sidebar-nav-item w-full bg-danger/20 text-red-300 hover:bg-danger/30">
            <AlertTriangle size={18} />
            <span>System Alert</span>
          </button>
          <button className="sidebar-nav-item w-full text-white/50 hover:text-white hover:bg-white/5">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content-with-sidebar">
        {/* Admin Top Bar */}
        <header className="topbar">
          <button
            className="lg:hidden p-2 text-text-secondary hover:text-text-primary"
            onClick={() => dispatch(uiActions.toggleSidebar())}
          >
            <Menu size={22} />
          </button>

          <h2 className="text-lg font-bold text-text-primary">Transit Overview</h2>
          
          <div className="flex items-center gap-3" style={{ marginLeft: 'auto' }}>
            <button className="btn btn-outline btn-sm gap-2">
              <Plus size={16} />
              Add New Route
            </button>
          </div>
        </header>

        <main className="p-4 md:p-6 lg:p-8 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
