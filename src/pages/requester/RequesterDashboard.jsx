import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { MapPin, Wrench, Car, Package, Sparkles, Zap, Plus, Search, Clock } from 'lucide-react';

export default function RequesterDashboard() {
  const { state } = useApp();
  const [showPostTask, setShowPostTask] = useState(false);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, height: 'calc(100vh - var(--topbar-height) - 48px)' }}>
      {/* Map Area */}
      <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
        <div className="map-dark" style={{ position: 'absolute', inset: 0 }}>
          <div className="map-grid" />
          {/* Map pins */}
          <div className="map-pin map-pin-primary" style={{ top: '48%', left: '52%' }} />
          <div className="map-pin map-pin-worker" style={{ top: '28%', left: '65%' }} />
          <div className="map-pin map-pin-worker" style={{ top: '40%', left: '35%' }} />
          <div className="map-pin map-pin-worker" style={{ top: '70%', left: '55%' }} />
          <div className="map-pin map-pin-success" style={{ top: '60%', left: '75%' }} />
        </div>

        {/* Category Icons */}
        <div style={{
          position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 12,
        }}>
          {[
            { icon: Wrench, label: 'PLUMBER' },
            { icon: Car, label: 'DRIVER' },
            { icon: Package, label: 'ERRAND' },
            { icon: Sparkles, label: 'CLEANER' },
            { icon: Zap, label: 'ELECTRICIAN' },
          ].map((cat, i) => (
            <button key={i} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              padding: '16px 20px', borderRadius: 'var(--radius-xl)',
              background: i === 0 ? 'var(--primary-fixed)' : 'var(--surface-container-lowest)',
              border: '1px solid var(--outline-variant)',
              cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: 'var(--shadow-md)',
            }}>
              <cat.icon size={22} color={i === 0 ? 'var(--primary)' : 'var(--on-surface-variant)'} />
              <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 500, letterSpacing: '0.05em' }}>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Post Task FAB */}
        <button onClick={() => setShowPostTask(true)} className="btn btn-primary-container" style={{
          position: 'absolute', bottom: 24, right: 24,
          padding: '14px 28px', fontSize: 16, fontWeight: 600,
          boxShadow: 'var(--shadow-lg)',
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20V4M4 12h16M20 7l-3 3"/></svg>
          Post Any Task
        </button>
      </div>

      {/* Right Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: 'var(--primary)' }}>Active Tasks</h3>

        {/* Active Task Card */}
        <div className="card card-elevated" style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', top: 16, right: 16 }}>
            <div className="broadcast-pulse" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--primary-fixed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={20} color="var(--primary)" />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: 16 }}>Urgent Delivery</h4>
              <span className="body-sm" style={{ color: 'var(--outline)' }}>Ikeja, Lagos</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 16, borderBottom: '2px solid var(--primary)', width: 'fit-content' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--primary)', paddingBottom: 8 }}>Finding Workers</span>
            <span className="label-sm" style={{ color: 'var(--outline)', paddingBottom: 8 }}>12 Available</span>
          </div>

          {/* Worker list */}
          {[
            { name: 'Kemi O.', rating: 4.9, reviews: 124, price: '₦2,500' },
            { name: 'Chidi A.', rating: 4.8, reviews: 82, price: '₦3,000' },
          ].map((w, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < 1 ? '1px solid var(--surface-container-high)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar avatar-sm" style={{ background: ['#e76f51', '#2a9d8f'][i], color: 'white' }}>
                  {w.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{w.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--outline)' }}>
                    <span style={{ color: 'var(--warning)' }}>★</span> {w.rating} ({w.reviews})
                  </div>
                </div>
              </div>
              <span className="price-display" style={{ color: 'var(--primary)', fontSize: 16 }}>{w.price}</span>
            </div>
          ))}
        </div>

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="card card-flat" style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--secondary-fixed)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>42</div>
            <div className="label-sm" style={{ color: 'var(--outline)' }}>COMPLETED</div>
          </div>
          <div className="card card-flat" style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--tertiary-fixed)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--tertiary)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700 }}>₦150k</div>
            <div className="label-sm" style={{ color: 'var(--outline)' }}>SPENT</div>
          </div>
        </div>

        {/* View History */}
        <div className="card card-flat" style={{ textAlign: 'center', padding: 20 }}>
          <Clock size={28} color="var(--outline)" style={{ marginBottom: 8 }} />
          <p className="body-sm" style={{ color: 'var(--outline)', marginBottom: 8 }}>Looking for older tasks?</p>
          <a href="#" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 14 }}>View History</a>
        </div>
      </div>

      {/* Post Task Modal */}
      {showPostTask && (
        <div className="modal-overlay" onClick={() => setShowPostTask(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <PostTaskContent onClose={() => setShowPostTask(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

function PostTaskContent({ onClose }) {
  const [category, setCategory] = useState('Plumbing');
  const [when, setWhen] = useState('now');
  const [budget, setBudget] = useState(2500);

  const categories = [
    { name: 'Plumbing', icon: '🔧' },
    { name: 'Repair', icon: '🔩' },
    { name: 'Electrical', icon: '⚡' },
    { name: 'Cleaning', icon: '🏠' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div>
          <h2 className="headline-md">Post a New Task</h2>
          <p className="body-sm" style={{ color: 'var(--outline)' }}>Describe what you need and get offers instantly.</p>
        </div>
        <button onClick={onClose} style={{ padding: 8 }}>✕</button>
      </div>

      <div className="input-group" style={{ marginTop: 24 }}>
        <label className="label-sm">WHAT DO YOU NEED?</label>
        <textarea className="textarea-field" placeholder="Fix my leaking pipe..." rows={3} />
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
        {categories.map(c => (
          <button key={c.name} className={`chip ${category === c.name ? 'chip-active' : ''}`}
            onClick={() => setCategory(c.name)}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
        <div>
          <label className="label-sm">WHEN?</label>
          <div style={{ display: 'flex', marginTop: 8, borderRadius: 'var(--radius-full)', overflow: 'hidden', border: '1px solid var(--outline-variant)' }}>
            <button onClick={() => setWhen('now')} style={{
              flex: 1, padding: '10px 16px', fontSize: 14, fontWeight: 500,
              background: when === 'now' ? 'var(--primary-fixed)' : 'transparent',
              color: when === 'now' ? 'var(--primary)' : 'var(--outline)',
            }}>Now</button>
            <button onClick={() => setWhen('schedule')} style={{
              flex: 1, padding: '10px 16px', fontSize: 14, fontWeight: 500,
              background: when === 'schedule' ? 'var(--primary-fixed)' : 'transparent',
              color: when === 'schedule' ? 'var(--primary)' : 'var(--outline)',
            }}>Schedule</button>
          </div>
        </div>
        <div>
          <label className="label-sm">WHERE?</label>
          <div style={{
            marginTop: 8, borderRadius: 'var(--radius-md)', overflow: 'hidden',
            background: '#1a2e3e', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: 'white', fontSize: 13, fontWeight: 500 }}>Victoria Island, Lagos</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label className="label-sm">ESTIMATED BUDGET</label>
          <span className="price-display" style={{ color: 'var(--primary)' }}>₦{budget.toLocaleString()}</span>
        </div>
        <input type="range" min={500} max={5000} step={100} value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          style={{ width: '100%', marginTop: 12, accentColor: 'var(--primary)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
          <span className="label-sm" style={{ color: 'var(--outline)' }}>₦500</span>
          <span className="label-sm" style={{ color: 'var(--outline)' }}>₦2,500</span>
          <span className="label-sm" style={{ color: 'var(--outline)' }}>₦5,000+</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 24, padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'var(--secondary-fixed)' }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }} />
        <span className="body-sm" style={{ fontFamily: 'var(--font-mono)' }}>12 workers nearby and active now</span>
      </div>

      <button className="btn btn-primary btn-lg btn-full" style={{ marginTop: 20, gap: 8 }}>
        Broadcast Task <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
      </button>
    </div>
  );
}
