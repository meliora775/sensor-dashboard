import React from "react";

function Sidebar() {
  return (
    <div style={{
      width: "200px",
      height: "100vh",
      backgroundColor: "#F3F4F6",
      padding: "20px",
      boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
      position: "fixed",
      top: 0,
      left: 0
    }}>
      <h3>Menu</h3>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        <li>Dashboard</li>
        <li>Temperature</li>
        <li>Pressure</li>
        <li>Flow Rate</li>
      </ul>
    </div>
  );
}

export default Sidebar;