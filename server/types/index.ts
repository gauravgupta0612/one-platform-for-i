export interface AIConfig {
  provider: "openai" | "anthropic" | "google" | "huggingface" | "groq";
  model: string;
  apiKey: string;
  temperature?: number;
  maxTokens?: number;
  apiBaseUrl?: string;
}

export interface ChatRequest {
  message: string;
  config: AIConfig;
  conversationHistory?: Array<{ role: string; content: string }>;
}

export interface ChatResponse {
  response: string;
  tokens?: number;
  provider: string;
}

export interface ImageGenerationRequest {
  prompt: string;
  config: AIConfig;
  size?: "256x256" | "512x512" | "1024x1024";
}

export interface ImageGenerationResponse {
  imageUrl: string;
  revisedPrompt?: string;
  provider: string;
}

export interface CodeAnalysisRequest {
  code: string;
  language: string;
  config: AIConfig;
}

export interface CodeAnalysisResponse {
  analysis: string;
  issues?: Array<{ line: number; issue: string }>;
  suggestions: string[];
}

export interface TranslationRequest {
  text: string;
  fromLanguage: string;
  toLanguage: string;
  config: AIConfig;
}

export interface TranslationResponse {
  translatedText: string;
  provider: string;
}
