import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Award, Star, Trophy, Gift, ChevronRight, ArrowRight,
  Clock, TrendingUp, Users, Flame, Bus, Target
} from 'lucide-react';

const tierColors = {
  Bronze: { bg: 'from-tier-bronze/20 to-tier-bronze/5', text: 'text-tier-bronze', badge: 'bg-tier-bronze/15 text-tier-bronze' },
  Silver: { bg: 'from-gray-200 to-gray-100', text: 'text-gray-500', badge: 'bg-gray-200 text-gray-600' },
  Gold: { bg: 'from-tier-gold/20 to-tier-gold/5', text: 'text-tier-gold', badge: 'bg-tier-gold/15 text-tier-gold' },
};

const rewardImages = {
  brt: '🚌', food: '🍜', ferry: '⛴️', vip: '👑',
};

export default function RewardsHub() {
  const dispatch = useDispatch();
  const { points, tier, nextTier, nextTierPoints, achievements, marketplace, topCommuters, dailyChallenge, streak, userRank } = useSelector(s => s.rewards);
  const tierProgress = Math.round((points / nextTierPoints) * 100);
  const tierStyle = tierColors[tier] || tierColors.Bronze;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-extrabold text-text-primary">Commuter Rewards</h1>

      {/* Points Hero */}
      <div className="card-navy rounded-2xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl md:text-5xl font-extrabold text-white">{points.toLocaleString()}</span>
              <span className="text-gold text-lg font-bold">pts</span>
            </div>
            <p className="text-white/50 text-sm">
              You're doing great! Earn {(nextTierPoints - points).toLocaleString()} more pts for {nextTier} Tier.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/60 text-sm">Lagos Commuter {userRank ? `#${userRank.toLocaleString()}` : ''}</span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${tierStyle.badge}`}>{tier}</span>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-white/40 mb-2">
            <span>{tier}</span>
            <span>{nextTier}</span>
          </div>
          <div className="progress-bar h-3">
            <div className="progress-bar-fill progress-bar-gold" style={{ width: `${tierProgress}%` }} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Achievements */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Trophy size={18} className="text-gold" />
              <h3 className="text-lg font-bold text-text-primary">Recent Achievements</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {achievements.map(ach => (
                <div key={ach.id} className="card p-4 text-center hover:shadow-card-hover cursor-default">
                  <div className="w-12 h-12 rounded-xl bg-surface mx-auto mb-2 flex items-center justify-center text-2xl">
                    {ach.icon}
                  </div>
                  <h4 className="text-sm font-bold text-text-primary">{ach.name}</h4>
                  <p className="text-[11px] text-text-muted mt-0.5">{ach.description}</p>
                  <p className="text-xs font-bold text-success mt-2">+{ach.points} pts</p>
                </div>
              ))}
            </div>
          </div>

          {/* Redeem Rewards */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-text-primary">Redeem Rewards</h3>
              <Link to="/rewards/history" className="text-xs font-semibold text-text-secondary hover:text-text-primary">View All</Link>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {marketplace.map(reward => (
                <div key={reward.id} className="card overflow-hidden hover:shadow-card-hover group cursor-pointer">
                  {/* Image area */}
                  <div className="h-36 bg-gradient-to-br from-navy-800/5 to-surface-dim flex items-center justify-center relative">
                    <span className="text-5xl">{rewardImages[reward.image] || '🎁'}</span>
                    <span className="absolute top-3 right-3 badge badge-gold text-xs font-bold">{reward.points.toLocaleString()} pts</span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-text-primary text-sm mb-1">{reward.name}</h4>
                    <p className="text-xs text-text-muted mb-3 truncate-2">{reward.description}</p>
                    <button
                      className="btn btn-navy btn-sm w-full"
                      disabled={points < reward.points}
                    >
                      Redeem Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Top Commuters */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users size={16} className="text-navy-800" />
              <h3 className="font-bold text-text-primary">Top Commuters</h3>
            </div>
            <div className="space-y-3">
              {topCommuters.map(c => (
                <div key={c.rank} className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${c.rank === 1 ? 'bg-gold text-navy-800' : 'bg-surface text-text-secondary'}`}>
                    {c.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary truncate">{c.name}</p>
                    <p className="text-[10px] text-text-muted">{c.tier} Tier</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-text-primary">{c.points.toLocaleString()}</p>
                    <p className={`text-[10px] font-medium ${c.change === 'STEADY' ? 'text-text-muted' : 'text-success'}`}>{c.change}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Your position */}
            <div className="mt-4 pt-4 border-t border-surface-dim">
              <p className="text-[10px] text-text-muted uppercase tracking-wider mb-2">YOUR POSITION</p>
              <div className="flex items-center gap-3 bg-gradient-to-r from-navy-800/5 to-transparent rounded-xl p-3">
                <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-xs font-bold text-navy-800">
                  {userRank.toLocaleString()}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">You (Commuter)</p>
                  <p className="text-[10px] text-text-muted">{tier} Tier</p>
                </div>
                <p className="text-sm font-bold">{points.toLocaleString()}</p>
              </div>
            </div>

            <Link to="/leaderboard" className="btn btn-outline btn-sm w-full mt-4 justify-center">
              See Full Leaderboard
            </Link>
          </div>

          {/* Daily Challenge */}
          {dailyChallenge?.active && (
            <div className="card-navy rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="badge bg-gold text-navy-800 text-[10px] font-bold">Daily Challenge</span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <Bus size={20} className="text-gold" />
                <p className="text-white text-sm font-semibold leading-snug">{dailyChallenge.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gold" />
                <span className="text-gold font-mono text-lg font-bold">{dailyChallenge.timeRemaining}</span>
              </div>
              <button className="btn btn-gold btn-sm w-full mt-4 justify-center">Join</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
