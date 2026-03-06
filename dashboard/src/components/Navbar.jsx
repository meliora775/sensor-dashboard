import React from "react";

function Navbar() {
  return (
    <nav style={{
      width: "100%",
      height: "60px",
      backgroundColor: "#1E3A8A",
      color: "white",
      display: "flex",
      alignItems: "center",
      padding: "0 20px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      textAlign: "center"
    }}>
      <h2 style={{ margin: 0 }}>Equipment Monitoring Dashboard</h2>
    </nav>
  );
}

export default Navbar;