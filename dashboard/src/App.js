import React, { useState } from "react";
import MetricCard from "./components/MetricCard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChartPanel from "./components/ChartPanel";
import "./App.css";

const sensorData = [
  { time: "10:00", temperature: 70, pressure: 100 },
  { time: "10:05", temperature: 72, pressure: 101 },
  { time: "10:10", temperature: 71, pressure: 99 },
  { time: "10:15", temperature: 73, pressure: 102 },
  { time: "10:20", temperature: 74, pressure: 101 }
];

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

          <ChartPanel
            title="Temperature Trend"
            dataKey="temperature"
            data={sensorData}
          />

          <ChartPanel
            title="Pressure Trend"
            dataKey="pressure"
            data={sensorData}
          />
        </div>
        
      </div>

    </div>
  );
}

export default App;