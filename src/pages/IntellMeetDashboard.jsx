import React from 'react';
import { useNavigate } from 'react-router-dom';
import IntellMeetNavbar from '../components/IntellMeetNavbar';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ title, value, icon, trend, color }) => (
  <div className="glass-card" style={{ ...styles.statCard, '--card-color': color }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ ...styles.statIcon, background: color + '20', border: `1px solid ${color}30`, color }}>
        {icon}
      </div>
      <span style={{ ...styles.trendBadge, color: trend.startsWith('+') ? 'var(--emerald)' : 'var(--rose)' }}>
        {trend}
      </span>
    </div>
    <div style={{ marginTop: 16 }}>
      <p style={styles.statLabel}>{title}</p>
      <h3 style={styles.statValue}>{value}</h3>
    </div>
    <div style={styles.progressBar}>
      <div style={{ ...styles.progressFill, background: color, width: '70%' }} />
    </div>
  </div>
);

const IntellMeetDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { title: 'Total Employees', value: '124', icon: '👥', trend: '+12%', color: '#6366f1' },
    { title: 'Meetings Today', value: '08', icon: '📹', trend: '+5%', color: '#a855f7' },
    { title: 'Tasks Pending', value: '15', icon: '✅', trend: '-2%', color: '#f43f5e' },
    { title: 'Revenue', value: '₹52K', icon: '💰', trend: '+18%', color: '#10b981' },
  ];

  const recentMeetings = [
    { id: 'M1', title: 'Project Sync – Sprint 11', time: 'Yesterday 2:00 PM', duration: '45 min', participants: 4 },
    { id: 'M2', title: 'Design Review', time: 'Yesterday 4:00 PM', duration: '30 min', participants: 3 },
    { id: 'M3', title: 'Weekly Standup', time: 'Today 9:00 AM', duration: '20 min', participants: 8 },
  ];

  return (
    <div style={styles.page}>
      <IntellMeetNavbar />

      <div style={styles.content}>
        {/* Hero */}
        <div className="glass-card fade-in-up" style={styles.hero}>
          <div style={{ position: 'absolute', top: -40, left: -40, width: 240, height: 240, background: 'rgba(99,102,241,0.15)', borderRadius: '50%', filter: 'blur(80px)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={styles.heroBadge}>✨ Welcome back, {user?.name || 'Commander'}</div>
            <h1 style={styles.heroTitle}>
              Your <span className="gradient-text">AI-Powered</span><br />Workspace is Ready
            </h1>
            <p style={styles.heroSub}>Manage your team, schedule smart meetings, and track productivity — all in one place.</p>
            <div style={styles.heroActions}>
              <button style={styles.primaryBtn} onClick={() => navigate('/meeting')}>
                📹 Start Meeting
              </button>
              <button style={styles.secondaryBtn} onClick={() => navigate('/chat')}>
                💬 Open Chat
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          {stats.map((s, i) => (
            <div key={s.title} className="fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <StatCard {...s} />
            </div>
          ))}
        </div>

        {/* Bottom Grid */}
        <div style={styles.bottomGrid}>
          {/* Recent Meetings */}
          <div className="glass-card" style={styles.meetingsCard}>
            <div style={styles.cardHeader}>
              <h3 style={styles.cardTitle}>📅 Recent Meetings</h3>
              <button style={styles.viewAllBtn}>View All →</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {recentMeetings.map(m => (
                <div key={m.id} style={styles.meetingRow} onClick={() => navigate('/meeting')}>
                  <div style={styles.meetingBadge}>{m.id}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-main)' }}>{m.title}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>{m.time} · {m.duration}</p>
                  </div>
                  <div style={styles.participantPile}>
                    {Array.from({ length: Math.min(m.participants, 3) }).map((_, j) => (
                      <div key={j} style={{ ...styles.participantDot, marginLeft: j > 0 ? -8 : 0 }} />
                    ))}
                  </div>
                  <span style={{ color: 'var(--text-dim)', fontSize: 18, marginLeft: 8 }}>→</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="glass-card" style={styles.insightsCard}>
            <h3 style={styles.cardTitle}>🤖 AI Insights</h3>
            <div style={styles.efficiencyBox}>
              <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Efficiency Score</p>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                <span style={{ fontSize: 48, fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>94%</span>
                <span style={{ color: 'var(--emerald)', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>↑ +4% vs last week</span>
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>Top Collaborators</p>
              <div style={{ display: 'flex', gap: 10 }}>
                {['A','B','C','D'].map((l, i) => (
                  <div key={i} style={{ ...styles.collaboratorAvatar, background: ['#6366f1','#a855f7','#10b981','#06b6d4'][i] }}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
            <div style={styles.aiTip}>
              <p style={{ fontSize: 12, color: 'var(--text-dim)', fontStyle: 'italic' }}>
                💡 AI predicts your team is most productive between 10 AM – 12 PM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg-dark)', paddingTop: 80 },
  content: { maxWidth: 1280, margin: '0 auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 28 },
  hero: { padding: '48px 52px', position: 'relative', overflow: 'hidden', borderRadius: 32, background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.08), transparent)' },
  heroBadge: { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 18px', background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 100, fontSize: 13, fontWeight: 700, color: '#a5b4fc', marginBottom: 20 },
  heroTitle: { fontSize: 52, fontWeight: 900, lineHeight: 1.15, letterSpacing: '-1px', color: 'var(--text-main)', marginBottom: 16 },
  heroSub: { fontSize: 16, color: 'var(--text-muted)', maxWidth: 520, marginBottom: 32 },
  heroActions: { display: 'flex', gap: 14, flexWrap: 'wrap' },
  primaryBtn: { padding: '14px 32px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white', fontWeight: 800, fontSize: 15, borderRadius: 16, border: 'none', cursor: 'pointer', boxShadow: '0 8px 24px var(--primary-glow)', transition: 'transform 0.2s' },
  secondaryBtn: { padding: '14px 32px', background: 'var(--glass)', color: 'var(--text-main)', fontWeight: 700, fontSize: 15, borderRadius: 16, border: '1px solid var(--border)', cursor: 'pointer', transition: 'background 0.2s' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 },
  statCard: { padding: '24px', display: 'flex', flexDirection: 'column', gap: 0, height: '100%' },
  statIcon: { width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 },
  trendBadge: { fontSize: 12, fontWeight: 800, padding: '4px 10px', background: 'rgba(16,185,129,0.1)', borderRadius: 100 },
  statLabel: { fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 },
  statValue: { fontSize: 34, fontWeight: 900, color: 'var(--text-main)', letterSpacing: '-0.5px', marginTop: 4 },
  progressBar: { height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, marginTop: 20, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2, transition: 'width 1s ease' },
  bottomGrid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 },
  meetingsCard: { padding: '32px' },
  insightsCard: { padding: '32px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  cardTitle: { fontSize: 20, fontWeight: 800, color: 'var(--text-main)' },
  viewAllBtn: { background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: 13, cursor: 'pointer' },
  meetingRow: { display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 16, cursor: 'pointer', transition: 'background 0.2s' },
  meetingBadge: { width: 44, height: 44, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12, color: 'var(--primary)', flexShrink: 0 },
  participantPile: { display: 'flex', alignItems: 'center' },
  participantDot: { width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-card)', border: '2px solid var(--bg-dark)', boxSizing: 'content-box' },
  efficiencyBox: { marginTop: 16, padding: '20px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 16 },
  collaboratorAvatar: { width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'white' },
  aiTip: { marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border)' },
};

export default IntellMeetDashboard;
