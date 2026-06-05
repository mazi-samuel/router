import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/shared/Sidebar';
import TopBar from '../components/shared/TopBar';

export default function DashboardLayout({ title }) {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <div className="main-content-with-sidebar">
        <TopBar title={title} />
        <main className="p-4 md:p-6 lg:p-8 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
