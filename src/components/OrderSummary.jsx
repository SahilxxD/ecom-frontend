import { useNavigate } from "react-router-dom";

const OrderSummary = ({ subtotal, shipping, tax }) => {
    const total = subtotal + shipping + tax;
    const navigate = useNavigate();

    const handleCheckout = () => {
      navigate("/checkout", {
          state: { subtotal, shipping, tax, total },
      });
  };

    return (
      <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl border border-1 transition-all duaration-300">
        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
        <div className="flex justify-between mb-2">
          <p>Subtotal</p>
          <p>${subtotal.toFixed(2)}</p>
        </div>
        <div className="flex justify-between mb-2">
          <p>Shipping</p>
          <p>${shipping.toFixed(2)}</p>
        </div>
        <div className="flex justify-between mb-2">
          <p>Tax</p>
          <p>${tax.toFixed(2)}</p>
        </div>
        <div className="flex justify-between font-semibold mb-4">
          <p>Total</p>
          <p>${total.toFixed(2)}</p>
        </div>
        <button className="w-full bg-black text-white py-2 rounded-lg hover:scale-105 transition-all duaration-300"
        onClick={handleCheckout}
        >
          Proceed to Checkout
        </button>
        <p className="text-center text-gray-500 mt-2">
          <i className="fas fa-lock"></i> Secure checkout
        </p>
      </div>
    );
  };
  
  export default OrderSummary;