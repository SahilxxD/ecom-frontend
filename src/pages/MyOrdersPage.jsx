import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";


const OrderCard = ({ order }) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-1 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 mb-4">
      <div className="flex justify-between items-center mb-2">
        <div>
          <span className="font-bold">#{order._id}</span>
          <span className="ml-2 text-sm bg-gray-200 text-gray-600 px-2 py-1 rounded-xl">
            {order.status}
          </span>
        </div>
        <button className="px-4 py-2 border rounded-md hover:bg-gray-100">
          {order.status === "Paid" ? "View Details" : "Track Order"}
        </button>
      </div>
      <p className="text-sm text-gray-600 border-b pb-4">
        Placed on {new Date(order.createdAt).toDateString()}
      </p>
      {order.items.map((item) => (
        <div key={item._id} className="flex items-center pt-4">
          <img
            src={item.product.image || "/placeholder.jpg"}
            alt={item.product.name}
            className="w-16 h-16 bg-gray-200 rounded mr-4"
          />
          <div>
            <p className="font-bold">{item.product.name}</p>
            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="font-bold">${(order.total / order.items.length).toFixed(2)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token"); // Assuming JWT authentication
        const response = await axios.get("http://localhost:8000/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setOrders(response.data); // Update state with fetched orders
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((order) =>
    order._id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="w-full mx-auto px-24 mt-24 py-10">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">My Orders</h1>
          <div className="flex space-x-2">
            <input
              className="px-4 py-2 border rounded-md"
              placeholder="Search orders..."
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select className="px-4 py-2 border rounded-md">
              <option>Last 30 days</option>
            </select>
          </div>
        </div>
        <AnimatePresence mode="wait">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order, index) => 
            <motion.div
          key={order._id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <OrderCard key={order._id} order={order} />
          </motion.div>)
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
            <h2 className="text-xl font-semibold text-gray-700 mt-4">Oops! No orders found.</h2>
            <p className="text-gray-500">Try adjusting your filters or search for something else.</p>

          </motion.div>
        )}
        </AnimatePresence>
      </div>
      
    </>
  );
};

export default MyOrdersPage;
