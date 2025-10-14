// Dashboard.jsx
import React, { useState } from "react";
import Sidebar from "./Sidebar"; // ✅ import the Sidebar component

export default function Dashboard() {
  const primary = "rgb(18,85,81)";
  const primaryLight = "rgba(18,85,81,0.08)";

  const [query, setQuery] = useState("");

  const products = [
    { id: 1, name: "Unisex T-Shirt White", stock: "12 in stock", status: "Active", category: "T-Shirt", stores: "3 stores" },
    { id: 2, name: "Unisex T-Shirt Black", stock: "10 in stock", status: "Active", category: "T-Shirt", stores: "4 stores" },
    { id: 3, name: "Kids T-shirt Pink", stock: "1 in stock", status: "Low in stock", category: "T-shirts", stores: "1 store" },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br  from-white to-gray-50 p-8"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui" }}
    >
      <style>{`:root{--primary:${primary}; --primary-light:${primaryLight};}`}</style>

      <div className="max-w-[1200px] mx-auto shadow-2xl rounded-2xl overflow-hidden bg-white">
        <div className="flex">
          {/* ✅ Sidebar imported here */}
          <Sidebar />

          {/* Main area */}
          <main className="flex-1 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold">Category - T-shirts</h1>
                <div className="text-sm text-gray-500">Last update January 29, 2023 at 2:39PM</div>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search"
                    className="pl-4 pr-10 py-2 w-80 rounded-full border border-gray-200 shadow-sm focus:outline-none"
                  />
                  <button
                    className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full text-sm"
                    style={{ background: "var(--primary)", color: "white" }}
                  >
                    🔍
                  </button>
                </div>

                <button
                  className="py-2 px-4 rounded-lg"
                  style={{ background: "var(--primary)", color: "white" }}
                >
                  Filter by
                </button>
                <button
                  className="py-2 px-4 rounded-lg shadow-md"
                  style={{ background: "var(--primary)", color: "white" }}
                >
                  + Add Product
                </button>
              </div>
            </div>

            {/* Table Header */}
            <div className="border-t border-b py-3 mb-4">
              <div className="grid grid-cols-12 gap-4 text-sm text-gray-500 items-center">
                <div className="col-span-1" />
                <div className="col-span-5">Name of product</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2">Stock info</div>
                <div className="col-span-1">Category</div>
                <div className="col-span-1">Location</div>
              </div>
            </div>

            {/* Product rows */}
            <div className="space-y-6">
              {products
                .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
                .map((p) => (
                  <div key={p.id} className="grid grid-cols-12 gap-4 items-center py-3 border-b">
                    <div className="col-span-1 flex items-center justify-center">
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                    <div className="col-span-5 flex items-center gap-4">
                      <div className="w-14 h-14 bg-gray-100 rounded-md flex items-center justify-center">
                        <img
                          alt="thumb"
                          src={`https://picsum.photos/seed/${p.id}/60/60`}
                          className="object-cover w-full h-full rounded-sm"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-gray-400">Product ID #{p.id}</div>
                      </div>
                    </div>

                    <div className="col-span-2">
                      <span
                        className="inline-block px-3 py-1 text-sm rounded-full"
                        style={{
                          background:
                            p.status === "Active"
                              ? "linear-gradient(90deg, rgba(18,85,81,0.9), rgba(18,85,81,0.7))"
                              : "linear-gradient(90deg, rgba(170,170,170,0.12), rgba(18,85,81,0.22))",
                          color: "white",
                        }}
                      >
                        {p.status}
                      </span>
                    </div>

                    <div className="col-span-2 text-sm text-gray-600">{p.stock}</div>
                    <div className="col-span-1 text-sm text-gray-600">{p.category}</div>
                    <div className="col-span-1 text-sm text-gray-600">{p.stores}</div>
                  </div>
                ))}
            </div>

            <div className="h-40" />
          </main>
        </div>
      </div>
    </div>
  );
}
