import React from "react";

function Sidebar({ sidebarOpen }) {

  return (
    <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>

      <h2>Dashboard</h2>

      <ul className="sidebar-list">
        <li><a>Home</a></li>
        <li><a>Temperature</a></li>
        <li><a>Pressure</a></li>
        <li><a>Flow Rate</a></li>
        <li><a>Alerts</a></li>
      </ul>

    </div>
  );
}

export default Sidebar;