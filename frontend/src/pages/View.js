import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { FiAlertTriangle, FiBarChart2} from "react-icons/fi";
import Sidebar from "../components/Sidebar";
import Update from "./Update"; // <--- Add this line (adjust path if needed)

// --- INLINED ICONS ---
const FiList = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6"></line>
    <line x1="8" y1="12" x2="21" y2="12"></line>
    <line x1="8" y1="18" x2="21" y2="18"></line>
    <line x1="3" y1="6" x2="3.01" y2="6"></line>
    <line x1="3" y1="12" x2="3.01" y2="12"></line>
    <line x1="3" y1="18" x2="3.01" y2="18"></line>
  </svg>
);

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

  // Function to handle quantity updates
  const handleQuantityUpdate = async (productId, currentQty, change) => {
    const newQty = currentQty + change;
    
    // Prevent negative quantity
    if (newQty < 0) return;

    try {
      // 1. Optimistically update UI (makes it feel instant)
      setProducts(prevProducts => 
        prevProducts.map(p => 
          p.product_id === productId ? { ...p, quantity: newQty } : p
        )
      );

      // 2. Call the backend API
      await axios.patch(`http://localhost:3001/api/products/${productId}/quantity`, {
        quantity: newQty
      });

    } catch (err) {
      console.error("Failed to update quantity", err);
      // Revert changes if API fails (optional but recommended)
      setError("Failed to update quantity. Please try again.");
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
  {products.length > 0 ? products.map(product => (
    <tr key={product.product_id} className="hover:bg-gray-50 transition duration-100">
      
      {/* --- EDITED: Product Name Column with Edit Button --- */}
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        <div className="flex items-center justify-between group">
          <div className="flex items-center">
            <FiBox className="mr-3 text-gray-500" /> 
            {product.product_name}
          </div>
          <button 
            onClick={() => onEditClick(product.product_id)}
            className="text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            title="Edit Product"
          >
            <FiEdit2 size={16} />
          </button>
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.product_id}</td>
      
      {/* --- EDITED: Quantity Column with + and - Buttons --- */}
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
        No products found for the {category_name} category.
      </td>
    </tr>
  )}
</tbody>
          </table>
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
  // ✅ CORRECT
  const handleEditProduct = (product_id) => {
    // You must set view to "edit" so renderCurrentView knows what to show
    setCurrentPage({ 
        view: "edit", 
        product_id: product_id,
        // Keep these so we can go back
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
              onEditClick={handleEditProduct} // <--- Pass the function here
           />;
  }

  

if (currentPage.view === "edit") {
      return (
        <Update 
          productId={currentPage.product_id} // Sends the ID to your Edit file
          onBack={() => {
            // This function handles the "Cancel" or "Back" button in your Edit Form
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
   // Add this inside App() function
  
}
