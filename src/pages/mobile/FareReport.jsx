import React, { useState } from 'react';
import { ArrowLeft, Send, CheckCircle, Shield, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FareReport() {
  const [mode, setMode] = useState('Danfo');
  const [fare, setFare] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-navy-800 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 bg-success/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <CheckCircle size={48} className="text-success" />
        </div>
        <h1 className="text-2xl font-extrabold text-white mb-2">Report Submitted!</h1>
        <p className="text-white/70 text-sm mb-8">
          Thank you for helping keep Lagos transit pricing transparent. You earned <span className="text-gold font-bold">50 pts</span>.
        </p>
        <button onClick={() => setSubmitted(false)} className="btn btn-gold w-full py-4 text-base font-bold rounded-xl mb-4">
          Report Another Fare
        </button>
        <Link to="/explore" className="btn bg-white/10 text-white w-full py-4 text-base font-bold rounded-xl">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pb-24 animate-fade-in">
      {/* Header */}
      <div className="bg-surface-white px-4 pt-12 pb-4 shadow-sm flex items-center gap-3 sticky top-0 z-20">
        <Link to="/explore" className="text-text-primary hover:text-navy-800">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-bold text-text-primary">Report Fare</h1>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-info/10 border border-info/20 rounded-xl p-4 flex gap-3">
          <Shield size={20} className="text-info shrink-0" />
          <p className="text-xs text-info-dark/90 leading-relaxed">
            Community reports help us track surge pricing and unauthorized fare hikes. Your reports are anonymous.
          </p>
        </div>

        {/* Route Details */}
        <div className="bg-surface-white rounded-2xl p-5 shadow-card space-y-4">
          <h3 className="font-bold text-text-primary mb-2">Route Details</h3>
          
          <div>
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2 block">FROM</label>
            <input className="input-field bg-surface" placeholder="e.g. Yaba" />
          </div>
          <div>
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2 block">TO</label>
            <input className="input-field bg-surface" placeholder="e.g. Obalende" />
          </div>

          <div>
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2 block mt-4">TRANSPORT MODE</label>
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
              {['Danfo', 'BRT', 'Keke', 'Ferry', 'Rail'].map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                    mode === m ? 'bg-navy-800 text-white' : 'bg-surface text-text-secondary border border-surface-muted'
                  }`}
                >
                  {m === 'Danfo' ? '🚐 ' : m === 'BRT' ? '🚌 ' : m === 'Keke' ? '🛺 ' : m === 'Ferry' ? '⛴️ ' : '🚃 '}
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Fare Input */}
        <div className="bg-surface-white rounded-2xl p-5 shadow-card">
          <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 block">ACTUAL FARE PAID</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-text-primary">₦</span>
            <input 
              type="number" 
              className="w-full bg-surface border-none rounded-xl py-4 pl-10 pr-4 text-2xl font-extrabold focus:ring-2 focus:ring-gold"
              placeholder="0"
              value={fare}
              onChange={e => setFare(e.target.value)}
            />
          </div>
          
          <label className="flex items-center gap-3 mt-4 p-3 bg-surface rounded-xl cursor-pointer">
            <input type="checkbox" className="w-5 h-5 rounded border-2 border-surface-muted accent-danger" />
            <span className="text-sm font-bold text-text-primary">It was raining / bad weather</span>
          </label>
        </div>

      </div>

      {/* Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface-white border-t border-surface-dim shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50">
        <button 
          onClick={() => setSubmitted(true)}
          className="btn btn-navy w-full py-4 text-base justify-center rounded-xl font-bold shadow-elevated"
          disabled={!fare}
        >
          Submit Report <Send size={18} className="ml-2" />
        </button>
      </div>
    </div>
  );
}
