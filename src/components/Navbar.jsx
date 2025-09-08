import React from "react";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between bg-gray-900 text-white px-6 py-4 shadow">
      <h1 className="text-xl font-bold">📊 Stock Lens</h1>
      <div className="flex items-center space-x-4">
        <span className="text-sm">Hello, Saarang</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full border border-gray-600"
        />
      </div>
    </div>
  );
}
