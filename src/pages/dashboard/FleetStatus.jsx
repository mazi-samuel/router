import React from 'react';
import { Bus, Clock, AlertTriangle, TrendingUp, TrendingDown, MapPin, Search } from 'lucide-react';

export default function FleetStatus() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary">Fleet Status & Fare Trends</h1>
        <p className="text-text-secondary text-sm mt-1">Real-time transit conditions and optimal departure planning.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Status Card */}
          <div className="card p-6 border-t-4 border-t-navy-800">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
              <div>
                <h3 className="font-bold text-lg text-text-primary">Ikorodu → CMS (BRT Corridor)</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="badge badge-success text-xs">● Active Service</span>
                  <span className="text-xs text-text-muted">Updated 2 mins ago</span>
                </div>
              </div>
              <div className="topbar-search max-w-full md:max-w-[200px]">
                <Search size={14} className="text-text-muted" />
                <input type="text" placeholder="Change Route..." className="text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-surface rounded-xl text-center">
                <span className="text-xs text-text-muted uppercase font-semibold block mb-1">Current Traffic</span>
                <span className="text-lg font-extrabold text-danger">Heavy</span>
              </div>
              <div className="p-4 bg-surface rounded-xl text-center">
                <span className="text-xs text-text-muted uppercase font-semibold block mb-1">Est. Time</span>
                <span className="text-lg font-extrabold text-text-primary">1h 15m</span>
              </div>
              <div className="p-4 bg-surface rounded-xl text-center">
                <span className="text-xs text-text-muted uppercase font-semibold block mb-1">Active Buses</span>
                <span className="text-lg font-extrabold text-navy-800">42</span>
              </div>
              <div className="p-4 bg-surface rounded-xl text-center">
                <span className="text-xs text-text-muted uppercase font-semibold block mb-1">Avg Fare</span>
                <span className="text-lg font-extrabold text-gold-600">₦600</span>
              </div>
            </div>

            {/* Optimal Departure */}
            <div className="bg-success-light rounded-xl p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-success flex items-center justify-center flex-shrink-0 text-white mt-1">
                <Clock size={16} />
              </div>
              <div>
                <h4 className="font-bold text-success-dark">Optimal Departure Time: 10:30 AM</h4>
                <p className="text-sm text-success-dark/80 mt-1">
                  Wait 45 minutes to avoid peak hour surge. Fares are expected to drop by ₦150 and travel time will reduce by 20 minutes.
                </p>
              </div>
            </div>
          </div>

          {/* Comparative Fares Table */}
          <div className="card p-6">
            <h3 className="font-bold text-text-primary mb-4">Comparative Fares (Live)</h3>
            <div className="overflow-x-auto">
              <table className="transit-table">
                <thead>
                  <tr>
                    <th>Mode</th>
                    <th>Current Fare</th>
                    <th>Trend</th>
                    <th>Availability</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="badge badge-brt">🚌 BRT</span>
                    </td>
                    <td className="font-bold">₦600</td>
                    <td><span className="text-text-muted">-</span></td>
                    <td><span className="text-success font-semibold">High</span></td>
                  </tr>
                  <tr>
                    <td>
                      <span className="badge badge-danfo">🚐 Danfo</span>
                    </td>
                    <td className="font-bold text-danger">₦800</td>
                    <td><TrendingUp size={16} className="text-danger inline" /> <span className="text-xs text-danger">+₦200 Surge</span></td>
                    <td><span className="text-warning font-semibold">Medium</span></td>
                  </tr>
                  <tr>
                    <td>
                      <span className="badge badge-ferry">⛴️ Ferry</span>
                    </td>
                    <td className="font-bold">₦1500</td>
                    <td><span className="text-text-muted">-</span></td>
                    <td><span className="text-text-muted font-semibold">Scheduled</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Key Landmarks */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={18} className="text-navy-800" />
              <h3 className="font-bold text-text-primary">Key Landmarks</h3>
            </div>
            <div className="space-y-4 relative">
              <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-surface-muted" />
              
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white bg-success z-10" />
                <h4 className="font-semibold text-sm text-text-primary">Ikorodu Terminal</h4>
                <p className="text-xs text-text-muted mt-0.5">Departures every 5 mins</p>
              </div>
              
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white bg-warning z-10" />
                <h4 className="font-semibold text-sm text-text-primary">Mile 12</h4>
                <p className="text-xs text-text-muted mt-0.5">Moderate congestion</p>
                <div className="mt-2 bg-surface p-2 rounded-lg text-[10px] text-warning flex items-center gap-1">
                  <AlertTriangle size={12} /> Roadwork ahead
                </div>
              </div>
              
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white bg-danger z-10" />
                <h4 className="font-semibold text-sm text-text-primary">Fadeyi</h4>
                <p className="text-xs text-text-muted mt-0.5">Heavy traffic (Est. 15m delay)</p>
              </div>

              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white bg-navy-800 z-10" />
                <h4 className="font-semibold text-sm text-text-primary">CMS Terminal</h4>
                <p className="text-xs text-text-muted mt-0.5">Destination</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
