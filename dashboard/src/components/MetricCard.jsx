import React from "react";

function MetricCard({ title, value, unit }) {
  return (
    <div
      style={{
        flex: "1 1 150px", // allows card to shrink/grow, min width 150px
        backgroundColor: "#f0f0f0",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
        margin: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        minWidth: "150px",
      }}
    >
      <h3>{title}</h3>
      <p style={{ fontSize: "1.5em", margin: "5px 0" }}>
        {value} {unit}
      </p>
    </div>
  );
}

export default MetricCard;