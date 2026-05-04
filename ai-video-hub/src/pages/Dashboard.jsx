import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Video, MessageSquare, Brain, LogOut, LayoutDashboard, TrendingUp, Users, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { label: 'Meetings Today', value: '4', icon: <Video size={20} />, color: '#6366f1' },
    { label: 'Messages Sent', value: '128', icon: <MessageSquare size={20} />, color: '#10b981' },
    { label: 'AI Summaries', value: '12', icon: <Brain size={20} />, color: '#8b5cf6' },
  ];

  const quickActions = [
    { title: 'Start Meeting', desc: 'Instant video collaboration', icon: <Video size={24} />, path: '/meeting', color: 'var(--primary)' },
    { title: 'Open Chat', desc: 'Real-time team messaging', icon: <MessageSquare size={24} />, path: '/chat', color: '#10b981' },
    { title: 'AI Analysis', desc: 'Summarize past meetings', icon: <Brain size={24} />, path: '/ai-summary', color: '#8b5cf6' },
  ];

  return (
    <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: '700' }}>Welcome, {user?.email?.split('@')[0]}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Here is what's happening today in your hub.</p>
        </div>
        <button onClick={logout} className="btn-primary" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
          <LogOut size={18} /> Sign Out
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '48px' }}>
        {stats.map((stat, i) => (
          <div key={i} className="glass-card animate-fade-in" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', animationDelay: `${i * 0.1}s` }}>
            <div style={{ background: `${stat.color}20`, color: stat.color, padding: '16px', borderRadius: '16px' }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{stat.label}</p>
              <h3 style={{ fontSize: '28px', fontWeight: '700' }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Quick Actions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {quickActions.map((action, i) => (
          <div 
            key={i} 
            className="glass-card animate-fade-in" 
            style={{ padding: '32px', cursor: 'pointer', transition: 'all 0.3s ease', animationDelay: `${(i + 3) * 0.1}s` }}
            onClick={() => navigate(action.path)}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ color: action.color, marginBottom: '20px' }}>{action.icon}</div>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>{action.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{action.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
