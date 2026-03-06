import React from "react";

// Props allow us to reuse this component with different data
function MetricCard({ title, value, unit }) {
  return (
    <div style={{
      backgroundColor: "#f0f0f0",
      padding: "20px",
      borderRadius: "10px",
      textAlign: "center",
      margin: "10px",
      width: "150px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h3>{title}</h3>
      <p style={{ fontSize: "1.5em", margin: "5px 0" }}>
        {value} {unit}
      </p>
    </div>
  );
}

export default MetricCard;