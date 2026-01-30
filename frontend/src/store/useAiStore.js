import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useAiStore = create((set, get) => ({
  messages: [],
  isAiChatOpen: false,
  isTyping: false,

  toggleAiChat: () => set((state) => ({ isAiChatOpen: !state.isAiChatOpen })),

  sendMessage: async (message) => {
    const { messages } = get();
    set({ messages: [...messages, { role: "user", content: message }], isTyping: true });

    try {
      const res = await axiosInstance.post("/ai/chat", { message });
      set({
        messages: [...messages, { role: "user", content: message }, { role: "ai", content: res.data.response }],
      });
    } catch (error) {
      toast.error("Failed to get response from AI");
      console.error(error);
    } finally {
      set({ isTyping: false });
    }
  },

  clearChat: () => set({ messages: [] }),
}));
