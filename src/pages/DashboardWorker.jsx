import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { MapPin, Briefcase, DollarSign, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardWorker() {
  const { user } = useSelector(state => state.auth);
  const [availableTasks, setAvailableTasks] = useState([
    { id: '1', title: 'Quick document delivery', budget: 5000, location: 'Lagos Island', distance: 2, rating: 4.8, deadline: 'ASAP' },
    { id: '2', title: 'House cleaning needed', budget: 8000, location: 'Lekki Phase 1', distance: 5, rating: 4.9, deadline: 'Today' },
    { id: '3', title: 'Plumbing repairs', budget: 12000, location: 'Ikeja', distance: 8, rating: 4.5, deadline: 'This week' },
  ]);

  const [myTasks, setMyTasks] = useState([
    { id: '101', title: 'Website design mockup', status: 'in_progress', budget: 25000, progress: 60 },
    { id: '102', title: 'Logo creation', status: 'completed', budget: 15000, progress: 100 },
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-sora font-bold text-3xl text-on-surface">Worker Dashboard</h1>
        <p className="text-on-surface-variant mt-2">Welcome back, {user?.name}! Find tasks near you.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Available Tasks', value: '12', icon: Briefcase, color: 'primary' },
          { label: 'In Progress', value: '2', icon: AlertCircle, color: 'tertiary' },
          { label: 'Completed', value: '18', icon: CheckCircle, color: 'secondary' },
          { label: 'Total Earned', value: '₦85,000', icon: DollarSign, color: 'primary' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-surface-container rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-on-surface-variant text-sm">{stat.label}</p>
                <p className="font-sora font-bold text-2xl text-on-surface mt-2">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 bg-${stat.color}-fixed rounded-lg flex items-center justify-center`}>
                <stat.icon size={24} className={`text-${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Tasks */}
      {myTasks.length > 0 && (
        <div className="bg-white rounded-xl border border-surface-container overflow-hidden mb-8">
          <div className="p-6 border-b border-surface-container">
            <h2 className="font-sora font-bold text-xl text-on-surface">My Active Tasks</h2>
          </div>
          <div className="divide-y divide-surface-container">
            {myTasks.map((task) => (
              <div key={task.id} className="p-6 hover:bg-surface transition">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-on-surface">{task.title}</h3>
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                    task.status === 'in_progress'
                      ? 'bg-primary-fixed text-primary'
                      : 'bg-secondary-fixed text-secondary'
                  }`}>
                    {task.status === 'in_progress' ? 'In Progress' : 'Completed'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">₦{task.budget.toLocaleString()}</span>
                  <div className="w-32 h-2 bg-surface-container rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Tasks */}
      <div className="bg-white rounded-xl border border-surface-container overflow-hidden">
        <div className="p-6 border-b border-surface-container">
          <h2 className="font-sora font-bold text-xl text-on-surface">Available Near You</h2>
        </div>
        <div className="divide-y divide-surface-container">
          {availableTasks.map((task) => (
            <Link
              key={task.id}
              to={`/tasks/${task.id}`}
              className="p-6 hover:bg-surface transition block"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-on-surface flex-grow">{task.title}</h3>
                <span className="font-sora font-bold text-primary">₦{task.budget.toLocaleString()}</span>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-on-surface-variant mb-3">
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  {task.location}
                </div>
                <div className="flex items-center gap-1">
                  <AlertCircle size={16} />
                  {task.distance}km away
                </div>
                <div className="flex items-center gap-1">
                  <Star size={16} className="fill-current" />
                  {task.rating}
                </div>
              </div>
              <button className="w-full bg-primary text-on-primary py-2 rounded-lg font-medium hover:bg-primary-container transition">
                View & Apply
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
