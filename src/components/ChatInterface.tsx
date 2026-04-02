import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { SendHorizontal, Bot } from 'lucide-react';

export interface ChatMessage {
  id: string;
  isUser: boolean;
  content: string;
}

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isTyping: boolean;
  onSendMessage: (msg: string) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isTyping, onSendMessage }) => {
  const [inputValue, setInputValue] = useState('');
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSendMessage(inputValue.trim());
    setInputValue('');
  };

  return (
    <main className="main-content">
      <header className="top-header glass-panel">
        <h1>Food Business Compliance Assistant</h1>
        <div className="status">
          <span className="pulse"></span> AI Online
        </div>
      </header>

      <div className="chat-container">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.isUser ? 'user' : 'ai'} slide-up`}>
            <div className="avatar">
              {msg.isUser ? 'U' : <Bot size={24} />}
            </div>
            <div className="bubble">
              {msg.isUser ? (
                <p>{msg.content}</p>
              ) : (
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="message ai slide-up">
            <div className="avatar"><Bot size={24} /></div>
            <div className="bubble">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={endOfMessagesRef} />
      </div>

      <div className="input-container glass-panel">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ask about NAFDAC, CAC, or starting a business..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isTyping}
            autoComplete="off"
          />
          <button type="submit" className="send-btn" aria-label="Send Message" disabled={!inputValue.trim() || isTyping}>
            <SendHorizontal size={20} />
          </button>
        </form>
      </div>
    </main>
  );
};
