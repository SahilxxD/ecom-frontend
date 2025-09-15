import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "../components/CheckoutForm";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

const stripePromise = loadStripe("pk_test_51QuRr1Q4oJZPdTntwGvThpkpnhnvXgYDckqdPLP3uaggITfxT0n1gf85iEm9C5FRLAVV32xUQSgUdYxeMuj8gyOL00p9gFx643");

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { subtotal, shipping, tax, total } = location.state || { subtotal: 0, shipping: 0, tax: 0, total: 0 };

    const handlePaymentSuccess = () => {
        navigate("/orders");  // Redirect to cart after payment
    };

    return (
        <>
            <Navbar />
            <Elements stripe={stripePromise}>
                <CheckoutForm 
                    total={total} 
                    subtotal={subtotal}
                    shipping={shipping}
                    tax={tax}
                    onPaymentSuccess={handlePaymentSuccess} 
                />
            </Elements>
        </>
    );
};

export default PaymentPage;
