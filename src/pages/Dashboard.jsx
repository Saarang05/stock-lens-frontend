// src/pages/Dashboard.jsx
import React from "react";
import StockCard from "../components/StockCard";

function Dashboard() {
  // Temporary sample stock data
  const stocks = [
    { name: "AAPL", price: 190, change: "+1.2%" },
    { name: "GOOGL", price: 2800, change: "-0.8%" },
    { name: "TSLA", price: 700, change: "+2.4%" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Market Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stocks.map((stock, idx) => (
          <StockCard key={idx} {...stock} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
