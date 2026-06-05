import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff, ChevronRight, Briefcase, TrendingUp, ArrowRight } from 'lucide-react';
import { authActions, uiActions } from '../store';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') || 'requester';
  
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(initialRole);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      dispatch(uiActions.setNotification({
        type: 'error',
        title: 'Password Mismatch',
        message: 'Passwords do not match'
      }));
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        role,
      };

      dispatch(authActions.setUser(mockUser));
      dispatch(authActions.setUserRole(role));
      dispatch(uiActions.setNotification({
        type: 'success',
        title: 'Registration Successful',
        message: `Welcome to AnyWork, ${formData.name}!`
      }));

      setLoading(false);
      navigate('/onboarding');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      {step === 1 ? (
        <>
          {/* Header */}
          <div className="bg-gradient-to-b from-[#505b92] to-[#505b92]/90 text-white py-12 px-4">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-[#505b92] font-bold text-lg">A</span>
                </div>
                <span className="text-xl font-bold">AnyWork</span>
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 leading-tight">
                  Join AnyWork
                </h1>
                <p className="text-lg opacity-90">Choose how you want to use AnyWork</p>
              </div>
            </div>
          </div>

          {/* Role Selection Cards */}
          <div className="px-4 py-12">
            <div className="max-w-2xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* I Need Help - Requester */}
                <button
                  onClick={() => handleRoleSelect('requester')}
                  className="group p-8 rounded-2xl border-2 border-gray-200 hover:border-[#a73b00] hover:bg-orange-50 transition-all duration-300 text-left transform hover:scale-105"
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#a73b00] to-orange-600 rounded-xl flex items-center justify-center text-white mb-4">
                      <Briefcase size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">I Need Help</h3>
                    <p className="text-gray-600">Post tasks and hire skilled professionals to get things done</p>
                  </div>
                  
                  <ul className="space-y-2 mb-6 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <ChevronRight size={16} className="text-[#a73b00]" />
                      Post any task
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight size={16} className="text-[#a73b00]" />
                      Receive offers
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight size={16} className="text-[#a73b00]" />
                      Pay securely
                    </li>
                  </ul>

                  <div className="flex items-center gap-2 text-[#a73b00] font-semibold group-hover:gap-3 transition-all">
                    Continue
                    <ArrowRight size={20} />
                  </div>
                </button>

                {/* I Want to Earn - Worker */}
                <button
                  onClick={() => handleRoleSelect('worker')}
                  className="group p-8 rounded-2xl border-2 border-gray-200 hover:border-[#006496] hover:bg-blue-50 transition-all duration-300 text-left transform hover:scale-105"
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#006496] to-cyan-600 rounded-xl flex items-center justify-center text-white mb-4">
                      <TrendingUp size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">I Want to Earn</h3>
                    <p className="text-gray-600">Find tasks, offer your skills, and earn money on your own schedule</p>
                  </div>
                  
                  <ul className="space-y-2 mb-6 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <ChevronRight size={16} className="text-[#006496]" />
                      Browse tasks
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight size={16} className="text-[#006496]" />
                      Submit offers
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight size={16} className="text-[#006496]" />
                      Earn & withdraw
                    </li>
                  </ul>

                  <div className="flex items-center gap-2 text-[#006496] font-semibold group-hover:gap-3 transition-all">
                    Continue
                    <ArrowRight size={20} />
                  </div>
                </button>
              </div>

              {/* Login Link */}
              <div className="text-center">
                <p className="text-gray-700">
                  Already have an account?{' '}
                  <Link to="/login" className="text-[#a73b00] font-bold hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Header */}
          <div className="bg-gradient-to-b from-[#505b92] to-[#505b92]/90 text-white py-8 px-4">
            <div className="max-w-sm mx-auto">
              <button
                onClick={() => setStep(1)}
                className="text-sm font-medium opacity-90 hover:opacity-100 mb-4 flex items-center gap-1"
              >
                ← Back
              </button>
              <div>
                <div className="inline-block px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium mb-4">
                  Step 2 of 2
                </div>
                <h1 className="text-3xl sm:text-4xl font-black leading-tight">
                  {role === 'requester' ? 'Create Requester Account' : 'Create Worker Account'}
                </h1>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="px-4 py-12">
            <div className="max-w-sm mx-auto">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#a73b00] focus:ring-2 focus:ring-orange-100 transition bg-gray-50"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#a73b00] focus:ring-2 focus:ring-orange-100 transition bg-gray-50"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+234 800 000 0000"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#a73b00] focus:ring-2 focus:ring-orange-100 transition bg-gray-50"
                      required
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Lagos, Nigeria"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#a73b00] focus:ring-2 focus:ring-orange-100 transition bg-gray-50"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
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

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#a73b00] focus:ring-2 focus:ring-orange-100 transition bg-gray-50"
                      required
                    />
                  </div>
                </div>

                {/* Create Account Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#a73b00] to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-orange-200 transition-all duration-300 disabled:opacity-50 mt-8"
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>

              {/* Terms */}
              <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
                <p>
                  By signing up, you agree to our{' '}
                  <Link to="#" className="text-[#a73b00] hover:underline font-medium">
                    Terms of Service
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
