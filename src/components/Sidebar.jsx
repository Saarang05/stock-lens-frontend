import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-950 text-gray-300 flex flex-col p-4 space-y-4 shadow-lg">
      <h1 className="text-2xl font-bold text-blue-400">📌 Stock Lens</h1>

      <nav className="flex flex-col space-y-2">
        <Link to="/dashboard" className="hover:bg-gray-800 p-3 rounded-lg">
          🏠 Dashboard
        </Link>
        <Link to="/market" className="hover:bg-gray-800 p-3 rounded-lg">
          📊 Market
        </Link>
        <Link to="/portfolio" className="hover:bg-gray-800 p-3 rounded-lg">
          💼 Portfolio
        </Link>
        <Link to="/news" className="hover:bg-gray-800 p-3 rounded-lg">
          📰 News
        </Link>
        <Link to="/settings" className="hover:bg-gray-800 p-3 rounded-lg">
          ⚙️ Settings
        </Link>
      </nav>
    </div>
  );
}
