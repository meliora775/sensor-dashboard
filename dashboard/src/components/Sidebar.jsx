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
        <li><button onClick={() => scrollToSection("home")} className="sidebar-link">Home</button></li>
        <li><button onClick={() => scrollToSection("temperature")} className="sidebar-link">Temperature</button></li>
        <li><button onClick={() => scrollToSection("pressure")} className="sidebar-link">Pressure</button></li>
        <li><button onClick={() => scrollToSection("flow")} className="sidebar-link">Flow Rate</button></li>
        <li><button onClick={() => scrollToSection("alerts")} className="sidebar-link">Alerts</button></li>
      </ul>
    </div>
  );
}

export default Sidebar;