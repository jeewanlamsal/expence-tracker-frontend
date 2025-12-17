"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import toast from "react-hot-toast";

interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export const useSummary = () => {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    try {
      const { data } = await api.get("/transactions/summary");
      setSummary(data);
    } catch {
      toast.error("Failed to load summary");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return { summary, loading, refresh: fetchSummary };
};
