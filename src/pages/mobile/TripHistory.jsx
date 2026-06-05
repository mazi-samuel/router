import React, { useState } from 'react';
import { ArrowLeft, Calendar, Filter, ChevronRight, Bus } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockHistory = [
  { id: 1, date: 'Today, 08:30 AM', route: 'Ikeja → CMS', mode: 'BRT', modeIcon: '🚌', fare: 500, status: 'good' },
  { id: 2, date: 'Today, 12:15 PM', route: 'CMS → VI', mode: 'Danfo', modeIcon: '🚐', fare: 800, status: 'surge' },
  { id: 3, date: 'Yesterday, 05:45 PM', route: 'VI → Ikeja', mode: 'Rail', modeIcon: '🚃', fare: 450, status: 'good' },
  { id: 4, date: 'Mon, 07:10 AM', route: 'Ikeja → Yaba', mode: 'Keke', modeIcon: '🛺', fare: 300, status: 'good' },
  { id: 5, date: 'Sun, 02:00 PM', route: 'Yaba → Lekki', mode: 'Ferry', modeIcon: '⛴️', fare: 1500, status: 'expensive' }
];

export default function TripHistory() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="min-h-screen bg-surface pb-24 animate-fade-in">
      {/* Header */}
      <div className="bg-surface-white px-4 pt-12 pb-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Link to="/explore" className="text-text-primary hover:text-navy-800">
              <ArrowLeft size={24} />
            </Link>
            <h1 className="text-xl font-bold text-text-primary">Trip History</h1>
          </div>
          <button className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-primary">
            <Calendar size={18} />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {['All', 'This Week', 'BRT Only', 'Surge Prices'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                filter === f ? 'bg-navy-800 text-white' : 'bg-surface text-text-secondary border border-surface-muted'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Month Summary */}
        <div className="bg-gold/10 border border-gold/30 rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-navy-800/60 uppercase tracking-wider mb-1">JUNE 2026</p>
            <p className="text-sm font-semibold text-navy-800">12 Trips Taken</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-navy-800/60 uppercase tracking-wider mb-1">TOTAL SPENT</p>
            <p className="text-xl font-extrabold text-navy-800">₦8,450</p>
          </div>
        </div>

        {/* Trip List */}
        <div className="space-y-3">
          {mockHistory.map(trip => (
            <div key={trip.id} className="bg-surface-white rounded-2xl p-4 shadow-card hover:shadow-hover transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs font-semibold text-text-muted mb-1">{trip.date}</p>
                  <h4 className="font-bold text-text-primary text-sm">{trip.route}</h4>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${trip.status === 'surge' ? 'text-danger' : 'text-text-primary'}`}>₦{trip.fare}</p>
                  {trip.status === 'surge' && <span className="text-[10px] text-danger mt-0.5 block">Surge Pricing</span>}
                  {trip.status === 'good' && <span className="text-[10px] text-success mt-0.5 block">Optimal Fare</span>}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-surface-dim pt-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-surface flex items-center justify-center text-xs">
                    {trip.modeIcon}
                  </span>
                  <span className="text-xs font-semibold text-text-secondary">{trip.mode}</span>
                </div>
                <ChevronRight size={16} className="text-text-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
