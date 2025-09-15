import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthContext } from "../authentication/authContext";

const SignupPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPassword = (password) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);

  const handleGoogleSignup = () => {
    window.location.href = "http://localhost:8000/api/auth/google";
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!name || !email || !password) {
      toast.error("All fields are required!");
      setLoading(false);
      return;
    }
    if (!isValidEmail(email)) {
      toast.error("Invalid email format!");
      setLoading(false);
      return;
    }
    if (!isValidPassword(password)) {
      toast.error("Password must be at least 6 characters, include a number and a letter.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();

      if (response.ok) {
        login(data.user, data.token);
        toast.success("Signup successful");
        navigate("/home");
      } else {
        toast.error(data.message || "Signup failed");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center bg-gray-100 py-4">
      <div className="flex w-full max-w-7xl bg-white shadow-lg rounded-lg overflow-hidden min-h-screen">
        {/* Left Section - Video */}
        <div className="hidden md:block w-1/2 relative">
          <video className="absolute inset-0 w-full h-full object-cover" autoPlay loop muted playsInline>
            <source src="https://videos.pexels.com/video-files/4008364/4008364-uhd_1440_2732_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 text-white text-center p-6">
            <h2 className="text-2xl font-semibold">Join Elysium Store</h2>
            <p className="text-sm mt-2">Create an account and explore our exclusive products.</p>
          </div>
        </div>

        {/* Right Section - Signup Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-5 md:p-20">
          <h2 className="text-base font-semibold text-gray-900">Create an account</h2>
          <p className="text-gray-600 text-xs mb-3">Sign up to get started</p>

          <button
            className="w-full flex items-center justify-center py-2 px-3 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 mb-3 shadow-sm"
            onClick={handleGoogleSignup}
          >
            <i className="fab fa-google mr-2"></i> Sign up with Google
          </button>

          <div className="flex items-center justify-between my-3">
            <hr className="w-full border-gray-300" />
            <span className="px-2 whitespace-nowrap text-gray-500 text-xs">Or sign up with</span>
            <hr className="w-full border-gray-300" />
          </div>

          <form onSubmit={handleSignUp}>
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-700">Name</label>
              <input className="mt-1 block w-full px-3 py-1.5 border border-gray-300 rounded-md text-xs" type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-700">Email</label>
              <input className="mt-1 block w-full px-3 py-1.5 border border-gray-300 rounded-md text-xs" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-700">Password</label>
              <input className="mt-1 block w-full px-3 py-1.5 border border-gray-300 rounded-md text-xs" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-1.5 px-3 border border-transparent rounded-md shadow-sm text-white text-xs font-medium bg-gray-900 hover:bg-gray-700"
              disabled={loading}
            >
              {loading ? "Signing up..." : "Sign up"}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-gray-600">
            Already have an account? <a href="/login" className="text-indigo-600 hover:text-indigo-500">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;