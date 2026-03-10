import React, { useState } from "react";
import "../styles/ChatInterface.css";
import { AIConfig, Message } from "../types";
import { chatAPI } from "../utils/api";

interface ChatInterfaceProps {
  config: AIConfig | null;
  messages: Message[];
  isLoading: boolean;
  onMessageSend: (message: string) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  config,
  messages,
  isLoading,
  onMessageSend,
}) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onMessageSend(input);
      setInput("");
    }
  };

  if (!config) {
    return (
      <div className="chat-placeholder">
        <p>🔧 Configure AI first to start chatting</p>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h3>Chat with {config.provider.toUpperCase()} - {config.model}</h3>
        <small>Temperature: {config.temperature}, Max Tokens: {config.maxTokens}</small>
      </div>

      <div className="messages-container">
        {messages.length === 0 && (
          <div className="empty-state">
            <p>No messages yet. Start a conversation!</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            <span className="role">{msg.role === "user" ? "You" : "AI"}</span>
            <p>{msg.content}</p>
            <small>{msg.timestamp.toLocaleTimeString()}</small>
          </div>
        ))}
        {isLoading && (
          <div className="message assistant loading">
            <span className="role">AI</span>
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={isLoading}
          maxLength={2000}
        />
        <button type="submit" disabled={isLoading || !input.trim()}>
          {isLoading ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
};
