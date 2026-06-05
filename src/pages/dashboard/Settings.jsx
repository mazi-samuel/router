import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { walletActions } from '../../store';
import { Settings as SettingsIcon, Wallet, Route, Bus, Compass, Save, Home, Briefcase } from 'lucide-react';

const transportModeOptions = [
  { id: 'brt', name: 'BRT', icon: '🚌', selected: true },
  { id: 'danfo', name: 'Danfo', icon: '🚐', selected: true },
  { id: 'ferry', name: 'Ferry', icon: '⛴️', selected: false },
  { id: 'keke', name: 'Keke', icon: '🛺', selected: true },
];

export default function SettingsPage() {
  const dispatch = useDispatch();
  const wallet = useSelector(s => s.wallet);
  const [budget, setBudget] = useState(wallet.monthlyBudget);
  const [alertsEnabled, setAlertsEnabled] = useState(wallet.budgetAlerts);
  const [homeAddress, setHomeAddress] = useState('Yaba, Lagos');
  const [workAddress, setWorkAddress] = useState('Victoria Island, Lagos');
  const [strategy, setStrategy] = useState(50); // 0 = save money, 100 = save time
  const [modes, setModes] = useState(transportModeOptions);

  const toggleMode = (id) => {
    setModes(modes.map(m => m.id === id ? { ...m, selected: !m.selected } : m));
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary">Budget & Preferences</h1>
        <p className="text-text-secondary text-sm mt-1">Configure your daily commute optimization and spending limits.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Monthly Budget */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                <Wallet size={18} className="text-gold-600" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Monthly Transport Budget</h3>
            </div>
            <div className="mb-5">
              <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 block">Target Monthly Spend (NGN)</label>
              <div className="input-group">
                <span className="input-icon font-bold text-text-primary">₦</span>
                <input
                  type="number"
                  className="input-field input-with-icon text-lg font-bold"
                  value={budget}
                  onChange={e => setBudget(Number(e.target.value))}
                />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-surface rounded-xl">
              <div>
                <p className="font-semibold text-sm text-text-primary">Budget Alerts</p>
                <p className="text-xs text-text-muted mt-0.5">Notify me when I reach <strong>80%</strong> of my monthly limit.</p>
              </div>
              <button
                className={`toggle ${alertsEnabled ? 'toggle-active' : ''}`}
                onClick={() => setAlertsEnabled(!alertsEnabled)}
              >
                <div className="toggle-knob" />
              </button>
            </div>
          </div>

          {/* Daily Route Setup */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                <Route size={18} className="text-gold-600" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Daily Route Setup</h3>
            </div>
            <div className="relative space-y-4 pl-6">
              {/* Timeline line */}
              <div className="absolute left-[7px] top-4 bottom-4 w-0.5 border-l-2 border-dashed border-surface-muted" />
              <div className="relative">
                <div className="absolute -left-6 top-2 w-4 h-4 rounded-full border-3 border-navy-800 bg-white z-10" />
                <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 block">HOME (ORIGIN)</label>
                <div className="input-group">
                  <Home size={16} className="input-icon" />
                  <input className="input-field input-with-icon" value={homeAddress} onChange={e => setHomeAddress(e.target.value)} />
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-6 top-2 w-4 h-4 rounded-full border-3 border-gold bg-white z-10" />
                <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 block">WORK (DESTINATION)</label>
                <div className="input-group">
                  <Briefcase size={16} className="input-icon" />
                  <input className="input-field input-with-icon" value={workAddress} onChange={e => setWorkAddress(e.target.value)} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Commute Strategy */}
          <div className="card-navy rounded-2xl p-5">
            <h3 className="font-bold text-white mb-2">Commute Strategy</h3>
            <p className="text-white/50 text-xs mb-5">How should we prioritize your daily routes?</p>
            <div className="flex items-center justify-between mb-4">
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-1">
                  <Wallet size={18} className="text-gold" />
                </div>
                <span className="text-xs text-white/60">Save Money</span>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-1">
                  <Compass size={18} className="text-gold" />
                </div>
                <span className="text-xs text-white/60">Save Time</span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={strategy}
              onChange={e => setStrategy(Number(e.target.value))}
              className="w-full accent-gold h-2 rounded-full appearance-none bg-white/10 cursor-pointer"
            />
            <p className="text-center text-sm font-semibold text-white mt-3">
              {strategy <= 33 ? 'Save Money' : strategy >= 67 ? 'Save Time' : 'Balanced Approach'}
            </p>
          </div>

          {/* Transport Modes */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Bus size={16} className="text-navy-800" />
              <h3 className="font-bold text-text-primary">Transport Modes</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {modes.map(mode => (
                <button
                  key={mode.id}
                  className={`p-4 rounded-xl text-center transition-all ${mode.selected ? 'bg-gold/10 border-2 border-gold' : 'bg-surface border-2 border-transparent hover:border-surface-muted'}`}
                  onClick={() => toggleMode(mode.id)}
                >
                  <span className="text-2xl block mb-1">{mode.icon}</span>
                  <span className={`text-sm font-semibold ${mode.selected ? 'text-navy-800' : 'text-text-muted'}`}>{mode.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button className="btn btn-outline w-full justify-center py-3" onClick={() => dispatch(walletActions.setMonthlyBudget(budget))}>
            <Save size={16} />
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
