import { generateAssistantAnswer } from "../services/gemini.service.js";

export async function askAssistant(req, res, next) {
  try {
    const { question, language } = req.body;
    const answer = await generateAssistantAnswer({ question, language });

    res.status(200).json({
      success: true,
      data: {
        question,
        answer,
        language
      }
    });
  } catch (error) {
    next(error);
  }
}
