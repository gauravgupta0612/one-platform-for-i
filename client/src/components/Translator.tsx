import React, { useState } from "react";
import "../styles/Translator.css";
import { AIConfig } from "../types";
import { chatAPI } from "../utils/api";

interface TranslatorProps {
  config: AIConfig | null;
}

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "ko", name: "Korean" },
];

export const Translator: React.FC<TranslatorProps> = ({ config }) => {
  const [sourceText, setSourceText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("es");
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceText.trim()) {
      setError("Please enter text to translate");
      return;
    }

    setIsLoading(true);
    setError(null);
    setTranslatedText(null);

    try {
      const sourceLangName = LANGUAGES.find((l) => l.code === sourceLang)?.name;
      const targetLangName = LANGUAGES.find((l) => l.code === targetLang)?.name;

      const response = await chatAPI.sendMessage(
        `Translate the following text from ${sourceLangName} to ${targetLangName}. Only provide the translation, nothing else.\n\n${sourceText}`,
        config
      );
      setTranslatedText(response.data.response);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to translate");
    } finally {
      setIsLoading(false);
    }
  };

  if (!config) {
    return (
      <div className="translator-placeholder">
        <p>🔧 Configure AI first to translate text</p>
      </div>
    );
  }

  return (
    <div className="translator-container">
      <h3>Text Translator</h3>

      <form onSubmit={handleTranslate} className="translator-form">
        <div className="language-row">
          <div className="form-group">
            <label htmlFor="sourceLang">From</label>
            <select
              id="sourceLang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <button type="button" className="swap-btn">
            ⇄
          </button>

          <div className="form-group">
            <label htmlFor="targetLang">To</label>
            <select
              id="targetLang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <textarea
          value={sourceText}
          onChange={(e) => setSourceText(e.target.value)}
          placeholder="Enter text to translate..."
          disabled={isLoading}
          rows={5}
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Translating..." : "Translate"}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {translatedText && (
        <div className="translation-result">
          <h4>Translation</h4>
          <p>{translatedText}</p>
        </div>
      )}
    </div>
  );
};
