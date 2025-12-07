import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { FiAlertTriangle, FiBarChart2, FiPackage } from "react-icons/fi";

// import { useNavigate } from "react-router-dom";

export default function Add() {
  // 1. STATE NAMES UPDATED TO MATCH BACKEND API KEYS
  const [product_name, setProduct_name] = useState("");
  const [category_id, setCategory_id] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    
    // CRITICAL CLIENT-SIDE VALIDATION CHECK: Check for empty strings
    if (!product_name || !category_id || !quantity || !price) {
        setError("All fields are required. Please ensure no field is left blank.");
        return; 
    }

    // ENHANCED VALIDATION: Check for non-positive numbers
    const numQuantity = Number(quantity);
    const numPrice = Number(price);
    
    if (numQuantity <= 0) {
        setError("Quantity must be a positive number.");
        return;
    }
    if (numPrice <= 0) {
        setError("Price must be a positive number.");
        return;
    }
    
    setLoading(true);

    // 2. PAYLOAD KEYS UPDATED TO MATCH BACKEND API KEYS
    const newProduct = {
      product_name,  // Key name updated
      category_id,   // Key name updated
      quantity: numQuantity,
      price: numPrice,
    };

    try {
      // API Call to the confirmed backend endpoint
      const response = await fetch("http://localhost:3001/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // 'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(newProduct),
      });

      const data = await response.json();

      // Handle API Response
      if (response.ok) {
        setSuccess("Product Added Successfully!");
        setProduct_name("");
        setCategory_id("");
        setQuantity("");
        setPrice("");

      } else {
        // This should now display any specific error from the backend.
        setError(data.message || "Failed to add product. Check server console.");
      }
    } catch (err) {
      console.error("Network Error:", err);
      setError("Could not reach server. Ensure your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-4xl font-extrabold text-gray-800 flex items-center">
                    <FiBarChart2 className="mr-3 text-blue-600" />
          Add New Product
        </h1>

        <div className="bg-white p-8 shadow-lg rounded-xl max-w-2xl">
          {success && (
            <div className="mb-4 p-3 rounded bg-green-100 text-green-700 text-sm text-center">
              {success}
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm text-center">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Product Name Input */}
            <div>
              <label className="block mb-1 font-semibold">Product Name</label>
              <input
                type="text"
                className="border p-3 w-full rounded-lg"
                placeholder="Enter product name"
                // 3. VALUE AND ONCHANGE UPDATED
                value={product_name} 
                onChange={(e) => setProduct_name(e.target.value)} 
                required
              />
            </div>
{/* Category Dropdown */}
<div>
  <label className="block mb-1 font-semibold">Category</label>
  <select
    className="border p-3 w-full rounded-lg"
    value={category_id}
    onChange={(e) => setCategory_id(e.target.value)}
    required
  >
    <option value="">-- Select Category --</option>
    <option value="1">LAPTOP</option>
    <option value="2">CELLPHONE</option>
    <option value="3">TABLET</option>
    <option value="4">ACCESSORIES</option>
  </select>
</div>


            {/* Quantity Input (No Key Change Required) */}
            <div>
              <label className="block mb-1 font-semibold">Quantity</label>
              <input
                type="number"
                className="border p-3 w-full rounded-lg"
                placeholder="Enter quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>

            {/* Price Input (No Key Change Required) */}
            <div>
              <label className="block mb-1 font-semibold">Price</label>
              <input
                type="number"
                step="0.01"
                className="border p-3 w-full rounded-lg"
                placeholder="Enter price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <button 
                type="submit"
                disabled={loading} 
                className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}