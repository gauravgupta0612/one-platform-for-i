import React, { useState } from "react";
import "../styles/CodeAnalyzer.css";
import { AIConfig } from "../types";
import { chatAPI } from "../utils/api";

interface CodeAnalyzerProps {
  config: AIConfig | null;
}

export const CodeAnalyzer: React.FC<CodeAnalyzerProps> = ({ config }) => {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError("Please enter some code to analyze");
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await chatAPI.sendMessage(
        `Analyze this ${language} code and provide suggestions:\n\n${code}`,
        config
      );
      setAnalysis(response.data.response);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to analyze code");
    } finally {
      setIsLoading(false);
    }
  };

  if (!config) {
    return (
      <div className="code-placeholder">
        <p>🔧 Configure AI first to analyze code</p>
      </div>
    );
  }

  return (
    <div className="code-analyzer-container">
      <h3>Code Analyzer</h3>

      <form onSubmit={handleAnalyze} className="code-form">
        <div className="form-group">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="go">Go</option>
            <option value="rust">Rust</option>
          </select>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          disabled={isLoading}
          rows={8}
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Analyzing..." : "Analyze Code"}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {analysis && (
        <div className="analysis-result">
          <h4>Analysis Result</h4>
          <pre>{analysis}</pre>
        </div>
      )}
    </div>
  );
};
