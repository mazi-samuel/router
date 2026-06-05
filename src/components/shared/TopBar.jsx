import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uiActions } from '../../store';
import { Search, Bell, HelpCircle, Menu } from 'lucide-react';

export default function TopBar({ title }) {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);

  return (
    <header className="topbar">
      {/* Mobile hamburger */}
      <button
        className="lg:hidden btn-icon text-text-secondary hover:text-text-primary hover:bg-surface-dim rounded-lg p-2"
        onClick={() => dispatch(uiActions.toggleSidebar())}
        aria-label="Toggle menu"
      >
        <Menu size={22} />
      </button>

      {/* Title (desktop) */}
      {title && (
        <h2 className="hidden lg:block text-lg font-bold text-text-primary">{title}</h2>
      )}

      {/* Search */}
      <div className="topbar-search hidden md:flex">
        <Search size={16} className="text-text-muted shrink-0" />
        <input
          type="text"
          placeholder="Search routes, stations..."
          className="bg-transparent text-sm"
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2" style={{ marginLeft: 'auto' }}>
        <button className="relative btn-icon p-2 text-text-secondary hover:text-text-primary hover:bg-surface-dim rounded-lg" aria-label="Notifications">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />
        </button>

        <button className="btn-icon p-2 text-text-secondary hover:text-text-primary hover:bg-surface-dim rounded-lg hidden sm:flex" aria-label="Help">
          <HelpCircle size={20} />
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy to-navy-600 flex items-center justify-center text-white font-semibold text-xs ml-1 cursor-pointer">
          {user?.name?.split(' ').map(n => n[0]).join('') || 'KA'}
        </div>
      </div>
    </header>
  );
}
