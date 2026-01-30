import { getGeminiResponse } from "../lib/gemini.js";

export const chatWithAi = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await getGeminiResponse(message);
    res.status(200).json({ response });
  } catch (error) {
    console.error("Error in chatWithAi controller:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
