import React from "react";

function Sidebar({ sidebarOpen, setSidebarOpen }) {

  // Function to scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    // Close sidebar on mobile after click
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>

      <h2>Dashboard</h2>

      <ul className="sidebar-list">
        <li><a onClick={() => scrollToSection("home")}>Home</a></li>
        <li><a onClick={() => scrollToSection("temperature")}>Temperature</a></li>
        <li><a onClick={() => scrollToSection("pressure")}>Pressure</a></li>
        <li><a onClick={() => scrollToSection("flow")}>Flow Rate</a></li>
        <li><a onClick={() => scrollToSection("alerts")}>Alerts</a></li>
      </ul>

    </div>
  );
}

export default Sidebar;