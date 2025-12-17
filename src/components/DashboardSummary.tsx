"use client";

import { motion } from "framer-motion";
import { useSummary } from "@/hooks/useSummary";

export default function DashboardSummary() {
  const { summary, loading } = useSummary();

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-gray-100 animate-pulse rounded-2xl"></div>
        ))}
      </div>
    );
  }

  if (!summary) return null;

  const cards = [
    {
      title: "Total Income",
      value: summary?.totalIncome ?? 0,
      color: "text-green-500",
    },
    {
      title: "Total Expense",
      value: summary?.totalExpense ?? 0,
      color: "text-red-500",
    },
    {
      title: "Balance",
      value: summary?.balance ?? 0,
      color: summary?.balance >= 0 ? "text-blue-500" : "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center"
        >
          <h3 className="text-gray-500 text-sm font-medium">{card.title}</h3>
          <p className={`text-2xl font-semibold mt-1 ${card.color}`}>
            Rs.{card.value.toLocaleString("ne-Np")}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
