"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import toast from "react-hot-toast";

interface SummaryData {
  totalIncome: number;
  totalExpense: number;
}

export const SummaryCards = () => {
  const [summary, setSummary] = useState<SummaryData>({
    totalIncome: 0,
    totalExpense: 0,
  });

  const fetchSummary = async () => {
    try {
      const { data } = await api.get("/transactions/summary");
      setSummary({
        totalIncome: data.totalIncome || 0,
        totalExpense: data.totalExpense || 0,
      });
    } catch (err) {
      toast.error("Failed to load summary");
    }
  };

  useEffect(() => {
    fetchSummary();
    const listener = () => fetchSummary();
    window.addEventListener("transaction-updated", listener);
    return () => window.removeEventListener("transaction-updated", listener);
  }, []);

  const balance = summary.totalIncome - summary.totalExpense;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
        <h3 className="text-sm text-green-700 font-medium">Total Income</h3>
        <p className="text-2xl font-bold text-green-700">₹{summary.totalIncome}</p>
      </div>
      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
        <h3 className="text-sm text-red-700 font-medium">Total Expense</h3>
        <p className="text-2xl font-bold text-red-700">₹{summary.totalExpense}</p>
      </div>
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <h3 className="text-sm text-blue-700 font-medium">Balance</h3>
        <p className="text-2xl font-bold text-blue-700">₹{balance}</p>
      </div>
    </div>
  );
};
