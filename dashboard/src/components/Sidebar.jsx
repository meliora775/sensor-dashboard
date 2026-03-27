import React from "react";

function Sidebar({ sidebarOpen, setSidebarOpen }) {

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <h2>Dashboard</h2>
      <ul className="sidebar-list">
        <li><a onClick={() => scrollToSection("home")} className="sidebar-link">Home</a></li>
        <li><a onClick={() => scrollToSection("temperature")} className="sidebar-link">Temperature</a></li>
        <li><a onClick={() => scrollToSection("pressure")} className="sidebar-link">Pressure</a></li>
        <li><a onClick={() => scrollToSection("flow")} className="sidebar-link">Flow Rate</a></li>
        <li><a onClick={() => scrollToSection("alerts")} className="sidebar-link">Alerts</a></li>
      </ul>
    </div>
  );
}

export default Sidebar;