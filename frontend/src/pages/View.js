import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { FiAlertTriangle, FiBarChart2 } from "react-icons/fi";
import Sidebar from "../components/Sidebar";
import Update from "./Update"; 

// --- INLINED ICONS ---
const FiPackage = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.89 1.45l6.59 2.53a1 1 0 0 1 .52 1.25L16.2 21.05a1 1 0 0 1-1.25.52l-6.59-2.53a1 1 0 0 1-.52-1.25L7.8 2.95a1 1 0 0 1 1.25-.52z"/>
    <path d="M5.8 4.29l6.59 2.53"/>
    <path d="M12.2 21.16l6.59 2.53"/>
    <path d="M7.8 2.95L2.61 4.29"/>
    <path d="M16.2 21.05L11.01 19.71"/>
  </svg>
);

const FiSearch = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const FiArrowLeft = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const FiBox = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 8.25c0-.49-.2-.95-.55-1.28l-8.5-6.19a2.02 2.02 0 0 0-2.9 0L3.55 6.97c-.35.33-.55.79-.55 1.28v7.5c0 .49.2.95.55 1.28l8.5 6.19c.77.56 1.83.56 2.6 0l8.5-6.19c.35-.33.55-.79.55-1.28v-7.5z"/>
    <path d="M12 2.25v19.5"/>
    <path d="M21 8.25L12 14.88 3 8.25"/>
    <path d="M3 15.75L12 9.12 21 15.75"/>
  </svg>
);

const FiEdit2 = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
  </svg>
);

const FiPlus = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const FiMinus = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const FiTrash2 = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

