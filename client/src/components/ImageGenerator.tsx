import React, { useState } from "react";
import "../styles/ImageGenerator.css";
import { AIConfig } from "../types";
import { chatAPI } from "../utils/api";

interface ImageGeneratorProps {
  config: AIConfig | null;
}

export const ImageGenerator: React.FC<ImageGeneratorProps> = ({ config }) => {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config || config.provider !== "openai") {
      setError("Image generation is only supported by OpenAI");
      return;
    }

    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const response = await chatAPI.generateImage(prompt, config);
      setImageUrl(response.data.imageUrl);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to generate image");
    } finally {
      setIsLoading(false);
    }
  };

  if (!config) {
    return (
      <div className="image-placeholder">
        <p>🔧 Configure AI first to generate images</p>
      </div>
    );
  }

  if (config.provider !== "openai") {
    return (
      <div className="image-placeholder">
        <p>⚠️ Image generation is only supported by OpenAI</p>
      </div>
    );
  }

  return (
    <div className="image-generator-container">
      <h3>Image Generator (DALL-E)</h3>

      <form onSubmit={handleGenerateImage} className="image-form">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate..."
          disabled={isLoading}
          rows={4}
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Generating..." : "Generate Image"}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {imageUrl && (
        <div className="generated-image">
          <img src={imageUrl} alt="Generated" />
          <a href={imageUrl} download className="download-btn">
            Download
          </a>
        </div>
      )}

      {!imageUrl && !error && (
        <div className="placeholder">
          <p>Generated images will appear here</p>
        </div>
      )}
    </div>
  );
};
