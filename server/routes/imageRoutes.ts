import { Express } from "express";
import { OpenAIService } from "../services/openaiService";
import { asyncHandler } from "../middleware/errorHandler";

export function setupImageRoutes(app: Express) {
  app.post(
    "/api/generate-image",
    asyncHandler(async (req, res) => {
      const { prompt, config, size } = req.body;

      if (!prompt || !config) {
        return res
          .status(400)
          .json({ error: "Prompt and config are required" });
      }

      if (config.provider !== "openai") {
        return res.status(400).json({
          error: "Image generation is currently only supported by OpenAI",
        });
      }

      const service = new OpenAIService(
        config.apiKey || process.env.OPENAI_API_KEY!
      );
      const response = await service.generateImage(
        prompt,
        size || "1024x1024"
      );

      res.json(response);
    })
  );
}
