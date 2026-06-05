import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import './index.css';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import MobileLayout from './layouts/MobileLayout';

// Public Pages
import LandingPage from './pages/LandingPage';
import NotFound from './pages/NotFound';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Dashboard Pages
import DashboardHome from './pages/dashboard/DashboardHome';
import WalletDashboard from './pages/dashboard/WalletDashboard';
import FareFeedback from './pages/dashboard/FareFeedback';
import RewardsHub from './pages/dashboard/RewardsHub';
import Leaderboard from './pages/dashboard/Leaderboard';
import SettingsPage from './pages/dashboard/Settings';
import LiveMap from './pages/dashboard/LiveMap';
import RouteComparison from './pages/dashboard/RouteComparison';
import FleetStatus from './pages/dashboard/FleetStatus';

// Admin Pages
import TransitOverview from './pages/admin/TransitOverview';

// Mobile Pages
import ExploreHome from './pages/mobile/ExploreHome';
import RouteSearch from './pages/mobile/RouteSearch';
import RouteDetails from './pages/mobile/RouteDetails';
import LiveNavigation from './pages/mobile/LiveNavigation';
import WalletDaily from './pages/mobile/WalletDaily';
import TripHistory from './pages/mobile/TripHistory';
import RewardsMarketplace from './pages/mobile/RewardsMarketplace';
import FareReport from './pages/mobile/FareReport';
import LeaderboardMobile from './pages/mobile/LeaderboardMobile';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Dashboard Routes — with Sidebar Layout */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardHome />} />
            <Route path="/wallet" element={<WalletDashboard />} />
            <Route path="/fare-feedback" element={<FareFeedback />} />
            <Route path="/rewards" element={<RewardsHub />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/analytics" element={<WalletDashboard />} />
            <Route path="/fleet-status" element={<FleetStatus />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/live-map" element={<LiveMap />} />
            <Route path="/routes/compare" element={<RouteComparison />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<TransitOverview />} />
            <Route path="/admin/routes" element={<TransitOverview />} />
            <Route path="/admin/bus-stops" element={<TransitOverview />} />
            <Route path="/admin/fares" element={<TransitOverview />} />
            <Route path="/admin/settings" element={<SettingsPage />} />
          </Route>

          {/* Mobile Routes */}
          <Route element={<MobileLayout />}>
            <Route path="/explore" element={<ExploreHome />} />
            <Route path="/routes" element={<RouteSearch />} />
            <Route path="/routes/:id" element={<RouteDetails />} />
            <Route path="/navigation" element={<LiveNavigation />} />
            <Route path="/wallet/daily" element={<WalletDaily />} />
            <Route path="/trips" element={<TripHistory />} />
            <Route path="/rewards/marketplace" element={<RewardsMarketplace />} />
            <Route path="/fare-feedback/report" element={<FareReport />} />
            <Route path="/leaderboard/mobile" element={<LeaderboardMobile />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
