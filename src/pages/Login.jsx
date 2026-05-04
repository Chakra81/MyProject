import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (email && password.length >= 4) {
        const name = email.split('@')[0];
        login({ name: name.charAt(0).toUpperCase() + name.slice(1), email, role: 'Admin' });
        navigate('/dashboard', { replace: true });
      } else {
        setError('Invalid credentials. Password must be at least 4 characters.');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div style={styles.page}>
      {/* Background glows */}
      <div style={{ ...styles.glow, top: '-10%', left: '-10%', background: 'rgba(99,102,241,0.12)' }} />
      <div style={{ ...styles.glow, bottom: '-10%', right: '-10%', background: 'rgba(168,85,247,0.12)' }} />

      <div className="glass-card fade-in-up" style={styles.card}>
        {/* Logo */}
        <div style={styles.logoRow}>
          <div style={styles.logoIcon}>
            <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.899L15 14M3 8a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"/>
            </svg>
          </div>
          <span style={styles.logoText}>IntellMeet</span>
        </div>

        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Sign in to your AI-powered workspace</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>✉</span>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.field}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={styles.label}>Password</label>
              <button type="button" style={styles.forgotBtn}>Forgot password?</button>
            </div>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                style={{ ...styles.input, paddingRight: 48 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeBtn}
              >
                {showPassword ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <button type="submit" disabled={isLoading} style={styles.submitBtn}>
            {isLoading
              ? <span className="animate-spin" style={styles.spinner} />
              : <><span>Sign In</span><span>→</span></>
            }
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create Account</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-dark)',
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    width: '40%',
    height: '40%',
    borderRadius: '50%',
    filter: 'blur(120px)',
    pointerEvents: 'none',
  },
  card: {
    width: '100%',
    maxWidth: 440,
    padding: '48px 40px',
    position: 'relative',
    zIndex: 1,
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 28,
  },
  logoIcon: {
    width: 48,
    height: 48,
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 24px var(--primary-glow)',
  },
  logoText: {
    fontSize: 26,
    fontWeight: 900,
    letterSpacing: '-0.5px',
    color: 'var(--text-main)',
  },
  title: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: 800,
    color: 'var(--text-main)',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 14,
    color: 'var(--text-muted)',
    marginBottom: 32,
  },
  error: {
    background: 'rgba(244,63,94,0.1)',
    border: '1px solid rgba(244,63,94,0.3)',
    color: '#f87171',
    padding: '12px 16px',
    borderRadius: 12,
    fontSize: 14,
    marginBottom: 20,
  },
  form: { display: 'flex', flexDirection: 'column', gap: 20 },
  field: { display: 'flex', flexDirection: 'column' },
  label: {
    fontSize: 11,
    fontWeight: 700,
    color: 'var(--text-dim)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 8,
  },
  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 14,
    fontSize: 16,
    pointerEvents: 'none',
    filter: 'grayscale(1) opacity(0.5)',
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: '14px 14px 14px 44px',
    color: 'var(--text-main)',
    fontSize: 15,
    fontWeight: 500,
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  eyeBtn: {
    position: 'absolute',
    right: 12,
    background: 'none',
    border: 'none',
    fontSize: 16,
    cursor: 'pointer',
    padding: 4,
    lineHeight: 1,
  },
  forgotBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
  },
  submitBtn: {
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    color: 'white',
    fontWeight: 800,
    fontSize: 16,
    padding: '16px',
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    boxShadow: '0 8px 24px var(--primary-glow)',
    transition: 'opacity 0.2s, transform 0.2s',
    marginTop: 8,
  },
  spinner: {
    display: 'inline-block',
    width: 20,
    height: 20,
    border: '2px solid rgba(255,255,255,0.3)',
    borderTopColor: 'white',
    borderRadius: '50%',
  },
  footer: {
    textAlign: 'center',
    marginTop: 28,
    fontSize: 13,
    color: 'var(--text-dim)',
  },
};

export default Login;
