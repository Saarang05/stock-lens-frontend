import React from "react";

function Dashboard() {
  return (
    <div>
      {/* Hero Section with background image */}
      <div
        className="rounded-2xl p-8 shadow-lg bg-cover bg-center"
        style={{
          backgroundImage:
            "url(frontend_image-2.jpg)", // replace with your analytic background
        }}
      >
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">
          Welcome to <span className="text-blue-400">Stock Lens 🚀</span>
        </h1>
        <p className="text-gray-200 mt-2 text-lg">
          Your AI-powered stock analysis companion
        </p>
      </div>

      {/* Quick Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">📊 Nifty 50</h2>
          <p className="text-green-400 mt-2 text-lg">+1.23% Today</p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">📈 Sensex</h2>
          <p className="text-red-400 mt-2 text-lg">-0.85% Today</p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">🔥 Trending</h2>
          <p className="text-yellow-400 mt-2 text-lg">Reliance ↑</p>
        </div>
      </div>

      {/* Stock Trends Chart Placeholder */}
      <div className="bg-gray-800 rounded-xl p-8 mt-8 shadow-md">
        <h2 className="text-2xl font-semibold">📈 Stock Trends</h2>
        <p className="text-gray-400 mt-4">(Chart will go here)</p>
      </div>
    </div>
  );
}

export default Dashboard;
