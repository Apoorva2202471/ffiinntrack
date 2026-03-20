"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import TotalBalance from "@/components/dashboard/TotalBalance";
import IncomeExpenseChart from "@/components/dashboard/IncomeExpenseChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import AiAdvisorWidget from "@/components/dashboard/AiAdvisorWidget";
import AddTransactionModal from "@/components/dashboard/AddTransactionModal";

export default function DashboardPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTransactionAdded = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  return (
    <div className="space-y-6" key={refreshKey}>
      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <TotalBalance balance={24563.82} income={8450.0} expenses={3886.18} />
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Savings Rate", value: "34%", icon: "💎", trend: "+5.2%", color: "neon-purple" },
            { label: "Investments", value: "$12.4k", icon: "📈", trend: "+8.1%", color: "cyber-blue" },
            { label: "Monthly Spend", value: "$3.2k", icon: "💳", trend: "-2.3%", color: "warning-amber" },
            { label: "Goals Progress", value: "78%", icon: "🎯", trend: "+12%", color: "success-green" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-card p-4 flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (i + 1), duration: 0.4 }}
              whileHover={{ scale: 1.03, borderColor: "rgba(139, 92, 246, 0.2)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl">{stat.icon}</span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    stat.trend.startsWith("+")
                      ? "bg-success-green/10 text-success-green"
                      : "bg-danger-red/10 text-danger-red"
                  }`}
                >
                  {stat.trend}
                </span>
              </div>
              <div>
                <p className="text-white text-xl font-outfit font-bold">{stat.value}</p>
                <p className="text-white/30 text-[11px] font-inter mt-0.5">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Grid: Chart + Transactions + AI Advisor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart - takes 2 cols */}
        <div className="lg:col-span-2">
          <IncomeExpenseChart />
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-1">
          <RecentTransactions />
        </div>
      </div>

      {/* Bottom row: AI Advisor + Add Transaction CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AiAdvisorWidget />
        </div>

        <motion.div
          className="glass-card p-6 flex flex-col items-center justify-center text-center cursor-pointer group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{
            scale: 1.02,
            borderColor: "rgba(139, 92, 246, 0.3)",
            boxShadow: "0 20px 60px rgba(139, 92, 246, 0.1)",
          }}
          onClick={() => setShowAddModal(true)}
        >
          <motion.div
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-cyber-blue/20
              flex items-center justify-center text-3xl mb-4 border border-glass-border
              group-hover:from-neon-purple/30 group-hover:to-cyber-blue/30 transition-all"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            ➕
          </motion.div>
          <h3 className="text-white font-outfit font-semibold text-lg mb-1">Add Transaction</h3>
          <p className="text-white/30 text-sm font-inter">Record income or expense</p>
        </motion.div>
      </div>

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleTransactionAdded}
      />
    </div>
  );
}
