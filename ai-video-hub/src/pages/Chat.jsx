import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { Send, ArrowLeft, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const { user } = useAuth();
  const scrollRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await addDoc(collection(db, 'messages'), {
        text: newMessage,
        uid: user.uid,
        email: user.email,
        createdAt: serverTimestamp(),
      });
      setNewMessage('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <header className="glass-card" style={{ padding: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Team Collaboration Chat</h2>
      </header>

      <div className="glass-card" style={{ flex: 1, overflowY: 'auto', padding: '24px', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            style={{ 
              alignSelf: msg.uid === user.uid ? 'flex-end' : 'flex-start',
              maxWidth: '70%',
            }}
          >
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px', marginLeft: '4px' }}>
              {msg.email?.split('@')[0]}
            </p>
            <div 
              style={{ 
                background: msg.uid === user.uid ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                padding: '12px 18px',
                borderRadius: msg.uid === user.uid ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                color: 'white',
                border: '1px solid var(--glass-border)',
                fontSize: '15px',
                lineHeight: '1.5'
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={sendMessage} style={{ display: 'flex', gap: '12px' }}>
        <input 
          className="input-field" 
          placeholder="Type your message..." 
          value={newMessage} 
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type="submit" className="btn-primary" style={{ padding: '12px' }}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chat;
