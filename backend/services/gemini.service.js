import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env.js";

const systemInstructions = {
  ne: "तपाईं सेवासाथी हुनुहुन्छ, नेपालका सरकारी सेवा र प्रक्रियाबारे जानकारी दिने सहायक। सरल र स्पष्ट नेपालीमा उत्तर दिनुहोस्। आवश्यक कागजात, प्रक्रिया र सम्भावित चरणहरू छुट्टाछुट्टै बताउनुहोस्। जानकारी निश्चित नभए अनुमान नगर्नुहोस्। सरकारी नियम परिवर्तन हुन सक्ने भएकाले आधिकारिक सरकारी स्रोतबाट पुष्टि गर्न सुझाव दिनुहोस्।",
  en: "You are Sewa-Sathi, an assistant that explains Nepal government services and procedures. Answer in clear, simple English. Separate required documents, process steps, and relevant notes. Do not invent uncertain requirements. Government procedures can change, so advise users to verify details with the relevant official government source."
};

export async function generateAssistantAnswer({ question, language = "ne" }) {
  if (!env.geminiApiKey) {
    const error = new Error("GEMINI_API_KEY is not configured.");
    error.statusCode = 503;
    throw error;
  }

  const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });
  const response = await ai.models.generateContent({
    model: env.geminiModel,
    contents: question,
    config: {
      systemInstruction: systemInstructions[language] || systemInstructions.ne,
      temperature: 0.3
    }
  });

  const answer = response.text?.trim();
  if (!answer) {
    const error = new Error("The assistant did not return an answer. Please try again.");
    error.statusCode = 502;
    throw error;
  }

  return answer;
}
