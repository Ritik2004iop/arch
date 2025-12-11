import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askGemini = async (query: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm sorry, my brain (API Key) is currently missing. Please try again later.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: "You are a helpful and polite shopping assistant for 'ArchBytes', a premium e-commerce store selling furniture, lighting, and decor. Keep answers concise, enthusiastic, and focused on helping the customer find products or get design advice. Do not mention specific prices unless asked, as they might change.",
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting right now. Please check your connection.";
  }
};
