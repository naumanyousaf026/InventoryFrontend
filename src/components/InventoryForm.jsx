import React, { useState } from "react";
import Sidebar from "./Sidebar";
import {
  Search,
  MessageCircle,
  Bell,
  Settings,
  UserCircle,
  Plus
} from "lucide-react";

export default function InventoryForm() {
  const [formData, setFormData] = useState({
    name: "",
    itemCode: "",
    description: "",
    stockSize: "",
    storesAvailability: "",
    category: "",
    price: "",
    photo: null
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Product saved successfully!");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-teal-700 shadow-2xl p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-screen">
          {/* Sidebar component */}
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

          <main className="flex-1 p-6 md:p-8 lg:p-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <button
                className="md:hidden bg-[rgb(18,85,81)] text-white px-4 py-2 rounded-lg"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                Menu
              </button>

              <div className="flex-1 max-w-md w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <MessageCircle size={20} className="text-[rgb(18,85,81)]" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Bell size={20} className="text-[rgb(18,85,81)]" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Settings size={20} className="text-[rgb(18,85,81)]" />
                </button>
                <button className="p-2 bg-[rgb(18,85,81)] text-white rounded-full">
                  <UserCircle size={20} />
                </button>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-8 text-gray-800">Add product</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name*</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Item code*</label>
                  <input
                    type="text"
                    name="itemCode"
                    value={formData.itemCode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)] resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stock size*</label>
                  <input
                    type="number"
                    name="stockSize"
                    value={formData.stockSize}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)]"
                  />

                  <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Stores availability*</label>
                  <select
                    name="storesAvailability"
                    value={formData.storesAvailability}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)]"
                  >
                    <option value="">Select store</option>
                    <option value="store1">Store 1</option>
                    <option value="store2">Store 2</option>
                    <option value="store3">Store 3</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category*</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)]"
                  />

                  <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Price*</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    step="0.01"
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(18,85,81)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product photos*</label>
                  <div className="w-full h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center hover:border-[rgb(18,85,81)] transition-colors cursor-pointer">
                    <input
                      type="file"
                      name="photo"
                      accept="image/*"
                      className="hidden"
                      id="photo-upload"
                      onChange={(e) => setFormData((prev) => ({ ...prev, photo: e.target.files[0] }))}
                    />
                    <label htmlFor="photo-upload" className="text-center cursor-pointer">
                      <Plus size={32} className="mx-auto mb-2 text-gray-400" />
                      <span className="text-sm text-gray-500">Click to upload photo</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-center pt-6">
                <button
                  type="submit"
                  className="px-16 py-3 bg-[rgb(18,85,81)] text-white rounded-full font-medium hover:bg-teal-700 transition-colors shadow-lg"
                >
                  Save product
                </button>
              </div>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}
