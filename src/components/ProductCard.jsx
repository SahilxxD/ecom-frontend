import React, { useContext } from "react";
import { AuthContext } from "../authentication/authContext";
import { toast } from "react-toastify";

const ProductCard = ({ product, onClick }) => {
  const { user, token, fetchCart } = useContext(AuthContext);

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
          quantity: 1
        })
      });
  
      if (!response.ok) {
        console.log(response)
        throw new Error(`HTTP error! Status: ${response.statusText}`);
        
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
  

  return (
<div
      className="cursor-pointer bg-white p-4 shadow-md rounded-lg hover:shadow-xl hover:scale-110 transition duration-300"
      onClick={onClick}
    >      
    <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-4 rounded-lg" />
      <h3 className="text-xl font-bold mb-2 truncate w-full">{product.name}</h3>
      <p className="text-lg text-gray-600 mb-4">${product.price}</p>
      <button className="bg-gray-800 text-white w-full px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-300"
      onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
