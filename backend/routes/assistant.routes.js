import { Router } from "express";
import { askAssistant } from "../controllers/assistant.controller.js";
import { validateAssistantQuestion } from "../validators/assistant.validator.js";

const router = Router();

router.post("/ask", validateAssistantQuestion, askAssistant);

export default router;
