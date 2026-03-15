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

// Alerts for temperature, pressure and flow rate
function generateAlerts(sensors) {
  const newAlerts = [];

  if (getSensorStatus(sensors.temperature, 75, 85) === "Warning") {
    newAlerts.push("⚠ Temperature approaching critical level")
  }
  if (getSensorStatus(sensors.temperature, 75, 85) === "Critical") {
    newAlerts.push("⚠ Temperature exceeded safe limit")
  }

  if (getSensorStatus(sensors.pressure, 100, 115) === "Warning") {
    newAlerts.push("⚠ Pressure approaching critical level")
  }
  if (getSensorStatus(sensors.pressure, 100, 115) === "Critical") {
    newAlerts.push("⚠ Pressure exceeded safe limit")
  }

  if (getSensorStatus(sensors.flow, 32, 36) === "Warning") {
    newAlerts.push("⚠ Flow Rate approaching critical level")
  }
  if (getSensorStatus(sensors.flow, 32, 36) === "Critical") {
    newAlerts.push("⚠ Flow Rate exceeded critical level")
  }

  return newAlerts;

}


// Dashboard, use states and effects
function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [sensors, setSensors] = useState({
    temperature: 72,
    pressure: 101,
    flow: 30
  });

  // Real-time use state and effect for metric cards and chart panel
  const [sensorData, setSensorData] = useState([]); // stores last 30 readings
  const [alerts, setAlerts] = useState([]); // use state for alerts 
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  
  useEffect(() => {
  const interval = setInterval(() => {
    setSensors(prev => {
      const newReading = {
        temperature: Number((prev.temperature + (Math.random()*2 - 1)).toFixed(1)),
        pressure: Number((prev.pressure + (Math.random()*2 - 1)).toFixed(1)),
        flow: Number((prev.flow + (Math.random()*2 - 1)).toFixed(1))
      };

      setAlerts(generateAlerts(newReading));
      setLastUpdated(new Date().toLocaleTimeString()); // Add this line

      setSensorData(prevData => {
        const updated = [...prevData, { 
          time: new Date().toLocaleTimeString(), 
          ...newReading 
        }];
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
            status={getSensorStatus(sensors.temperature, 75, 85)} 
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

          <div className="alerts-panel">

            <h3>System Alerts</h3>


            <div className="timestamp-panel">
              Last Updated: {lastUpdated}
            </div>
            {alerts.length === 0 ? (
              <p style={{ color: "green" }}>No Alerts</p>
            ) : (
              alerts.map((alerts, index) => (
                <p key={index}>{alerts}</p>
              ))
            )}

          </div>

        </div>
        
      </div>

    </div>
  );

}

export default App;