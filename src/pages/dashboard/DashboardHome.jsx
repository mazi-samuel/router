import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  MapPin, Search, ArrowRight, ArrowLeftRight, Home, Briefcase,
  ShoppingBag, Clock, AlertTriangle, Info, TrendingUp, TrendingDown,
  Navigation as NavigationIcon, Bell, ChevronRight, Bus, Compass, BarChart3, Zap
} from 'lucide-react';

const modeIcons = { BRT: '🚌', Danfo: '🚐', Rail: '🚃', Ferry: '⛴️', Keke: '🛺' };
const placeIcons = { home: Home, briefcase: Briefcase, 'shopping-bag': ShoppingBag };

export default function DashboardHome() {
  const { user } = useSelector(s => s.auth);
  const { savedPlaces, recentSearches, popularRoutes, alerts, currentLocation } = useSelector(s => s.transit);
  const [fromInput, setFromInput] = useState('Ikeja');
  const [toInput, setToInput] = useState('Victoria Island');
  const [selectedMode, setSelectedMode] = useState('All Modes');
  const modes = ['All Modes', 'BRT', 'Rail', 'Ferry', 'Keke'];

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl md:text-headline-lg font-extrabold text-text-primary">
          {greeting()}, {user?.name?.split(' ')[0] || 'Commuter'}
        </h1>
        <p className="text-text-secondary text-sm mt-1">Here is your personalized transit overview.</p>
      </div>

      {/* Peak Hour Advisory */}
      {alerts[0] && (
        <div className="card-gold rounded-2xl p-5 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 rounded-xl bg-navy-800/10 flex items-center justify-center shrink-0">
              <MapPin size={20} className="text-navy-800" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-navy-800/60">Current Location: {currentLocation}</span>
                <span className="badge badge-danger text-[10px]">⚠ High Demand</span>
              </div>
              <h3 className="text-lg font-bold text-navy-800">Peak Hour Advisory</h3>
              <p className="text-sm text-navy-800/70 mt-1">
                Planning to return to Oshodi? Surge prices expected at 4:30 PM.
              </p>
              <div className="flex items-center gap-3 mt-2 text-sm">
                <span className="line-through text-navy-800/40">₦500</span>
                <span className="text-lg font-bold text-danger">₦700</span>
                <span className="text-navy-800/60">| 💡 Negotiation tip: Aim for ₦600</span>
              </div>
            </div>
          </div>
          <button className="btn btn-navy btn-sm whitespace-nowrap">
            Pre-book BRT Seat 🎫
          </button>
        </div>
      )}

      {/* Search / Route Planner */}
      <div className="card rounded-2xl overflow-hidden">
        <div className="relative bg-gradient-to-r from-navy-800/5 to-transparent p-6">
          <h2 className="text-xl font-bold text-text-primary mb-4">Where are you going?</h2>
          <div className="flex flex-col md:flex-row items-stretch gap-3">
            <div className="flex-1 input-group">
              <MapPin size={16} className="input-icon text-navy-800" />
              <input
                className="input-field input-with-icon"
                value={fromInput}
                onChange={e => setFromInput(e.target.value)}
                placeholder="From..."
              />
            </div>
            <button className="self-center p-2 rounded-full hover:bg-surface-dim transition-colors">
              <ArrowLeftRight size={18} className="text-text-muted" />
            </button>
            <div className="flex-1 input-group">
              <MapPin size={16} className="input-icon text-danger" />
              <input
                className="input-field input-with-icon"
                value={toInput}
                onChange={e => setToInput(e.target.value)}
                placeholder="To..."
              />
            </div>
            <Link to="/live-map" className="btn btn-gold whitespace-nowrap">
              Find Routes
            </Link>
          </div>
          {/* Mode chips */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto hide-scrollbar">
            {modes.map(mode => (
              <button
                key={mode}
                className={`chip ${selectedMode === mode ? 'chip-active' : ''}`}
                onClick={() => setSelectedMode(mode)}
              >
                {mode !== 'All Modes' && <span className="text-sm">{modeIcons[mode]}</span>}
                {mode === 'All Modes' && <Bus size={14} />}
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column — Saved + Recent */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Saved Places */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-text-primary">Saved Places</h3>
                <button className="text-xs font-semibold text-gold-600 hover:text-gold-700">Edit</button>
              </div>
              <div className="space-y-2">
                {savedPlaces.map(place => {
                  const Icon = placeIcons[place.icon] || MapPin;
                  return (
                    <div key={place.id} className="card p-4 flex items-center gap-3 cursor-pointer hover:shadow-card-hover">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: place.color + '18' }}>
                        <Icon size={18} style={{ color: place.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-text-primary">{place.name}</p>
                        <p className="text-xs text-text-muted truncate">{place.address}</p>
                      </div>
                      <ChevronRight size={16} className="text-text-muted" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Searches */}
            <div>
              <h3 className="text-lg font-bold text-text-primary mb-3">Recent Searches</h3>
              <div className="space-y-2">
                {recentSearches.map(search => (
                  <div key={search.id} className="card p-4 cursor-pointer hover:shadow-card-hover">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-text-muted">{search.timeAgo}</span>
                      <Clock size={14} className="text-text-muted" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-info" />
                        <span className="text-sm font-medium text-text-primary">{search.from}</span>
                      </div>
                      <div className="ml-1 w-px h-3 bg-surface-muted" />
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-danger" />
                        <span className="text-sm font-medium text-text-primary">{search.to}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Popular Routes */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Compass size={18} className="text-navy-800" />
              <h3 className="text-lg font-bold text-text-primary">Popular Routes</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {popularRoutes.map(route => (
                <div key={route.id} className="card p-5 hover:shadow-card-hover cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`badge text-[10px] ${route.traffic === 'Normal' ? 'badge-success' : 'badge-danger'}`}>
                      {route.traffic === 'Normal' ? '● Normal Traffic' : `● Surge (+₦${route.surgeAmount})`}
                    </span>
                    <button className="text-text-muted hover:text-text-secondary">⋮</button>
                  </div>
                  <h4 className="font-bold text-text-primary mb-1">{route.name}</h4>
                  <p className="text-sm text-text-secondary mb-3">{route.from} → {route.to}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-text-muted text-xs">Current Est.</span>
                      <p className="font-bold text-text-primary">{route.est}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-text-muted text-xs">Est. Fare</span>
                      <p className={`font-bold ${route.surgeAmount > 0 ? 'text-danger' : 'text-text-primary'}`}>₦{route.fare}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fare Trends Chart */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-text-primary">Fare Trends: VI to Oshodi</h3>
              <select className="text-xs text-text-muted bg-surface-dim rounded-lg px-3 py-1.5 border-none">
                <option>Last 4 Hours</option>
                <option>Last 24 Hours</option>
                <option>Last Week</option>
              </select>
            </div>
            {/* Simple bar chart */}
            <div className="flex items-end gap-3 h-40">
              {[
                { time: '12 PM', value: 500, color: 'bg-surface-muted' },
                { time: '1 PM', value: 500, color: 'bg-surface-muted' },
                { time: '2 PM', value: 600, color: 'bg-surface-muted' },
                { time: '3 PM', value: 700, color: 'bg-gold' },
                { time: '4 PM', value: 800, color: 'bg-danger-light' },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="relative w-full flex justify-center">
                    {bar.value === 800 && (
                      <span className="absolute -top-5 text-[10px] text-danger font-medium">Peak Anticipated</span>
                    )}
                    <div
                      className={`w-full max-w-[48px] rounded-t-lg ${bar.color} transition-all duration-500`}
                      style={{ height: `${(bar.value / 800) * 120}px` }}
                    />
                  </div>
                  <span className="text-[10px] text-text-muted">{bar.time}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs text-text-muted">
              <span className="w-3 h-1.5 rounded bg-surface-muted" /> Standard
              <span className="w-3 h-1.5 rounded bg-gold ml-2" /> Elevated
              <span className="w-3 h-1.5 rounded bg-danger-light ml-2" /> Peak
            </div>
          </div>
        </div>

        {/* Right column — Map + Alerts */}
        <div className="space-y-6">
          {/* Live Map Widget */}
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between p-4 pb-2">
              <div className="flex items-center gap-2">
                <NavigationIcon size={16} className="text-navy-800" />
                <h3 className="font-bold text-sm text-text-primary">Live Map</h3>
              </div>
              <Link to="/live-map" className="text-xs font-semibold text-gold-600 hover:text-gold-700">Expand</Link>
            </div>
            <div className="h-48 bg-navy-800/5 relative overflow-hidden mx-4 mb-4 rounded-xl">
              {/* Placeholder map */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-navy-800/20 mx-auto mb-2" />
                  <span className="text-xs text-text-muted">Interactive Map</span>
                </div>
              </div>
              <div className="absolute bottom-2 right-2 badge badge-gold text-[10px]">● Med Traffic</div>
              <div className="absolute top-1/3 left-1/3 w-3 h-3 rounded-full bg-danger animate-pulse" />
              <div className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-success" />
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Bell size={16} className="text-navy-800" />
                <h3 className="font-bold text-sm text-text-primary">Recent Alerts</h3>
              </div>
              <span className="badge badge-danger text-[10px]">2 New</span>
            </div>
            <div className="space-y-3">
              {alerts.slice(0, 3).map((alert, i) => (
                <div key={alert.id} className={`flex items-start gap-3 pb-3 ${i < 2 ? 'border-b border-surface-dim' : ''}`}>
                  <div className={`w-1 self-stretch rounded-full ${alert.severity === 'warning' ? 'bg-danger' : 'bg-info'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      {alert.severity === 'warning' ? <AlertTriangle size={13} className="text-danger shrink-0" /> : <Info size={13} className="text-info shrink-0" />}
                      <h4 className="text-sm font-bold text-text-primary">{alert.title}</h4>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">{alert.message}</p>
                    {alert.timeAgo && <span className="text-[10px] text-text-muted mt-1 block">{alert.timeAgo}</span>}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full text-center text-xs font-semibold text-text-secondary hover:text-text-primary mt-2 py-2">
              View All History
            </button>
          </div>
        </div>
      </div>

      {/* Maintenance Alert Banner */}
      <div className="alert-banner alert-banner-navy rounded-2xl">
        <Info size={20} className="text-gold shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-sm">BRT Lane Maintenance</h4>
          <p className="text-white/60 text-sm mt-1">
            Expect delays on the Ikorodu Road corridor due to scheduled maintenance. Plan for an extra 15 minutes.
          </p>
        </div>
      </div>
    </div>
  );
}
