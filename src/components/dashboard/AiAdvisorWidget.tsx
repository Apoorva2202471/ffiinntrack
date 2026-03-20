"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "../ui/GlassCard";

const aiTips = [
  {
    message: "You've spent 40% of your Dining budget this week. Consider cooking at home to stay on track! 🍳",
    type: "warning",
  },
  {
    message: "Great news! Your savings rate increased by 12% compared to last month. Keep it up! 🎉",
    type: "success",
  },
  {
    message: "Your subscription costs total $89/month. Review if all services are still needed. 💡",
    type: "info",
  },
  {
    message: "You're on track to save $2,400 this quarter at your current rate. Consider investing the surplus! 📈",
    type: "success",
  },
  {
    message: "Transport expenses are 25% higher than average. Try carpooling or public transit to save. 🚌",
    type: "warning",
  },
];

export default function AiAdvisorWidget() {
  const [messages, setMessages] = useState([aiTips[0]]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const getNewTip = () => {
    setIsTyping(true);
    setTimeout(() => {
      const randomTip = aiTips[Math.floor(Math.random() * aiTips.length)];
      setMessages((prev) => [...prev, randomTip]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setMessages((prev) => [
      ...prev,
      { message: inputValue, type: "user" },
    ]);
    setInputValue("");
    getNewTip();
  };

  return (
    <GlassCard hover3d={true} delay={0.4} className="flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-purple/30 to-cyber-blue/30 flex items-center justify-center border border-glass-border">
          <span className="text-base">🤖</span>
        </div>
        <div>
          <h3 className="text-white font-outfit font-semibold text-base">AI Financial Advisor</h3>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-success-green animate-pulse" />
            <span className="text-white/40 text-[11px]">Online</span>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-3 mb-4 max-h-[220px] overflow-y-auto pr-1">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`text-sm leading-relaxed max-w-[90%] p-3 rounded-2xl ${
                  msg.type === "user"
                    ? "bg-neon-purple/20 text-white/90 rounded-br-md"
                    : msg.type === "success"
                    ? "bg-success-green/10 text-success-green/90 border border-success-green/10 rounded-bl-md"
                    : msg.type === "warning"
                    ? "bg-warning-amber/10 text-warning-amber/90 border border-warning-amber/10 rounded-bl-md"
                    : "bg-cyber-blue/10 text-cyber-blue/90 border border-cyber-blue/10 rounded-bl-md"
                }`}
              >
                {msg.message}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1 text-white/30 text-sm pl-2"
          >
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              •
            </motion.span>
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}
            >
              •
            </motion.span>
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}
            >
              •
            </motion.span>
          </motion.div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about your finances..."
          className="search-input flex-1 text-sm"
        />
        <motion.button
          type="submit"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-purple/30 to-cyber-blue/30 
            text-white text-sm font-medium border border-glass-border
            hover:from-neon-purple/50 hover:to-cyber-blue/50 transition-all"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Send
        </motion.button>
      </form>
    </GlassCard>
  );
}
