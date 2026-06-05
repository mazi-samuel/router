import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Wallet, TrendingUp, ArrowRight, Bus, PiggyBank,
  Calendar, BarChart3, Target, Lightbulb, Clock
} from 'lucide-react';

const modeColors = {
  BRT: { bg: 'bg-navy-800', text: 'text-white' },
  Danfo: { bg: 'bg-gold', text: 'text-navy-800' },
  Ferry: { bg: 'bg-info', text: 'text-white' },
  Keke: { bg: 'bg-success', text: 'text-white' },
};

export default function WalletDashboard() {
  const { balance, totalSpent, monthlyBudget, weeklySavings, dailySpend, dailyBudget, budgetBreakdown } = useSelector(s => s.wallet);
  const { tripHistory } = useSelector(s => s.transit);

  const budgetUsed = Math.round((totalSpent / monthlyBudget) * 100);
  const donutRadius = 60;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutOffset = donutCircumference - (budgetUsed / 100) * donutCircumference;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Transport Wallet & Analytics</h1>
          <p className="text-text-secondary text-sm mt-1">Track, analyze, and optimize your transit spending.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="btn btn-outline btn-sm">
            <option>This Month</option>
            <option>Last Month</option>
            <option>Last 3 Months</option>
          </select>
          <button className="btn btn-outline btn-sm text-danger border-danger/30 hover:bg-danger/5">
            ↓ Export
          </button>
        </div>
      </div>

      {/* Savings Hero */}
      <div className="card-navy rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-gold text-xs font-semibold uppercase tracking-wider mb-2">DAILY SAVINGS TRACKER</p>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl md:text-5xl font-extrabold text-white">₦{weeklySavings.toLocaleString()}</span>
            <span className="badge badge-success text-xs">📈 +12% vs last week</span>
          </div>
          <p className="text-white/50 text-sm mt-2 max-w-md">
            You've saved this amount by following the app's smart route recommendations instead of default options.
          </p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center">
          <PiggyBank size={28} className="text-gold" />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left - Trip History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-text-primary">Trip History & Log</h3>
              <Link to="/analytics" className="text-xs font-semibold text-gold-600 hover:text-gold-700 flex items-center gap-1">
                View All <ArrowRight size={12} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="transit-table">
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Route</th>
                    <th>Mode</th>
                    <th>Fare</th>
                    <th>Efficiency</th>
                  </tr>
                </thead>
                <tbody>
                  {tripHistory.map(trip => (
                    <tr key={trip.id} className="hover:bg-gold/[0.02]">
                      <td>
                        <p className="font-medium text-sm">{trip.date}</p>
                        <p className="text-xs text-text-muted">{trip.dateLabel}</p>
                      </td>
                      <td>
                        <span className="text-sm">{trip.from} → {trip.to}</span>
                      </td>
                      <td>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${modeColors[trip.mode]?.bg || 'bg-surface-dim'} ${modeColors[trip.mode]?.text || 'text-text-primary'}`}>
                          <Bus size={12} />
                          {trip.mode}
                        </span>
                      </td>
                      <td className="font-bold">₦{trip.fare.toLocaleString()}</td>
                      <td>
                        {trip.efficiency === 'good' ? (
                          <span className="text-success">✓</span>
                        ) : (
                          <span className="text-danger">⚠</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Budget Donut */}
          <div className="card p-5">
            <h3 className="font-bold text-text-primary mb-4">Budget Breakdown</h3>
            <div className="flex justify-center mb-4">
              <div className="relative">
                <svg width="150" height="150" className="-rotate-90">
                  <circle cx="75" cy="75" r={donutRadius} fill="none" stroke="#E5E7EB" strokeWidth="12" />
                  <circle
                    cx="75" cy="75" r={donutRadius} fill="none"
                    stroke="#0D2137" strokeWidth="12"
                    strokeDasharray={donutCircumference}
                    strokeDashoffset={donutOffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-text-muted">Total Spent</span>
                  <span className="text-lg font-extrabold text-text-primary">₦{totalSpent.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { mode: 'BRT', pct: budgetBreakdown.brt, color: 'bg-navy-800' },
                { mode: 'Danfo', pct: budgetBreakdown.danfo, color: 'bg-gold' },
                { mode: 'Ferry & Others', pct: budgetBreakdown.ferry, color: 'bg-info' },
              ].map(item => (
                <div key={item.mode} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-text-secondary">{item.mode}</span>
                  </div>
                  <span className="font-semibold">{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Route Optimizer */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Target size={16} className="text-navy-800" />
              <h3 className="font-bold text-text-primary">Route Optimizer</h3>
            </div>
            <div className="bg-surface rounded-xl p-3 mb-3">
              <p className="text-xs text-text-muted">Daily Commute</p>
              <p className="text-sm font-bold text-text-primary">Home (Ikeja) ⇄ Work (VI)</p>
            </div>
            <p className="text-xs text-text-muted mb-2">30-Day Price Trend</p>
            {/* Mini trend bars */}
            <div className="flex items-end gap-1 h-10 mb-3">
              {[30, 35, 32, 38, 34, 60, 28].map((v, i) => (
                <div key={i} className={`flex-1 rounded-t ${i === 5 ? 'bg-navy-800' : 'bg-info/20'}`} style={{ height: `${v}%` }} />
              ))}
            </div>
            <div className="bg-success-light rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Lightbulb size={14} className="text-success-dark" />
                <h4 className="text-sm font-bold text-success-dark">Optimization Suggestion</h4>
              </div>
              <p className="text-xs text-success-dark/70">
                Leave at <strong>06:15 AM</strong> instead of 07:00 AM to avoid surge pricing and save an estimated ₦800 daily.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
