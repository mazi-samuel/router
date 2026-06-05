import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Bell } from 'lucide-react';
import MobileBottomNav from '../components/shared/MobileBottomNav';

export default function MobileLayout({ title, showBack = false, showNav = true }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector(s => s.auth);

  return (
    <div className="min-h-screen bg-surface max-w-md mx-auto relative">
      {/* Mobile Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-20">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button onClick={() => navigate(-1)} className="p-1 -ml-1 hover:bg-surface-dim rounded-lg">
              <ArrowLeft size={22} className="text-text-primary" />
            </button>
          ) : (
            user && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-navy to-navy-600 flex items-center justify-center text-white font-semibold text-[11px]">
                {user.name?.split(' ').map(n => n[0]).join('') || 'K'}
              </div>
            )
          )}
          <h1 className="text-lg font-bold text-text-primary">{title || 'Lagos Transit'}</h1>
        </div>
        <button className="relative p-2 hover:bg-surface-dim rounded-lg" aria-label="Notifications">
          <Bell size={20} className="text-text-secondary" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />
        </button>
      </header>

      {/* Content */}
      <main className={`px-4 pb-4 animate-fade-in ${showNav ? 'has-mobile-nav' : ''}`}>
        <Outlet />
      </main>

      {/* Bottom Nav */}
      {showNav && <MobileBottomNav />}
    </div>
  );
}
