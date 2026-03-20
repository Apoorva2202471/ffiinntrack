"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover3d?: boolean;
  delay?: number;
}

export default function GlassCard({
  children,
  className = "",
  hover3d = false,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      className={`glass-card p-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      whileHover={
        hover3d
          ? {
              rotateX: -2,
              rotateY: 3,
              scale: 1.01,
              borderColor: "rgba(139, 92, 246, 0.3)",
              boxShadow: "0 20px 60px rgba(139, 92, 246, 0.1), 0 0 40px rgba(6, 182, 212, 0.05)",
              transition: { duration: 0.3 },
            }
          : {
              scale: 1.01,
              transition: { duration: 0.2 },
            }
      }
      style={{ perspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}
