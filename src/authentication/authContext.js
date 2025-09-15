import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [cart, setCart] = useState(0);  // Add cartCount state


  // Load user from localStorage (prevent "undefined" error)
useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token")
    if (storedUser) {
      try {
        setToken(token)
        setUser(JSON.parse(storedUser)); // Parse JSON only if it's valid
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("user"); // Remove invalid JSON
        setUser(null);
      }
    }
  }, []);

  const fetchCart = async () => {
    try {
      const url = `http://localhost:8000/api/cart/`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token,
          "Accept": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const cartData = await response.json();
      const itemCount = cartData.items.reduce((total, item) => total + item.quantity, 0);
      setCart(cartData);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchCart();
    }
  }, [token]);  
  

  // Save user data and token
  const login = (userData, token) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
    setUser(userData);
    setToken(token);
    fetchCart();
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
    setCart(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, cart, fetchCart }}>
      {children}
    </AuthContext.Provider>
  );
};
