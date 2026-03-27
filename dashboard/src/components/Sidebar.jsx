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
        <li><a href="#" onClick={() => scrollToSection("home")}>Home</a></li>
        <li><a href="#" onClick={() => scrollToSection("temperature")}>Temperature</a></li>
        <li><a href="#" onClick={() => scrollToSection("pressure")}>Pressure</a></li>
        <li><a href="#" onClick={() => scrollToSection("flow")}>Flow Rate</a></li>
        <li><a href="#" onClick={() => scrollToSection("alerts")}>Alerts</a></li>
      </ul>
    </div>
  );
}

export default Sidebar;