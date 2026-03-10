import axios from "axios";

const API_BASE = "/api";

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
});

export const chatAPI = {
  sendMessage: (message: string, config: any, conversationHistory: any[] = []) =>
    apiClient.post("/chat", {
      message,
      config,
      conversationHistory,
    }),

  generateImage: (prompt: string, config: any, size = "1024x1024") =>
    apiClient.post("/generate-image", {
      prompt,
      config,
      size,
    }),
};

export const healthCheck = () => apiClient.get("/health");
