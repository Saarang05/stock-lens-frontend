import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

function App() {
  // Sample data
  const stockData = [
    { day: "Mon", price: 120 },
    { day: "Tue", price: 135 },
    { day: "Wed", price: 128 },
    { day: "Thu", price: 142 },
    { day: "Fri", price: 150 },
  ];

  const sectorData = [
    { name: "Tech", value: 45 },
    { name: "Finance", value: 25 },
    { name: "Energy", value: 15 },
    { name: "Healthcare", value: 15 },
  ];

  const COLORS = ["#6366f1", "#22c55e", "#ef4444", "#f59e0b"];

  const volumeData = [
    { day: "Mon", volume: 300 },
    { day: "Tue", volume: 500 },
    { day: "Wed", volume: 400 },
    { day: "Thu", volume: 700 },
    { day: "Fri", volume: 600 },
  ];

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6 hidden md:block">
        <h2 className="text-2xl font-bold text-white mb-8">Stock Lens</h2>
        <nav className="space-y-4">
          <a href="#" className="block text-gray-300 hover:text-white">📊 Dashboard</a>
          <a href="#" className="block text-gray-300 hover:text-white">📈 Technicals</a>
          <a href="#" className="block text-gray-300 hover:text-white">💬 Sentiment</a>
          <a href="#" className="block text-gray-300 hover:text-white">🔮 Predictions</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-gray-800 px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-white">
            Log out
          </button>
        </header>

        {/* Dashboard Body */}
        <main className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Stock Price Line Chart */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Stock Price (Weekly)</h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={stockData}>
                <Line type="monotone" dataKey="price" stroke="#6366f1" strokeWidth={2} />
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="day" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Sector Distribution Pie Chart */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Sector Distribution</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={sectorData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={80}
                  fill="#8884d8"
                  label
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Stock Volume Bar Chart */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Stock Volume</h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="day" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Bar dataKey="volume" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
