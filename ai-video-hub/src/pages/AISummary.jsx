import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { Brain, Sparkles, Clock, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AISummary = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [summary, setSummary] = useState(null);
  const navigate = useNavigate();

  const generateSummary = async () => {
    setIsProcessing(true);
    // Simulate API call to LLM
    setTimeout(async () => {
      const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'), limit(10));
      const snapshot = await getDocs(q);
      const recentMessages = snapshot.docs.map(doc => doc.data().text).join(' ');

      setSummary({
        title: "Collaboration Sync - " + new Date().toLocaleDateString(),
        keyPoints: [
          "Project timeline alignment confirmed for Q3.",
          "Design system updates reviewed and approved.",
          "API integration blockers identified for the backend team.",
          "Next sprint focus: Performance optimization."
        ],
        sentiment: "Highly Positive",
        actionItems: [
          "Update Figma prototypes with new glassmorphism tokens.",
          "Schedule follow-up with the DevOps team.",
          "Finalize the Firebase security rules audit."
        ]
      });
      setIsProcessing(false);
    }, 2500);
  };

  return (
    <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
          <ArrowLeft size={24} />
        </button>
        <h1 style={{ fontSize: '28px', fontWeight: '700' }}>AI Meeting Summary</h1>
      </header>

      {!summary ? (
        <div className="glass-card animate-fade-in" style={{ padding: '48px', textAlign: 'center' }}>
          <div style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', width: '80px', height: '80px', borderRadius: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 24px' }}>
            <Brain size={40} />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '12px' }}>Analyze Your Recent Discussions</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Our AI will process your team's chat and meeting logs to extract key insights and action items.</p>
          <button 
            className="btn-primary" 
            style={{ margin: '0 auto', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)' }}
            onClick={generateSummary}
            disabled={isProcessing}
          >
            {isProcessing ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : <><Sparkles size={20} /> Generate Summary</>}
          </button>
        </div>
      ) : (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: '600', color: 'var(--primary)' }}>{summary.title}</h2>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                Sentiment: {summary.sentiment}
              </div>
            </div>
            
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} color="var(--primary)" /> Key Takeaways
            </h3>
            <ul style={{ paddingLeft: '24px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
              {summary.keyPoints.map((point, i) => <li key={i}>{point}</li>)}
            </ul>

            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={18} color="#10b981" /> Action Items
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {summary.actionItems.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <input type="checkbox" style={{ width: '18px', height: '18px' }} />
                  <span style={{ fontSize: '14px' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <button className="btn-primary" style={{ alignSelf: 'center' }} onClick={() => setSummary(null)}>
            Reset Analysis
          </button>
        </div>
      )}
    </div>
  );
};

export default AISummary;
