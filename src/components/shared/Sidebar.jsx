import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { uiActions } from '../../store';
import {
  LayoutDashboard, Map, Bus, DollarSign, Settings, LogOut,
  Bell, HelpCircle, Search, Menu, X, ChevronRight
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/live-map', label: 'Live Map', icon: Map },
  { path: '/fleet-status', label: 'Fleet Status', icon: Bus },
  { path: '/analytics', label: 'Revenue', icon: DollarSign },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useSelector(s => s.auth);
  const { sidebarOpen } = useSelector(s => s.ui);

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => dispatch(uiActions.toggleSidebar())}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
            <Bus size={18} className="text-navy-800" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">Lagos Transit</h1>
            <p className="text-[11px] text-white/50 leading-none mt-0.5">Admin Console</p>
          </div>
          <button
            className="ml-auto lg:hidden text-white/60 hover:text-white"
            onClick={() => dispatch(uiActions.toggleSidebar())}
          >
            <X size={20} />
          </button>
        </div>

        {/* User Card */}
        {user && (
          <div className="mx-4 mb-4 p-3 rounded-xl bg-white/5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold to-gold-600 flex items-center justify-center text-navy-800 font-bold text-sm">
              {user.name?.split(' ').map(n => n[0]).join('') || 'KA'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user.name || 'Transit Admin'}</p>
              <p className="text-[11px] text-white/50">Lagos State Transport</p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 py-2 overflow-y-auto hide-scrollbar">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`sidebar-nav-item ${isActive ? 'sidebar-nav-item-active' : ''}`}
                onClick={() => {
                  if (window.innerWidth < 1024) dispatch(uiActions.toggleSidebar());
                }}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto opacity-60" />}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 space-y-2">
          <button className="sidebar-nav-item w-full text-red-300 hover:text-red-200 hover:bg-red-500/10">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
