import React, { useState, useEffect } from 'react';
import { mockStorage } from '../utils/storage';

function Messages() {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [messages, setMessages] = useState([]);
  const [showCompose, setShowCompose] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [formData, setFormData] = useState({
    recipientId: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    fetchMessages();
    setAllUsers(mockStorage.getAllUsers().filter(u => u.id !== user.id));
  }, [user]);

  const fetchMessages = () => {
    const allMessages = JSON.parse(localStorage.getItem('messages') || '[]');
    const userMessages = allMessages.filter(m => m.recipientId === user.id || m.senderId === user.id);
    setMessages(userMessages);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!formData.recipientId || !formData.subject || !formData.message) {
      alert('Please fill all fields');
      return;
    }

    const message = {
      id: 'msg-' + Date.now(),
      senderId: user.id,
      senderName: user.name,
      recipientId: formData.recipientId,
      subject: formData.subject,
      message: formData.message,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    const allMessages = JSON.parse(localStorage.getItem('messages') || '[]');
    allMessages.push(message);
    localStorage.setItem('messages', JSON.stringify(allMessages));

    setMessages([message, ...messages]);
    setFormData({ recipientId: '', subject: '', message: '' });
    setShowCompose(false);
    alert('Message sent successfully!');
  };

  const handleDelete = (messageId) => {
    const allMessages = JSON.parse(localStorage.getItem('messages') || '[]');
    const updated = allMessages.filter(m => m.id !== messageId);
    localStorage.setItem('messages', JSON.stringify(updated));
    setMessages(messages.filter(m => m.id !== messageId));
  };

  const inboxMessages = messages.filter(m => m.recipientId === user.id);
  const sentMessages = messages.filter(m => m.senderId === user.id);

  return (
    <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
      <div className="container-fluid">
        <h1 className="display-4 fw-bold mb-4 text-light">Messages</h1>

        {/* Compose Button */}
        <div className="mb-4">
          {!showCompose ? (
            <button
              onClick={() => setShowCompose(true)}
              className="btn btn-primary"
            >
              Compose Message
            </button>
          ) : (
            <div className="card bg-secondary border-info">
              <div className="card-body">
                <h2 className="card-title h4 text-light mb-4">Compose Message</h2>
                <form onSubmit={handleSend}>
                  <div className="mb-3">
                    <label className="form-label text-light">Recipient</label>
                    <select
                      value={formData.recipientId}
                      onChange={(e) => setFormData({ ...formData, recipientId: e.target.value })}
                      className="form-select bg-dark text-light border-info"
                      required
                    >
                      <option value="">Select a user...</option>
                      {allUsers.map(u => (
                        <option key={u.id} value={u.id}>
                          {u.name} ({u.role})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-light">Subject</label>
                    <input
                      type="text"
                      placeholder="Message subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="form-control bg-dark text-light border-info"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-light">Message</label>
                    <textarea
                      placeholder="Type your message..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-control bg-dark text-light border-info"
                      rows="5"
                      required
                    />
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="flex-grow-1 btn btn-success"
                    >
                      Send
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCompose(false)}
                      className="flex-grow-1 btn btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
        <div className="col-lg-8">
          <div className="card bg-secondary border-info">
            <div className="card-header bg-dark border-info">
              <ul className="nav nav-tabs card-header-tabs" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    onClick={() => {}}
                    className="nav-link active"
                    role="tab"
                  >
                    Inbox ({inboxMessages.length})
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    onClick={() => {}}
                    className="nav-link"
                    role="tab"
                  >
                    Sent ({sentMessages.length})
                  </button>
                </li>
              </ul>

              {/* Inbox Messages */}
              <div className="mt-3">
                {inboxMessages.length > 0 ? (
                  <div className="d-flex flex-column gap-2">
                    {inboxMessages.map(msg => (
                      <div key={msg.id} className="card bg-dark border-info">
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div className="flex-grow-1">
                              <h3 className="card-title h6 text-light mb-1">{msg.subject}</h3>
                              <p className="small text-muted mb-0">From: {msg.senderName}</p>
                            </div>
                            <button
                              onClick={() => handleDelete(msg.id)}
                              className="btn btn-sm btn-danger ms-2"
                            >
                              Delete
                            </button>
                          </div>
                          <p className="card-text text-light small mb-2">{msg.message.substring(0, 100)}{msg.message.length > 100 ? '...' : ''}</p>
                          <p className="text-muted small mb-0">{new Date(msg.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted">
                    <p>No messages in inbox</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sent Messages */}
        {sentMessages.length > 0 && (
          <div className="card bg-secondary border-info">
            <div className="card-body">
              <h2 className="card-title h4 text-light mb-3">Sent Messages</h2>
              <div className="d-flex flex-column gap-2">
                {sentMessages.map(msg => (
                  <div key={msg.id} className="card bg-dark border-success">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div className="flex-grow-1">
                          <h3 className="card-title h6 text-light mb-1">{msg.subject}</h3>
                          <p className="small text-muted mb-0">To: {msg.recipientId}</p>
                        </div>
                        <button
                          onClick={() => handleDelete(msg.id)}
                          className="btn btn-sm btn-danger ms-2"
                        >
                          Delete
                        </button>
                      </div>
                      <p className="card-text text-light small mb-2">{msg.message.substring(0, 100)}{msg.message.length > 100 ? '...' : ''}</p>
                      <p className="text-muted small mb-0">{new Date(msg.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Messages;
