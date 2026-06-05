import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  Trophy, Search, Users, Award, Target, Eye,
  ChevronDown, TrendingUp
} from 'lucide-react';

export default function Leaderboard() {
  const { contributorsLeaderboard, monthlyRankings, communityGoal } = useSelector(s => s.fare);
  const [tab, setTab] = useState('current');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Contributors Leaderboard</h1>
          <p className="text-text-secondary text-sm mt-1">Celebrating the backbone of Lagos transit data transparency.</p>
        </div>
        <div className="topbar-search max-w-[240px] hidden md:flex">
          <Search size={16} className="text-text-muted" />
          <input type="text" placeholder="Search contributors..." className="bg-transparent text-sm" />
        </div>
      </div>

      {/* System Accuracy Banner */}
      <div className="card-gold rounded-2xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-3xl font-extrabold text-navy-800">92%</span>
          <div>
            <p className="font-bold text-navy-800 text-sm">System Accuracy</p>
            <p className="text-xs text-navy-800/60">verified by 4,200+ users</p>
          </div>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="flex flex-col md:flex-row items-end justify-center gap-4 md:gap-6 py-6">
        {contributorsLeaderboard.map((person, i) => {
          const isFirst = person.rank === 1;
          return (
            <div
              key={person.rank}
              className={`card p-6 text-center w-full md:w-52 ${isFirst ? 'card-navy md:-mt-8 md:w-56 order-2' : i === 0 ? 'order-1' : 'order-3'}`}
              style={isFirst ? {} : {}}
            >
              <div className="relative mx-auto w-20 h-20 mb-3">
                <div className={`w-full h-full rounded-full ${isFirst ? 'bg-gradient-to-br from-gold to-gold-600 ring-4 ring-gold/30' : 'bg-gradient-to-br from-navy-200 to-navy-400'} flex items-center justify-center text-2xl font-bold ${isFirst ? 'text-navy-800' : 'text-white'}`}>
                  {person.name.charAt(0)}
                </div>
                <span className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${isFirst ? 'bg-gold text-navy-800' : 'bg-surface text-text-primary border-2 border-white'}`}>
                  {person.rank}
                </span>
              </div>
              <h3 className={`font-bold text-sm ${isFirst ? 'text-white' : 'text-text-primary'}`}>{person.name}</h3>
              <p className={`text-xs ${isFirst ? 'text-white/50' : 'text-text-muted'} mb-2`}>{person.reports.toLocaleString()} Fare Reports</p>
              {person.badge && (
                <span className={`badge text-[10px] ${isFirst ? 'bg-gold/20 text-gold' : 'badge-success'}`}>
                  {person.badge}
                </span>
              )}
              <div className="mt-3 pt-3 border-t border-white/10">
                <span className={`text-xs ${isFirst ? 'text-white/40' : 'text-text-muted'}`}>IMPACT</span>
                <p className={`text-lg font-extrabold ${isFirst ? 'text-gold' : 'text-text-primary'}`}>{person.impactScore}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Monthly Rankings Table */}
        <div className="lg:col-span-2">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-text-primary">Monthly Rankings</h3>
              <div className="flex gap-2">
                <button className={`chip ${tab === 'past' ? '' : ''}`} onClick={() => setTab('past')}>Past Month</button>
                <button className={`chip ${tab === 'current' ? 'chip-active' : ''}`} onClick={() => setTab('current')}>Current Month</button>
              </div>
            </div>
            <table className="transit-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Contributor</th>
                  <th>Reports Verified</th>
                  <th>Accuracy Rate</th>
                  <th>Reputation Points</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {monthlyRankings.map(r => (
                  <tr key={r.rank}>
                    <td className="font-bold text-text-primary">{r.rank}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-navy-200 to-navy-400 flex items-center justify-center text-white text-xs font-bold">
                          {r.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-text-primary">{r.name}</p>
                          <p className="text-[10px] text-text-muted">{r.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="font-semibold">{r.reports.toLocaleString()}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-surface-muted overflow-hidden">
                          <div className="h-full rounded-full bg-success" style={{ width: `${r.accuracy}%` }} />
                        </div>
                        <span className="text-success font-semibold text-sm">{r.accuracy}%</span>
                      </div>
                    </td>
                    <td className="font-semibold">{r.points.toLocaleString()}</td>
                    <td>
                      <button className="text-xs font-semibold text-gold-600 hover:text-gold-700">View Profile</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="w-full text-center text-sm font-semibold text-text-secondary hover:text-text-primary mt-4 py-2 flex items-center justify-center gap-1">
              Load More Contributors <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Community Goal */}
        <div className="space-y-6">
          <div className="card p-5">
            <h3 className="font-bold text-text-primary mb-2">Monthly Community Goal</h3>
            <p className="text-xs text-text-secondary mb-4">
              Collect {communityGoal.target.toLocaleString()} verified fare points to unlock the '{communityGoal.label}' badge for all contributors.
            </p>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-text-muted">Progress</span>
              <span className="font-bold">{communityGoal.current.toLocaleString()} / {(communityGoal.target / 1000).toFixed(0)}k</span>
            </div>
            <div className="progress-bar h-3 mb-4">
              <div className="progress-bar-fill progress-bar-navy" style={{ width: `${(communityGoal.current / communityGoal.target) * 100}%` }} />
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-text-secondary">Live: {communityGoal.liveReporting} users reporting now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
