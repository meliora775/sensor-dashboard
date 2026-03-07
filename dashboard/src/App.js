import React, { useState } from "react";
import MetricCard from "./components/MetricCard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChartPanel from "./components/ChartPanel";
import "./App.css";

function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-container">
      
      <Sidebar sidebarOpen={sidebarOpen} />

      <div className="main-area">

        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Area for the metric cards */}
        <div className="dashboard-content">
          <MetricCard title="Temperature" value={72} unit="°C" />
          <MetricCard title="Pressure" value={101} unit="kPa" />
          <MetricCard title="Flow Rate" value={30} unit="L/s" />

          <ChartPanel />
        </div>
        
      </div>

    </div>
  );
}

export default App;