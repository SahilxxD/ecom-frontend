import React, { useState, useEffect, useContext } from "react";
import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";
import { AuthContext } from "../authentication/authContext";
import { toast } from "react-toastify";



const CartPage = () => {
    const { user, token, fetchCart, cart} = useContext(AuthContext);
  const removeItem = async (productId) => {
    try {
        console.log(productId)
        const url = `http://localhost:8000/api/cart/${productId=productId}`;
        const response = await fetch(url, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
        });
  
        if (!response.ok) {
            console.log(response)
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        fetchCart()
        toast.success("Cart updated successfully!");
      } catch (error) {
        toast.error(`Error updating cart: ${error.message}`);
      }
    };


  const updateQuantity = async (id, newQuantity) => {
    try {
        const url = `http://localhost:8000/api/cart/update`;
        const response = await fetch(url, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            productId: id,
            quantity: newQuantity,
          }),
        });
  
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
  
        toast.success("Cart updated successfully!");
      } catch (error) {
        toast.error(`Error updating cart: ${error.message}`);
      }
    };

useEffect(() => {
      fetchCart();
    }, []);

  const subtotal = cart ? cart.total : 0;
  const shipping = 9.99;
  const tax = subtotal * 0.1;

  return (
    <>
    <Navbar/>
    <div className="bg-white-500 h-full w-full px-20 mx-auto mt-24 py-10">
      <h1 className="text-2xl font-semibold mb-4">Shopping Cart ({cart ? cart.items.length : 0} items)</h1>
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
        <AnimatePresence mode="wait">
          {cart ? cart.items.map((product, index) => (
            <motion.div
            key={product._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: index * 0.4 }}
          >
            <CartItem
              key={product.id}
              product={product}
              onRemove={removeItem}
              onQuantityChange={updateQuantity}
            />
             </motion.div>
          )):(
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
                        <p className="text-gray-500">Try adding any product in cart.</p>
            
                      </motion.div>
          )}
          </AnimatePresence>
        </div>
        <div className="w-full lg:w-1/3">
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
          <OrderSummary subtotal={subtotal} shipping={shipping} tax={tax} />
          </motion.div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CartPage;
