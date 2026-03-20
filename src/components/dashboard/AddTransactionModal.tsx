"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "Food", "Transport", "Tech", "Shopping", "Entertainment",
  "Bills", "Health", "Travel", "Salary", "Freelance", "Investment", "Other",
];

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: () => void;
}

export default function AddTransactionModal({ isOpen, onClose, onAdd }: AddTransactionModalProps) {
  const [formData, setFormData] = useState({
    merchant: "",
    amount: "",
    type: "EXPENSE",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.merchant.trim()) {
      setError("Merchant name is required");
      return;
    }
    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          amount: Number(formData.amount),
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to add transaction");
        return;
      }
      setFormData({
        merchant: "",
        amount: "",
        type: "EXPENSE",
        category: "Food",
        date: new Date().toISOString().split("T")[0],
      });
      onAdd();
      onClose();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md z-50"
          >
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-outfit font-semibold text-lg">Add Transaction</h3>
                <motion.button
                  onClick={onClose}
                  className="text-white/40 hover:text-white/70 transition-colors text-xl"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ✕
                </motion.button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Type toggle */}
                <div className="flex gap-2 p-1 bg-white/[0.03] rounded-xl border border-glass-border">
                  {["EXPENSE", "INCOME"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormData({ ...formData, type: t })}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                        formData.type === t
                          ? t === "EXPENSE"
                            ? "bg-danger-red/20 text-danger-red border border-danger-red/20"
                            : "bg-success-green/20 text-success-green border border-success-green/20"
                          : "text-white/40 hover:text-white/60 border border-transparent"
                      }`}
                    >
                      {t === "EXPENSE" ? "↓ Expense" : "↑ Income"}
                    </button>
                  ))}
                </div>

                {/* Merchant */}
                <div>
                  <label className="text-white/40 text-xs font-medium mb-1.5 block uppercase tracking-wider">
                    Merchant / Source
                  </label>
                  <input
                    type="text"
                    value={formData.merchant}
                    onChange={(e) => setFormData({ ...formData, merchant: e.target.value })}
                    className="search-input w-full"
                    placeholder="e.g. Uber Eats, TechCorp..."
                  />
                </div>

                {/* Amount */}
                <div>
                  <label className="text-white/40 text-xs font-medium mb-1.5 block uppercase tracking-wider">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="search-input w-full"
                    placeholder="0.00"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="text-white/40 text-xs font-medium mb-1.5 block uppercase tracking-wider">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="search-input w-full appearance-none cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c} className="bg-obsidian text-white">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="text-white/40 text-xs font-medium mb-1.5 block uppercase tracking-wider">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="search-input w-full"
                  />
                </div>

                {/* Error */}
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-danger-red text-xs bg-danger-red/10 p-2 rounded-lg border border-danger-red/20"
                  >
                    {error}
                  </motion.p>
                )}

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-purple to-cyber-blue
                    text-white font-outfit font-semibold text-sm
                    hover:shadow-lg hover:shadow-neon-purple/20 transition-shadow
                    disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? "Adding..." : "Add Transaction"}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
