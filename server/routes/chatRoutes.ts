import { Express, Request, Response, NextFunction } from "express";
import { ChatRequest, ChatResponse } from "../types/index";
import { OpenAIService } from "../services/openaiService";
import { AnthropicService } from "../services/anthropicService";
import { GoogleService } from "../services/googleService";
import { HuggingFaceService } from "../services/huggingfaceService";
import { GroqService } from "../services/groqService";
import { asyncHandler } from "../middleware/errorHandler";

export function setupChatRoutes(app: Express) {
  app.post(
    "/api/chat",
    asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
      const { message, config, conversationHistory } = req.body;

      if (!message || !config) {
        return res
          .status(400)
          .json({ error: "Message and config are required" });
      }

      let service: any;

      switch (config.provider) {
        case "openai":
          if (!config.apiKey && !process.env.OPENAI_API_KEY) {
            return res.status(400).json({ error: "OpenAI API key not found" });
          }
          service = new OpenAIService(config.apiKey || process.env.OPENAI_API_KEY);
          break;

        case "anthropic":
          if (!config.apiKey && !process.env.ANTHROPIC_API_KEY) {
            return res
              .status(400)
              .json({ error: "Anthropic API key not found" });
          }
          service = new AnthropicService(
            config.apiKey || process.env.ANTHROPIC_API_KEY
          );
          break;

        case "google":
          if (!config.apiKey && !process.env.GOOGLE_API_KEY) {
            return res.status(400).json({ error: "Google API key not found" });
          }
          service = new GoogleService(
            config.apiKey || process.env.GOOGLE_API_KEY
          );
          break;

        case "huggingface":
          if (!config.apiKey && !process.env.HUGGINGFACE_API_KEY) {
            return res
              .status(400)
              .json({ error: "HuggingFace API key not found" });
          }
          service = new HuggingFaceService(
            config.apiKey || process.env.HUGGINGFACE_API_KEY
          );
          break;

        case "groq":
          if (!config.apiKey && !process.env.GROQ_API_KEY) {
            return res.status(400).json({ error: "Groq API key not found" });
          }
          const groqBaseUrl = config.apiBaseUrl || process.env.GROQ_API_BASE_URL || "https://api.groq.com/openai/v1";
          service = new GroqService(
            config.apiKey || process.env.GROQ_API_KEY,
            groqBaseUrl
          );
          break;

        default:
          return res.status(400).json({ error: "Invalid AI provider" });
      }

      const chatRequest: ChatRequest = {
        message,
        config,
        conversationHistory,
      };

      const response = await service.chat(chatRequest);
      res.json(response);
    })
  );
}
