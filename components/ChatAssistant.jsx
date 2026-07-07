'use client';
import { useState, useRef, useEffect, useCallback, memo } from 'react';
import styles from './ChatAssistant.module.css';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { sanitizeInput } from '@/lib/sanitize';
import { MAX_MESSAGE_LENGTH, SUGGESTED_QUERIES } from '@/lib/constants';

/**
 * Individual chat message bubble component.
 * Memoized to prevent unnecessary re-renders when new messages are added.
 * @param {object} props
 * @param {'user'|'model'} props.role - Who sent the message.
 * @param {string} props.text - The message content.
 */
const ChatMessage = memo(function ChatMessage({ role, text }) {
  const isUser = role === 'user';
  return (
    <div
      className={`${styles.messageWrapper} ${isUser ? styles.userWrapper : styles.modelWrapper}`}
      role="row"
    >
      <div className={styles.avatar} aria-hidden="true">
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      <div
        className={`${styles.message} ${isUser ? styles.userMessage : styles.modelMessage}`}
        role="article"
        aria-label={`${isUser ? 'You' : 'Niti'} said`}
      >
        {text}
      </div>
    </div>
  );
});

/**
 * AI Chat Assistant component for the Niti civic companion.
 * Provides a conversational interface where users can ask questions
 * about government services, schemes, and civic issues in English or Hindi.
 *
 * Features:
 * - Real-time AI responses via the Groq API
 * - Conversation history management
 * - Suggested quick-action query chips
 * - Input sanitization and length validation
 * - Full ARIA accessibility for screen readers
 * - Memoized message rendering for performance
 *
 * @returns {JSX.Element} The chat assistant interface.
 */
export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Namaste! I am Niti, your AI Civic Companion. How can I assist you with government services today? (आप हिंदी में भी पूछ सकते हैं)' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const lastSubmitRef = useRef(0);

  /** Smoothly scrolls the message container to show the latest message. */
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  /**
   * Handles input field changes with character count tracking.
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleInputChange = useCallback((e) => {
    const value = e.target.value;
    if (value.length <= MAX_MESSAGE_LENGTH) {
      setInput(value);
      setCharCount(value.length);
    }
  }, []);

  /**
   * Sends a message to the AI assistant.
   * Includes debounce protection to prevent rapid duplicate submissions.
   * @param {string} messageText - The message to send.
   */
  const sendMessage = useCallback(async (messageText) => {
    const trimmed = messageText.trim();
    if (!trimmed || isLoading) return;

    // Debounce: prevent submissions within 1 second of each other
    const now = Date.now();
    if (now - lastSubmitRef.current < 1000) return;
    lastSubmitRef.current = now;

    const sanitized = sanitizeInput(trimmed);
    if (!sanitized) return;

    setInput('');
    setCharCount(0);
    setMessages(prev => [...prev, { role: 'user', text: sanitized }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: sanitized, history: messages }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setMessages(prev => [...prev, { role: 'model', text: data.text }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'model',
        text: `⚠️ Error: ${error.message || 'Could not connect to the server. Please try again later.'}`
      }]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }, [isLoading, messages]);

  /**
   * Handles form submission from the input field.
   * @param {React.FormEvent} e
   */
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    sendMessage(input);
  }, [input, sendMessage]);

  /**
   * Handles clicking a suggested query chip.
   * @param {string} query - The suggested query text.
   */
  const handleSuggestionClick = useCallback((query) => {
    sendMessage(query);
  }, [sendMessage]);

  return (
    <div className={styles.container} role="region" aria-label="AI Chat Assistant">
      {/* Header */}
      <div className={styles.header}>
        <Bot className={styles.headerIcon} aria-hidden="true" />
        <div>
          <h3 id="chat-title">AI Assistant</h3>
          <span className={styles.status} role="status" aria-live="polite">Online</span>
        </div>
      </div>

      {/* Messages Area */}
      <div
        className={styles.messagesContainer}
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
        aria-relevant="additions"
        aria-labelledby="chat-title"
      >
        {messages.map((msg, idx) => (
          <ChatMessage key={idx} role={msg.role} text={msg.text} />
        ))}

        {isLoading && (
          <div
            className={`${styles.messageWrapper} ${styles.modelWrapper}`}
            role="status"
            aria-label="Niti is thinking"
          >
            <div className={styles.avatar} aria-hidden="true"><Bot size={16} /></div>
            <div className={`${styles.message} ${styles.modelMessage} ${styles.loadingMessage}`}>
              <Loader2 className={styles.spinner} size={16} aria-hidden="true" /> Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Queries */}
      {messages.length <= 1 && (
        <div className={styles.suggestions} role="group" aria-label="Suggested questions">
          {SUGGESTED_QUERIES.map((query, idx) => (
            <button
              key={idx}
              type="button"
              className={styles.suggestionChip}
              onClick={() => handleSuggestionClick(query)}
              disabled={isLoading}
              aria-label={`Ask: ${query}`}
            >
              {query}
            </button>
          ))}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className={styles.inputForm} role="search" aria-label="Send a message">
        <label htmlFor="chat-input" className={styles.srOnly}>
          Type your message
        </label>
        <input
          id="chat-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Ask about a scheme, service or issue..."
          className={styles.input}
          disabled={isLoading}
          aria-describedby="char-count"
          maxLength={MAX_MESSAGE_LENGTH}
          autoComplete="off"
        />
        {charCount > MAX_MESSAGE_LENGTH * 0.8 && (
          <span id="char-count" className={styles.charCount} aria-live="polite">
            {charCount}/{MAX_MESSAGE_LENGTH}
          </span>
        )}
        <button
          type="submit"
          className={styles.sendButton}
          disabled={!input.trim() || isLoading}
          aria-label="Send Message"
        >
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
