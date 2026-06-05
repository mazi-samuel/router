import React from 'react';
import { useLocation } from 'react-router-dom';

export default function Footer() {
  const location = useLocation();
  
  // Don't show footer on certain pages
  const hideFooter = location.pathname.startsWith('/dashboard') || 
                     location.pathname.startsWith('/admin');

  if (hideFooter) return null;

  return (
    <footer className="bg-on-surface text-on-primary py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-sora font-bold mb-4">AnyWork</h3>
            <p className="text-sm text-inverse-on-surface">Anything you need. Anyone near you. Right now.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Requesters</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-inverse-primary">Post a Task</a></li>
              <li><a href="#" className="hover:text-inverse-primary">Browse Workers</a></li>
              <li><a href="#" className="hover:text-inverse-primary">Wallet</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Workers</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-inverse-primary">Find Tasks</a></li>
              <li><a href="#" className="hover:text-inverse-primary">Earnings</a></li>
              <li><a href="#" className="hover:text-inverse-primary">Profile</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-inverse-primary">About</a></li>
              <li><a href="#" className="hover:text-inverse-primary">Contact</a></li>
              <li><a href="#" className="hover:text-inverse-primary">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-on-surface-variant pt-8 text-sm text-center text-inverse-on-surface">
          <p>&copy; 2026 AnyWork. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
