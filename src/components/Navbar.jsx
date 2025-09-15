import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthContext } from "../authentication/authContext";
import { Link } from "react-router-dom";


const Navbar = ({ setSearchQuery }) => {
  const { user, token, logout, cart, fetchCart } = useContext(AuthContext);
  const cartCount = cart ? (cart.items.reduce((total, item) => total + item.quantity, 0)) : 0;
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setSearchQuery(searchText);
    }
  };

  const handleLogout = () => {
    logout()
    toast.info("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link className="text-2xl font-bold text-gray-800" to="/home">Elysium Store</Link>

        {/* Navigation Items */}
        <div className="flex space-x-6 items-center">
          {/* Search Bar */}
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
            <input
              className="border rounded-lg py-2 px-4 pl-10 w-52 focus:w-72 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
              placeholder="Search"
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* User Dropdown */}
          {user && (
            <div className="relative">
              <button
                className="text-gray-700 font-medium hover:text-gray-900 flex items-center gap-2 transition-all duration-300"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {user.name}
                <i className={`fas fa-chevron-down text-sm transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}></i>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg">
                  <button
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

<Link
  to="/orders"
  className="text-gray-700 hover:text-gray-900 hover:scale-110 transition-all duration-300 flex items-center"
>
  <i className="fas fa-box-open mr-2"></i> Orders
</Link>

          {/* Shopping Cart with Badge */}
          <button className="relative hover:scale-110 transition-transform duration-300" 
          onClick={() => navigate("/cart")} // Navigate to /cart on click
          >
            <i className="fas fa-shopping-cart text-gray-700 text-xl"></i>
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1">{cartCount}</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
