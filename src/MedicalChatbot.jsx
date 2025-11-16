import React, { useState, useRef, useEffect } from 'react';

export default function MedicalChatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! I\'m your medical assistant. How can I help you today? Please note that I provide general information only and cannot replace professional medical advice.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
  if (!input.trim()) return;

  // Add user message
  const userMessage = {
    id: messages.length + 1,
    type: "user",
    text: input,
    timestamp: new Date(),
  };

  setMessages((prev) => [...prev, userMessage]);
  setInput("");
  setIsTyping(true);

  try {
    // 🔥 Call backend (Node + Ollama)
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await response.json();

    // Add bot response
    const botMessage = {
      id: messages.length + 2,
      type: "bot",
      text: data.reply || "Sorry, I could not process that.",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, botMessage]);
  } catch (error) {
    console.error("Error:", error);

    const botMessage = {
      id: messages.length + 2,
      type: "bot",
      text: "⚠️ Server error. Make sure backend is running.",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, botMessage]);
  }

  setIsTyping(false);
};


  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.botIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <rect x="3" y="11" width="18" height="10" rx="2" />
              <circle cx="8" cy="15" r="1" fill="white" />
              <circle cx="16" cy="15" r="1" fill="white" />
              <path d="M9 7l-1-4M15 7l1-4M9 11v-1M15 11v-1" />
            </svg>
          </div>
          <div>
            <h1 style={styles.title}>Medical Assistant</h1>
            <p style={styles.subtitle}>Available 24/7 for health information</p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div style={styles.disclaimer}>
        <div style={styles.disclaimerContent}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#92400e" strokeWidth="2" style={styles.alertIcon}>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p style={styles.disclaimerText}>
            <strong>Important:</strong> This chatbot provides general health information only. 
            Always consult qualified healthcare professionals for medical advice, diagnosis, or treatment.
          </p>
        </div>
      </div>

      {/* Messages */}
      <div style={styles.messagesContainer}>
        <div style={styles.messagesWrapper}>
          {messages.map((message) => (
            <div
              key={message.id}
              style={{
                ...styles.messageRow,
                ...(message.type === 'user' ? styles.messageRowUser : {})
              }}
            >
              <div style={message.type === 'bot' ? styles.avatarBot : styles.avatarUser}>
                {message.type === 'bot' ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <circle cx="8" cy="15" r="1" fill="white" />
                    <circle cx="16" cy="15" r="1" fill="white" />
                    <path d="M9 7l-1-4M15 7l1-4M9 11v-1M15 11v-1" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                )}
              </div>

              <div style={styles.messageContent}>
                <div style={message.type === 'bot' ? styles.messageBubbleBot : styles.messageBubbleUser}>
                  <p style={message.type === 'bot' ? styles.messageTextBot : styles.messageTextUser}>
                    {message.text}
                  </p>
                </div>
                <span style={styles.timestamp}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={styles.messageRow}>
              <div style={styles.avatarBot}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <circle cx="8" cy="15" r="1" fill="white" />
                  <circle cx="16" cy="15" r="1" fill="white" />
                </svg>
              </div>
              <div style={styles.messageContent}>
                <div style={styles.messageBubbleBot}>
                  <div style={styles.typingIndicator}>
                    <span style={{...styles.dot, animationDelay: '0ms'}}></span>
                    <span style={{...styles.dot, animationDelay: '150ms'}}></span>
                    <span style={{...styles.dot, animationDelay: '300ms'}}></span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div style={styles.inputArea}>
        <div style={styles.inputWrapper}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Describe your symptoms or ask a health question..."
            style={styles.textarea}
            rows="1"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            style={{
              ...styles.sendButton,
              ...(input.trim() ? {} : styles.sendButtonDisabled)
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        <p style={styles.inputHint}>Press Enter to send • Shift + Enter for new line</p>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    background: 'linear-gradient(to bottom right, #eff6ff, #ecfeff)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
  },
  header: {
    backgroundColor: 'white',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    borderBottom: '1px solid #dbeafe'
  },
  headerContent: {
    maxWidth: '896px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  botIcon: {
    backgroundColor: '#2563eb',
    padding: '8px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    margin: '0'
  },
  subtitle: {
    fontSize: '14px',
    color: '#6b7280',
    margin: '0'
  },
  disclaimer: {
    backgroundColor: '#fffbeb',
    borderBottom: '1px solid #fcd34d'
  },
  disclaimerContent: {
    maxWidth: '896px',
    margin: '0 auto',
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px'
  },
  alertIcon: {
    flexShrink: 0,
    marginTop: '2px'
  },
  disclaimerText: {
    fontSize: '14px',
    color: '#92400e',
    margin: '0',
    lineHeight: '1.5'
  },
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px'
  },
  messagesWrapper: {
    maxWidth: '896px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  messageRow: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start'
  },
  messageRowUser: {
    flexDirection: 'row-reverse'
  },
  avatarBot: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#2563eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  avatarUser: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'linear-gradient(to bottom right, #14b8a6, #06b6d4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  messageContent: {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '600px'
  },
  messageBubbleBot: {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '12px 16px',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
  },
  messageBubbleUser: {
    background: 'linear-gradient(to bottom right, #14b8a6, #06b6d4)',
    borderRadius: '16px',
    padding: '12px 16px',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
  },
  messageTextBot: {
    fontSize: '14px',
    color: '#1f2937',
    lineHeight: '1.6',
    margin: '0'
  },
  messageTextUser: {
    fontSize: '14px',
    color: 'white',
    lineHeight: '1.6',
    margin: '0'
  },
  timestamp: {
    fontSize: '12px',
    color: '#9ca3af',
    marginTop: '6px',
    paddingLeft: '8px'
  },
  typingIndicator: {
    display: 'flex',
    gap: '6px'
  },
  dot: {
    width: '8px',
    height: '8px',
    backgroundColor: '#9ca3af',
    borderRadius: '50%',
    display: 'inline-block',
    animation: 'bounce 1.4s infinite ease-in-out'
  },
  inputArea: {
    backgroundColor: 'white',
    borderTop: '1px solid #e5e7eb',
    boxShadow: '0 -1px 3px rgba(0, 0, 0, 0.1)'
  },
  inputWrapper: {
    maxWidth: '896px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-end'
  },
  textarea: {
    flex: 1,
    padding: '12px 16px',
    border: '1px solid #d1d5db',
    borderRadius: '12px',
    resize: 'none',
    fontSize: '14px',
    fontFamily: 'inherit',
    color: '#1f2937',
    minHeight: '48px',
    maxHeight: '120px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  sendButton: {
    backgroundColor: '#2563eb',
    background: 'linear-gradient(to right, #2563eb, #0891b2)',
    color: 'white',
    padding: '12px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.2s'
  },
  sendButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed'
  },
  inputHint: {
    fontSize: '12px',
    color: '#9ca3af',
    textAlign: 'center',
    margin: '8px 0 0 0',
    paddingBottom: '8px'
  }
};