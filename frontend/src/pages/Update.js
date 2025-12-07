import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiBarChart2, FiArrowLeft,  } from "react-icons/fi";

export default function Update({ productId, onBack }) {
  // 1. STATE MANAGEMENT
  const [product_name, setProduct_name] = useState("");
  const [category_id, setCategory_id] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true); // Start true to fetch data

  // 2. FETCH DATA ON MOUNT (Use getProductById)
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/products/${productId}`);
        const data = response.data;

        // Populate state with existing data
        setProduct_name(data.product_name);
        setCategory_id(data.category_id);
        setQuantity(data.quantity);
        setPrice(data.price);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product details.");
        setLoading(false);
      }
    };

    if (productId) {
      fetchProductDetails();
    }
  }, [productId]);

  // 3. HANDLE UPDATE (Use updateProduct)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!product_name || !category_id || !quantity || !price) {
      setError("All fields are required.");
      return;
    }

    const numQuantity = Number(quantity);
    const numPrice = Number(price);

    if (numQuantity < 0 || numPrice < 0) {
      setError("Quantity and Price must be positive numbers.");
      return;
    }

    setLoading(true);

    const updatedProduct = {
      product_name,
      category_id,
      quantity: numQuantity,
      price: numPrice,
    };

    try {
      // PUT Request to update
      await axios.put(`http://localhost:3001/api/products/${productId}`, updatedProduct);
      
      setSuccess("Product updated successfully!");
      // Optional: Auto-redirect back after success?
      // setTimeout(() => onBack(), 1500); 

    } catch (err) {
      console.error("Update Error:", err);
      setError("Failed to update product. Check server.");
    } finally {
      setLoading(false);
    }
  };



  
  
  if (loading && !product_name) {
    return <div className="p-10 text-gray-500">Loading product details...</div>;
  }

  return (
    <div className="flex-1 p-10">
      {/* HEADER WITH BACK BUTTON */}
      <div className="flex items-center mb-6">
        <button 
          onClick={onBack} 
          className="mr-4 text-gray-500 hover:text-blue-600 transition"
          title="Go Back"
        >
          <FiArrowLeft size={28} />
        </button>
        <h1 className="text-4xl font-extrabold text-gray-800 flex items-center">
          <FiBarChart2 className="mr-3 text-blue-600" />
          Edit Product
        </h1>
      </div>

      <div className="bg-white p-8 shadow-lg rounded-xl max-w-2xl border border-gray-100">
        
        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="mb-4 p-3 rounded bg-green-100 text-green-700 text-sm text-center border border-green-200">
            {success}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm text-center border border-red-200">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          
          {/* Product Name Input */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Product Name</label>
            <input
              type="text"
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              placeholder="Enter product name"
              value={product_name}
              onChange={(e) => setProduct_name(e.target.value)}
              required
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Category</label>
            <select
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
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

          {/* Quantity Input */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Quantity</label>
            <input
              type="number"
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </div>

          {/* Price Input */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Price</label>
            <input
              type="number"
              step="0.01"
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-4">
            <button 
              type="submit"
              disabled={loading} 
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition disabled:opacity-50 shadow-md"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
            
            {/* Cancel Button */}
            <button 
              type="button"
              onClick={onBack}
              className="px-6 py-3 rounded-lg text-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>         
        </form>
      </div>
    </div>
  );
}