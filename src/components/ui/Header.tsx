"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setShowSearch(true);
      }
      if (e.key === "Escape") {
        setShowSearch(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-glass-border bg-obsidian/40 backdrop-blur-xl sticky top-0 z-30">
      <div className="flex flex-col">
        <motion.h1
          className="text-xl md:text-2xl font-outfit font-bold text-white"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Good{" "}
          {new Date().getHours() < 12
            ? "Morning"
            : new Date().getHours() < 17
            ? "Afternoon"
            : "Evening"}
          , <span className="gradient-text">Alex</span> 👋
        </motion.h1>
        <p className="text-white/40 text-sm font-inter mt-0.5">
          Here&apos;s your financial overview
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Trigger */}
        <motion.button
          onClick={() => setShowSearch(true)}
          className="hidden md:flex items-center gap-2 search-input cursor-pointer
            hover:border-white/20 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-white/30">🔍</span>
          <span className="text-white/30 text-sm">Search...</span>
          <kbd className="ml-4 text-[10px] text-white/20 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
            Ctrl+K
          </kbd>
        </motion.button>

        {/* Notification Bell */}
        <motion.button
          className="relative p-2.5 rounded-xl bg-white/[0.04] border border-glass-border
            hover:bg-white/[0.08] transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-lg">🔔</span>
          <motion.div
            className="absolute top-2 right-2 w-2 h-2 bg-danger-red rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </motion.button>

        {/* Time */}
        <div className="hidden lg:block text-white/30 text-sm font-inter">
          {currentTime}
        </div>

        {/* Avatar */}
        <motion.div
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple/50 to-cyber-blue/50 
            flex items-center justify-center text-white font-outfit font-semibold text-sm
            border border-glass-border cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          AX
        </motion.div>
      </div>

      {/* Search Modal */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => {
                setShowSearch(false);
                setSearchQuery("");
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-[20%] left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-50"
            >
              <div className="glass-card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl text-white/40">🔍</span>
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search transactions, categories..."
                    className="flex-1 bg-transparent text-white text-base outline-none placeholder-white/30"
                  />
                  <kbd className="text-[10px] text-white/20 bg-white/5 px-2 py-1 rounded border border-white/10">
                    ESC
                  </kbd>
                </div>
                <div className="border-t border-glass-border pt-3">
                  <p className="text-white/20 text-xs text-center">
                    Start typing to search transactions...
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
