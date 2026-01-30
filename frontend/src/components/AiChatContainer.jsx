import { useRef, useEffect, useState } from "react";
import { useAiStore } from "../store/useAiStore";
import { useAuthStore } from "../store/useAuthStore";
import { Send, Bot, X } from "lucide-react";

const AiChatContainer = () => {
  const { messages, sendMessage, isTyping, toggleAiChat } = useAiStore();
  const { authUser } = useAuthStore();
  const [input, setInput] = useState("");
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    await sendMessage(input);
    setInput("");
  };

  return (
    <div className="flex-1 flex flex-col overflow-auto bg-base-100">
      {/* Header */}
      <div className="p-4 border-b border-base-300 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Bot className="size-6 text-primary" />
          </div>
          <div>
            <h3 className="font-medium">AI Assistant</h3>
            <p className="text-sm text-base-content/70">Powered by Gemini</p>
          </div>
        </div>
        <button onClick={toggleAiChat} className="btn btn-ghost btn-sm btn-circle">
          <X className="size-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Bot className="size-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-medium">How can I help you today?</h3>
              <p className="text-base-content/60">Ask me anything about programming, life, or just chat!</p>
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`chat ${msg.role === "user" ? "chat-end" : "chat-start"}`}>
            <div className="chat-image avatar">
              <div className="size-10 rounded-full border">
                {msg.role === "user" ? (
                  <img src={authUser.profilePic || "/avatar.png"} alt="profile" />
                ) : (
                  <div className="flex items-center justify-center h-full bg-primary/10">
                    <Bot className="size-6 text-primary" />
                  </div>
                )}
              </div>
            </div>
            <div className="chat-header mb-1">
              <time className="text-xs opacity-50 ml-1">
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </time>
            </div>
            <div className={`chat-bubble flex flex-col ${msg.role === "user" ? "chat-bubble-primary" : "bg-base-200"}`}>
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="size-10 rounded-full border flex items-center justify-center bg-primary/10">
                <Bot className="size-6 text-primary" />
              </div>
            </div>
            <div className="chat-bubble bg-base-200">
              <span className="loading loading-dots loading-sm"></span>
            </div>
          </div>
        )}
        <div ref={messageEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 w-full">
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <input
            type="text"
            className="input input-bordered w-full flex-1 rounded-lg input-sm sm:input-md"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary btn-sm sm:btn-md btn-circle"
            disabled={!input.trim() || isTyping}
          >
            <Send size={22} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AiChatContainer;
