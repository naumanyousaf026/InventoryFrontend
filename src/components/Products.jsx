// src/components/Products.jsx
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";

export default function Products({ products = [] }) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("table"); // 'table' or 'grid'

  // Memoize filtered list for performance
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      // guard p and p.name
      const name = (p && p.name) ? String(p.name).toLowerCase() : "";
      return name.includes(q);
    });
  }, [products, query]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <div className="text-sm text-gray-500">All products in inventory</div>
        </div>

        <div className="flex items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="pl-4 pr-3 py-2 rounded-full border border-gray-200 shadow-sm"
          />
          <button
            onClick={() => setView("table")}
            className={`px-3 py-2 rounded-lg ${view === "table" ? "bg-[var(--primary)] text-white" : "border"}`}
          >
            Table
          </button>
          <button
            onClick={() => setView("grid")}
            className={`px-3 py-2 rounded-lg ${view === "grid" ? "bg-[var(--primary)] text-white" : "border"}`}
          >
            Grid
          </button>
          <Link to="/products/new" className="py-2 px-4 rounded-lg shadow-md" style={{ background: "var(--primary)", color: "white" }}>
            + Add Product
          </Link>
        </div>
      </div>

      {view === "table" ? (
        <div className="rounded-2xl border overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-sm text-gray-500 border-b">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Product</th>
                <th className="p-3">Category</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Price</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p?.id ?? Math.random()} className="border-b last:border-b-0">
                  <td className="p-3 text-sm text-gray-600">{p?.id ?? "-"}</td>
                  <td className="p-3 flex items-center gap-3">
                    <img src={p?.image} alt={p?.name ?? "product"} className="w-12 h-12 object-cover rounded-md" />
                    <div>
                      <div className="font-medium">{p?.name ?? "Unnamed product"}</div>
                      <div className="text-xs text-gray-400">ID #{p?.id ?? "—"}</div>
                    </div>
                  </td>
                  <td className="p-3 text-sm text-gray-600">{p?.category ?? "-"}</td>
                  <td className="p-3 text-sm text-gray-600">{p?.stock ?? "-"}</td>
                  <td className="p-3 text-sm font-medium">
                    ${typeof p?.price === "number" ? p.price.toFixed(2) : (p?.price ?? "-")}
                  </td>
                  <td className="p-3 text-sm">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs text-white ${p?.status === "Active" ? "bg-green-600" : "bg-yellow-500"}`}>
                      {p?.status ?? "Unknown"}
                    </span>
                  </td>
                  <td className="p-3 text-sm">
                    <div className="flex gap-2">
                      <Link to={`/products/${p?.id}`} className="px-3 py-1 rounded-lg border text-sm">View</Link>
                      <Link to={`/products/${p?.id}/edit`} className="px-3 py-1 rounded-lg" style={{ background: "var(--primary)", color: "white" }}>
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-gray-500">No products found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <div key={p?.id ?? Math.random()} className="rounded-2xl p-4 border">
              <img src={p?.image} alt={p?.name ?? "product"} className="w-full h-40 object-cover rounded-md mb-3" />
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{p?.name ?? "Unnamed product"}</div>
                  <div className="text-sm text-gray-400">
                    {typeof p?.price === "number" ? `$${p.price.toFixed(2)}` : (p?.price ?? "-")}
                  </div>
                </div>
                <div className="text-sm text-gray-500">{p?.stock ?? "-"} left</div>
              </div>

              <div className="mt-3 flex gap-2">
                <Link to={`/products/${p?.id}`} className="px-3 py-1 rounded-lg border text-sm">View</Link>
                <Link to={`/products/${p?.id}/edit`} className="px-3 py-1 rounded-lg" style={{ background: "var(--primary)", color: "white" }}>
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
