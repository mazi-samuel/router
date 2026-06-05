import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, LogOut } from 'lucide-react';
import { authActions, uiActions } from '../../store';

export default function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { isAuthenticated, user, userRole } = useSelector(state => state.auth);
  const { mobileMenuOpen } = useSelector(state => state.ui);

  const handleLogout = () => {
    dispatch(authActions.logout());
  };

  const toggleMobileMenu = () => {
    dispatch(uiActions.toggleMobileMenu());
  };

  const isLandingPage = location.pathname === '/';

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-surface-container">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-sora font-bold text-lg">A</span>
              </div>
              <span className="font-sora font-bold text-lg text-on-surface hidden sm:inline">AnyWork</span>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-8">
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="text-on-surface hover:text-primary transition">Login</Link>
                  <Link to="/register" className="bg-primary text-on-primary px-6 py-2 rounded-lg font-medium hover:bg-primary-container transition">
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <div className="text-sm text-on-surface-variant">
                    Welcome, <span className="font-medium">{user?.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-on-surface hover:text-primary transition"
                  >
                    <LogOut size={20} />
                    Logout
                  </button>
                </>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-surface-container">
            <div className="px-4 py-4 space-y-4">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    className="block text-on-surface hover:text-primary transition py-2"
                    onClick={() => dispatch(uiActions.closeMobileMenu())}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="block bg-primary text-on-primary px-4 py-2 rounded-lg font-medium text-center"
                    onClick={() => dispatch(uiActions.closeMobileMenu())}
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <div className="text-sm text-on-surface-variant py-2">
                    Welcome, <span className="font-medium">{user?.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left text-on-surface hover:text-primary transition py-2"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
