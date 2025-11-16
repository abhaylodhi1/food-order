"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function DashboardLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
      title: "Manage Your Business",
      description: "Powerful tools for restaurant management"
    },
    {
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Track Orders",
      description: "Real-time order tracking and management"
    },
    {
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Analytics & Insights",
      description: "Make data-driven decisions for growth"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  async function handleLogin() {
    setIsLoading(true);
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
  
      if (res.ok) {
        window.location.href = "/dashboard";
      } else {
        alert("Login failed. Please check your credentials.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex">
      {/* Left Side - Login Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <motion.div 
          className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-blue-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <motion.h1 
              className="text-3xl font-bold text-white mb-2"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              Business Portal
            </motion.h1>
            <motion.p 
              className="text-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Admin & Merchant Login
            </motion.p>
          </div>

          {/* Form Section */}
          <div className="p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-4"
              >
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                  placeholder="Enter your business email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mb-6"
              >
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </motion.div>

              {/* Role Selection */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mb-6"
              >
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Login As
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center p-3 border-2 border-blue-200 rounded-xl bg-blue-50">
                    <input
                      type="radio"
                      id="admin"
                      name="role"
                      defaultChecked
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="admin" className="ml-2 text-sm text-gray-700">
                      Administrator
                    </label>
                  </div>
                  <div className="flex items-center p-3 border-2 border-blue-200 rounded-xl bg-blue-50">
                    <input
                      type="radio"
                      id="merchant"
                      name="role"
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="merchant" className="ml-2 text-sm text-gray-700">
                      Merchant
                    </label>
                  </div>
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin mr-2"></div>
                    Signing In...
                  </div>
                ) : (
                  "Access Dashboard"
                )}
              </motion.button>
            </motion.div>

            {/* Help Section */}
            <motion.div 
              className="text-center mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <p className="text-gray-600 text-sm">
                Need help accessing your account?
              </p>
              <div className="flex justify-center space-x-4 mt-2">
                <a href="/support" className="text-blue-600 text-sm hover:underline">
                  Contact Support
                </a>
                <a href="/forgot-password" className="text-blue-600 text-sm hover:underline">
                  Forgot Password?
                </a>
              </div>
            </motion.div>

            {/* Additional Options */}
            <motion.div 
              className="text-center mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="text-gray-500 text-sm">
                Secure access to business management tools
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Image Slider */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: currentSlide === index ? 1 : 0,
              scale: currentSlide === index ? 1 : 1.1
            }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-black/40 flex items-end">
              <motion.div 
                className="p-12 text-white"
                initial={{ opacity: 0, y: 50 }}
                animate={{ 
                  opacity: currentSlide === index ? 1 : 0,
                  y: currentSlide === index ? 0 : 50
                }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                <p className="text-xl opacity-90">{slide.description}</p>
              </motion.div>
            </div>
          </motion.div>
        ))}
        
        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-white scale-125' : 'bg-white/50'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>

        {/* Back to Home */}
        <motion.a
          href="/"
          className="absolute top-8 left-8 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300 border border-white/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to Home
        </motion.a>

        {/* Security Badge */}
        <div className="absolute top-8 right-8 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
          🔒 Secure Login
        </div>
      </div>

      {/* Mobile Back Button */}
      <div className="lg:hidden absolute top-4 left-4">
        <a
          href="/"
          className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-all duration-300"
        >
          ← Back
        </a>
      </div>
    </div>
  );
}