// ------------------ CATEGORY SELECT VIEW ------------------
const CategorySelectView = ({ searchTerm, setSearchTerm, handleCategoryClick }) => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get("http://localhost:3001/api/categories");
        setCategories(res.data);
      } catch (err) {
        setError("Failed to fetch categories.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const filteredCategories = useMemo(() => {
    if (!searchTerm) return categories;
    return categories.filter(cat =>
      cat.category_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [categories, searchTerm]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => (
            <div key={i} className="bg-white rounded-xl shadow-md p-6 h-40 animate-pulse border border-gray-200"></div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl shadow-md mt-6" role="alert">
          <p className="font-bold">Error Loading Data</p>
          <p className="text-sm">{error}</p>
        </div>
      );
    }

    if (filteredCategories.length === 0 && searchTerm) {
      return (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded-xl shadow-md mt-6 text-center">
          <p className="text-lg font-semibold">No Matching Categories Found</p>
          <p className="text-sm">Try adjusting your search query: "{searchTerm}"</p>
        </div>
      );
    } else if (categories.length === 0) {
      return (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded-xl shadow-md mt-6 text-center">
          <p className="text-lg font-semibold">No Categories Found</p>
          <p className="text-sm">Please ensure you have added categories to your database.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredCategories.map(cat => (
          <div key={cat.category_id} onClick={() => handleCategoryClick(cat.category_id, cat.category_name)}
               className="bg-white rounded-2xl shadow-xl p-6 cursor-pointer transform hover:scale-[1.02] hover:shadow-2xl transition duration-300 ease-in-out border-b-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800 uppercase tracking-wider">{cat.category_name}</h3>
              <FiPackage className="text-blue-500" size={30} />
            </div>
            <p className="text-gray-500 text-sm italic">Click to view products</p>
            <p className="text-xs text-gray-400 mt-2">ID: {cat.category_id}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 flex items-center">
            <FiBarChart2 className="mr-3 text-blue-600" />
          Category Selection
        </h1>
        <p className="text-gray-500 mt-2 text-lg">
          Select a category to view the detailed inventory list.
        </p>
      </div>

      <div className="mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search categories (e.g., LAPTOP, CELLPHONE)..."
            className="w-full p-4 pl-12 border border-gray-300 rounded-xl shadow-inner focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Available Categories</h2>
        {renderContent()}
      </div>
    </>
  );
};


// ------------------ PRODUCT LIST VIEW ------------------
const ProductListView = ({ category_id, category_name, navigateBack, onEditClick }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:3001/api/products/category/${category_id}`);
        setProducts(res.data);
      } catch (err) {
        setError("Failed to fetch products for this category.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (category_id) fetchProducts();
  }, [category_id]);

  const filteredProducts = products.filter(product => {
    if (!searchTerm) return true;
    const lowerTerm = searchTerm.toLowerCase();
    return (
      product.product_name.toLowerCase().includes(lowerTerm) || 
      product.product_id.toString().includes(lowerTerm)
    );
  });

  const handleQuantityUpdate = async (productId, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty < 0) return;

    try {
      setProducts(prevProducts => 
        prevProducts.map(p => 
          p.product_id === productId ? { ...p, quantity: newQty } : p
        )
      );
      await axios.patch(`http://localhost:3001/api/products/${productId}/quantity`, {
        quantity: newQty
      });
    } catch (err) {
      console.error("Failed to update quantity", err);
      setError("Failed to update quantity. Please try again.");
    }
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    const productId = productToDelete;
    setProductToDelete(null); 

    try {
      setProducts(prev => prev.filter(p => p.product_id !== productId));
      await axios.delete(`http://localhost:3001/api/products/${productId}`);
    } catch (err) {
      console.error("Failed to delete", err);
      setError("Failed to delete product.");
    }
  };

  return (
    <>
      <div className="mb-10 flex items-center justify-between">
        <button onClick={navigateBack} className="flex items-center text-blue-600 hover:text-blue-800 font-semibold transition duration-200 p-2 rounded-xl hover:bg-blue-50">
          <FiArrowLeft className="mr-2" size={24} /> Back to Categories
        </button>
        <h1 className="text-4xl font-extrabold text-gray-800">{category_name} Inventory</h1>
      </div>

      <div className="mb-6 relative max-w-md">
        <input
          type="text"
          placeholder="Search by Product Name or ID..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
      </div>

      {loading ? (
        <p className="text-gray-500">Loading products...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mt-6 border border-gray-100">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-blue-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Product Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Product ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Price</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.length > 0 ? filteredProducts.map(product => (
                <tr key={product.product_id} className="hover:bg-gray-50 transition duration-100">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <div className="flex items-center justify-between group">
                      <div className="flex items-center">
                        <FiBox className="mr-3 text-gray-500" /> 
                        {product.product_name}
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => onEditClick(product.product_id)}
                          className="text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          title="Edit Product"
                        >
                          <FiEdit2 size={16} />
                        </button>
                        <button 
                          onClick={() => setProductToDelete(product.product_id)}
                          className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          title="Delete Product"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.product_id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleQuantityUpdate(product.product_id, product.quantity, -1)}
                        className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition"
                        disabled={product.quantity <= 0}
                      >
                        <FiMinus size={14} />
                      </button>
                      <span style={{ color: product.quantity <= 30 ? '#ef4444' : '#10b981', minWidth: '20px', textAlign: 'center' }}>
                        {product.quantity}
                      </span>
                      <button 
                        onClick={() => handleQuantityUpdate(product.product_id, product.quantity, 1)}
                        className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition"
                      >
                        <FiPlus size={14} />
                      </button>
                      <span className="text-xs text-gray-400 font-normal ml-1">units</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    ${parseFloat(product.price || 0).toFixed(2)}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500 text-lg">
                    {searchTerm ? "No matching products found." : `No products found for the ${category_name} category.`}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md transform transition-all scale-100">
            <div className="flex justify-center mb-6 text-red-500">
              <div className="bg-red-100 p-3 rounded-full">
                <FiAlertTriangle size={40} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 text-center mb-2">Delete Product?</h3>
            <p className="text-gray-700 mb-8 text-center"> 
              Are you sure you want to delete this product? This action cannot be undone.
            </p>
            <div className="flex justify-center space-x-4"> 
              <button 
                onClick={() => setProductToDelete(null)} 
                className="px-5 py-2 w-full border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-semibold"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete} 
                className="px-5 py-2 w-full bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};


// ------------------ MAIN APP ------------------
export default function App() {
  const [currentPage, setCurrentPage] = useState({ view: "categories", category_id: null, category_name: null });
  const [searchTerm, setSearchTerm] = useState("");

  const handleCategoryClick = (category_id, category_name) => {
    setCurrentPage({ view: "products", category_id, category_name });
  };

  const navigateBack = () => {
    setCurrentPage({ view: "categories", category_id: null, category_name: null });
  };

  const handleEditProduct = (product_id) => {
    setCurrentPage({ 
        view: "edit", 
        product_id: product_id,
        category_id: currentPage.category_id, 
        category_name: currentPage.category_name 
    });
  };

  const renderCurrentView = () => {
    if (currentPage.view === "products") {
      return <ProductListView 
               category_id={currentPage.category_id} 
               category_name={currentPage.category_name} 
               navigateBack={navigateBack} 
               onEditClick={handleEditProduct} 
             />;
    }

    if (currentPage.view === "edit") {
      return (
        <Update 
          productId={currentPage.product_id}
          onBack={() => {
            setCurrentPage({ 
              view: "products", 
              category_id: currentPage.category_id,
              category_name: currentPage.category_name
            });
          }} 
        />
      );
    }
  
    return <CategorySelectView searchTerm={searchTerm} setSearchTerm={setSearchTerm} handleCategoryClick={handleCategoryClick} />;
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      <Sidebar currentPage={currentPage} navigateTo={view => setCurrentPage({ view })} />
      <div className="flex-1 p-8 md:p-12">{renderCurrentView()}</div>
    </div>
  );
}