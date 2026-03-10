export const AI_PROVIDERS = [
  {
    name: "openai",
    label: "OpenAI (GPT-4, DALL-E)",
    apiKeyPlaceholder: "sk-...",
    modelPlaceholder: "gpt-4o-mini",
    models: [
      { id: "gpt-4o-mini", name: "GPT-4 Mini" },
      { id: "gpt-4-turbo", name: "GPT-4 Turbo" },
      { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo" },
    ],
  },
  {
    name: "anthropic",
    label: "Anthropic (Claude)",
    apiKeyPlaceholder: "sk-ant-...",
    modelPlaceholder: "claude-3-haiku",
    models: [
      { id: "claude-3-haiku", name: "Claude 3 Haiku" },
      { id: "claude-3-opus", name: "Claude 3 Opus" },
      { id: "claude-3-sonnet", name: "Claude 3 Sonnet" },
    ],
  },
  {
    name: "google",
    label: "Google (Gemini)",
    apiKeyPlaceholder: "AIza...",
    modelPlaceholder: "gemini-pro",
    models: [
      { id: "gemini-pro", name: "Gemini Pro" },
      { id: "gemini-pro-vision", name: "Gemini Pro Vision" },
    ],
  },
  {
    name: "huggingface",
    label: "HuggingFace",
    apiKeyPlaceholder: "hf_...",
    modelPlaceholder: "gpt2",
    models: [
      { id: "gpt2", name: "GPT-2" },
      { id: "meta-llama/Llama-2-7b", name: "Llama 2" },
      { id: "tiiuae/falcon-7b", name: "Falcon 7B" },
    ],
  },
  {
    name: "groq",
    label: "Groq (Lightning Fast)",
    apiKeyPlaceholder: "gsk_...",
    modelPlaceholder: "llama-3.1-8b-instant",
    models: [
      { id: "llama-3.1-8b-instant", name: "Llama 3.1 8B Instant" },
      { id: "llama-3.1-70b-versatile", name: "Llama 3.1 70B Versatile" },
      { id: "mixtral-8x7b-32768", name: "Mixtral 8x7B" },
      { id: "gemma-7b-it", name: "Gemma 7B" },
    ],
  },
];

export const USE_CASES = [
  {
    id: "chat",
    name: "AI Chat Assistant",
    description: "Chat with AI models",
    icon: "💬",
  },
  {
    id: "code",
    name: "Code Analysis",
    description: "Analyze and debug code",
    icon: "⚙️",
  },
  {
    id: "image",
    name: "Image Generation",
    description: "Generate images with DALL-E",
    icon: "🖼️",
  },
  {
    id: "translate",
    name: "Translation",
    description: "Translate text between languages",
    icon: "🌐",
  },
];
