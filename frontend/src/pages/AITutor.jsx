import React, { useState } from 'react';

// Replace with your actual GQOQ API key
const GQOQ_API_KEY = 'gsk_NOUPRbaManKbgRP8fUYnWGdyb3FY8fuejqSRFndfUwgu1dlD4ywqADD';

const AITutor = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your AI Tutor. Ask me any health or system-related question.' }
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
      // Example fetch to GQOQ API (replace with actual endpoint and payload as needed)
      const res = await fetch('https://api.gqoq.com/v1/ai/tutor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GQOQ_API_KEY}`
        },
        body: JSON.stringify({
          question: input
        })
      });
      if (res.ok) {
        const data = await res.json();
        setMessages([...newMessages, { sender: 'bot', text: data.reply || 'No response from AI.' }]);
      } else {
        // fallback response if API fails
        setMessages([...newMessages, { sender: 'bot', text: fallbackAIResponse(input) }]);
      }
    } catch (err) {
      setMessages([...newMessages, { sender: 'bot', text: fallbackAIResponse(input) }]);
    }
    setLoading(false);
  };

  // Simple fallback AI logic

  function fallbackAIResponse(input) {
    const lower = input.toLowerCase();
    if (lower.includes('hello') || lower.includes('hi')) return 'Hello! How can I help you with your health or system questions?';
    if (lower.includes('fever')) return 'If you are having a fever, please rest, stay hydrated, and monitor your temperature. If your fever persists or is very high, consult a healthcare professional.';
    if (lower.includes('health')) return 'You can monitor your health data in the Dashboard. Let me know if you want to know more!';
    if (lower.includes('alert')) return 'Health alerts are shown in the Alerts section. Stay safe!';
    if (lower.includes('profile')) return 'You can update your profile in the User Profile page.';
    if (lower.includes('feedback')) return 'You can submit feedback using the Feedback page.';
    if (lower.includes('ai')) return 'I am your AI Tutor, here to help you with health and system-related questions!';
    // Generic fallback for any other question
    return 'Thank you for your question! For specific medical advice, please consult a healthcare professional. I am here to help with general health and system information.';
  }

  return (
    <div className="ai-tutor-page" style={{maxWidth: 600, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #0001'}}>
      <h2 className="mb-4">AI Tutor</h2>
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
          placeholder="Ask your AI Tutor..."
          style={{flex: 1, marginRight: 8}}
        />
        <button onClick={sendMessage} disabled={loading}>Send</button>
      </div>
    </div>
  );

  return (
    <div className="ai-tutor-page" style={{maxWidth: 600, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #0001'}}>
      <h2 className="mb-4">AI Tutor</h2>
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
          placeholder="Ask your AI Tutor..."
          style={{flex: 1, marginRight: 8}}
        />
        <button onClick={sendMessage} disabled={loading}>Send</button>
      </div>
    </div>
  );
};

export default AITutor;
