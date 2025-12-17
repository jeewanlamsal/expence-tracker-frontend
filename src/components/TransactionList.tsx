"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import toast from "react-hot-toast";

interface Transaction {
  _id: string;
  title: string;
  amount: number;
  type: string;
  category?: string;
  date: string;
}

export const TransactionList = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      const { data } = await api.get("/transactions");
      setTransactions(data.transactions || []);
    } catch (err) {
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  const deleteTransaction = async (id: string) => {
    if (!confirm("Are you sure you want to delete this transaction?")) return;
    try {
      await api.delete(`/transactions/${id}`);
      toast.success("Transaction deleted");
      fetchTransactions();
    } catch {
      toast.error("Failed to delete transaction");
    }
  };

  useEffect(() => {
    fetchTransactions();
    // Listen for form updates
    const listener = () => fetchTransactions();
    window.addEventListener("transaction-updated", listener);
    return () => window.removeEventListener("transaction-updated", listener);
  }, []);

  if (loading) return <p>Loading transactions...</p>;
  if (!transactions.length) return <p>No transactions yet.</p>;

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>
      <ul className="divide-y">
        {transactions.map((t) => (
          <li
            key={t._id}
            className="py-3 flex justify-between items-center text-sm"
          >
            <div>
              <p className="font-medium">{t.title}</p>
              <p className="text-gray-500">
                {t.category || "General"} •{" "}
                {new Date(t.date).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`font-semibold ${
                  t.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {t.type === "income" ? "+" : "-"}₹{t.amount}
              </span>
              <button
                onClick={() => deleteTransaction(t._id)}
                className="text-gray-400 hover:text-red-500"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
