import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ChatLumo() {
  const [messages, setMessages] = useState([
    { sender: "Chat Lumo", text: "Hi, I'm Chat Lumo 🔹. Ask me anything!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "You", text: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { sender: "Chat Lumo", text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "Chat Lumo", text: "⚠️ Sorry, I couldn't connect to the server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-200 to-blue-500 flex items-center justify-center p-4">
      <div className="w-full max-w-lg shadow-xl rounded-2xl border border-blue-300 bg-white/80 flex flex-col h-[80vh] p-4">
        <h1 className="text-2xl font-bold text-blue-800 text-center mb-3">
          Chat Lumo
        </h1>
        <div className="flex-1 overflow-y-auto space-y-3 bg-white/70 rounded-lg p-3">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`p-2 rounded-xl max-w-xs ${
                msg.sender === "You"
                  ? "bg-blue-600 text-white self-end ml-auto"
                  : "bg-blue-100 text-blue-900"
              }`}
            >
              <strong>{msg.sender}: </strong>
              {msg.text}
            </motion.div>
          ))}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-2 rounded-xl bg-blue-100 text-blue-900"
            >
              Chat Lumo: Thinking...
            </motion.div>
          )}
        </div>
        <div className="flex mt-3 gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 border border-blue-400 rounded-lg p-2"
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            disabled={loading}
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}