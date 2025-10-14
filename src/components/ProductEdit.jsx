// ProductEdit.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductEdit({ products, updateProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => String(p.id) === id);

  const [form, setForm] = useState({
    name: "",
    price: 0,
    stock: 0,
    status: "Active",
    category: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        price: product.price || 0,
        stock: product.stock || 0,
        status: product.status || "Active",
        category: product.category || "",
        description: product.description || "",
        image: product.image || "",
      });
    }
  }, [product]);

  if (!product) {
    return <div className="text-red-500">Product not found</div>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "price" || name === "stock" ? Number(value) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProduct(product.id, form);
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full mt-1 p-2 border rounded-lg" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600">Price</label>
            <input name="price" type="number" value={form.price} onChange={handleChange} className="w-full mt-1 p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm text-gray-600">Stock</label>
            <input name="stock" type="number" value={form.stock} onChange={handleChange} className="w-full mt-1 p-2 border rounded-lg" />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-600">Category</label>
          <input name="category" value={form.category} onChange={handleChange} className="w-full mt-1 p-2 border rounded-lg" />
        </div>

        <div>
          <label className="block text-sm text-gray-600">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className="w-full mt-1 p-2 border rounded-lg">
            <option>Active</option>
            <option>Low in stock</option>
            <option>Inactive</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600">Image URL</label>
          <input name="image" value={form.image} onChange={handleChange} className="w-full mt-1 p-2 border rounded-lg" />
        </div>

        <div>
          <label className="block text-sm text-gray-600">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} className="w-full mt-1 p-2 border rounded-lg" rows="4" />
        </div>

        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 rounded-lg" style={{ background: "var(--primary)", color: "white" }}>
            Save
          </button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 rounded-lg border">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
