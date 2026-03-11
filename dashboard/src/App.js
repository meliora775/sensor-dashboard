import MetricCard from "./components/MetricCard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChartPanel from "./components/ChartPanel";
import "./App.css";
import React, { useState } from "react";
import { useEffect } from "react";


// Dashboard, use states and effects
function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

// Sensor data for static values on metric cards
  const [sensors, setSensors] = useState ({
      temperature: 72,
      pressure: 101,
      flow: 30
  });

  // Simulated sensor data on metric cards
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


  // Sensor data for static values on chaarts 
  const [sensorData, setSensorData] = useState([
      { time: "1", temperature: 70, pressure: 100 },
      { time: "2", temperature: 72, pressure: 101 },
      { time: "3", temperature: 71, pressure: 99 },
      { time: "4", temperature: 73, pressure: 102 },
      { time: "5", temperature: 74, pressure: 101 } 
  ]); 

  // Simulated sensor data on charts 
  useEffect(() => {

    const interval = setInterval(() => {

      setSensorData(prevData => {

      const last = prevData[prevData.length - 1];

      const newPoint = {
        time: (Number(last.time) + 1).toString(),
        temperature: Number((last.temperature + (Math.random() * 2 - 1)).toFixed(1)),
        pressure: Number((last.pressure + (Math.random() * 2 - 1)).toFixed(1))
      };

      const updated = [...prevData, newPoint];

      if (updated.length > 30) {
        updated.shift();
      }

      return updated;

      })

    }, 3000)

    return () => clearInterval(interval);

  }, []);


  // Dashboard Layout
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