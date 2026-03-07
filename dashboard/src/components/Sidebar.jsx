import React from "react";

function Sidebar({ sidebarOpen }) {

  return (
    <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>

      <h2>Dashboard</h2>

      <ul>
        <li>Home</li>
        <li>Temperature</li>
        <li>Pressure</li>
        <li>Flow Rate</li>
      </ul>

    </div>
  );
}

export default Sidebar;