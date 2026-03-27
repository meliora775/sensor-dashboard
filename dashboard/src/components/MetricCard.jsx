import React from "react";
import "./MetricCard.css";

const statusColors = {
    Normal: "#16a34a",
    Warning: "#f59e0b",
    Critical: "#dc2626"
}

function MetricCard({ title, value, unit, status, id }) {

  
  return (
    <div className="metric-card">
      <h3 className="metric-title">{title}</h3>

      <div className="metric-value">
        {value}
        <span className="metric-unit">{unit}</span>
      </div>

{/* Sensor indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "6px" }}>
        <div
          style={{
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          backgroundColor: statusColors[status]
          }}>
        </div>

         <span style={{ fontSize: "14px", color: statusColors[status] }}>
          {status}  
        </span> 

      </div>

    </div>
  );
}

export default MetricCard;