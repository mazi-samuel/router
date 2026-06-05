import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Shield, Star, Zap, CheckCircle, Wrench, Truck, Home as HomeIcon, Monitor, ChevronRight, Send } from 'lucide-react';

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)' }}>
      {/* Navigation */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 40px', background: 'var(--surface-container-lowest)',
        position: 'sticky', top: 0, zIndex: 50,
        borderBottom: '1px solid var(--outline-variant)',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--primary)' }}>AnyWork</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <a href="#home" style={{ fontWeight: 600, fontSize: 14, borderBottom: '2px solid var(--on-surface)', paddingBottom: 4 }}>Home</a>
          <a href="#categories" style={{ fontSize: 14, color: 'var(--outline)' }}>Browse Tasks</a>
          <a href="#how" style={{ fontSize: 14, color: 'var(--outline)' }}>How it Works</a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="topbar-icon-btn" style={{ width: 36, height: 36 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </button>
          <Link to="/welcome" className="avatar avatar-sm" style={{ background: 'var(--inverse-surface)', color: 'var(--inverse-on-surface)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{
        padding: '80px 40px 60px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 60, maxWidth: 1280, margin: '0 auto', alignItems: 'center',
      }}>
        <div>
          <div className="badge badge-primary" style={{ marginBottom: 20 }}>
            <div className="broadcast-pulse" style={{ width: 8, height: 8 }} />
            <span style={{ fontSize: 11 }}>LIVE IN LAGOS</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 700, lineHeight: '56px', letterSpacing: '-0.02em', marginBottom: 20 }}>
            Anything you need.<br />Anyone near you.<br />
            <span style={{ color: 'var(--primary)' }}>Right now.</span>
          </h1>
          <p className="body-lg" style={{ color: 'var(--outline)', marginBottom: 32, maxWidth: 420 }}>
            Post any task and get matched to a skilled worker in your neighbourhood within minutes. From plumbers to personal assistants.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link to="/welcome" className="btn btn-primary" style={{ gap: 8 }}>
              Post a Task <ArrowRight size={18} />
            </Link>
            <Link to="/welcome" className="btn btn-outline">Start Earning</Link>
          </div>
        </div>

        {/* Phone Mockup */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 280, borderRadius: 32, background: 'var(--surface-container)',
            padding: 12, boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--outline-variant)',
          }}>
            <div style={{ borderRadius: 24, overflow: 'hidden', background: '#1a1a2e', minHeight: 400, position: 'relative' }}>
              {/* Map mockup */}
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                <div className="map-grid" />
              </div>
              <div style={{ padding: 16, position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
                  <MapPin size={14} color="var(--primary-container)" />
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>Finding Workers...</span>
                </div>
                {/* Task cards floating */}
                {[
                  { title: 'Kitchen Sink Repair', price: '₦3,500', time: '2 min' },
                  { title: 'Inverter Setup', price: '₦8,000', time: 'Latest Offer' },
                ].map((task, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: '10px 14px',
                    marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--on-surface)' }}>{task.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--outline)', fontFamily: 'var(--font-mono)' }}>{task.time}</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14, color: 'var(--primary)' }}>{task.price}</div>
                  </div>
                ))}
              </div>
              {/* Map pin */}
              <div style={{ position: 'absolute', top: '55%', left: '55%' }}>
                <div className="map-pin map-pin-primary" />
              </div>
              <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)' }}>
                <div className="btn btn-primary-container btn-sm" style={{ fontSize: 12 }}>Broadcast Now</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section id="categories" style={{ padding: '80px 40px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 32 }}>
          <div>
            <h2 className="headline-lg">Popular in your area</h2>
            <p className="body-md" style={{ color: 'var(--outline)', marginTop: 4 }}>Verified experts ready to help right now.</p>
          </div>
          <a href="#" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}>
            See all categories <ChevronRight size={16} />
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200, 1fr))', gap: 16 }}>
          {[
            { name: 'Skilled Electricians', icon: Zap, bg: 'linear-gradient(135deg, #f5f0ec, #ebe3da)', featured: true, desc: 'Instant matching for repairs and solar installation.' },
            { name: 'Moving & Logistics', icon: Truck, bg: 'var(--secondary-fixed)' },
            { name: 'House Cleaning', icon: HomeIcon, bg: 'var(--surface-container-high)' },
            { name: 'Tech Support', icon: Monitor, bg: 'var(--primary-fixed)' },
          ].map((cat, i) => (
            <div key={i} className="card card-elevated" style={{
              padding: i === 0 ? '24px' : '20px',
              background: cat.bg || 'white',
              gridRow: i === 0 ? 'span 2' : undefined,
              cursor: 'pointer',
              display: 'flex', flexDirection: 'column', gap: 12, minHeight: i === 0 ? 240 : 120,
              justifyContent: 'flex-end',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: i === 0 ? 'var(--secondary-container)' : 'rgba(0,0,0,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <cat.icon size={20} color={i === 0 ? 'var(--secondary)' : 'var(--on-surface)'} />
              </div>
              {i === 0 && <span className="badge badge-active" style={{ alignSelf: 'flex-start', fontSize: 10 }}>MOST REQUESTED</span>}
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: i === 0 ? 20 : 15 }}>{cat.name}</h3>
                {cat.desc && <p className="body-sm" style={{ color: 'var(--outline)', marginTop: 4 }}>{cat.desc}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how" style={{ padding: '80px 40px', maxWidth: 1280, margin: '0 auto', textAlign: 'center' }}>
        <h2 className="headline-lg">How AnyWork works</h2>
        <p className="body-md" style={{ color: 'var(--outline)', marginTop: 8, marginBottom: 48 }}>Simplified hiring for the busy Nigerian professional.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
          {[
            { icon: ClipboardList, title: '1. Post a Task', desc: 'Describe what you need, set your budget, and post it to the community.' },
            { icon: Zap, title: '2. Get Matched', desc: 'Nearby workers apply instantly. Review their profiles, ratings, and choose the best fit.' },
            { icon: CheckCircle, title: '3. Secure Completion', desc: 'Funds are held in escrow until you\'re happy with the work. Pay with ease.' },
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%', background: 'var(--surface-container)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <step.icon size={28} color="var(--on-surface)" />
              </div>
              <h3 className="headline-sm">{step.title}</h3>
              <p className="body-sm" style={{ color: 'var(--outline)', maxWidth: 280 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Section */}
      <section style={{
        margin: '0 40px', borderRadius: 'var(--radius-xl)', overflow: 'hidden',
        background: 'var(--inverse-surface)', color: 'var(--inverse-on-surface)',
        padding: '64px 48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center',
        maxWidth: 1280, marginLeft: 'auto', marginRight: 'auto',
      }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, lineHeight: '40px', marginBottom: 32 }}>
            Your Safety is Our Priority
          </h2>
          {[
            { icon: Shield, title: 'Escrow Payments', desc: 'Payment is only released to the worker when you confirm the job is done perfectly.' },
            { icon: CheckCircle, title: 'Identity Verification', desc: 'We verify every worker\'s identity using NIN and local reference checks.' },
            { icon: Star, title: 'Real-time Ratings', desc: 'Detailed community feedback ensures high quality and accountability for every task.' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                background: 'rgba(167, 59, 0, 0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <item.icon size={20} color="var(--primary-container)" />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{item.title}</h4>
                <p style={{ fontSize: 14, opacity: 0.7, lineHeight: '22px' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{
            borderRadius: 24, overflow: 'hidden', background: 'linear-gradient(135deg, #2a1f1a, #1a1a2e)',
            height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <CheckCircle size={80} color="var(--success)" style={{ opacity: 0.3 }} />
          </div>
          <div style={{
            position: 'absolute', bottom: -16, left: 16, right: 16,
            background: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: '16px 20px',
            color: 'var(--on-surface)',
          }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: '20px', fontStyle: 'italic' }}>
              "I found a verified plumber in 10 minutes for my leak in Yaba. The escrow system gave me total peace of mind."
            </p>
            <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>— Tunde A.</span>
              <span className="badge badge-active" style={{ fontSize: 9 }}>HOMEOWNER</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        margin: '80px auto', maxWidth: 1280, padding: '0 40px',
      }}>
        <div style={{
          background: 'var(--primary)', borderRadius: 'var(--radius-2xl)',
          padding: '64px 48px', textAlign: 'center', color: 'white',
        }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 36, lineHeight: '44px', marginBottom: 16 }}>
            Get Anything Done, Anywhere in Lagos.
          </h2>
          <p style={{ fontSize: 16, opacity: 0.85, marginBottom: 32 }}>
            Download the app today and join over 50,000 Lagosians getting work done every single day.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <button className="btn" style={{ background: '#000', color: '#fff', gap: 10 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              Download on the App Store
            </button>
            <button className="btn" style={{ background: '#000', color: '#fff', gap: 10 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.609 22.186a.996.996 0 01-.609-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302-2.302 2.302L15.398 12l2.3-2.492zM5.864 2.658L16.8 8.991l-2.302 2.302-8.634-8.635z"/></svg>
              Get it on Google Play
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: 'var(--inverse-surface)', color: 'var(--inverse-on-surface)',
        padding: '48px 40px 24px',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40, marginBottom: 40 }}>
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--primary-container)', marginBottom: 12 }}>AnyWork</h4>
            <p style={{ fontSize: 13, opacity: 0.6, lineHeight: '20px' }}>The real-time marketplace for neighbourhood tasks. Proudly built for Nigeria.</p>
          </div>
          <div>
            <h5 className="label-sm" style={{ marginBottom: 16, opacity: 0.5 }}>Company</h5>
            {['About Us', 'Careers', 'Press', 'Contact'].map(l => (
              <a key={l} href="#" style={{ display: 'block', fontSize: 14, opacity: 0.7, marginBottom: 10 }}>{l}</a>
            ))}
          </div>
          <div>
            <h5 className="label-sm" style={{ marginBottom: 16, opacity: 0.5 }}>Support</h5>
            {['Help Centre', 'Safety Tips', 'Trust & Security', 'Terms of Service'].map(l => (
              <a key={l} href="#" style={{ display: 'block', fontSize: 14, opacity: 0.7, marginBottom: 10 }}>{l}</a>
            ))}
          </div>
          <div>
            <h5 className="label-sm" style={{ marginBottom: 16, opacity: 0.5 }}>Newsletter</h5>
            <p style={{ fontSize: 13, opacity: 0.6, marginBottom: 12 }}>Get tips on growing your tasking business.</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input type="email" placeholder="Email address" style={{
                flex: 1, padding: '10px 14px', borderRadius: 'var(--radius-full)',
                background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', fontSize: 13,
              }} />
              <button style={{
                width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Send size={16} color="white" />
              </button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, opacity: 0.4, fontFamily: 'var(--font-mono)' }}>© 2024 AnyWork Technologies Limited. Lagos, Nigeria.</span>
          <span style={{ fontSize: 12, opacity: 0.4 }}>Made with ♡ in Lagos</span>
        </div>
      </footer>
    </div>
  );
}
