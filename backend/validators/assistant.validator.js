import { z } from "zod";

const questionSchema = z.object({
  question: z.string().trim().min(2).max(2000),
  language: z.enum(["ne", "en"]).default("ne")
});

export function validateAssistantQuestion(req, res, next) {
  const result = questionSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid question.",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
  }

  req.body = result.data;
  next();
}
