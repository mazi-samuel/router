import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Search, MapPin, Navigation as NavigationIcon, Bus, Clock, Bell, Info } from 'lucide-react';

export default function ExploreHome() {
  const { savedPlaces, recentSearches } = useSelector(s => s.transit);
  const { user } = useSelector(s => s.auth);
  const [searchInput, setSearchInput] = useState('');

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Header & Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-text-muted">Good morning,</p>
          <h1 className="text-xl font-extrabold text-text-primary">{user?.name || 'Commuter'} 👋</h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-surface-white shadow-card flex items-center justify-center relative">
          <Bell size={18} className="text-navy-800" />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-danger border-2 border-white" />
        </button>
      </div>

      {/* Global Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search size={18} className="text-text-muted" />
        </div>
        <input
          type="text"
          className="w-full bg-surface-white border-none rounded-2xl py-4 pl-11 pr-4 text-sm font-medium shadow-card focus:ring-2 focus:ring-gold"
          placeholder="Where do you want to go?"
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
        />
      </div>

      {/* Map Widget Preview */}
      <div className="bg-navy-800 rounded-2xl p-1 relative overflow-hidden shadow-elevated">
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: '16px 16px' }} />
        <div className="h-32 rounded-xl bg-navy-700/50 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-navy-800 to-transparent" />
          <div className="text-center z-10">
            <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-2 text-gold animate-pulse">
              <MapPin size={24} />
            </div>
            <p className="text-white font-semibold text-sm">Tap to view Live Map</p>
          </div>
        </div>
        <Link to="/live-map" className="absolute inset-0 z-20" />
      </div>

      {/* Maintenance Alert */}
      <div className="bg-danger-light rounded-xl p-3 flex items-start gap-3">
        <Info size={18} className="text-danger shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-bold text-danger">Mainland Bridge Traffic</h4>
          <p className="text-xs text-danger/80 mt-1">Accident on Third Mainland Bridge. Danfo and BRT routes facing 30m+ delays.</p>
        </div>
      </div>

      {/* Saved Places */}
      <div>
        <h3 className="font-bold text-text-primary mb-3">Saved Places</h3>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {savedPlaces.map(place => (
            <div key={place.id} className="bg-surface-white rounded-xl p-4 shadow-card min-w-[120px] flex-shrink-0 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2" style={{ backgroundColor: place.color + '1A', color: place.color }}>
                <MapPin size={18} />
              </div>
              <p className="text-sm font-bold text-text-primary">{place.name}</p>
            </div>
          ))}
          <div className="bg-surface border-2 border-dashed border-surface-muted rounded-xl p-4 min-w-[120px] flex-shrink-0 flex flex-col items-center justify-center text-center cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-surface-muted flex items-center justify-center mb-2 text-text-secondary">
              <span className="text-xl">+</span>
            </div>
            <p className="text-sm font-bold text-text-secondary">Add New</p>
          </div>
        </div>
      </div>

      {/* Recent Routes */}
      <div>
        <h3 className="font-bold text-text-primary mb-3">Recent Routes</h3>
        <div className="space-y-3">
          {recentSearches.map(search => (
            <div key={search.id} className="bg-surface-white rounded-xl p-4 shadow-card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-text-muted">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">{search.from} <span className="text-text-muted">→</span> {search.to}</p>
                  <p className="text-xs text-text-muted">Last travelled: {search.timeAgo}</p>
                </div>
              </div>
              <button className="text-gold-600">
                <NavigationIcon size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
