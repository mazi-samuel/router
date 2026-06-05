import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Bus, Wallet, Clock, MapPin, ArrowRight, Star,
  Shield, TrendingUp, Zap, ChevronRight, Users, Award
} from 'lucide-react';

const quickActions = [
  { icon: Wallet, label: 'INSTANT PAY', desc: 'Tap & ride with TransitPay', color: 'from-gold to-gold-600' },
  { icon: Clock, label: 'LIVE TIMES', desc: 'Real-time ETAs for all modes', color: 'from-info to-info-dark' },
  { icon: MapPin, label: 'FULL MAP', desc: 'See all Lagos transit routes', color: 'from-success to-success-dark' },
];

const stats = [
  { value: '50,000+', label: 'Daily Commuters' },
  { value: '142', label: 'Active Routes' },
  { value: '₦4.2M', label: 'Saved Weekly' },
  { value: '98%', label: 'Fare Accuracy' },
];

const features = [
  { icon: Shield, title: 'Secure Wallet', desc: 'Pay for BRT, Danfo, Rail & Ferry from one secure transit wallet with real-time balance tracking.' },
  { icon: Award, title: 'Commuter Rewards', desc: 'Earn points for every trip. Redeem for BRT credits, partner discounts, and VIP lounge access.' },
  { icon: TrendingUp, title: 'Smart Budgeting', desc: 'Set monthly transit budgets, track spending by mode, and get AI-powered savings suggestions.' },
  { icon: Zap, title: 'Live Fare Intel', desc: 'Community-verified fares across all modes. Know the real price before you board.' },
];

const transportModes = [
  { name: 'BRT', desc: 'Blue & Red Lines', color: 'bg-transport-brt', icon: '🚌' },
  { name: 'Danfo', desc: 'Yellow buses', color: 'bg-transport-danfo', icon: '🚐' },
  { name: 'Rail', desc: 'Lagos Rail Mass', color: 'bg-transport-rail', icon: '🚃' },
  { name: 'Ferry', desc: 'Lagos Ferry Service', color: 'bg-transport-ferry', icon: '⛴️' },
  { name: 'Keke', desc: 'Tricycle/Last mile', color: 'bg-transport-keke', icon: '🛺' },
];

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-surface overflow-hidden">
      {/* ============ HERO SECTION ============ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background - Navy with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-700 to-navy-600" />
        
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-info/5 blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Floating transit badge */}
        <div className="absolute top-6 left-6 md:top-8 md:left-8 z-20">
          <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/10">
            <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
              <Bus size={16} className="text-navy-800" />
            </div>
            <span className="text-white font-bold text-sm">Lagos Transit</span>
          </div>
        </div>

        {/* Nav - desktop */}
        <nav className="absolute top-6 right-6 md:top-8 md:right-8 z-20 flex items-center gap-3">
          <Link to="/login" className="text-white/70 hover:text-white text-sm font-medium transition-colors px-4 py-2">
            Sign In
          </Link>
          <Link to="/register" className="btn btn-gold btn-sm">
            Get Started
            <ArrowRight size={14} />
          </Link>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-0">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className={`inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-gold text-xs font-semibold tracking-wide uppercase">Live across Lagos</span>
            </div>

            {/* Main heading */}
            <h1 className={`text-4xl md:text-display-lg lg:text-display-xl text-white leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              Navigate Lagos{' '}
              <span className="text-gradient-gold">with Confidence</span>
            </h1>

            {/* Sub text */}
            <p className={`text-white/60 text-lg md:text-xl leading-relaxed mb-8 max-w-lg transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              Real-time transit routes, live fares, and commuter rewards for BRT, Danfo, Rail, Ferry & Keke across Lagos State.
            </p>

            {/* CTAs */}
            <div className={`flex flex-wrap items-center gap-4 mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <Link to="/register" className="btn btn-gold btn-lg">
                Get Started — It's Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/dashboard" className="btn btn-outline btn-lg border-white/20 text-white hover:bg-white/10 hover:border-white/30">
                Explore as Guest
              </Link>
            </div>

            {/* Social proof */}
            <div className={`flex items-center gap-3 transition-all duration-700 delay-[400ms] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="flex -space-x-2">
                {['KA', 'OB', 'TM', 'SA'].map((initials, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-600 border-2 border-navy-800 flex items-center justify-center text-[10px] font-bold text-navy-800">
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-white/50 text-sm">
                Joined by <span className="text-white font-semibold">50,000+</span> Lagosians today
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions - floating cards */}
        <div className={`hidden lg:flex absolute bottom-12 right-12 gap-4 z-10 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {quickActions.map((action, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 w-48 hover:bg-white/15 transition-all cursor-pointer group">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3`}>
                <action.icon size={18} className="text-white" />
              </div>
              <h3 className="text-white font-bold text-xs tracking-wider mb-1">{action.label}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{action.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ STATS BAR ============ */}
      <section className="bg-white border-b border-surface-muted">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl md:text-3xl font-extrabold text-navy-800">{stat.value}</p>
                <p className="text-sm text-text-secondary mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURES SECTION ============ */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">Why Lagos Transit</p>
            <h2 className="text-3xl md:text-display-md font-extrabold text-text-primary mb-4">
              Your daily commute, <span className="text-gradient-gold">reimagined</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Seamlessly navigate Lagos, track your carbon footprint, and earn points for every mile you travel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="card p-6 hover:shadow-card-hover group cursor-default"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-navy-800/5 flex items-center justify-center mb-4 group-hover:bg-gold/10 transition-colors">
                  <feature.icon size={22} className="text-navy-800 group-hover:text-gold-600 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TRANSPORT MODES ============ */}
      <section className="py-20 bg-navy-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">All Modes Covered</p>
            <h2 className="text-3xl md:text-display-md font-extrabold text-white mb-4">
              Every way Lagos moves
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              One app for BRT, Danfo, Rail, Ferry, and Keke — with live tracking and verified fares.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {transportModes.map((mode, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all cursor-pointer group">
                <span className="text-4xl mb-3 block">{mode.icon}</span>
                <h3 className="text-white font-bold mb-1">{mode.name}</h3>
                <p className="text-white/40 text-xs">{mode.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <div className="card card-navy p-12 md:p-16 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to ride smarter?
              </h2>
              <p className="text-white/50 text-lg mb-8 max-w-lg mx-auto">
                Join 50,000+ Lagosians already saving time and money on their daily commute.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="btn btn-gold btn-lg">
                  Create Free Account
                  <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-outline btn-lg border-white/20 text-white hover:bg-white/10">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-navy-800 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
                <Bus size={16} className="text-navy-800" />
              </div>
              <span className="text-white font-bold">Lagos Transit</span>
            </div>
            <p className="text-white/30 text-sm">© 2024 Lagos Transit Authority. All rights reserved.</p>
            <div className="flex items-center gap-6 text-white/40 text-sm">
              <a href="#" className="hover:text-white transition-colors">Help</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
