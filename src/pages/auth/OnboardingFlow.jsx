import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { ArrowLeft, ChevronDown, HelpCircle, ArrowRight, Fingerprint, Camera, MapPin, Shield, Star, Lock, Check } from 'lucide-react';

const steps = [
  { id: 'phone', title: "What's your phone number?", subtitle: "We'll send a verification code. No spam, ever." },
  { id: 'otp', title: 'Enter the code we sent you', subtitle: '' },
  { id: 'role', title: 'How will you use AnyWork?', subtitle: '' },
  { id: 'personal', title: 'Tell us about yourself', subtitle: '' },
  { id: 'location', title: 'Set your location', subtitle: 'So we can match you with nearby tasks.' },
  { id: 'id', title: 'Verify your identity', subtitle: 'For trust and safety on AnyWork.' },
  { id: 'skills', title: 'What are your skills?', subtitle: 'Help us match you with the right tasks.' },
  { id: 'pin', title: 'Create your security PIN', subtitle: 'You\'ll use this to confirm payments.' },
];

export default function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [role, setRole] = useState('requester');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', dob: '' });
  const [pin, setPin] = useState(['', '', '', '']);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const navigate = useNavigate();
  const { dispatch } = useApp();

  const progress = ((step + 1) / steps.length) * 100;
  const current = steps[step];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      dispatch({ type: 'LOGIN' });
      dispatch({ type: 'SET_ROLE', payload: role });
      dispatch({ type: 'UPDATE_USER', payload: { firstName: form.firstName || 'Tunde', lastName: form.lastName || 'Adebayo' } });
      navigate(role === 'worker' ? '/worker' : '/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
    else navigate('/welcome');
  };

  const allSkills = ['Plumbing', 'Electrical', 'Carpentry', 'Painting', 'Cleaning', 'Moving', 'Delivery', 'Cooking', 'Driving', 'Tech Support', 'HVAC', 'Generator Repair'];

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--surface)',
      display: 'flex', flexDirection: 'column',
      maxWidth: 480, margin: '0 auto', padding: '0 16px',
    }}>
      {/* Header */}
      <div style={{ padding: '16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={handleBack} style={{ padding: 8 }}>
          <ArrowLeft size={22} color="var(--on-surface)" />
        </button>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--primary)' }}>AnyWork</span>
        </div>
        <button style={{ padding: 8 }}>
          <HelpCircle size={22} color="var(--outline)" />
        </button>
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span className="label-sm">STEP {step + 1} OF {steps.length}</span>
          <span className="label-sm" style={{ color: 'var(--primary)' }}>{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Title */}
      <h1 className="headline-lg-mobile" style={{ marginTop: 20, marginBottom: 8 }}>{current.title}</h1>
      {current.subtitle && <p className="body-md" style={{ color: 'var(--outline)', marginBottom: 24 }}>{current.subtitle}</p>}

      {/* Step Content */}
      <div style={{ flex: 1, paddingTop: 8 }}>

        {/* Phone Entry */}
        {step === 0 && (
          <div>
            <div style={{
              display: 'flex', alignItems: 'center', border: '2px solid var(--primary)',
              borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: 16,
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '14px 16px',
                borderRight: '1px solid var(--outline-variant)', background: 'var(--surface-container-low)',
              }}>
                <span style={{ fontSize: 20 }}>🇳🇬</span>
                <span style={{ fontWeight: 600 }}>+234</span>
                <ChevronDown size={16} color="var(--outline)" />
              </div>
              <input
                type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                placeholder="0801 234 5678"
                style={{ flex: 1, padding: '14px 16px', border: 'none', fontSize: 16, background: 'transparent' }}
              />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--primary)', fontWeight: 500, fontSize: 14 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h10M7 12h10M7 17h4"/></svg>
              Have a referral code?
            </button>
          </div>
        )}

        {/* OTP */}
        {step === 1 && (
          <div>
            <p className="body-md" style={{ color: 'var(--outline)', marginBottom: 24 }}>
              Sent to +234 {phone || '0801 234 5678'} · <span style={{ color: 'var(--primary)', cursor: 'pointer' }}>Change</span>
            </p>
            <div className="otp-container" style={{ marginBottom: 24 }}>
              {[4, 8, 2, 1, '', ''].map((digit, i) => (
                <div key={i} className={`otp-digit ${digit === '' ? (i === 4 ? 'otp-digit-active' : 'otp-digit-empty') : ''}`}>
                  {digit}
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: 'var(--outline)', fontSize: 14 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              Resend code in 0:42
            </div>
            <div style={{
              marginTop: 32, padding: 16, borderRadius: 'var(--radius-md)',
              background: 'var(--error-container)', display: 'flex', gap: 12,
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--error)" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <p style={{ fontSize: 13, color: 'var(--on-error-container)', lineHeight: '20px' }}>
                For your security, never share this code with anyone. Our employees will never ask for your verification code.
              </p>
            </div>
          </div>
        )}

        {/* Role Selection */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { value: 'requester', icon: '👤', title: 'I need help', desc: 'Post any task and get it done fast', tags: ['Errands', 'Repairs', 'Delivery'] },
              { value: 'worker', icon: '💼', title: 'I want to work', desc: 'Accept nearby tasks and earn money', tags: ['Flexible', 'Instant pay'] },
            ].map((opt) => (
              <button key={opt.value} onClick={() => setRole(opt.value)} style={{
                padding: 24, borderRadius: 'var(--radius-xl)', textAlign: 'left',
                border: `2px solid ${role === opt.value ? 'var(--primary)' : 'var(--outline-variant)'}`,
                background: role === opt.value ? 'var(--primary-fixed)' : 'var(--surface-container-lowest)',
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, fontSize: 22,
                    background: role === opt.value ? 'var(--primary)' : 'var(--surface-container-high)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{opt.icon}</div>
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%',
                    border: `2px solid ${role === opt.value ? 'var(--primary)' : 'var(--outline-variant)'}`,
                    background: role === opt.value ? 'var(--primary)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {role === opt.value && <Check size={14} color="white" />}
                  </div>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, marginBottom: 4 }}>{opt.title}</h3>
                <p className="body-sm" style={{ color: 'var(--outline)', marginBottom: 12 }}>{opt.desc}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {opt.tags.map(t => (
                    <span key={t} className="chip" style={{ padding: '4px 12px', fontSize: 12, cursor: 'default' }}>{t}</span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Personal Info */}
        {step === 3 && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div className="avatar avatar-2xl" style={{ margin: '0 auto 12px', background: 'var(--surface-container)', position: 'relative' }}>
                <span style={{ fontSize: 40 }}>👤</span>
                <div style={{
                  position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: '50%',
                  background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Camera size={16} color="white" />
                </div>
              </div>
            </div>
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label">First name</label>
              <input className="input-field" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="Aisha" />
            </div>
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label">Last name</label>
              <input className="input-field" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Okonkwo" />
            </div>
            <div className="input-group" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="input-label">Email</label>
                <span className="label-sm" style={{ color: 'var(--outline)', textTransform: 'uppercase' }}>Optional</span>
              </div>
              <input className="input-field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="aisha.o@gmail.com" />
            </div>
            <div className="input-group">
              <label className="input-label">Date of birth</label>
              <input className="input-field" type="text" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} placeholder="15 / 03 / 1999" />
            </div>
          </div>
        )}

        {/* Location */}
        {step === 4 && (
          <div>
            <div style={{
              borderRadius: 'var(--radius-xl)', overflow: 'hidden',
              background: '#e8e4de', height: 200, position: 'relative', marginBottom: 24,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div className="map-grid" style={{ opacity: 0.1, background: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
              <MapPin size={40} color="var(--primary)" />
            </div>
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label">Your Area</label>
              <input className="input-field" placeholder="e.g. Lekki Phase 1, Lagos" />
            </div>
            <button className="btn btn-outline btn-full" style={{ gap: 8 }}>
              <MapPin size={18} /> Use Current Location
            </button>
          </div>
        )}

        {/* ID Verification */}
        {step === 5 && (
          <div>
            <div style={{
              padding: 20, borderRadius: 'var(--radius-xl)', border: '2px dashed var(--outline-variant)',
              textAlign: 'center', marginBottom: 24, background: 'var(--surface-container-low)',
            }}>
              <Shield size={40} color="var(--secondary)" style={{ marginBottom: 12 }} />
              <h4 className="headline-sm" style={{ marginBottom: 4 }}>Upload Government ID</h4>
              <p className="body-sm" style={{ color: 'var(--outline)' }}>NIN Slip, Voter's Card, or International Passport</p>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>Choose File</button>
            </div>
            <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--info-bg)' }}>
              <p className="body-sm" style={{ color: 'var(--tertiary)' }}>🔒 Your ID is encrypted and only used for verification. We never share your documents.</p>
            </div>
          </div>
        )}

        {/* Skills */}
        {step === 6 && (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {allSkills.map(skill => (
                <button key={skill} className={`chip ${selectedSkills.includes(skill) ? 'chip-active' : ''}`}
                  onClick={() => setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill])}
                >
                  {skill}
                </button>
              ))}
            </div>
            {selectedSkills.length > 0 && (
              <p className="body-sm" style={{ marginTop: 16, color: 'var(--success)' }}>
                ✓ {selectedSkills.length} skill{selectedSkills.length > 1 ? 's' : ''} selected
              </p>
            )}
          </div>
        )}

        {/* PIN */}
        {step === 7 && (
          <div style={{ textAlign: 'center' }}>
            <Lock size={48} color="var(--secondary)" style={{ marginBottom: 24 }} />
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 24 }}>
              {[0, 1, 2, 3].map(i => (
                <div key={i} style={{
                  width: 56, height: 56, borderRadius: '50%', border: '2px solid var(--outline-variant)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 24, fontFamily: 'var(--font-display)', fontWeight: 700,
                  background: pin[i] ? 'var(--secondary)' : 'transparent',
                  color: pin[i] ? 'white' : 'var(--outline)',
                }}>
                  {pin[i] ? '•' : ''}
                </div>
              ))}
            </div>
            {/* Number pad */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, maxWidth: 280, margin: '0 auto' }}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((num, i) => (
                <button key={i} onClick={() => {
                  if (num === '⌫') setPin(prev => { const n = [...prev]; const idx = n.findLastIndex(v => v !== ''); if (idx >= 0) n[idx] = ''; return n; });
                  else if (num !== '') setPin(prev => { const n = [...prev]; const idx = n.findIndex(v => v === ''); if (idx >= 0) n[idx] = String(num); return n; });
                }} style={{
                  padding: 16, borderRadius: 'var(--radius-md)',
                  background: num === '' ? 'transparent' : 'var(--surface-container)',
                  fontSize: 22, fontWeight: 600, fontFamily: 'var(--font-display)',
                  visibility: num === '' ? 'hidden' : 'visible',
                }}>
                  {num}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div style={{ padding: '16px 0 32px' }}>
        <button className="btn btn-primary btn-lg btn-full" onClick={handleNext} style={{ marginBottom: 12 }}>
          {step === steps.length - 1 ? 'Complete Setup' : 'Continue'}
          {step < steps.length - 1 && <ArrowRight size={20} />}
        </button>
        {step === 0 && (
          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--outline)' }}>
            Already have an account? <Link to="/auth/login" style={{ color: 'var(--secondary)', fontWeight: 600 }}>Log in</Link>
          </p>
        )}
      </div>
    </div>
  );
}
