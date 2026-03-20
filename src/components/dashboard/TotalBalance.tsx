"use client";

import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";
import { formatCurrency } from "@/lib/utils";

interface TotalBalanceProps {
  balance: number;
  income: number;
  expenses: number;
}

export default function TotalBalance({ balance, income, expenses }: TotalBalanceProps) {
  const changePercent = income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : "0.0";
  const isPositive = income >= expenses;

  return (
    <GlassCard hover3d={true} delay={0.1} className="relative overflow-hidden">
      {/* Subtle glow accent */}
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-neon-purple/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-cyber-blue/10 blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <p className="text-white/50 text-sm font-inter font-medium uppercase tracking-wider">
            Total Balance
          </p>
          <motion.span
            className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full
              ${isPositive ? "bg-success-green/10 text-success-green" : "bg-danger-red/10 text-danger-red"}`}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            {isPositive ? "↑" : "↓"} {changePercent}%
          </motion.span>
        </div>

        <motion.h2
          className="text-4xl md:text-5xl font-outfit font-bold text-white mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {formatCurrency(balance)}
        </motion.h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-success-green/5 border border-success-green/10">
            <div className="w-9 h-9 rounded-lg bg-success-green/10 flex items-center justify-center text-success-green text-sm">
              ↑
            </div>
            <div>
              <p className="text-white/40 text-[11px] font-inter uppercase tracking-wider">Income</p>
              <p className="text-success-green text-sm font-outfit font-semibold">
                {formatCurrency(income)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-danger-red/5 border border-danger-red/10">
            <div className="w-9 h-9 rounded-lg bg-danger-red/10 flex items-center justify-center text-danger-red text-sm">
              ↓
            </div>
            <div>
              <p className="text-white/40 text-[11px] font-inter uppercase tracking-wider">Expenses</p>
              <p className="text-danger-red text-sm font-outfit font-semibold">
                {formatCurrency(expenses)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
