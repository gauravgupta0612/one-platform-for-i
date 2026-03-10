import { OpenAI } from "openai";
import { ChatRequest, ChatResponse } from "../types/index";

export class OpenAIService {
  private client: OpenAI;

  constructor(apiKey: string) {
    this.client = new OpenAI({ apiKey });
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    try {
      const messages: Array<{ role: "user" | "assistant"; content: string }> =
        (request.conversationHistory as any) || [];
      messages.push({ role: "user", content: request.message });

      const response = await this.client.chat.completions.create({
        model: request.config.model,
        messages: messages,
        temperature: request.config.temperature || 0.7,
        max_tokens: request.config.maxTokens || 2000,
      });

      return {
        response:
          response.choices[0].message.content ||
          "No response generated",
        tokens: response.usage?.total_tokens,
        provider: "openai",
      };
    } catch (error) {
      throw new Error(`OpenAI Chat Error: ${error}`);
    }
  }

  async generateImage(prompt: string, size = "1024x1024") {
    try {
      const response = await this.client.images.generate({
        model: "dall-e-3",
        prompt: prompt,
        size: size as "256x256" | "512x512" | "1024x1024",
        quality: "standard",
        n: 1,
      });

      const data = (response.data as any) || [];
      return {
        imageUrl: data[0]?.url,
        revisedPrompt: data[0]?.revised_prompt,
        provider: "openai",
      };
    } catch (error) {
      throw new Error(`OpenAI Image Generation Error: ${error}`);
    }
  }
}
