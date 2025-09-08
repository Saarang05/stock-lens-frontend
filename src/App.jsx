import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Market from "./pages/Market";
import Portfolio from "./pages/Portfolio";
import News from "./pages/News";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 p-6 bg-gray-900 text-white min-h-screen">
          <Routes>
            {/* Default Dashboard route */}
            <Route path="/" element={<Dashboard />} />

            {/* Alternative route if you want /dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/market" element={<Market />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/news" element={<News />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
