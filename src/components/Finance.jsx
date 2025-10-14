// Finance.jsx
import React, { useState } from "react";
import Sidebar from "./Sidebar";

export default function Finance() {
  const primary = "rgb(18,85,81)";
  const [filter, setFilter] = useState("All");

  const kpis = [
    { title: "Total Revenue", value: "$1,240,500" },
    { title: "Monthly Active", value: "12,420" }, 
    { title: "Expenses", value: "$420,120" },
    { title: "Net Profit", value: "$820,380" },
  ];

  const transactions = [
    { id: 1, date: "2025-09-30", desc: "Stripe Payment - Order #1032", amount: "$1200", status: "Completed" },
    { id: 2, date: "2025-09-29", desc: "Refund - Order #1028", amount: "-$120.00", status: "Refunded" },
    { id: 3, date: "2025-09-28", desc: "Bank Transfer", amount: "$15,000", status: "Pending" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 p-8" style={{ fontFamily: "Inter, ui-sans-serif, system-ui" }}>
      <style>{`:root{--primary:${primary};}`}</style>

      <div className="max-w-[1200px] mx-auto shadow-2xl rounded-2xl overflow-hidden bg-white flex">
        <Sidebar active="Finances" />

        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Finances</h1>
              <div className="text-sm text-gray-500">Overview & recent transactions</div>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 py-2 rounded-lg border"
              >
                <option>All</option>
                <option>Income</option>
                <option>Expenses</option>
                <option>Refunds</option>
              </select>

              <button className="py-2 px-4 rounded-lg shadow-md" style={{ background: "var(--primary)", color: "white" }}>
                + Add Transaction
              </button>
            </div>
          </div>

          {/* KPI cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {kpis.map((k) => (
              <div key={k.title} className="rounded-2xl p-4 border">
                <div className="text-xs text-gray-400">{k.title}</div>
                <div className="text-2xl font-semibold mt-2">{k.value}</div>
              </div>
            ))}
          </div>

          {/* Chart placeholder */}
          <div className="rounded-2xl p-6 border mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-medium">Revenue (last 6 months)</div>
              <div className="text-sm text-gray-400">USD</div>
            </div>

            <div className="h-48 rounded-md bg-gray-50 flex items-center justify-center text-gray-300">
              {/* Replace this div with a chart (Chart.js / Recharts) if you want */}
              Chart Placeholder
            </div>
          </div>

          {/* Transactions table */}
          <div className="rounded-2xl p-4 border">
            <div className="flex items-center justify-between mb-4">
              <div className="font-medium">Recent Transactions</div>
              <div className="text-sm text-gray-400">{transactions.length} items</div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-sm text-gray-500 border-b">
                    <th className="py-2">Date</th>
                    <th className="py-2">Description</th>
                    <th className="py-2">Amount</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.id} className="border-b last:border-b-0">
                      <td className="py-3 text-sm text-gray-600">{t.date}</td>
                      <td className="py-3 text-sm">{t.desc}</td>
                      <td className="py-3 text-sm font-medium">{t.amount}</td>
                      <td className="py-3 text-sm">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs text-white ${
                            t.status === "Completed"
                              ? "bg-green-600"
                              : t.status === "Pending"
                              ? "bg-yellow-500"
                              : "bg-gray-500"
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 text-right">
              <button className="px-4 py-2 rounded-lg" style={{ background: "var(--primary)", color: "white" }}>
                View all transactions
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
