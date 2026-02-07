import { useState } from "react";

export default function AppLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: isOpen ? "250px" : "0",
          transition: "width 0.3s ease",
          background: "#333",
          color: "#fff",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "20px" }}>
          <h3>Menu</h3>
          <p>Dashboard</p>
          <p>Settings</p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        <button onClick={toggleSidebar}>
          {isOpen ? "Close Sidebar" : "Open Sidebar"}
        </button>
        <h2>Main content goes here</h2>
      </div>
    </div>
  );
}
