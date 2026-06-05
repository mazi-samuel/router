import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { authActions } from '../../store';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Bus, Shield, Wallet, TrendingUp } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      dispatch(authActions.setUser({
        id: 'LCM-4201', name: 'Kunle Adeyemi', email: form.email,
        tier: 'Bronze', commuterId: '#4,201', avatar: null,
      }));
      dispatch(authActions.setUserRole('commuter'));
      setLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-5/12 relative bg-gradient-to-br from-navy-800 via-navy-700 to-navy-600 p-12 flex-col justify-between overflow-hidden">
        {/* Decorative */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-info/5 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-16">
            <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center">
              <Bus size={20} className="text-navy-800" />
            </div>
            <span className="text-white font-bold text-lg">Commuter Rewards</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
            Your daily commute,<br />
            <span className="text-gradient-gold">reimagined and rewarded.</span>
          </h2>
          <p className="text-white/50 text-base leading-relaxed max-w-sm">
            Seamlessly navigate Lagos, track your carbon footprint, and earn points for every mile you travel with Nigeria's most reliable transit companion.
          </p>
        </div>

        {/* Feature list */}
        <div className="relative z-10 space-y-5">
          {[
            { icon: Shield, title: 'Unlock Rewards', desc: 'Convert your daily BRT and Rail miles into real value with our curated partner network.' },
            { icon: Wallet, title: 'Personalized Budgeting', desc: 'Smart insights into your transit spending patterns across all multimodal transport options.' },
            { icon: TrendingUp, title: 'Contributor Status', desc: 'Join an exclusive tier of Lagos commuters and influence future transit infrastructure.' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                <item.icon size={16} className="text-gold" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm mb-0.5">{item.title}</h4>
                <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex -space-x-2">
            {['AM', 'CO', 'TB'].map((initials, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-600 border-2 border-navy-800 flex items-center justify-center text-[10px] font-bold text-navy-800">
                {initials}
              </div>
            ))}
          </div>
          <p className="text-white/40 text-sm">Joined by <span className="text-white font-medium">50,000+</span> Lagosians today</p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
              <Bus size={18} className="text-navy-800" />
            </div>
            <span className="font-bold text-lg text-navy-800">Lagos Transit</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary mb-2">Welcome back</h1>
          <p className="text-text-secondary text-sm mb-8">Enter your credentials to access your console and track rewards.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-2">Email Address</label>
              <div className="input-group">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  className="input-field input-with-icon"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-text-primary">Password</label>
                <a href="#" className="text-xs font-medium text-gold-600 hover:text-gold-700">Forgot Password?</a>
              </div>
              <div className="input-group">
                <Lock size={18} className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input-field input-with-icon pr-12"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember */}
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-2 border-surface-muted accent-navy-800"
                checked={form.remember}
                onChange={e => setForm({ ...form, remember: e.target.checked })}
              />
              <span className="text-sm text-text-secondary">Remember this device for 30 days</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-gold btn-lg w-full"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-navy-800/30 border-t-navy-800 rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="divider my-8">OR CONTINUE WITH</div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="btn btn-outline justify-center py-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button className="btn btn-outline justify-center py-3">
              <span className="font-bold text-sm">iÓS</span>
              Apple
            </button>
          </div>

          {/* Register link */}
          <p className="text-center text-sm text-text-secondary mt-8">
            New to Lagos Transit?{' '}
            <Link to="/register" className="font-bold text-text-primary hover:text-gold-600 transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
