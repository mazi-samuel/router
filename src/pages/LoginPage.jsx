import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Mail, Lock, Eye, EyeOff, Fingerprint, ArrowRight } from 'lucide-react';
import { authActions, uiActions } from '../store';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock user data
      const mockUser = {
        id: '1',
        name: email.split('@')[0],
        email,
        role: email.includes('worker') ? 'worker' : 'requester',
      };

      dispatch(authActions.setUser(mockUser));
      dispatch(authActions.setUserRole(mockUser.role));
      dispatch(uiActions.setNotification({
        type: 'success',
        title: 'Login Successful',
        message: `Welcome back, ${mockUser.name}!`
      }));

      setLoading(false);
      navigate(mockUser.role === 'worker' ? '/dashboard/worker' : '/dashboard/requester');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section with Blue Gradient */}
      <div className="bg-gradient-to-b from-[#505b92] to-[#505b92]/90 text-white py-8 px-4 sm:py-12">
        <div className="max-w-sm mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-[#505b92] font-bold text-lg">A</span>
            </div>
            <span className="text-xl font-bold">AnyWork</span>
          </div>

          {/* Welcome Text */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
              Welcome back
            </h1>
            <p className="text-base sm:text-lg opacity-90 leading-relaxed">
              Sign in to your account to access tasks and earn.
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="px-4 py-8 sm:py-12">
        <div className="w-full max-w-sm mx-auto bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#a73b00] focus:ring-2 focus:ring-orange-100 transition bg-gray-50"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-4 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#a73b00] focus:ring-2 focus:ring-orange-100 transition bg-gray-50"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#a73b00]" />
                <span className="text-gray-700">Remember me</span>
              </label>
              <Link to="#" className="text-[#a73b00] font-medium hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#a73b00] to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-orange-200 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-8">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm font-medium">or</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Biometric Option */}
          <button className="w-full py-4 border-2 border-gray-300 rounded-xl font-semibold text-gray-900 hover:border-[#a73b00] hover:bg-orange-50 transition flex items-center justify-center gap-3">
            <Fingerprint className="text-[#a73b00]" size={20} />
            Use Biometric
          </button>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-700">
              New to AnyWork?{' '}
              <Link to="/register" className="text-[#a73b00] font-bold hover:underline">
                Create account
              </Link>
            </p>
          </div>

          {/* Demo Credentials - Bottom */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-xs text-gray-500 font-medium mb-3 uppercase tracking-wide">Demo Credentials</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p><span className="font-semibold">Requester:</span> requester@demo.com</p>
              <p><span className="font-semibold">Worker:</span> worker@demo.com</p>
              <p><span className="font-semibold">Password:</span> password123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
