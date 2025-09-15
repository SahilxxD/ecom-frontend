import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import { AuthContext } from "../authentication/authContext";


const LoginPage = () => {
  const navigate = useNavigate(); // ✅ Define navigate inside the component
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const {login} = useContext(AuthContext)

  // Email validation function
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Password validation (min 6 chars, at least 1 letter, and 1 number)
  const isValidPassword = (password) => {
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:8000/api/auth/google";
  };

  // Handle form submission
  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validation checks
    if (!email || !password) {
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
      toast.error("Password must be at least 6 characters, include a number and a special character.");
      setLoading(false);
      return;
    }

    try {
        const response = await fetch("http://localhost:8000/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });
        const data = await response.json();
        if (response.ok) {
          login(data.user, data.token); // Save user and token
          toast.success("Login successful");
          navigate("/home");
        } else {
          toast.error(data.message || "Login failed");
        }
      } catch (error) {
        toast.error("Something went wrong");
      }

    setLoading(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const user = {
      name: params.get("user")
    }

    if (token && user) {
      console.log('found',user)
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/home");
    }
  }, []);

  return (
    <div className="flex items-center justify-center bg-gray-100 py-4">
<div className="flex w-full max-w-7xl bg-white shadow-lg rounded-lg overflow-hidden min-h-screen">

        
        {/* Left Section - Video */}
<div className="hidden md:block w-1/2 relative">
  <video
    className="absolute inset-0 w-full h-full object-cover"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="https://videos.pexels.com/video-files/4008364/4008364-uhd_1440_2732_25fps.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay Text */}
  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 text-white text-center p-6">
    <h2 className="text-2xl font-semibold">Welcome to Elysium Store</h2>
    <p className="text-sm mt-2">Your one-stop destination for the best products.</p>
  </div>
</div>


        {/* Right Section - Login Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-5 md:p-20">
          <h2 className="text-base font-semibold text-gray-900">Sign in to your account</h2>
          <p className="text-gray-600 text-xs mb-3">Welcome back! Please enter your details</p>

          <button className="w-full flex items-center justify-center py-2 px-3 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 mb-3 shadow-sm"
          onClick={handleGoogleLogin}>
            <i className="fab fa-google mr-2"></i> Continue with Google
          </button>

          <div className="flex items-center justify-between my-3">
            <hr className="w-full border-gray-300" />
            <span className="px-2 whitespace-nowrap text-gray-500 text-xs">Or continue with</span>
            <hr className="w-full border-gray-300" />
          </div>

          <form onSubmit={handleSignIn}>
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-700" htmlFor="email">
                Email
              </label>
              <input
                className="mt-1 block w-full px-3 py-1.5 border border-gray-300 rounded-md text-xs focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-700" htmlFor="password">
                Password
              </label>
              <input
                className="mt-1 block w-full px-3 py-1.5 border border-gray-300 rounded-md text-xs focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between mb-3 text-xs">
              <div className="flex items-center">
                <input className="h-3.5 w-3.5 text-indigo-600 border-gray-300 rounded" type="checkbox" id="remember-me" />
                <label className="ml-2 text-gray-900" htmlFor="remember-me">Remember me</label>
              </div>
              <a href="#" className="text-indigo-600 hover:text-indigo-500">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-1.5 px-3 border border-transparent rounded-md shadow-sm text-white text-xs font-medium bg-gray-900 hover:bg-gray-700 focus:outline-none"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-gray-600">
            Don't have an account? <a href="/signup" className="text-indigo-600 hover:text-indigo-500">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

