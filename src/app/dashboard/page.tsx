"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import {TransactionList} from "@/components/TransactionList";
import {TransactionForm} from "@/components/TransactionForm";
import {SummaryCards} from "@/components/Navbar"
import { AnalyticsChart } from "@/components/AnalyticsChart";
import DashboardSummary from "@/components/DashboardSummary";

export default function DashboardPage() {
  const { user } = useUserStore();
  /**Pulls out the current user from your Zustand store.
user could be something like { _id, name, email, token } if the user is logged in.
If no one’s logged in, it’ll be undefined or null. */
  const router = useRouter();

  useEffect(() => {
    const token=localStorage.getItem("token");
     if(!token) router.push("/login");
      /**Checks if there is no user in the Zustand store (!user)
and there’s no token saved in localStorage.
If both are missing, it means the person isn’t logged in — so redirect them to the /login page. */
    
  }, [user, router]);

  return (
    <main className="min-h-screen bg-gray-50">
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-4">
        Welcome back, {user?.name || "User"}
        {/* user?.name → Safely accesses user.name (if user exists).
If no user (for example, still loading), it shows "User" as fallback. */}
      </h1>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <DashboardSummary/>
      <SummaryCards />
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <TransactionForm />
          <TransactionList />
        </div>
        <AnalyticsChart/>
    </div>
    </main>
  );
}
