"use client";

import { useState } from "react";
import { api } from "@/lib/axios";
import toast from "react-hot-toast";

export const TransactionForm = () => {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/transactions", {
        ...form,
        amount: Number(form.amount),
      });
      toast.success("Transaction added!");
      setForm({ title: "", amount: "", type: "expense", category: "", date: "" });
      // Optionally trigger re-fetch
      window.dispatchEvent(new Event("transaction-updated"));
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to add transaction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl shadow-sm border"
    >
      <h2 className="text-xl font-semibold mb-4">Add Transaction</h2>

      <div className="grid grid-cols-1 gap-3">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
          className="border p-2 rounded-md"
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
          className="border p-2 rounded-md"
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="border p-2 rounded-md"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          {loading ? "Saving..." : "Add Transaction"}
        </button>
      </div>
    </form>
  );
};
