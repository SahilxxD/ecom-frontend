import React, { useContext, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { toast } from "react-toastify";
import { AuthContext } from "../authentication/authContext";

const CheckoutForm = ({subtotal, shipping, tax, total, onPaymentSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const {fetchCart} = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setLoading(true);

        // Create payment token
        const { error, token } = await stripe.createToken(elements.getElement(CardElement));

        if (error) {
            toast.error(error.message);
            setLoading(false);
            return;
        }

        // Send token and currency to backend
        const response = await fetch("http://localhost:8000/api/orders/payment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: localStorage.getItem("token"), // Ensure user authentication
            },
            body: JSON.stringify({ token: token.id, currency: "usd" }),
        });

        const data = await response.json();

        if (data.success) {
            toast.success("Payment Successful!");
            fetchCart();
            onPaymentSuccess(); // Callback to update UI after payment
        } else {
            toast.error("Payment Failed: " + data.message);
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-all duration-300">
                <h2 className="text-xl font-semibold text-gray-700 text-center mb-4">
                    Secure Payment
                </h2>

                {/* Display Order Details */}
                <div className="border-b pb-4 mb-4">
                    <div className="flex justify-between mb-2">
                        <p>Subtotal</p>
                        <p>${subtotal}</p>
                    </div>
                    <div className="flex justify-between mb-2">
                        <p>Shipping</p>
                        <p>${shipping}</p>
                    </div>
                    <div className="flex justify-between mb-2">
                        <p>Tax</p>
                        <p>${tax.toFixed()}</p>
                    </div>
                    <div className="flex justify-between font-semibold">
                        <p>Total</p>
                        <p>${total}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="border border-gray-300 rounded-lg p-3">
                        <CardElement className="w-full" />
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-2 rounded-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
                        disabled={loading || !stripe}
                    >
                        {loading ? "Processing..." : `Pay $${total}`}
                    </button>

                    <p className="text-center text-gray-500 text-sm">
                        <i className="fas fa-lock"></i> Secure transaction powered by Stripe
                    </p>
                </form>
            </div>
        </div>
    );
};

export default CheckoutForm;
