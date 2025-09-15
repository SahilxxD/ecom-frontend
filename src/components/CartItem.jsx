import React, { useEffect, useState } from "react";

const CartItem = ({ product, onRemove, onQuantityChange }) => {
  const [quantity, setQuantity] = useState(product.quantity);

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
    onQuantityChange(product.product._id, product.quantity + 1);

  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
      onQuantityChange(product.product._id, quantity - 1);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-1 shadow-md mb-4 flex items-center justify-between relative hover:scale-105 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center">
        <img
          src={product.product.image}
          alt={product.product.name}
          className="w-16 h-16 rounded-lg mr-4"
        />
        <div>
          <h2 className="font-semibold">{product.product.name}</h2>
          <p className="text-gray-500">{product.product.details}</p>
          <div className="flex items-center border rounded-lg mt-2 w-24">
            <button className="px-2 py-1" onClick={handleDecrease}>-</button>
            <input
              className="w-8 text-center border-l border-r"
              type="text"
              value={quantity}
              readOnly
            />
            <button className="px-2 py-1" onClick={handleIncrease}>+</button>
          </div>
        </div>
      </div>
      <button
        className="absolute top-2 right-2 text-gray-500 p-2"
        onClick={() => onRemove(product.product._id)}
      >
        <i className="fas fa-times"></i>
      </button>
      <p className="absolute bottom-2 right-2 p-2">${product.product.price}</p>
    </div>
  );
};

export default CartItem;