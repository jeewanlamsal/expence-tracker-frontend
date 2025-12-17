"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import toast from "react-hot-toast";

interface MonthlyData {
  month: string;
  income: number;
  expense: number;
}

interface CategoryData {
  name: string;
  value: number;
  [key: string]: string | number;
}

export const AnalyticsChart = () => {
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);

  const COLORS = [
    "#60a5fa", "#34d399", "#f87171", "#fbbf24",
    "#a78bfa", "#f472b6", "#4ade80", "#facc15"
  ];

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get("/transactions/analytics");

      // Format monthly data for Recharts
      const formattedMonthly = Object.entries(data.monthly || {}).map(
        ([month, values]: any) => ({
          month,
          income: values.income,
          expense: values.expense,
        })
      );

      // Format category data for Pie chart
      const formattedCategory = Object.entries(data.categoryTotals || {}).map(
        ([name, value]: any) => ({
          name,
          value,
        })
      );

      setMonthlyData(formattedMonthly);
      setCategoryData(formattedCategory);
    } catch (error) {
      toast.error("Failed to load analytics");
    }
  };

  useEffect(() => {
    fetchAnalytics();
    const listener = () => fetchAnalytics();
    window.addEventListener("transaction-updated", listener);
    return () => window.removeEventListener("transaction-updated", listener);
  }, []);

  return (
    <div className="mt-12 grid md:grid-cols-2 gap-8">
      {/* Income vs Expense Line Chart */}
      <div className="bg-white p-5 rounded-xl shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">Monthly Income vs Expense</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="#34d399" />
            <Line type="monotone" dataKey="expense" stroke="#f87171" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Expense by Category Pie Chart */}
      <div className="bg-white p-5 rounded-xl shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">Expenses by Category</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label={({ name }) => name}
            >
              {categoryData.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
