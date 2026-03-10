import { OpenAI } from "openai";
import { ChatRequest, ChatResponse } from "../types/index";

export class GroqService {
  private client: OpenAI;

  constructor(apiKey: string, baseURL: string = "https://api.groq.com/openai/v1") {
    this.client = new OpenAI({
      apiKey: apiKey,
      baseURL: baseURL,
    });
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    try {
      const messages: Array<{ role: "user" | "assistant"; content: string }> =
        (request.conversationHistory as any) || [];
      messages.push({ role: "user" as const, content: request.message });

      const response = await this.client.chat.completions.create({
        model: request.config.model,
        messages: messages as any,
        temperature: request.config.temperature || 0.7,
        max_tokens: request.config.maxTokens || 2000,
      });

      return {
        response:
          response.choices[0].message.content ||
          "No response generated",
        tokens: response.usage?.total_tokens,
        provider: "groq",
      };
    } catch (error) {
      throw new Error(`Groq Chat Error: ${error}`);
    }
  }
}
