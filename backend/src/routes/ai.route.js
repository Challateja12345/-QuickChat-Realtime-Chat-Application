import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { chatWithAi } from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/chat", protectRoute, chatWithAi);

export default router;
