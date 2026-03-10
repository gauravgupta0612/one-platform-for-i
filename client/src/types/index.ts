export interface AIProvider {
  name: "openai" | "anthropic" | "google" | "huggingface" | "groq";
  label: string;
  apiKeyPlaceholder: string;
  modelPlaceholder: string;
  models: Array<{ id: string; name: string }>;
}

export interface AIConfig {
  provider: "openai" | "anthropic" | "google" | "huggingface" | "groq";
  model: string;
  apiKey: string;
  temperature?: number;
  maxTokens?: number;
  apiBaseUrl?: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}
