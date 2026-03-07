import React from "react";

function Navbar({ toggleSidebar }) {
  return (
    <div className="navbar">

    <button className="hamburger" onClick={toggleSidebar}>
      ☰
    </button>

      <h3>Industrial Sensor Monitoring</h3>
    </div>
  );
}

export default Navbar;