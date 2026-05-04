import React, { useState, useRef, useEffect } from 'react';
import IntellMeetNavbar from '../components/IntellMeetNavbar';
import { useAuth } from '../context/AuthContext';

const Chat = () => {
  const { user } = useAuth();
  const [activeRoom, setActiveRoom] = useState('General');
  const [message, setMessage] = useState('');
  const [rooms, setRooms] = useState({
    General: [
      { id: 1, user: 'Sarah Wilson', text: 'Good morning team! 👋', time: '9:00 AM' },
      { id: 2, user: 'Mark Davis', text: 'Morning! Ready for today\'s sprint?', time: '9:02 AM' },
    ],
    'Project Alpha': [
      { id: 1, user: 'Ravi Kumar', text: 'Design mockups are ready for review.', time: '10:00 AM' },
    ],
    'Design Team': [
      { id: 1, user: 'Sarah Wilson', text: 'Can someone review the Figma file?', time: '11:00 AM' },
    ],
    'Engineering': [],
  });
  const chatRef = useRef(null);
  const myName = user?.name || 'You';

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [rooms, activeRoom]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const newMsg = {
      id: Date.now(),
      user: myName,
      text: message.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setRooms(prev => ({
      ...prev,
      [activeRoom]: [...(prev[activeRoom] || []), newMsg],
    }));
    setMessage('');
  };

  const roomList = Object.keys(rooms);
  const activeMessages = rooms[activeRoom] || [];

  return (
    <div style={styles.page}>
      <IntellMeetNavbar />
      <div style={styles.layout}>
        {/* Sidebar */}
        <div className="glass-card" style={styles.sidebar}>
          <div style={styles.sidebarHeader}>
            <h3 style={styles.sidebarTitle}>💬 Channels</h3>
            <button style={styles.addBtn}>＋</button>
          </div>
          <div style={styles.roomList}>
            {roomList.map(room => {
              const count = rooms[room].length;
              return (
                <button
                  key={room}
                  onClick={() => setActiveRoom(room)}
                  style={{
                    ...styles.roomBtn,
                    ...(room === activeRoom ? styles.roomBtnActive : {}),
                  }}
                >
                  <span style={styles.roomHash}>#</span>
                  <span style={{ flex: 1, textAlign: 'left' }}>{room}</span>
                  {count > 0 && <span style={styles.msgCount}>{count}</span>}
                </button>
              );
            })}
          </div>
          <div style={styles.onlineSection}>
            <p style={styles.onlineLabel}>● Online Now</p>
            {['Sarah Wilson', 'Mark Davis', 'Ravi Kumar'].map(name => (
              <div key={name} style={styles.onlineUser}>
                <div style={styles.onlineAvatar}>{name[0]}</div>
                <span style={{ fontSize: 13, color: 'var(--text-main)', fontWeight: 600 }}>{name}</span>
                <div style={styles.onlineDot} className="animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat */}
        <div className="glass-card" style={styles.mainChat}>
          {/* Header */}
          <div style={styles.chatHeader}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-main)' }}>
                # {activeRoom}
              </h2>
              <p style={{ fontSize: 12, color: 'var(--text-dim)' }}>{activeMessages.length} messages</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={styles.headerIcon}>🔍</span>
              <span style={styles.headerIcon}>📌</span>
              <span style={styles.headerIcon}>⚙</span>
            </div>
          </div>

          {/* Messages */}
          <div ref={chatRef} style={styles.messagesArea}>
            {activeMessages.length === 0 && (
              <div style={styles.empty}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>👋</div>
                <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: 16 }}>Start the conversation!</p>
                <p style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 4 }}>Be the first to send a message in #{activeRoom}</p>
              </div>
            )}
            {activeMessages.map(msg => {
              const isMe = msg.user === myName;
              return (
                <div key={msg.id} style={{ ...styles.msgRow, justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                  {!isMe && <div style={styles.msgAvatar}>{msg.user[0]}</div>}
                  <div style={{ maxWidth: '65%' }}>
                    {!isMe && (
                      <p style={styles.msgMeta}>{msg.user} · {msg.time}</p>
                    )}
                    <div style={{ ...styles.bubble, ...(isMe ? styles.bubbleMe : styles.bubbleThem) }}>
                      {msg.text}
                    </div>
                    {isMe && <p style={{ ...styles.msgMeta, textAlign: 'right' }}>{msg.time}</p>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} style={styles.inputArea}>
            <div style={styles.inputRow}>
              <button type="button" style={styles.inputAction}>😊</button>
              <button type="button" style={styles.inputAction}>📎</button>
              <input
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder={`Message #${activeRoom}...`}
                style={styles.input}
              />
              <button type="submit" style={styles.sendBtn} disabled={!message.trim()}>
                ➤
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { height: '100vh', background: 'var(--bg-dark)', display: 'flex', flexDirection: 'column', paddingTop: 64, overflow: 'hidden' },
  layout: { flex: 1, display: 'flex', gap: 20, padding: 20, overflow: 'hidden' },
  sidebar: { width: 280, display: 'flex', flexDirection: 'column', flexShrink: 0, overflow: 'hidden' },
  sidebarHeader: { padding: '20px 20px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' },
  sidebarTitle: { fontSize: 16, fontWeight: 800, color: 'var(--text-main)' },
  addBtn: { width: 32, height: 32, background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text-muted)', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  roomList: { padding: '12px 12px', display: 'flex', flexDirection: 'column', gap: 4 },
  roomBtn: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 12, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontWeight: 600, fontSize: 14, transition: 'all 0.2s', width: '100%' },
  roomBtnActive: { background: 'rgba(99,102,241,0.15)', color: 'var(--text-main)' },
  roomHash: { color: 'var(--text-dim)', fontSize: 16, fontWeight: 700 },
  msgCount: { fontSize: 10, fontWeight: 800, background: 'var(--primary)', color: 'white', padding: '2px 7px', borderRadius: 100, minWidth: 18, textAlign: 'center' },
  onlineSection: { padding: '16px 20px', borderTop: '1px solid var(--border)', marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 },
  onlineLabel: { fontSize: 11, fontWeight: 700, color: 'var(--emerald)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 },
  onlineUser: { display: 'flex', alignItems: 'center', gap: 10 },
  onlineAvatar: { width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: 'white' },
  onlineDot: { width: 8, height: 8, background: 'var(--emerald)', borderRadius: '50%', marginLeft: 'auto' },
  mainChat: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  chatHeader: { padding: '20px 28px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' },
  headerIcon: { width: 36, height: 36, background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 },
  messagesArea: { flex: 1, overflowY: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 },
  empty: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: 'auto', textAlign: 'center', padding: 40 },
  msgRow: { display: 'flex', alignItems: 'flex-end', gap: 10 },
  msgAvatar: { width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'white', flexShrink: 0 },
  msgMeta: { fontSize: 11, fontWeight: 700, color: 'var(--text-dim)', marginBottom: 4, letterSpacing: '0.04em' },
  bubble: { padding: '12px 18px', borderRadius: 18, fontSize: 14, fontWeight: 500, lineHeight: 1.5, wordBreak: 'break-word' },
  bubbleMe: { background: 'var(--primary)', color: 'white', borderBottomRightRadius: 6, boxShadow: '0 4px 14px var(--primary-glow)' },
  bubbleThem: { background: 'rgba(255,255,255,0.07)', border: '1px solid var(--border)', color: 'var(--text-main)', borderBottomLeftRadius: 6 },
  inputArea: { padding: '16px 24px', borderTop: '1px solid var(--border)' },
  inputRow: { display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 18, padding: '6px 6px 6px 16px' },
  inputAction: { background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', padding: 6, lineHeight: 1, color: 'var(--text-muted)' },
  input: { flex: 1, background: 'none', border: 'none', color: 'var(--text-main)', fontSize: 15, outline: 'none', padding: '6px 0' },
  sendBtn: { width: 42, height: 42, background: 'var(--primary)', border: 'none', borderRadius: 14, color: 'white', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px var(--primary-glow)', flexShrink: 0 },
};

export default Chat;
