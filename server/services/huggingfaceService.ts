import axios from "axios";
import { ChatRequest, ChatResponse } from "../types/index";

export class HuggingFaceService {
  private apiKey: string;
  private baseURL = "https://api-inference.huggingface.co/models";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    try {
      const conversationText = ((request.conversationHistory as any) || [])
        .map((msg: any) => `${msg.role}: ${msg.content}`)
        .join("\n");

      const fullPrompt = conversationText
        ? `${conversationText}\nuser: ${request.message}`
        : request.message;

      const response = await axios.post(
        `${this.baseURL}/${request.config.model}`,
        { inputs: fullPrompt },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      let responseText = "";
      if (Array.isArray(response.data)) {
        responseText = response.data[0]?.generated_text || "";
      } else {
        responseText = (response.data as any).generated_text || "";
      }

      return {
        response: responseText,
        provider: "huggingface",
      };
    } catch (error) {
      throw new Error(`HuggingFace Chat Error: ${error}`);
    }
  }
}
