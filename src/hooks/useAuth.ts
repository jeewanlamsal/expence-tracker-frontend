/**This folder is optional but highly recommended for scaling your project.
Instead of writing the same API calls in multiple places, you wrap them inside hooks.
Example: fetch and manage transactions globally. */

"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import toast from "react-hot-toast";

export interface Transaction {
  _id: string;
  title: string;
  amount: number;
  type: string;
  category?: string;
  date: string;
}

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      const { data } = await api.get("/transactions");
      setTransactions(data.transactions || []);
    } catch {
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (transaction: Partial<Transaction>) => {
    try {
      await api.post("/transactions", transaction);
      toast.success("Transaction added");
      fetchTransactions();
    } catch {
      toast.error("Failed to add transaction");
    }
  };

  const deleteTransaction = async (id: string) => {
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
  }, []);

  return { transactions, loading, addTransaction, deleteTransaction };
};
