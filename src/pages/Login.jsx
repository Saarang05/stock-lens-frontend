import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // ✅ No backend check, just redirect
    navigate("/dashboard");
  };

  return (
    <div className="flex h-screen">
      {/* Left side - Image */}
      <div className="w-1/2 flex items-center justify-center bg-gray-900">
        <img src="/frontend_image -1.png" alt="Stock Analysis" className="w-4/4" />
      </div>

      {/* Right side - Login Form */}
      <div className="w-1/2 flex items-center justify-center bg-gradient-to-r from-blue-50 to-gray-100">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">Stock Lens Login</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2 border rounded-lg"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="w-full px-3 py-2 border rounded-lg"
            />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
