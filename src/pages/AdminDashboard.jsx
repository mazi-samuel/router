import React from 'react';
import { Users, Briefcase, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <h1 className="font-sora font-bold text-3xl text-on-surface mb-8">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Total Users', value: '2,340', icon: Users, color: 'primary' },
          { label: 'Active Tasks', value: '1,204', icon: Briefcase, color: 'secondary' },
          { label: 'Revenue', value: '₦4.2M', icon: DollarSign, color: 'tertiary' },
          { label: 'Disputes Open', value: '23', icon: AlertTriangle, color: 'error' },
          { label: 'Growth', value: '+23%', icon: TrendingUp, color: 'primary' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-surface-container rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-on-surface-variant text-sm">{stat.label}</p>
                <p className="font-sora font-bold text-xl text-on-surface mt-2">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 bg-${stat.color}-fixed rounded-lg flex items-center justify-center`}>
                <stat.icon size={20} className={`text-${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl border border-surface-container p-6">
          <h2 className="font-semibold text-lg text-on-surface mb-4">Recent Disputes</h2>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-3 border border-surface-container rounded-lg">
                <p className="font-medium text-on-surface">Task #{1000 + i} - Quality Issue</p>
                <p className="text-sm text-on-surface-variant">User: John Doe • Amount: ₦5,000</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-surface-container p-6">
          <h2 className="font-semibold text-lg text-on-surface mb-4">Pending Verifications</h2>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-3 border border-surface-container rounded-lg flex items-center justify-between">
                <div>
                  <p className="font-medium text-on-surface">User #{1000 + i}</p>
                  <p className="text-sm text-on-surface-variant">ID verification pending</p>
                </div>
                <button className="text-primary font-medium hover:underline">Review</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
