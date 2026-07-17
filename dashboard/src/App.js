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

  // Use state for timestamps
  const [lastUpdated, setLastUpdated] = useState(new Date()); // Store Date object
  const [currentTime, setCurrentTime] = useState(new Date());

  // useEffect for live clock (updates every second)
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(clockInterval);
  }, []);

  // useEffect for real-time sensor data updates (every 3 seconds)
  useEffect(() => {
    const fetchSensorData = async () => {
      try {
        const response = await fetch('https://sensor-dashboard-nnhq.onrender.com/api/sensors');
        const data = await response.json();
        
        setSensors(data);
        setAlerts(generateAlerts(data));
        setLastUpdated(new Date());
        
        setSensorData(prevData => {
          const updated = [...prevData, { 
            time: new Date().toLocaleTimeString(), 
            ...data 
          }];
          if (updated.length > 30) updated.shift();
          return updated;
        });
      } catch (error) {
        console.error('Error fetching sensor data:', error);
      }
    };

    // Fetch immediately, then every 3 seconds
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 3000);

    return () => clearInterval(interval);
}, []);
  

  // Dashboard Layout
  return (
    <div className="app-container">
      
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Overlay - only visible on mobile when sidebar is open */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <div className="main-area">

        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Area for the metric cards */}
        <div className="dashboard-content">

          {/* Home Anchor */}
          <div id="home"></div>

          {/* Temperature Card */}
          <div id="temperature">
            <MetricCard 
              title="Temperature" 
              value={sensors.temperature} 
              unit="°C"
              status={getSensorStatus(sensors.temperature, 75, 85)} 
            />
          </div>

          {/* Pressure Card */}
          <div id="pressure">
            <MetricCard 
              title="Pressure" 
              value={sensors.pressure} 
              unit="kPa"
              status={getSensorStatus(sensors.pressure, 100, 115)}
            />
          </div>

          {/* Flow Rate Card */}
          <div id="flow">
            <MetricCard 
              title="Flow Rate" 
              value={sensors.flow} 
              unit="L/s" 
              status={getSensorStatus(sensors.flow, 32, 36)}
            />
          </div>

          <ChartPanel
              title="Temperature Trend"
              dataKey="temperature"
              data={sensorData}
              unit="°C"
            />

            <ChartPanel
              title="Pressure Trend"
              dataKey="pressure"
              data={sensorData}
              unit="kPa"
            />

          {/* Timestamp Panel - NOW OUTSIDE alerts panel */}
          <div className="timestamp-panel">
            <div className="timestamp-row">
              <span className="timestamp-label">Current Time:</span>
              <span className="timestamp-value">{currentTime.toLocaleTimeString()}</span>
            </div>
            <div className="timestamp-row">
              <span className="timestamp-label">Last Sensor Update:</span>
              <span className="timestamp-value">{lastUpdated.toLocaleTimeString()}</span>
            </div>
            <div className="timestamp-status">
              {new Date() - lastUpdated > 5000 ? (
                <span className="status-stale">⚠ Data may be stale</span>
              ) : (
                <span className="status-fresh">● Live</span>
              )}
            </div>
          </div>

          {/* Alerts Panel */}
          <div id="alerts">
            <div className="alerts-panel">
              <h3>System Alerts</h3>
              {alerts.length === 0 ? (
                <p style={{ color: "#10b981" }}>✅ All systems normal</p>
              ) : (
                alerts.map((alert, index) => (
                  <p key={index} style={{ color: "#f59e0b" }}>{alert}</p>
                ))
              )}
            </div>
          </div>

        </div>
        
      </div>

    </div>
  );

}

export default App;