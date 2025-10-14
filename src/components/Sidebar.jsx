import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Package,
  Grid,
  Store,
  DollarSign,
  Settings,
  Plus,
  LogOut,
} from "lucide-react";

export default function Sidebar({ sidebarOpen }) {
  return (
    <aside
      className={`bg-[rgb(18,85,81)] text-white w-full md:w-64 md:min-h-full transition-all duration-300 ${
        sidebarOpen ? "block" : "hidden md:block"
      }`}
    >
      <div className="p-6 flex flex-col h-full">
        {/* Logo Section */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-7 h-7 bg-teal-700 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-white rounded-full"></div>
          </div>
          <span className="text-xl font-bold text-white">DAILY</span>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Home size={20} />
            <span>Home</span>
          </Link>

          <Link
            to="/product"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Package size={20} />
            <span>Products</span>
          </Link>

          <Link
            to="/inventory"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Grid size={20} />
            <span>Inventory</span>
          </Link>

          <Link
            to="/store"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Store size={20} />
            <span>Stores</span>
          </Link>

          <Link
            to="/finance"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <DollarSign size={20} />
            <span>Finances</span>
          </Link>

          <Link
            to="/settings"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Settings size={20} />
            <span>Settings</span>
          </Link>
        </nav>

        {/* Footer Actions */}
        <div className="mt-auto pt-8 space-y-2">
          <Link
            to="/add-product"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-teal-700 hover:bg-teal-600 transition-colors"
          >
            <Plus size={20} />
            <span>Add Product</span>
          </Link>

          <Link
            to="/logout"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <LogOut size={20} />
            <span>Log out</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
