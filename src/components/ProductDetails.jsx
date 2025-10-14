// ProductDetails.jsx
import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function ProductDetails({ products }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <div>
        <div className="text-lg font-semibold">Product not found</div>
        <div className="mt-4">
          <button onClick={() => navigate(-1)} className="px-4 py-2 rounded-lg border">Go back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-start gap-6 mb-6">
        <img src={product.image} alt={product.name} className="w-64 h-44 object-cover rounded-xl" />
        <div>
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <div className="text-sm text-gray-500">Category: {product.category}</div>
          <div className="mt-3 text-xl font-semibold">${product.price.toFixed(2)}</div>
          <div className="mt-2 text-sm text-gray-600">Stock: {product.stock}</div>
          <div className="mt-3">
            <Link to={`/products/${product.id}/edit`} className="px-4 py-2 rounded-lg" style={{ background: "var(--primary)", color: "white" }}>
              Edit Product
            </Link>
          </div>
        </div>
      </div>

      <div className="rounded-2xl p-4 border">
        <div className="text-sm text-gray-500 mb-2">Description</div>
        <div className="text-sm text-gray-700">{product.description}</div>
      </div>
    </div>
  );
}
