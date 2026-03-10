import React, { useState } from "react";
import "../styles/ConfigForm.css";
import { AIConfig } from "../types";
import { AI_PROVIDERS } from "../utils/constants";

interface ConfigFormProps {
  onConfigSubmit: (config: AIConfig) => void;
  isLoading?: boolean;
}

export const ConfigForm: React.FC<ConfigFormProps> = ({
  onConfigSubmit,
  isLoading = false,
}) => {
  const [selectedProvider, setSelectedProvider] = useState<string>("openai");
  const [formData, setFormData] = useState<AIConfig>({
    provider: "openai",
    model: "gpt-4o-mini",
    apiKey: "",
    temperature: 0.7,
    maxTokens: 2000,
  });

  const provider = AI_PROVIDERS.find((p) => p.name === selectedProvider);

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newProvider = e.target.value;
    setSelectedProvider(newProvider);
    setFormData((prev) => ({
      ...prev,
      provider: newProvider as any,
      model:
        AI_PROVIDERS.find((p) => p.name === newProvider)?.models[0].id ||
        "gpt-4o-mini",
    }));
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      model: e.target.value,
    }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "temperature" || name === "maxTokens"
          ? parseFloat(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.apiKey) {
      alert("Please enter an API key");
      return;
    }
    onConfigSubmit(formData);
  };

  return (
    <div className="config-form-container">
      <h2>AI Configuration</h2>
      <form onSubmit={handleSubmit} className="config-form">
        <div className="form-group">
          <label htmlFor="provider">AI Provider *</label>
          <select
            id="provider"
            value={selectedProvider}
            onChange={handleProviderChange}
            required
          >
            {AI_PROVIDERS.map((p) => (
              <option key={p.name} value={p.name}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="model">Model *</label>
          <select
            id="model"
            name="model"
            value={formData.model}
            onChange={handleModelChange}
            required
          >
            {provider?.models.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="apiKey">
            API Key * <span className="info">(Stored locally, never sent to server)</span>
          </label>
          <input
            id="apiKey"
            type="password"
            name="apiKey"
            value={formData.apiKey}
            onChange={handleInputChange}
            placeholder={provider?.apiKeyPlaceholder}
            required
          />
        </div>

        {selectedProvider === "groq" && (
          <div className="form-group">
            <label htmlFor="apiBaseUrl">
              API Base URL <span className="info">(Optional - defaults to https://api.groq.com/openai/v1)</span>
            </label>
            <input
              id="apiBaseUrl"
              type="url"
              name="apiBaseUrl"
              value={formData.apiBaseUrl || ""}
              onChange={handleInputChange}
              placeholder="https://api.groq.com/openai/v1"
            />
          </div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="temperature">Temperature</label>
            <input
              id="temperature"
              type="number"
              name="temperature"
              value={formData.temperature}
              onChange={handleInputChange}
              min="0"
              max="2"
              step="0.1"
            />
            <small>0 = Deterministic, 2 = Creative</small>
          </div>

          <div className="form-group">
            <label htmlFor="maxTokens">Max Tokens</label>
            <input
              id="maxTokens"
              type="number"
              name="maxTokens"
              value={formData.maxTokens}
              onChange={handleInputChange}
              min="100"
              max="4000"
              step="100"
            />
          </div>
        </div>

        <button type="submit" disabled={isLoading} className="submit-btn">
          {isLoading ? "Configuring..." : "Configure AI"}
        </button>
      </form>
    </div>
  );
};
