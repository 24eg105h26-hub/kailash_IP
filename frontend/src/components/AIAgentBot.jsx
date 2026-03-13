import React, { useState } from 'react';
import axios from 'axios';

const AIAgentBot = ({ user }) => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your AI Health Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      // Call backend AI endpoint (to be implemented)
      const res = await axios.post('/api/ai/ask', {
        userId: user?.id,
        message: input
      });
      setMessages([...newMessages, { sender: 'bot', text: res.data.reply }]);
    } catch (err) {
      setMessages([...newMessages, { sender: 'bot', text: 'Sorry, I could not process your request.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="ai-agent-bot">
      <div className="chat-window" style={{height: 300, overflowY: 'auto', border: '1px solid #ccc', padding: 10, marginBottom: 10}}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{textAlign: msg.sender === 'bot' ? 'left' : 'right', margin: '5px 0'}}>
            <span style={{background: msg.sender === 'bot' ? '#f0f0f0' : '#d1e7dd', padding: 8, borderRadius: 8, display: 'inline-block'}}>
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <div style={{textAlign: 'left'}}><span>Bot is typing...</span></div>}
      </div>
      <div style={{display: 'flex'}}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask me about your health, alerts, feedback..."
          style={{flex: 1, marginRight: 8}}
        />
        <button onClick={sendMessage} disabled={loading}>Send</button>
      </div>
    </div>
  );
};

export default AIAgentBot;
