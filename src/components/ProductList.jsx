import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const ProductList = ({ selectedCategories, debouncedPrice, selectedSort, searchQuery }) => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate(); // Initialize navigate function

  const categoryString = selectedCategories.join(",");

  const fetchProducts = async () => {
    try {
      const url = `http://localhost:8000/api/product?limit=11${categoryString ? `&category=${categoryString}` : ""}${debouncedPrice ? `&maxPrice=${debouncedPrice}` : ""}${selectedSort ? `&sort=${selectedSort}` : ""}${searchQuery ? `&search=${searchQuery}` : ""}`;
      
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3YjZkZDU5OTI5MGM4ZjcyMjE5YmMwOSIsImlhdCI6MTc0MDEyMDE4MywiZXhwIjoxNzQwMTIzNzgzfQ.nUZ0sY5R5P6rJRvKxnp8Wt5SsFS1wUDny9ga1fIkwLk",
          "Accept": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products);
      console.log("URL of request:", url);
      console.log(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategories, debouncedPrice, selectedSort, searchQuery]);

  const handleProductClick = (product) => {
    navigate(`/product/${product._id}`, { state: { product } }); // Navigate with product data
  };

  return (
    <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-8">
      <AnimatePresence mode="wait">
        {products.length > 0 ? (
          products.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} onClick={() => handleProductClick(product)} />
              </motion.div>
          ))
        ) : (
          <motion.div
            className="col-span-2 flex flex-col items-center text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            {/* New Animated SVG Illustration */}
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-40 h-40 text-gray-400"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Shopping Bag */}
              <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
              {/* Sad Face */}
              <circle cx="9" cy="14" r="1" />
              <circle cx="15" cy="14" r="1" />
              <path d="M10 17c1.333-.667 2.667-.667 4 0" />
            </motion.svg>

            {/* Text Message */}
            <h2 className="text-xl font-semibold text-gray-700 mt-4">Oops! No products found.</h2>
            <p className="text-gray-500">Try adjusting your filters or search for something else.</p>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductList;
