import MetricCard from "./components/MetricCard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChartPanel from "./components/ChartPanel";
import "./App.css";
import React, { useState } from "react";
import { useEffect } from "react";

const sensorData = [
  { time: "10:00", temperature: 70, pressure: 100 },
  { time: "10:05", temperature: 72, pressure: 101 },
  { time: "10:10", temperature: 71, pressure: 99 },
  { time: "10:15", temperature: 73, pressure: 102 },
  { time: "10:20", temperature: 74, pressure: 101 }
];


// Dashboard and use states and effects
function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

// Sensor data for current values
  const [sensors, setSensors] = useState ({
      temperature: 72,
      pressure: 101,
      flow: 30
  });

  // Simulated sensor data
  useEffect(() => {

  const interval = setInterval(() => {

    setSensors(prev => ({
      temperature: Number((prev.temperature + (Math.random()*2 - 1)).toFixed(1)),
      pressure: Number((prev.pressure + (Math.random()*2 - 1)).toFixed(1)),
      flow: Number((prev.flow + (Math.random()*2 - 1)).toFixed(1))
    }));

  }, 3000);

  return () => clearInterval(interval);

}, []);

  return (
    <div className="app-container">
      
      <Sidebar sidebarOpen={sidebarOpen} />

      <div className="main-area">

        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Area for the metric cards */}
        <div className="dashboard-content">
          <MetricCard title="Temperature" value={sensors.temperature} unit="°C" />
          <MetricCard title="Pressure" value={sensors.pressure} unit="kPa" />
          <MetricCard title="Flow Rate" value={sensors.flow} unit="L/s" />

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