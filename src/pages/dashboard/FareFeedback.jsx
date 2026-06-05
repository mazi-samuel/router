import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  MessageSquare, TrendingUp, Award, MapPin, Bus, Send,
  Clock, CheckCircle, AlertTriangle, BarChart3, Plus,
  ChevronDown, Info
} from 'lucide-react';

const modes = ['BRT', 'Danfo', 'Rail', 'Keke'];
const modeIcons = { BRT: '🚌', Danfo: '🚐', Rail: '🚃', Keke: '🛺' };

export default function FareFeedback() {
  const { totalReports, pointsEarned, systemAccuracy, recentVerifications, recentlyAdjusted, communityGoal } = useSelector(s => s.fare);
  const [selectedMode, setSelectedMode] = useState('BRT');
  const [form, setForm] = useState({ from: '', to: '', price: '', isPeak: false, notes: '' });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary">Fare Verification & Feedback</h1>
        <p className="text-text-secondary text-sm mt-1">Help the community maintain accurate transit pricing across Lagos.</p>
      </div>

      {/* Recent Trip Verification */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Clock size={16} className="text-navy-800" />
          <h3 className="font-bold text-text-primary">Recent Trip Verification</h3>
          <div className="ml-auto">
            <button className="text-xs font-semibold text-text-secondary hover:text-text-primary">View All History</button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {recentVerifications.map(trip => (
            <div key={trip.id} className="card p-4 hover:shadow-card-hover">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-text-muted">{trip.time}</span>
                {trip.status === 'verified' ? (
                  <CheckCircle size={16} className="text-success" />
                ) : (
                  <AlertTriangle size={16} className="text-danger" />
                )}
              </div>
              <p className="font-bold text-text-primary text-sm mb-1">{trip.from} → {trip.to}</p>
              <div className="flex items-center gap-2 mb-2">
                <span className="badge badge-brt text-[10px]">{trip.mode}</span>
                <span className="text-xs text-text-muted">{trip.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-text-muted">Suggested Fare</span>
                  <p className="text-lg font-bold text-text-primary">₦{trip.suggestedFare}</p>
                </div>
                <button className="btn btn-navy btn-sm">
                  {trip.status === 'verified' ? 'Report Fare' : 'Verify Price'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Report Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Plus size={16} className="text-navy-800" />
              <h3 className="font-bold text-text-primary text-lg">Report Actual Fare</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 block">ROUTE FROM</label>
                <input className="input-field" placeholder="e.g., Yaba" value={form.from} onChange={e => setForm({...form, from: e.target.value})} />
              </div>
              <div>
                <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 block">ROUTE TO</label>
                <input className="input-field" placeholder="e.g., Obalende" value={form.to} onChange={e => setForm({...form, to: e.target.value})} />
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 block">MODE OF TRANSPORT</label>
              <div className="flex gap-2 flex-wrap">
                {modes.map(mode => (
                  <button
                    key={mode}
                    className={`chip ${selectedMode === mode ? 'chip-active' : ''}`}
                    onClick={() => setSelectedMode(mode)}
                  >
                    <span>{modeIcons[mode]}</span> {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 block">ACTUAL PRICE PAID</label>
                <div className="input-group">
                  <span className="input-icon font-bold text-text-primary text-sm">₦</span>
                  <input className="input-field input-with-icon" placeholder="500" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
                </div>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-3 cursor-pointer pb-3.5">
                  <input type="checkbox" className="w-5 h-5 rounded border-2 border-surface-muted accent-navy-800" checked={form.isPeak} onChange={e => setForm({...form, isPeak: e.target.checked})} />
                  <span className="text-sm font-medium text-text-primary">Peak Time?</span>
                </label>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 block">ADDITIONAL NOTES</label>
              <textarea className="input-field h-24 resize-none" placeholder="e.g., Rainy weather surcharge, long queue..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
            </div>

            <button className="btn btn-gold btn-lg w-full">
              Submit Report <Send size={16} />
            </button>
          </div>
        </div>

        {/* Right Column - Stats */}
        <div className="space-y-6">
          {/* Crowdsourcing Impact */}
          <div className="card-success rounded-2xl p-5">
            <h3 className="text-lg font-bold text-white mb-3">Crowdsourcing Impact</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm">Total Reports</span>
                <span className="text-2xl font-extrabold text-white">{totalReports}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm">Points Earned</span>
                <span className="text-2xl font-extrabold text-gold">{pointsEarned.toLocaleString()}</span>
              </div>
              <div className="progress-bar h-2 bg-white/20">
                <div className="progress-bar-fill bg-danger" style={{ width: '72%' }} />
              </div>
              <p className="text-white/50 text-xs">550 pts until next Reward Voucher</p>
              <button className="btn bg-white/10 text-white hover:bg-white/20 btn-sm w-full justify-center border border-white/10">
                🎫 Redeem Rewards
              </button>
            </div>
          </div>

          {/* System Accuracy */}
          <div className="card bg-success-light rounded-2xl p-5">
            <p className="text-xs font-semibold text-success-dark uppercase tracking-wider mb-1">SYSTEM ACCURACY</p>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-success" />
              <span className="text-3xl font-extrabold text-success-dark">{systemAccuracy}%</span>
            </div>
            <p className="text-xs text-success-dark/60 mt-1">Top 5% Contributor status active</p>
          </div>

          {/* Recently Adjusted Fares */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-navy-800" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-text-muted">RECENTLY ADJUSTED FARES</h3>
            </div>
            <div className="space-y-3">
              {recentlyAdjusted.map(fare => (
                <div key={fare.id} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${fare.trend === 'up' ? 'bg-danger-light' : 'bg-surface'}`}>
                    <TrendingUp size={14} className={fare.trend === 'up' ? 'text-danger' : 'text-text-muted'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary truncate">{fare.route}</p>
                    <p className="text-xs text-text-muted">Updated range: {fare.range}</p>
                  </div>
                  <span className="text-[10px] text-text-muted whitespace-nowrap">{fare.timeAgo}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
