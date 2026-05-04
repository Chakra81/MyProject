import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const IntellMeetNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '⊞' },
    { name: 'Meeting', path: '/meeting', icon: '📹' },
    { name: 'Chat', path: '/chat', icon: '💬' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <div style={styles.logo} onClick={() => navigate('/dashboard')}>
          <div style={styles.logoIcon}>
            <svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.899L15 14M3 8a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"/>
            </svg>
          </div>
          <span style={styles.logoText}>IntellMeet</span>
        </div>

        {/* Nav Links */}
        <div style={styles.navLinks}>
          <div style={styles.statusBadge}>
            <div style={styles.statusDot} className="animate-pulse" />
            <span style={styles.statusText}>Online</span>
          </div>
          <div style={styles.pillNav}>
            {navItems.map(item => (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                style={{
                  ...styles.navBtn,
                  ...(location.pathname === item.path ? styles.navBtnActive : {}),
                }}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* User + Logout */}
        <div style={styles.userSection}>
          <div style={styles.userInfo}>
            <span style={styles.userName}>{user?.name || 'User'}</span>
            <span style={styles.userRole}>{user?.role || 'Member'}</span>
          </div>
          <div style={styles.avatar}>
            {(user?.name?.[0] || 'U').toUpperCase()}
          </div>
          <button onClick={handleLogout} style={styles.logoutBtn} title="Logout">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    zIndex: 100,
    background: 'rgba(15,23,42,0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border)',
  },
  inner: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    cursor: 'pointer',
  },
  logoIcon: {
    width: 38,
    height: 38,
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 14px var(--primary-glow)',
  },
  logoText: {
    fontSize: 20,
    fontWeight: 900,
    letterSpacing: '-0.3px',
    color: 'var(--text-main)',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    background: 'var(--glass)',
    border: '1px solid var(--border)',
    borderRadius: 100,
  },
  statusDot: {
    width: 7,
    height: 7,
    background: 'var(--emerald)',
    borderRadius: '50%',
  },
  statusText: { fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 },
  pillNav: {
    display: 'flex',
    background: 'rgba(15,23,42,0.5)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: 4,
    gap: 2,
  },
  navBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    padding: '8px 18px',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--text-muted)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  navBtnActive: {
    background: 'var(--primary)',
    color: 'white',
    boxShadow: '0 4px 14px var(--primary-glow)',
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 16,
    borderLeft: '1px solid var(--border)',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  userName: { fontSize: 13, fontWeight: 700, color: 'var(--text-main)' },
  userRole: { fontSize: 10, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: 14,
    color: 'white',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 16px',
    background: 'rgba(244,63,94,0.1)',
    border: '1px solid rgba(244,63,94,0.2)',
    borderRadius: 12,
    color: '#f87171',
    fontWeight: 700,
    fontSize: 13,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};

export default IntellMeetNavbar;
