import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, Clock, MapPin, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockRoutes = [
  { id: 'r1', type: 'Recommended', time: '45m', fare: 750, modeIcons: ['🚶‍♂️', '🚌', '🚶‍♂️'], modes: ['Walk', 'BRT', 'Walk'], isFastest: false },
  { id: 'r2', type: 'Fastest', time: '35m', fare: 1200, modeIcons: ['🚶‍♂️', '🚐', '🛺'], modes: ['Walk', 'Danfo', 'Keke'], isFastest: true },
  { id: 'r3', type: 'Cheapest', time: '65m', fare: 450, modeIcons: ['🚶‍♂️', '🚃', '🚶‍♂️'], modes: ['Walk', 'Rail', 'Walk'], isFastest: false }
];

export default function RouteSearch() {
  const [activeFilter, setActiveFilter] = useState('All Modes');

  return (
    <div className="min-h-screen bg-surface pb-20 animate-fade-in">
      {/* Header */}
      <div className="bg-navy-800 text-white pt-12 pb-6 px-4 rounded-b-3xl shadow-elevated">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/explore" className="text-white hover:text-white/80">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-lg font-bold">Route Options</h1>
        </div>

        {/* Input area */}
        <div className="relative pl-8 space-y-4">
          <div className="absolute left-[11px] top-4 bottom-4 w-0.5 border-l-2 border-dashed border-white/20" />
          <div className="relative">
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-[3px] border-white bg-navy-800" />
            <div className="bg-white/10 rounded-xl px-4 py-3 text-sm font-medium">Ikeja City Mall</div>
          </div>
          <div className="relative">
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-[3px] border-gold bg-navy-800" />
            <div className="bg-white/10 rounded-xl px-4 py-3 text-sm font-medium text-gold">Victoria Island</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mt-6 overflow-x-auto hide-scrollbar">
          {['All Modes', 'BRT', 'Danfo', 'Rail'].map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                activeFilter === f ? 'bg-gold text-navy-800' : 'bg-white/10 text-white border border-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Traffic Banner */}
      <div className="bg-surface-white px-4 py-3 flex items-center justify-between border-b border-surface-dim shadow-sm">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
          <span className="text-xs font-bold text-text-primary">Moderate Traffic Ahead</span>
        </div>
        <button className="text-xs font-bold text-gold-600">View Map</button>
      </div>

      {/* Route List */}
      <div className="p-4 space-y-4">
        {mockRoutes.map(route => (
          <div key={route.id} className="bg-surface-white rounded-2xl p-4 shadow-card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-text-primary">{route.type}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-text-muted">{route.modes.join(' • ')}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-extrabold text-lg text-text-primary">₦{route.fare}</p>
                {route.isFastest && <span className="badge badge-success text-[10px] mt-1">Fastest</span>}
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-1">
                {route.modeIcons.map((icon, i) => (
                  <span key={i} className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-sm">
                    {icon}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 font-bold text-text-secondary">
                <Clock size={16} />
                <span>{route.time}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-surface-dim">
              <Link to={`/routes/${route.id}`} className="btn btn-navy w-full py-2.5 text-sm justify-center">
                View Details & Price Breakdown
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
