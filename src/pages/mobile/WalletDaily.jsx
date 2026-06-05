import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowLeft, Wallet, TrendingDown, CloudRain, Clock, AlertCircle } from 'lucide-react';

export default function WalletDaily() {
  const { dailySpend, dailyBudget } = useSelector(s => s.wallet);
  const percentUsed = Math.min(100, Math.round((dailySpend / dailyBudget) * 100));

  return (
    <div className="min-h-screen bg-surface pb-20 animate-fade-in">
      {/* Header */}
      <div className="bg-navy-800 text-white pt-12 pb-24 px-6 rounded-b-[40px] relative">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/wallet" className="text-white hover:text-white/80">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-lg font-bold">Daily Spend</h1>
        </div>

        <div className="text-center">
          <p className="text-white/60 text-sm font-semibold uppercase tracking-wider mb-2">TODAY'S SPENDING</p>
          <h2 className="text-5xl font-extrabold mb-2">₦{dailySpend.toLocaleString()}</h2>
          <p className="text-white/80 text-sm">of ₦{dailyBudget.toLocaleString()} daily budget</p>
        </div>
      </div>

      {/* Content pulled up over header */}
      <div className="-mt-16 px-4 space-y-4">
        {/* Progress Card */}
        <div className="bg-surface-white rounded-2xl p-5 shadow-elevated relative overflow-hidden">
          {percentUsed >= 80 && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-danger" />
          )}
          <div className="flex justify-between items-end mb-3">
            <span className="font-bold text-text-primary">Budget Status</span>
            <span className={`font-extrabold ${percentUsed >= 80 ? 'text-danger' : 'text-success'}`}>{percentUsed}%</span>
          </div>
          <div className="progress-bar h-3 bg-surface-muted mb-4">
            <div className={`progress-bar-fill ${percentUsed >= 80 ? 'bg-danger' : percentUsed >= 50 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${percentUsed}%` }} />
          </div>
          <p className="text-xs text-text-muted">
            {percentUsed >= 80 ? 'Warning: Nearing daily limit.' : 'You are on track with your daily spending.'}
          </p>
        </div>

        {/* Insight Card */}
        <div className="bg-info/10 border border-info/20 rounded-2xl p-4 flex gap-3 items-start">
          <div className="w-10 h-10 rounded-full bg-info flex items-center justify-center text-white flex-shrink-0">
            <CloudRain size={20} />
          </div>
          <div>
            <h3 className="font-bold text-info-dark text-sm mb-1">Weather Impact</h3>
            <p className="text-xs text-info-dark/80">
              Rain expected this evening. Danfo fares may surge by 30%. Consider taking the BRT to stay within budget.
            </p>
          </div>
        </div>

        {/* Today's Trips */}
        <div>
          <h3 className="font-bold text-text-primary px-2 mb-3 mt-6">Today's Trips</h3>
          <div className="space-y-3">
            {/* Trip 1 */}
            <div className="bg-surface-white rounded-2xl p-4 shadow-card flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-surface-muted flex flex-col items-center justify-center">
                <span className="text-sm font-bold">08</span>
                <span className="text-[10px] uppercase">AM</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-text-primary text-sm">Ikeja → CMS</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="badge badge-brt text-[10px]">🚌 BRT</span>
                  <span className="text-xs text-text-muted">45 mins</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-text-primary">₦500</p>
                <span className="text-[10px] text-success flex items-center gap-0.5 justify-end mt-1"><TrendingDown size={10} /> Saved ₦200</span>
              </div>
            </div>

            {/* Trip 2 (Warning) */}
            <div className="bg-surface-white rounded-2xl p-4 shadow-card flex items-center gap-4 border border-danger/20">
              <div className="w-12 h-12 rounded-xl bg-danger-light flex flex-col items-center justify-center text-danger">
                <AlertCircle size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-text-primary text-sm">Unplanned Trip</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="badge badge-danfo text-[10px]">🚐 Danfo</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-danger">₦800</p>
                <span className="text-[10px] text-danger mt-1 block">Surge Pricing</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
