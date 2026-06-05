import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Plus, MapPin, DollarSign, Clock, AlertCircle, CheckCircle, Home, ListTodo, Users, Settings, LogOut, Menu, X, TrendingUp, Award } from 'lucide-react';

export default function DashboardRequester() {
  const { user } = useSelector(state => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [tasks, setTasks] = useState([
    { id: '1', title: 'Document delivery urgent', status: 'active', budget: 5000, location: 'Lagos', responses: 3, category: 'delivery' },
    { id: '2', title: 'Home cleaning service', status: 'completed', budget: 8000, location: 'Lekki', responses: 2, category: 'cleaning' },
    { id: '3', title: 'Website design', status: 'active', budget: 50000, location: 'Online', responses: 5, category: 'tech' },
  ]);

  const stats = [
    { label: 'Active Tasks', value: '3', icon: Clock, gradient: 'from-blue-500 to-cyan-500' },
    { label: 'Total Responses', value: '10', icon: AlertCircle, gradient: 'from-purple-500 to-pink-500' },
    { label: 'Completed', value: '24', icon: CheckCircle, gradient: 'from-green-500 to-emerald-500' },
    { label: 'Total Spent', value: '₦125,000', icon: DollarSign, gradient: 'from-orange-500 to-red-500' },
  ];

  const categories = [
    { id: 'all', label: 'All Tasks', count: 3 },
    { id: 'delivery', label: 'Delivery', count: 1 },
    { id: 'cleaning', label: 'Cleaning', count: 1 },
    { id: 'tech', label: 'Tech', count: 1 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div>
              <h1 className="text-2xl font-black text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, {user?.name}! 👋</p>
            </div>
          </div>
          <Link
            to="/post-task"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#a73b00] to-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Post Task</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <div className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } hidden lg:block transition-all duration-300 bg-white border-r border-gray-200 overflow-y-auto`}>
          <div className="p-6 space-y-8">
            {/* Navigation */}
            <nav className="space-y-2">
              <p className="text-xs font-bold uppercase text-gray-500 px-4 mb-4">Menu</p>
              <NavLink icon={Home} label="Dashboard" active={true} />
              <NavLink icon={ListTodo} label="My Tasks" />
              <NavLink icon={Users} label="Responses" />
              <NavLink icon={TrendingUp} label="Analytics" />
              <NavLink icon={Award} label="Reviews" />
            </nav>

            {/* Divider */}
            <div className="h-px bg-gray-200"></div>

            {/* Settings */}
            <nav className="space-y-2">
              <p className="text-xs font-bold uppercase text-gray-500 px-4 mb-4">Account</p>
              <NavLink icon={Settings} label="Settings" />
              <NavLink icon={LogOut} label="Logout" />
            </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="p-4 sm:p-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                      <p className="text-3xl font-black text-gray-900 mt-2">{stat.value}</p>
                    </div>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Map Area */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                  <div className="aspect-video bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin size={48} className="mx-auto text-blue-500 mb-2" />
                      <p className="text-gray-600 font-medium">Task Locations Map</p>
                      <p className="text-sm text-gray-500">Interactive map coming soon</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats Panel */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-[#a73b00] to-orange-600 rounded-2xl p-6 text-white shadow-lg">
                  <p className="text-orange-100 text-sm font-medium mb-1">Quick Stats</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Response Rate</span>
                      <span className="text-2xl font-black">94%</span>
                    </div>
                    <div className="h-2 bg-orange-200 rounded-full overflow-hidden">
                      <div className="h-full w-11/12 bg-white rounded-full"></div>
                    </div>
                    <p className="text-xs text-orange-100">Excellent - you're in top 5%!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter & Tasks */}
            <div className="mt-8">
              {/* Category Filter */}
              <div className="mb-6 overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-full font-semibold transition-all whitespace-nowrap ${
                        selectedCategory === cat.id
                          ? 'bg-gradient-to-r from-[#a73b00] to-orange-600 text-white shadow-lg'
                          : 'bg-white border border-gray-200 text-gray-700 hover:border-[#a73b00]'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-gray-900">Your Tasks</h2>
                <div className="grid gap-4">
                  {tasks.map((task) => (
                    <Link
                      key={task.id}
                      to={`/tasks/${task.id}`}
                      className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-[#a73b00] transition-all group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#a73b00] transition-colors">
                              {task.title}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              task.status === 'active'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-green-100 text-green-700'
                            }`}>
                              {task.status === 'active' ? 'Active' : 'Completed'}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <MapPin size={16} className="text-orange-500" />
                              {task.location}
                            </div>
                            <div className="flex items-center gap-2">
                              <DollarSign size={16} className="text-green-500" />
                              ₦{task.budget.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-2">
                              <Users size={16} className="text-purple-500" />
                              {task.responses} responses
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-[#a73b00]">→</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Navigation Link Component
function NavLink({ icon: Icon, label, active = false }) {
  return (
    <Link
      to="#"
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
        active
          ? 'bg-gradient-to-r from-[#a73b00] to-orange-600 text-white shadow-md'
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      <Icon size={20} />
      {label}
    </Link>
  );
}
