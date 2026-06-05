import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Trophy, Search, Star, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LeaderboardMobile() {
  const { contributorsLeaderboard, userRank } = useSelector(s => s.fare);
  const [filter, setFilter] = useState('Global');

  return (
    <div className="min-h-screen bg-surface pb-24 animate-fade-in">
      {/* Header */}
      <div className="bg-navy-800 text-white pt-12 pb-24 px-4 rounded-b-[40px] shadow-elevated relative">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/explore" className="text-white hover:text-white/80">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-lg font-bold">Leaderboard</h1>
        </div>

        {/* Podium Top 3 */}
        <div className="flex items-end justify-center gap-4 mt-8">
          {[contributorsLeaderboard[1], contributorsLeaderboard[0], contributorsLeaderboard[2]].map((person, i) => {
            if (!person) return null;
            const isFirst = person.rank === 1;
            return (
              <div key={person.rank} className={`flex flex-col items-center ${isFirst ? 'mb-4' : ''}`}>
                <div className={`relative ${isFirst ? 'w-20 h-20' : 'w-16 h-16'} mb-2`}>
                  <div className={`w-full h-full rounded-full border-4 ${isFirst ? 'border-gold bg-gradient-to-br from-gold to-gold-600' : person.rank === 2 ? 'border-gray-300 bg-gray-400' : 'border-amber-700 bg-amber-800'} flex items-center justify-center text-white font-bold text-xl`}>
                    {person.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isFirst ? 'bg-gold text-navy-800' : 'bg-surface-white text-text-primary'}`}>
                    {person.rank}
                  </div>
                </div>
                <p className="text-xs font-bold text-white max-w-[80px] truncate text-center">{person.name}</p>
                <p className="text-[10px] text-white/60">{person.impactScore}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="-mt-16 px-4 space-y-4">
        {/* Your Rank Card */}
        <div className="bg-gradient-to-r from-gold to-gold-600 rounded-2xl p-4 shadow-elevated flex items-center gap-4 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-white/10 skew-x-12 translate-x-8" />
          <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center text-white font-extrabold text-lg relative z-10">
            #{userRank || 245}
          </div>
          <div className="flex-1 relative z-10">
            <h3 className="font-bold text-navy-800">Your Ranking</h3>
            <p className="text-xs font-semibold text-navy-800/80">Top 15% of Contributors</p>
          </div>
          <div className="text-right relative z-10">
            <p className="text-sm font-extrabold text-navy-800">4,200 pts</p>
            <span className="text-[10px] font-bold text-navy-800/60 uppercase">This Month</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pt-2">
          {['Global', 'Local Area', 'Friends', 'All-Time'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                filter === f ? 'bg-navy-800 text-white' : 'bg-surface-white text-text-secondary border border-surface-muted shadow-sm'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="bg-surface-white rounded-2xl shadow-card overflow-hidden">
          {contributorsLeaderboard.slice(3).map((person, i) => (
            <div key={person.rank} className={`p-4 flex items-center gap-4 ${i !== contributorsLeaderboard.slice(3).length - 1 ? 'border-b border-surface-dim' : ''}`}>
              <span className="font-bold text-text-muted w-6 text-center">{person.rank}</span>
              <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-sm font-bold text-text-secondary">
                {person.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-text-primary text-sm truncate">{person.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star size={10} className="text-gold" />
                  <span className="text-[10px] text-text-muted">{person.reports} Reports</span>
                </div>
              </div>
              <p className="font-extrabold text-navy-800 text-sm">{person.impactScore}</p>
            </div>
          ))}
          <button className="w-full py-4 text-sm font-bold text-text-secondary hover:bg-surface-dim transition-colors text-center">
            Load More
          </button>
        </div>
      </div>
    </div>
  );
}
