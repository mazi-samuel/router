import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass, Route, Award, Wallet } from 'lucide-react';

const mobileNavItems = [
  { path: '/explore', label: 'Explore', icon: Compass },
  { path: '/routes', label: 'Routes', icon: Route },
  { path: '/rewards', label: 'Rewards', icon: Award, isCenter: true },
  { path: '/wallet', label: 'Wallet', icon: Wallet },
];

export default function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav className="mobile-nav lg:hidden">
      {mobileNavItems.map((item) => {
        const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
        
        if (item.isCenter) {
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="mobile-nav-item-center flex flex-col items-center gap-1"
            >
              <item.icon size={20} />
              <span className="text-[11px] font-semibold">{item.label}</span>
            </NavLink>
          );
        }

        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`mobile-nav-item ${isActive ? 'mobile-nav-item-active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
