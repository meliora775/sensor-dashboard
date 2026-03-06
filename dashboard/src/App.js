import React from "react";
import MetricCard from "./components/MetricCard";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <MetricCard title="Temperature" value={72} unit="°C" />
      <MetricCard title="Pressure" value={101} unit="kPa" />
      <MetricCard title="Flow Rate" value={30} unit="L/s" />
    </div>
  );
}

export default App;