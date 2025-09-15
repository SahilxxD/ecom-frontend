import React, { useState, useEffect } from "react";

const Filters = ({ selectedCategories, setSelectedCategories, debouncedPrice, setDebouncedPrice, selectedSort, setSelectedSort }) => {
  const [price, setPrice] = useState(0); // State for price range
  const [categories, setCategories] = useState([]); // Available categories
  const [sortOption, setSortOption] = useState(); // State for sorting

  const handleSortChange = (sortOption) => {

    if (sortOption === "Lowest to Highest Price") {
      setSelectedSort("price");
    } else {
      setSelectedSort("-price");
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/product/categories", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3YjJkZDU5OTI5MGM4ZjcyMjE5YmMwOSIsImlhdCI6MTc0MDEyMDE4MywiZXhwIjoxNzQwMTIzNzgzfQ.nUZ0sY5R5P6rJRvKxnp8Wt5SsFS1wUDny9ga1fIkwLk",
          "Accept": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setCategories(data.categories);
      console.log("Categories fetched:", data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Debounce price change - Wait 500ms before setting debouncedPrice
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedPrice(price);
    }, 500); // API is called only after 500ms of no changes

    return () => clearTimeout(handler); // Clear timeout if user continues sliding
  }, [price]);

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle category selection
  const handleCategoryChange = (category) => {
    setSelectedCategories((prevSelected) => {
      if (prevSelected.includes(category)) {
        return prevSelected.filter((item) => item !== category);
      } else {
        return [...prevSelected, category];
      }
    });
  };

  
  return (
    <div className="w-full lg:w-1/4 bg-white p-6 rounded-2xl shadow-xl border border-gray-200 border border-1">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Filters</h2>

      {/* Categories */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition">
              <input
                type="checkbox"
                className="accent-gray-800"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              <span className="text-gray-700">{category}</span>
            </label>
          ))}
        </div>
        {/* Show selected categories */}
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Price Range</h3>
        <div className="flex justify-between text-gray-600 text-sm mb-2">
          <span>₹0</span>
          <span>₹1000</span>
        </div>
        <input
          className="w-full cursor-pointer accent-gray-800"
          type="range"
          min="0"
          max="1000"
          step="50"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <span className="block mt-2 text-gray-800 font-semibold text-center">Selected: ₹{price}</span>
      </div>

      {/* Sorting */}
      <div>
  <h3 className="text-lg font-semibold text-gray-700 mb-3">Sort By</h3>
  <div className="space-y-2">
    {[
      { label: "Lowest to Highest Price", value: "price" },
      { label: "Highest to Lowest Price", value: "-price" },
    ].map((sortOption, index) => (
      <label key={index} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition">
        <input
          className="accent-gray-800"
          type="radio"
          name="sort"
          id={`sort-${index}`}
          checked={selectedSort === sortOption.value} // ✅ Fix checked logic
          onChange={() => handleSortChange(sortOption.label)}
        />
        <span className="text-gray-700">{sortOption.label}</span>
      </label>
    ))}
  </div>
</div>
    </div>
  );
};

export default Filters;
