"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";
import { formatCurrency, formatShortDate, getCategoryIcon } from "@/lib/utils";

interface Transaction {
  id: string;
  amount: number;
  type: string;
  category: string;
  merchant: string;
  date: string;
}

// Fallback sample data for when no DB transactions exist
const sampleTransactions: Transaction[] = [
  { id: "1", amount: 3200, type: "INCOME", category: "Salary", merchant: "TechCorp Inc.", date: new Date().toISOString() },
  { id: "2", amount: 42.5, type: "EXPENSE", category: "Food", merchant: "Uber Eats", date: new Date(Date.now() - 86400000).toISOString() },
  { id: "3", amount: 15.99, type: "EXPENSE", category: "Entertainment", merchant: "Netflix", date: new Date(Date.now() - 172800000).toISOString() },
  { id: "4", amount: 850, type: "INCOME", category: "Freelance", merchant: "Client Project", date: new Date(Date.now() - 259200000).toISOString() },
  { id: "5", amount: 120, type: "EXPENSE", category: "Tech", merchant: "Amazon", date: new Date(Date.now() - 345600000).toISOString() },
];

export default function RecentTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions);

  useEffect(() => {
    fetch("/api/transactions")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setTransactions(data.slice(0, 5));
        }
      })
      .catch(() => {
        // Keep sample data if API fails
      });
  }, []);

  return (
    <GlassCard hover3d={false} delay={0.3}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-white font-outfit font-semibold text-lg">Recent Transactions</h3>
          <p className="text-white/40 text-sm font-inter">Latest activity</p>
        </div>
        <motion.button
          className="text-xs text-neon-purple/80 hover:text-neon-purple font-medium transition-colors"
          whileHover={{ x: 3 }}
        >
          View All →
        </motion.button>
      </div>

      <div className="space-y-2">
        {transactions.map((tx, index) => (
          <motion.div
            key={tx.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.3 }}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-glass-border flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                {getCategoryIcon(tx.category)}
              </div>
              <div>
                <p className="text-white text-sm font-medium">{tx.merchant}</p>
                <p className="text-white/30 text-xs font-inter">
                  {tx.category} • {formatShortDate(tx.date)}
                </p>
              </div>
            </div>
            <span
              className={`text-sm font-outfit font-semibold ${
                tx.type === "INCOME" ? "text-success-green" : "text-danger-red"
              }`}
            >
              {tx.type === "INCOME" ? "+" : "-"}
              {formatCurrency(tx.amount)}
            </span>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
