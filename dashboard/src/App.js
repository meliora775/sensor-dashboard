import React from "react";
import MetricCard from "./components/MetricCard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div>
      <Navbar />
      <Sidebar />
      <div style={{
        marginLeft: "220px", // leaves space for the sidebar
        display: "flex",
        justifyContent: "center",
        marginTop: "50px"
      }}>
        <MetricCard title="Temperature" value={72} unit="°C" />
        <MetricCard title="Pressure" value={101} unit="kPa" />
        <MetricCard title="Flow Rate" value={30} unit="L/s" />
      </div>
    </div>
  );
}

export default App;