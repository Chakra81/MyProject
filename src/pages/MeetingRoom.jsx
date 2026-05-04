import React, { useState, useRef, useEffect } from 'react';
import IntellMeetNavbar from '../components/IntellMeetNavbar';
import { useAuth } from '../context/AuthContext';

const VideoSlot = ({ name, isActive, isSelf }) => (
  <div style={{ ...styles.videoSlot, ...(isActive ? styles.videoSlotActive : {}) }}>
    <div style={styles.videoInner}>
      <div style={styles.avatarCircle}>{name[0]}</div>
      <div style={styles.cameraOffBadge}>
        <span style={styles.pulseGreen} className="animate-pulse" />
        Camera Off
      </div>
    </div>
    <div style={styles.nameTag}>
      <span>{name}{isSelf && ' (You)'}</span>
      {isActive && <span style={{ color: '#a5b4fc', fontSize: 12 }}>🎤</span>}
    </div>
  </div>
);

const MeetingRoom = () => {
  const { user } = useAuth();
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, user: 'Sarah Wilson', text: 'Hey team! Ready for the sprint review? 🚀', time: '2:30 PM' },
    { id: 2, user: 'Mark Davis', text: 'Just joined, let\'s go!', time: '2:31 PM' },
  ]);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessages(prev => [...prev, {
      id: Date.now(),
      user: user?.name || 'You',
      text: message.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
    setMessage('');
  };

  const myName = user?.name || 'You';

  return (
    <div style={styles.page}>
      <IntellMeetNavbar />

      <div style={styles.body}>
        {/* Video Grid + Controls */}
        <div style={styles.mainArea}>
          <div style={styles.videoGrid}>
            <VideoSlot name={myName} isActive={micOn} isSelf={true} />
            <VideoSlot name="Mark Davis" />
            <VideoSlot name="Sarah Wilson" isActive={true} />
            <VideoSlot name="Ravi Kumar" />
          </div>

          {/* Control Bar */}
          <div style={styles.controlBar}>
            <ControlBtn
              active={micOn}
              onClick={() => setMicOn(!micOn)}
              icon={micOn ? '🎤' : '🔇'}
              label={micOn ? 'Mute' : 'Unmuted'}
            />
            <ControlBtn
              active={videoOn}
              onClick={() => setVideoOn(!videoOn)}
              icon={videoOn ? '📹' : '📷'}
              label={videoOn ? 'Camera' : 'Cam Off'}
            />
            <ControlBtn icon="🖥" label="Share" />
            <ControlBtn
              active={showChat}
              onClick={() => setShowChat(!showChat)}
              icon="💬"
              label="Chat"
            />
            <ControlBtn icon="⏺" label="Record" />
            <div style={styles.divider} />
            <ControlBtn icon="📞" label="Leave" danger />
          </div>
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="slide-in-right glass-card" style={styles.sidebar}>
            <div style={styles.sidebarHeader}>
              <span style={styles.sidebarTitle}>💬 Meeting Chat</span>
              <button onClick={() => setShowChat(false)} style={styles.closeBtn}>✕</button>
            </div>

            <div ref={chatRef} style={styles.messagesArea}>
              {messages.map(msg => {
                const isMe = msg.user === myName;
                return (
                  <div key={msg.id} style={{ ...styles.msgRow, justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                    {!isMe && <div style={styles.msgAvatar}>{msg.user[0]}</div>}
                    <div>
                      {!isMe && <p style={styles.msgSender}>{msg.user} · {msg.time}</p>}
                      <div style={{ ...styles.msgBubble, ...(isMe ? styles.msgBubbleMe : styles.msgBubbleThem) }}>
                        {msg.text}
                      </div>
                      {isMe && <p style={{ ...styles.msgSender, textAlign: 'right' }}>{msg.time}</p>}
                    </div>
                  </div>
                );
              })}
            </div>

            <form onSubmit={sendMessage} style={styles.inputArea}>
              <div style={styles.inputRow}>
                <input
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  style={styles.chatInput}
                />
                <button type="submit" style={styles.sendBtn}>➤</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const ControlBtn = ({ icon, label, active, onClick, danger }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
    <button
      onClick={onClick}
      style={{
        width: 54,
        height: 54,
        borderRadius: 16,
        border: 'none',
        cursor: 'pointer',
        fontSize: 22,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s',
        background: danger
          ? 'var(--rose)'
          : active
            ? 'var(--primary)'
            : 'rgba(255,255,255,0.08)',
        boxShadow: danger ? '0 4px 20px rgba(244,63,94,0.3)' : active ? '0 4px 20px var(--primary-glow)' : 'none',
      }}
    >
      {icon}
    </button>
    <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
      {label}
    </span>
  </div>
);

const styles = {
  page: { height: '100vh', background: 'var(--bg-darker)', display: 'flex', flexDirection: 'column', paddingTop: 64, overflow: 'hidden' },
  body: { flex: 1, display: 'flex', overflow: 'hidden', padding: 20, gap: 20 },
  mainArea: { flex: 1, display: 'flex', flexDirection: 'column', gap: 20, overflow: 'hidden' },
  videoGrid: { flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, overflow: 'hidden' },
  videoSlot: { position: 'relative', borderRadius: 24, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.06)', background: 'linear-gradient(135deg, #1e293b, #0f172a)', cursor: 'pointer', transition: 'border-color 0.3s' },
  videoSlotActive: { borderColor: 'var(--primary)', boxShadow: '0 0 0 4px rgba(99,102,241,0.15)' },
  videoInner: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 },
  avatarCircle: { width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 900, color: 'white' },
  cameraOffBadge: { display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)' },
  pulseGreen: { display: 'inline-block', width: 7, height: 7, background: 'var(--emerald)', borderRadius: '50%' },
  nameTag: { position: 'absolute', bottom: 14, left: 16, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 13, fontWeight: 700, color: 'white' },
  controlBar: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '18px 40px', background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(20px)', border: '1px solid var(--border)', borderRadius: 28 },
  divider: { width: 1, height: 48, background: 'rgba(255,255,255,0.1)' },
  sidebar: { width: 340, display: 'flex', flexDirection: 'column', borderRadius: 24, overflow: 'hidden', flexShrink: 0 },
  sidebarHeader: { padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)' },
  sidebarTitle: { fontSize: 17, fontWeight: 800, color: 'var(--text-main)' },
  closeBtn: { background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: 18, padding: 4 },
  messagesArea: { flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 },
  msgRow: { display: 'flex', alignItems: 'flex-start', gap: 10 },
  msgAvatar: { width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13, color: 'white', flexShrink: 0 },
  msgSender: { fontSize: 10, fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 },
  msgBubble: { padding: '10px 16px', borderRadius: 16, fontSize: 14, fontWeight: 500, maxWidth: 220, wordBreak: 'break-word' },
  msgBubbleMe: { background: 'var(--primary)', color: 'white', borderTopRightRadius: 4 },
  msgBubbleThem: { background: 'rgba(255,255,255,0.07)', border: '1px solid var(--border)', color: 'var(--text-main)', borderTopLeftRadius: 4 },
  inputArea: { padding: '16px 20px', borderTop: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' },
  inputRow: { display: 'flex', gap: 10 },
  chatInput: { flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)', borderRadius: 14, padding: '12px 16px', color: 'var(--text-main)', fontSize: 14, outline: 'none' },
  sendBtn: { width: 46, height: 46, background: 'var(--primary)', border: 'none', borderRadius: 14, color: 'white', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px var(--primary-glow)' },
};

export default MeetingRoom;
