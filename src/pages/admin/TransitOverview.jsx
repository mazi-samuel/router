import React from 'react';
import { useSelector } from 'react-redux';
import {
  Route, Bus, Users, TrendingUp, MapPin, CheckCircle,
  Shield, BarChart3, AlertTriangle, Clock, Eye
} from 'lucide-react';

export default function TransitOverview() {
  const { totalRoutes, activeBuses, dailyCommuters, monitoringSectors, fareUpdates, trafficNodes, systemIntegrity, peakFlow } = useSelector(s => s.admin);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary">Transit Overview</h1>
        <p className="text-text-secondary text-sm mt-1">Manage the pulse of Lagos metropolitan transport.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Routes */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-info-light flex items-center justify-center">
              <Route size={20} className="text-info" />
            </div>
            <span className="badge badge-success text-xs">+12% vs last mo</span>
          </div>
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">TOTAL ROUTES</p>
          <p className="text-4xl font-extrabold text-text-primary mt-1">{totalRoutes}</p>
        </div>

        {/* Active Buses */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
              <Bus size={20} className="text-gold-600" />
            </div>
            <span className="badge badge-info text-xs">Live Syncing</span>
          </div>
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">ACTIVE BUSES</p>
          <p className="text-4xl font-extrabold text-text-primary mt-1">{activeBuses}</p>
          <div className="flex items-center gap-1 mt-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-text-muted">Monitoring {monitoringSectors} sectors</span>
          </div>
        </div>

        {/* Daily Commuters */}
        <div className="card-navy p-5 rounded-2xl">
          <p className="text-xs font-semibold text-gold uppercase tracking-wider">DAILY COMMUTERS</p>
          <div className="flex items-center gap-3 mt-2">
            <p className="text-4xl font-extrabold text-white">{(dailyCommuters / 1000).toFixed(1)}k</p>
            <TrendingUp size={24} className="text-gold/40" />
          </div>
          <p className="text-xs text-white/40 mt-2">Peak flow reached at {peakFlow}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Fleet Map */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-text-primary">Fleet Real-time Distribution</h3>
              <div className="flex gap-2">
                <button className="chip chip-active text-xs">Live</button>
                <button className="chip text-xs">Heatmap</button>
              </div>
            </div>
            {/* Map placeholder */}
            <div className="h-80 bg-navy-800 rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)`,
                backgroundSize: '20px 20px'
              }} />
              {/* Simulated roads */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                <line x1="20%" y1="30%" x2="80%" y2="70%" stroke="white" strokeWidth="1" />
                <line x1="10%" y1="60%" x2="90%" y2="40%" stroke="white" strokeWidth="1" />
                <line x1="40%" y1="10%" x2="60%" y2="90%" stroke="white" strokeWidth="1" />
                <line x1="30%" y1="50%" x2="70%" y2="50%" stroke="white" strokeWidth="1.5" />
              </svg>
              {/* Bus dots */}
              {[
                { top: '30%', left: '35%', color: 'bg-gold' },
                { top: '45%', left: '55%', color: 'bg-success' },
                { top: '60%', left: '25%', color: 'bg-info' },
                { top: '35%', left: '70%', color: 'bg-gold' },
                { top: '55%', left: '45%', color: 'bg-success' },
                { top: '70%', left: '60%', color: 'bg-warning' },
              ].map((dot, i) => (
                <div key={i} className={`absolute w-2.5 h-2.5 rounded-full ${dot.color} animate-pulse`} style={{ top: dot.top, left: dot.left }} />
              ))}
              {/* Traffic legend */}
              <div className="absolute bottom-4 left-4 glass-dark rounded-xl p-3 text-xs space-y-1.5">
                <h4 className="font-bold text-sm mb-1">Main Traffic Nodes</h4>
                {trafficNodes.map((node, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${node.status.includes('Heavy') ? 'bg-danger' : 'bg-success'}`} />
                    <span>{node.name}: {node.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Fare Updates */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-text-primary">Fare Updates</h3>
              <button className="text-text-muted hover:text-text-primary">⋮</button>
            </div>
            <div className="space-y-4">
              {fareUpdates.map(fare => (
                <div key={fare.id} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center">
                    <Bus size={16} className="text-navy-800" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary truncate">{fare.route}</p>
                    <p className="text-xs text-text-muted">
                      {fare.newFare ? `Adjusted to ₦${fare.newFare.toLocaleString()}` : 'Pending Review'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-text-muted">{fare.when}</p>
                    <span className={`text-[10px] font-semibold ${fare.status === 'Approved' ? 'text-success' : 'text-warning'}`}>
                      {fare.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn btn-outline btn-sm w-full mt-4 justify-center">
              View All History
            </button>
          </div>

          {/* System Integrity */}
          <div className={`card rounded-2xl p-5 ${systemIntegrity.healthy ? 'card-success' : 'bg-danger'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Shield size={18} className="text-white" />
              <h3 className="font-bold text-white text-sm">System Integrity</h3>
            </div>
            <p className="text-white/70 text-xs leading-relaxed">{systemIntegrity.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
