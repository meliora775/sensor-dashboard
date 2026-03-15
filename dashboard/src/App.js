import MetricCard from "./components/MetricCard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChartPanel from "./components/ChartPanel";
import "./App.css";
import React, { useState } from "react";
import { useEffect } from "react";


// Sensors indicator and alert for temperature
function getSensorStatus(value, warningLimit, criticalLimit) {
  if (value > criticalLimit) return "Critical";
  if (value > warningLimit) return "Warning";
  return "Normal";
}


// Dashboard, use states and effects
function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [sensors, setSensors] = useState({
    temperature: 72,
    pressure: 101,
    flow: 30
  });

  const [sensorData, setSensorData] = useState([]); // stores last 30 readings

  useEffect(() => {
    const interval = setInterval(() => {

    setSensors(prev => {
      const newReading = {
        temperature: Number((prev.temperature + (Math.random()*2 - 1)).toFixed(1)),
        pressure: Number((prev.pressure + (Math.random()*2 - 1)).toFixed(1)),
        flow: Number((prev.flow + (Math.random()*2 - 1)).toFixed(1))
      };

      // update chart history
    setSensorData(prevData => {
        const updated = [...prevData, { time: (prevData.length + 1).toString(), ...newReading }];
        if (updated.length > 30) updated.shift();
        return updated;
      });

      return newReading;
    });

      }, 3000);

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
          <MetricCard 
            title="Temperature" 
            value={sensors.temperature} 
            unit="°C"
            status={getSensorStatus(sensors.temperature, 70, 85)} 
          />

          <MetricCard 
            title="Pressure" 
            value={sensors.pressure} 
            unit="kPa"
            status={getSensorStatus(sensors.pressure, 100, 115)}
            />

          <MetricCard 
          title="Flow Rate" 
          value={sensors.flow} 
          unit="L/s" 
          status={getSensorStatus(sensors.flow, 32, 36)}
          />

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