import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { FiAlertTriangle, FiBarChart2, FiPackage } from "react-icons/fi";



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

const FiGrid = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const FiPlusCircle = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="16"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
  </svg>
);

const FiLogOut = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);

// NEW ICON for the modal close button
const FiX = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

// --- UNIVERSAL SIDEBAR ---
const Sidebar = ({ currentPage }) => {
  const navigate = useNavigate();
const [showLogoutModal, setShowLogoutModal] = useState(false); // 👈 ADD this state

const navItemClass = (path) =>
  `w-full flex items-center text-left p-3 rounded-xl text-lg font-semibold transition duration-200 ${
    window.location.pathname === path
      ? "bg-blue-50 text-blue-600"
      : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
  }`;


   const iconClass = "mr-3 text-2xl flex-shrink-0";
const logoutButtonClass = "flex items-center p-3 rounded-xl text-lg font-semibold transition duration-200 text-red-600 bg-red-50 hover:bg-red-100 mt-auto";

const handleLogout = () => {
    // In a real app, clear tokens/session here
    console.log("User logged out."); 
    navigate("/");
    setShowLogoutModal(false);
  };

  return (
  <>
    <div className="w-64 min-h-screen bg-white shadow-xl p-6 flex flex-col flex-shrink-0 border-r border-gray-200">
                  
      
      <h2 className="text-3xl font-extrabold text-gray-800 mb-10 flex items-center">
                                              <FiBarChart2 className="mr-3 text-blue-600" />

        StockEase

      </h2>

    <nav className="flex flex-col space-y-3">

  <button
    onClick={() => navigate("/dashboard")}
    className={navItemClass("/dashboard")}
  >
    <FiGrid className={iconClass} />
    <span>Inventory Dashboard</span>
  </button>


  <button
    onClick={() => navigate("/inventory")}
    className={navItemClass("/inventory")}
  >
    <FiList className={iconClass} />
    <span>View <br/>Inventory</span>
  </button>

  <button
    onClick={() => navigate("/add")}
    className={navItemClass("/add")}
  >
    <FiPlusCircle className={iconClass} />
    <span>Add New Products</span>
  </button>

</nav>


        {/* Logout Button (Fixed to bottom using mt-auto) */}
      <button 
onClick={() => setShowLogoutModal(true)}          className={logoutButtonClass}        
      >
        <FiLogOut className="mr-3 text-2xl" /> Logout
      </button>

</div>
{showLogoutModal && (
<div className="fixed inset-0 bg-gray-900 bg-opacity-75 z-50 flex justify-center items-center">
 <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform transition-all duration-300">
 
 {/* Header: Logo/Title and Close Button */}
 <div className="flex justify-between items-start mb-6"> 
 <h3 className="text-2xl font-bold text-red-600 flex items-center">
<FiLogOut className="mr-2" /> Confirm Logout
 </h3>
 <button onClick={() => setShowLogoutModal(false)} className="text-gray-400 hover:text-gray-700 transition">
 <FiX size={24} />
 </button>
 </div>

 {/* Confirmation Message (Centered) */}
 <p className="text-gray-700 mb-8 text-center"> 
 Are you sure you want to end your session and return to the login page?
 </p>

 {/* Buttons (Aligned to the right or centered) */}
 <div className="flex justify-center space-x-4"> 
 <button 
 onClick={() => setShowLogoutModal(false)} 
className="px-5 py-2 w-full border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-semibold" >
 Cancel
 </button>
 <button 
 onClick={handleLogout} 
 className="px-5 py-2 w-full bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
 >
Logout
 </button>
</div>
          </div>
        </div>
)}
 </>
     
  );
};




export default Sidebar;
