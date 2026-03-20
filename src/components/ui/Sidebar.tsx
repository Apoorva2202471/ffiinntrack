"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { icon: "📊", label: "Dashboard", href: "/", active: true },
  { icon: "💳", label: "Transactions", href: "#transactions", active: false },
  { icon: "📈", label: "Analytics", href: "#analytics", active: false },
  { icon: "🤖", label: "AI Advisor", href: "#ai-advisor", active: false },
  { icon: "⚙️", label: "Settings", href: "#settings", active: false },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className={`hidden md:flex flex-col sidebar-transition fixed left-0 top-0 h-screen z-40 
          bg-obsidian/80 backdrop-blur-xl border-r border-glass-border`}
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-5 border-b border-glass-border">
          <motion.div
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-purple to-cyber-blue flex items-center justify-center text-white font-outfit font-bold text-sm shrink-0"
            whileHover={{ scale: 1.05, rotate: 5 }}
          >
            FT
          </motion.div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-outfit font-bold text-lg gradient-text whitespace-nowrap"
              >
                FinTrack
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setActiveItem(item.label)}
            >
              <motion.div
                className={`flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-colors relative
                  ${
                    activeItem === item.label
                      ? "bg-white/[0.07] text-white"
                      : "text-white/50 hover:bg-white/[0.04] hover:text-white/80"
                  }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {activeItem === item.label && (
                  <motion.div
                    layoutId="activeSidebar"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-gradient-to-b from-neon-purple to-cyber-blue rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="text-lg shrink-0">{item.icon}</span>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          ))}
        </nav>

        {/* Collapse Button */}
        <div className="p-3 border-t border-glass-border">
          <motion.button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
              text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-colors text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-base">{collapsed ? "→" : "←"}</span>
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="whitespace-nowrap"
                >
                  Collapse
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-obsidian/90 backdrop-blur-xl border-t border-glass-border">
        <div className="flex items-center justify-around py-2 px-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setActiveItem(item.label)}
            >
              <motion.div
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl
                  ${
                    activeItem === item.label
                      ? "text-white"
                      : "text-white/40"
                  }`}
                whileTap={{ scale: 0.9 }}
              >
                {activeItem === item.label && (
                  <motion.div
                    layoutId="activeMobile"
                    className="absolute -top-0.5 w-8 h-[2px] bg-gradient-to-r from-neon-purple to-cyber-blue rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="text-xl relative">{item.icon}</span>
                <span className="text-[10px] font-medium">{item.label}</span>
              </motion.div>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
