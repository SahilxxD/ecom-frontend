import React, { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { AuthContext } from "../authentication/authContext";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";



const ProductPage = () => {
    const { user, token, fetchCart } = useContext(AuthContext);
    const location = useLocation();
  const product = location.state?.product; // Get product from state
  const [selectedTab, setSelectedTab] = useState("Description");
  const [quantity, setQuantity] = useState(1);
  const [similarProduct, setSimilarProducts] = useState([]);
    const navigate = useNavigate(); // Initialize navigate function
  

  const fetchProducts = async () => {
    try {
      const url = `http://localhost:8000/api/product?limit=11${`&category=${product.category}`}`;
      
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token,
          "Accept": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setSimilarProducts(data.products);
      console.log("URL of request:", url);
      console.log(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const addToCart = async (e) => {
    e.stopPropagation(); // Prevents card click event from triggering
  
    const loadingToast = toast.loading("Adding to cart..."); // Show loading toast
  
    try {
      const url = `http://localhost:8000/api/cart/add`;
      
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token,
          "Accept": "application/json",
        },
        body: JSON.stringify({
            productId: product._id,
            quantity: quantity
        })
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
  
      toast.update(loadingToast, {
        render: "Item added to cart ✅",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });
      fetchCart();

    } catch (error) {
      toast.update(loadingToast, {
        render: `Error: ${error.message}`,
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };
  
  useEffect(() => {
      fetchProducts();
    }, []);
  

  const handleIncrease = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product._id}`, { state: { product } }); // Navigate with product data
  };

  if (!product) {
    return <h2 className="text-center text-xl mt-10">Product not found</h2>;
  }
  
  return (
    <>
    <Navbar/>
    <div className="container mx-auto px-4 py-8 pt-24">
      {/* Breadcrumb */}
      <nav className="text-sm mb-4">
        <a href="/home" className="text-gray-500 hover:text-black">Home</a> &gt;
        <a href="/home" className="text-gray-500 hover:text-black">Products</a> &gt;
        <span className="text-black">{product.name}</span>
      </nav>

      {/* Product Section */}
      <div className="flex flex-col lg:flex-row">
        {/* Main Product Image */}
        <div className="flex-1 mb-8 lg:mb-0 bg-gray-200 h-96 flex items-center justify-center rounded-2xl">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-2xl"/>
        </div>

        {/* Product Details */}
        <div className="flex-1 lg:pl-8">
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center mb-2">
            <span className="text-gray-600">{product.category}</span>
          </div>
          <div className="text-2xl font-bold mb-4">${product.price}</div>
          <p className="mb-4">{product.description}</p>
          <div className="mb-4">
            <span className="font-bold">Color</span>
            <div className="flex space-x-2 mt-2">
              {["black", "gray", "lightgray"].map((color, i) => (
                <button key={i} className={`w-8 h-8 rounded-full border-2 border-gray-300`} style={{ backgroundColor: color }}></button>
              ))}
            </div>
          </div>
          <div className="flex items-center mb-6 space-x-4">
      <button
        className="px-4 py-2 text-lg border border-gray-300 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
        onClick={handleDecrease}
      >
        -
      </button>
      <input
        type="text"
        className="w-14 h-10 text-center border border-gray-300 rounded-lg text-lg"
        value={quantity}
        readOnly
      />
      <button
        className="px-4 py-2 text-lg border border-gray-300 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
        onClick={handleIncrease}
      >
        +
      </button>
    </div>
          <button className="w-full bg-gray-800 text-white py-2 mb-2 rounded-lg hover:bg-gray-700 hover:scale-105 transition-all duration-300"
          onClick={addToCart}
          >Add to Cart</button>
          {/* Stock Status */}
          <p className={`mt-2 font-bold ${product.stock > 5 ? "text-green-600" : product.stock > 0 ? "text-yellow-600" : "text-red-600"}`}>
            {product.stock > 5 ? "In Stock" : product.stock > 0 ? "Low Stock" : "Out of Stock"} ({product.stock} available)
          </p>
        </div>
      </div>
      
      {/* Tabs Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="mt-8">
          <div className="border-b border-gray-300">
            <ul className="flex space-x-8">
              {
                <li
                  className={`py-2 cursor-pointer border-b-2 border-black`}
                >
                  Description
                </li>
              }
            </ul>
          </div>
          <div className="mt-4">
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      <div className="mt-12">
        <h2 className="text-xl font-bold mb-4">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {similarProduct.map((product) => (
            <ProductCard product={product} onClick={() => handleProductClick(product)} />
          ))}
        </div>
      </div>
    </div>
    </>
  );
};

export default ProductPage;
