import express from "express";
import cors from "cors";
import assistantRoutes from "./routes/assistant.routes.js";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "*"
}));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "Sewa-Sathi API",
    status: "healthy"
  });
});

app.use("/api/assistant", assistantRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
