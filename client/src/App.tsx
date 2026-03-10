import React, { useState, useEffect } from "react";
import "./styles/App.css";
import { ConfigForm } from "./components/ConfigForm";
import { UseCaseSelector } from "./components/UseCaseSelector";
import { ChatInterface } from "./components/ChatInterface";
import { ImageGenerator } from "./components/ImageGenerator";
import { CodeAnalyzer } from "./components/CodeAnalyzer";
import { Translator } from "./components/Translator";
import { useChat } from "./hooks/useChat";
import { AIConfig } from "./types";
import { healthCheck } from "./utils/api";

type UseCase = "chat" | "code" | "image" | "translate" | null;

function App() {
  const [config, setConfig] = useState<AIConfig | null>(null);
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase>(null);
  const [serverOnline, setServerOnline] = useState(true);
  const { messages, isLoading, error, sendMessage, clearMessages } = useChat();

  useEffect(() => {
    checkServerHealth();
    const interval = setInterval(checkServerHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const checkServerHealth = async () => {
    try {
      await healthCheck();
      setServerOnline(true);
    } catch {
      setServerOnline(false);
    }
  };

  const handleConfigSubmit = (newConfig: AIConfig) => {
    setConfig(newConfig);
    clearMessages();
    setSelectedUseCase("chat");
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>🤖 AI Integration Platform v1.0.0</h1>
          <p>Unified AI Solution Supporting OpenAI, Claude, Gemini & More</p>
        </div>
        <div className="server-status">
          <span className={`status-indicator ${serverOnline ? "online" : "offline"}`}></span>
          {serverOnline ? "Server Online" : "Server Offline"}
        </div>
      </header>

      <div className="app-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <ConfigForm onConfigSubmit={handleConfigSubmit} isLoading={isLoading} />
          {config && (
            <div className="current-config">
              <h3>Current Configuration</h3>
              <div className="config-display">
                <p>
                  <strong>Provider:</strong> {config.provider.toUpperCase()}
                </p>
                <p>
                  <strong>Model:</strong> {config.model}
                </p>
                <p>
                  <strong>Temperature:</strong> {config.temperature}
                </p>
                <button
                  onClick={() => {
                    setConfig(null);
                    setSelectedUseCase(null);
                    clearMessages();
                  }}
                  className="reset-btn"
                >
                  Change Config
                </button>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {!config ? (
            <div className="welcome-section">
              <div className="welcome-card">
                <h2>Welcome to AI Integration Platform</h2>
                <p>
                  This platform allows you to interact with multiple AI models from a single
                  interface.
                </p>
                <h3>Supported Features:</h3>
                <ul>
                  <li>💬 Chat with AI models</li>
                  <li>🖼️ Generate images with DALL-E</li>
                  <li>⚙️ Analyze and understand code</li>
                  <li>🌐 Translate text between languages</li>
                </ul>
                <p className="cta">Configure an AI provider to get started →</p>
              </div>
            </div>
          ) : (
            <>
              <UseCaseSelector
                selectedUseCase={selectedUseCase}
                onSelectUseCase={(useCase) => setSelectedUseCase(useCase as UseCase)}
              />

              <div className="use-case-content">
                {selectedUseCase === "chat" && (
                  <ChatInterface
                    config={config}
                    messages={messages}
                    isLoading={isLoading}
                    onMessageSend={sendMessage}
                  />
                )}

                {selectedUseCase === "code" && (
                  <CodeAnalyzer config={config} />
                )}

                {selectedUseCase === "image" && (
                  <ImageGenerator config={config} />
                )}

                {selectedUseCase === "translate" && (
                  <Translator config={config} />
                )}
              </div>

              {error && <div className="error-banner">{error}</div>}
            </>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p>AI Integration Platform © 2026 | Supports OpenAI, Anthropic, Google, HuggingFace</p>
      </footer>
    </div>
  );
}

export default App;
