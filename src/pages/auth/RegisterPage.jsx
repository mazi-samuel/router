import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { authActions } from '../../store';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Bus, Shield, Wallet, CheckCircle } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: '', email: '', password: '', terms: false });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.terms) return;
    setLoading(true);
    setTimeout(() => {
      dispatch(authActions.setUser({
        id: 'LCM-' + Math.floor(Math.random() * 9000 + 1000),
        name: form.name, email: form.email,
        tier: 'Bronze', commuterId: '#' + Math.floor(Math.random() * 9000 + 1000),
        avatar: null,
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
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute bottom-20 -left-10 w-72 h-72 rounded-full bg-info/5 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,.15) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-16">
            <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center">
              <Bus size={20} className="text-navy-800" />
            </div>
            <span className="text-white font-bold text-lg">Commuter Rewards</span>
          </div>

          <h2 className="text-2xl font-bold text-white/70 leading-relaxed max-w-sm">
            The pulse of Lagos transit, rewarding your every move across the city's veins.
          </h2>
        </div>

        <div className="relative z-10 space-y-6">
          {[
            { icon: Shield, title: 'Unlock Rewards', desc: 'Convert your daily BRT and Rail miles into real value with our curated partner network.' },
            { icon: Wallet, title: 'Personalized Budgeting', desc: 'Smart insights into your transit spending patterns across all multimodal transport options.' },
            { icon: CheckCircle, title: 'Contributor Status', desc: 'Join an exclusive tier of Lagos commuters and influence future transit infrastructure.' },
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

        <div className="relative z-10 text-white/20 text-sm">
          © 2024 Lagos Transit Authority
        </div>
      </div>

      {/* Right Panel - Register Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
              <Bus size={18} className="text-navy-800" />
            </div>
            <span className="font-bold text-lg text-navy-800">Lagos Transit</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary mb-2">Create your account</h1>
          <p className="text-text-secondary text-sm mb-8">Join 50k+ daily commuters in Lagos today.</p>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="btn btn-outline justify-center py-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button className="btn btn-outline justify-center py-3">
              <span className="font-bold text-sm">iÓS</span>
              Apple
            </button>
          </div>

          <div className="divider mb-6">OR CONTINUE WITH EMAIL</div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-2">Full Name</label>
              <div className="input-group">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  className="input-field input-with-icon"
                  placeholder="Adebayo Mensah"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            </div>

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
              <label className="block text-sm font-semibold text-text-primary mb-2">Password</label>
              <div className="input-group">
                <Lock size={18} className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input-field input-with-icon pr-12"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-text-muted mt-1.5">Must be at least 8 characters long.</p>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-2 border-surface-muted accent-navy-800 mt-0.5"
                checked={form.terms}
                onChange={e => setForm({ ...form, terms: e.target.checked })}
                required
              />
              <span className="text-sm text-text-secondary">
                I agree to the <a href="#" className="font-bold text-text-primary hover:text-gold-600">Terms of Service</a> and{' '}
                <a href="#" className="font-bold text-text-primary hover:text-gold-600">Privacy Policy</a>.
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !form.terms}
              className="btn btn-gold btn-lg w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-navy-800/30 border-t-navy-800 rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                <>Create Account <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-text-secondary mt-8">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-text-primary hover:text-gold-600 transition-colors">
              Log in
            </Link>
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-12 pt-6 border-t border-surface-muted text-xs text-text-muted">
            <span>© 2024 Lagos Transit Authority</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-text-secondary">Help</a>
              <a href="#" className="hover:text-text-secondary">Privacy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
