// src/components/StockCard.jsx
import React from "react";

function StockCard({ name, price, change }) {
  const isPositive = change.includes("+");

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 border hover:shadow-xl transition">
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-black-600">Price: ${price}</p>
      <p className={`font-semibold ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {change}
      </p>
    </div>
  );
}

export default StockCard;
