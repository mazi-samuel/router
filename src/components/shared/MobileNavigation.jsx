import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Home, Plus, Wallet, Shield, Settings } from 'lucide-react';

export default function MobileNavigation() {
  const location = useLocation();
  const { isAuthenticated, userRole } = useSelector(state => state.auth);

  // Show navigation only on authenticated pages
  const showNav = isAuthenticated && (
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/wallet') ||
    location.pathname.startsWith('/disputes')
  );

  if (!showNav) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-surface-container">
      <div className="flex items-center justify-around h-16">
        <Link
          to={userRole === 'worker' ? '/dashboard/worker' : '/dashboard/requester'}
          className={`flex flex-col items-center justify-center p-3 w-full h-full transition ${
            isActive(userRole === 'worker' ? '/dashboard/worker' : '/dashboard/requester')
              ? 'text-primary'
              : 'text-on-surface-variant'
          }`}
        >
          <Home size={24} />
          <span className="text-xs mt-1">Home</span>
        </Link>

        {userRole === 'requester' && (
          <Link
            to="/post-task"
            className={`flex flex-col items-center justify-center p-3 w-full h-full transition ${
              isActive('/post-task') ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <Plus size={24} />
            <span className="text-xs mt-1">Post</span>
          </Link>
        )}

        <Link
          to="/wallet"
          className={`flex flex-col items-center justify-center p-3 w-full h-full transition ${
            isActive('/wallet') ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Wallet size={24} />
          <span className="text-xs mt-1">Wallet</span>
        </Link>

        <Link
          to="/disputes"
          className={`flex flex-col items-center justify-center p-3 w-full h-full transition ${
            isActive('/disputes') ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Shield size={24} />
          <span className="text-xs mt-1">Disputes</span>
        </Link>

        <button className="flex flex-col items-center justify-center p-3 w-full h-full transition text-on-surface-variant hover:text-primary">
          <Settings size={24} />
          <span className="text-xs mt-1">More</span>
        </button>
      </div>
    </nav>
  );
}
