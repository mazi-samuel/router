import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Trophy, Gift, Star, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RewardsMarketplace() {
  const { points, tier, nextTierPoints, achievements, marketplace } = useSelector(s => s.rewards);
  const tierProgress = Math.round((points / nextTierPoints) * 100);

  return (
    <div className="min-h-screen bg-surface pb-24 animate-fade-in">
      {/* Header */}
      <div className="bg-navy-800 text-white pt-12 pb-6 px-4 rounded-b-3xl shadow-elevated">
        <div className="flex items-center justify-between mb-6">
          <Link to="/explore" className="text-white hover:text-white/80">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-lg font-bold">Rewards</h1>
          <Link to="/rewards/history" className="text-white/80 text-sm font-semibold">History</Link>
        </div>

        {/* Points Display */}
        <div className="text-center mb-6">
          <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2">YOUR BALANCE</p>
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-5xl font-extrabold">{points.toLocaleString()}</span>
            <span className="text-gold font-bold">pts</span>
          </div>
        </div>

        {/* Tier Progress */}
        <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Trophy size={16} className="text-gold" />
              <span className="font-bold text-sm">{tier} Tier</span>
            </div>
            <span className="text-xs font-semibold text-white/60">{(nextTierPoints - points).toLocaleString()} to Gold</span>
          </div>
          <div className="progress-bar h-2 bg-navy-900/50">
            <div className="progress-bar-fill progress-bar-gold" style={{ width: `${tierProgress}%` }} />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Achievements Carousel */}
        <div>
          <h3 className="font-bold text-text-primary mb-3">Recent Achievements</h3>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {achievements.map(ach => (
              <div key={ach.id} className="bg-surface-white rounded-xl p-4 shadow-card min-w-[140px] flex-shrink-0 text-center">
                <div className="w-12 h-12 rounded-full bg-surface mx-auto mb-2 flex items-center justify-center text-2xl">
                  {ach.icon}
                </div>
                <h4 className="text-sm font-bold text-text-primary mb-1 truncate">{ach.name}</h4>
                <span className="text-xs font-bold text-success">+{ach.points} pts</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rewards Marketplace */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-text-primary">Featured Rewards</h3>
            <span className="text-xs font-semibold text-gold-600">See All</span>
          </div>
          <div className="space-y-4">
            {marketplace.map(reward => (
              <div key={reward.id} className="bg-surface-white rounded-2xl p-4 shadow-card flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-navy-800/5 to-surface-dim flex items-center justify-center text-3xl shrink-0">
                  {reward.image === 'brt' ? '🚌' : reward.image === 'food' ? '🍜' : reward.image === 'ferry' ? '⛴️' : '👑'}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-text-primary text-sm mb-1">{reward.name}</h4>
                  <p className="text-xs text-text-muted mb-2 line-clamp-1">{reward.description}</p>
                  <span className="badge badge-gold text-[10px] font-bold">{reward.points.toLocaleString()} pts</span>
                </div>
                <button className="btn btn-navy btn-sm" disabled={points < reward.points}>
                  Redeem
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
