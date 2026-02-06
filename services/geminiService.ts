
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
  }

  async getToyRecommendation(prompt: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: "You are ToyJoy AI, an expert in children's play and development. Recommend toys or gift ideas based on age and interests. Keep responses friendly, professional, and helpful. Use Chinese as the primary language.",
          temperature: 0.7,
        },
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "抱歉，我现在遇到了一点问题。请稍后再试或直接咨询我们的客服人员。";
    }
  }
}

export const geminiService = new GeminiService();
