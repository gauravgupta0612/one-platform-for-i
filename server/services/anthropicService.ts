import Anthropic from "@anthropic-ai/sdk";
import { ChatRequest, ChatResponse } from "../types/index";

export class AnthropicService {
  private client: Anthropic;

  constructor(apiKey: string) {
    this.client = new Anthropic({ apiKey });
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    try {
      const messages: Array<{ role: "user" | "assistant"; content: string }> =
        (request.conversationHistory as any) || [];
      messages.push({ role: "user", content: request.message });

      const response = await (this.client as any).messages.create({
        model: request.config.model,
        max_tokens: request.config.maxTokens || 2000,
        messages: messages as any,
      });

      return {
        response:
          response.content[0].type === "text" ? response.content[0].text : "",
        tokens: response.usage?.output_tokens,
        provider: "anthropic",
      };
    } catch (error) {
      throw new Error(`Anthropic Chat Error: ${error}`);
    }
  }
}
