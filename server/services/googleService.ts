import { GoogleGenerativeAI } from "@google/generative-ai";
import { ChatRequest, ChatResponse } from "../types/index";

export class GoogleService {
  private client: GoogleGenerativeAI;

  constructor(apiKey: string) {
    this.client = new GoogleGenerativeAI(apiKey);
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    try {
      const model = this.client.getGenerativeModel({
        model: request.config.model,
      });

      const chat = model.startChat({
        history: ((request.conversationHistory as any) || []).map((msg: any) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }],
        })),
      });

      const result = await chat.sendMessage(request.message);
      const response = await result.response;
      const text = response.text();

      return {
        response: text,
        provider: "google",
      };
    } catch (error) {
      throw new Error(`Google Gemini Chat Error: ${error}`);
    }
  }
}
