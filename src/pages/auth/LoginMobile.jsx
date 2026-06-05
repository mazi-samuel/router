import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { Fingerprint } from 'lucide-react';

export default function LoginMobile() {
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();
  const { dispatch } = useApp();

  const handleLogin = () => {
    dispatch({ type: 'LOGIN' });
    navigate('/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header with bg */}
      <div style={{
        background: 'var(--secondary)', padding: '48px 24px 0', color: 'white',
        position: 'relative', overflow: 'hidden',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, opacity: 0.8 }}>AnyWork</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, lineHeight: '44px', marginTop: 8 }}>
          Welcome<br />back
        </h1>
        <div style={{
          height: 180, marginTop: 24, borderRadius: '16px 16px 0 0', overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(80,91,146,0.3), rgba(30,30,50,0.5))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ fontSize: 60, opacity: 0.3 }}>🌃</div>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div style={{
        flex: 1, background: 'var(--surface-container-lowest)',
        borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
        marginTop: -16, padding: '32px 24px', position: 'relative',
      }}>
        <div className="bottom-sheet-handle" style={{ marginBottom: 24, marginTop: 0 }} />

        <h3 className="body-lg" style={{ fontWeight: 600, marginBottom: 16 }}>Enter your phone number</h3>

        <div style={{
          display: 'flex', alignItems: 'center', border: '1px solid var(--outline-variant)',
          borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: 24,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '14px 16px',
            borderRight: '1px solid var(--outline-variant)', background: 'var(--surface-container-low)',
          }}>
            <span>🇳🇬</span>
            <span style={{ fontWeight: 600, fontSize: 15 }}>+234</span>
          </div>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder="0812 345 6789"
            style={{ flex: 1, padding: '14px 16px', border: 'none', fontSize: 16, background: 'transparent' }}
          />
        </div>

        <button className="btn btn-primary btn-lg btn-full" onClick={handleLogin} style={{ marginBottom: 24 }}>
          Continue
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--outline-variant)' }} />
          <span className="body-sm" style={{ color: 'var(--outline)' }}>or</span>
          <div style={{ flex: 1, height: 1, background: 'var(--outline-variant)' }} />
        </div>

        <button style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
          width: '100%', padding: 14, color: 'var(--secondary)', fontWeight: 600, fontSize: 16,
        }}>
          <Fingerprint size={24} color="var(--secondary)" />
          Use biometrics
        </button>

        <div style={{ position: 'absolute', bottom: 32, left: 0, right: 0, textAlign: 'center' }}>
          <p className="body-md">
            New to AnyWork? <Link to="/auth/phone" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
