import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Wallet, Clock, Headphones, Briefcase } from 'lucide-react';

export default function WelcomeDesktop() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Top Nav */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 40px', background: 'rgba(252,248,251,0.9)', backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Briefcase size={20} color="var(--primary)" />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--primary)' }}>AnyWork</span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/auth/login" style={{ fontSize: 14, fontWeight: 500, padding: '8px 20px' }}>Log in</Link>
          <Link to="/auth/phone" className="btn btn-primary btn-sm">Join Now</Link>
        </div>
      </div>

      {/* Left Panel - Value Props */}
      <div style={{
        flex: '0 0 50%', background: 'var(--secondary)',
        padding: '120px 64px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        color: 'white', position: 'relative', overflow: 'hidden',
      }}>
        {/* Background decorations */}
        <div style={{ position: 'absolute', top: '20%', right: '-10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.03)' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '-5%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.03)' }} />

        <div className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', marginBottom: 24, alignSelf: 'flex-start', fontSize: 11 }}>
          #1 Service Marketplace in Lagos
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 700, lineHeight: '52px', marginBottom: 24 }}>
          Connecting Talent to <span style={{ color: 'var(--primary-container)' }}>Immediate</span> Opportunities.
        </h1>

        <p style={{ fontSize: 16, opacity: 0.8, lineHeight: '26px', marginBottom: 40, maxWidth: 420 }}>
          Experience the heartbeat of urban commerce. From skilled trades to creative services, we bridge the gap between need and expertise instantly.
        </p>

        {[
          { icon: CheckCircle, title: 'Verified Local Pros', desc: 'Background-checked and skill-tested individuals you can trust.' },
          { icon: Clock, title: 'Instant Matching', desc: 'Our AI algorithm finds the best person for your task in under 60 seconds.' },
          { icon: Wallet, title: 'Secure Escrow Payments', desc: "Funds are only released when you're 100% satisfied with the work." },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 20 }}>
            <item.icon size={22} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <h4 style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>{item.title}</h4>
              <p style={{ fontSize: 13, opacity: 0.65, lineHeight: '20px' }}>{item.desc}</p>
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 32 }}>
          <div style={{ display: 'flex' }}>
            {['TA', 'KM', 'CO'].map((init, i) => (
              <div key={i} className="avatar avatar-sm" style={{
                background: ['#e76f51', '#2a9d8f', '#264653'][i], color: 'white',
                marginLeft: i > 0 ? -8 : 0, border: '2px solid var(--secondary)',
                fontSize: 11,
              }}>{init}</div>
            ))}
            <div className="avatar avatar-sm" style={{ background: 'var(--primary-container)', color: 'white', marginLeft: -8, border: '2px solid var(--secondary)', fontSize: 10 }}>+2k</div>
          </div>
          <span style={{ fontSize: 13, opacity: 0.7, fontStyle: 'italic' }}>Trusted by over 2,000+ workers in Lagos.</span>
        </div>
      </div>

      {/* Right Panel - Auth Card */}
      <div style={{
        flex: '0 0 50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '120px 64px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '15%', right: '10%', width: 200, height: 200, borderRadius: '50%', background: 'var(--primary-fixed)', opacity: 0.3 }} />
        <div style={{ position: 'absolute', bottom: '20%', left: '5%', width: 150, height: 150, borderRadius: '50%', background: 'var(--secondary-fixed)', opacity: 0.3 }} />

        <div className="card card-elevated" style={{ padding: 40, maxWidth: 400, width: '100%', position: 'relative', zIndex: 2 }}>
          <div style={{ position: 'absolute', top: 16, right: 16 }}>
            <div className="broadcast-pulse" />
          </div>

          <h2 className="headline-md" style={{ marginBottom: 8 }}>Work or get work done — instantly.</h2>
          <p className="body-sm" style={{ color: 'var(--outline)', marginBottom: 32 }}>
            Connect with skilled workers near you in seconds. Join the marketplace designed for the speed of now.
          </p>

          <Link to="/auth/phone" className="btn btn-primary btn-lg btn-full" style={{ marginBottom: 16 }}>
            Get started <ArrowRight size={20} />
          </Link>
          <Link to="/auth/login" className="btn btn-outline btn-lg btn-full" style={{ marginBottom: 24 }}>
            Log in
          </Link>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 20 }}>
            {[
              { icon: CheckCircle, label: 'SECURE' },
              { icon: Wallet, label: 'FAST PAY' },
              { icon: Headphones, label: '24/7 HELP' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--outline)', letterSpacing: '0.05em' }}>
                <item.icon size={14} /> {item.label}
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--outline)' }}>
            By signing up, you agree to our <a href="#" style={{ textDecoration: 'underline' }}>Terms of Service</a> and <a href="#" style={{ textDecoration: 'underline' }}>Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
