import React, { useState } from "react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar Container */}
      <div
        style={{
          ...styles.sidebar,
          width: isOpen ? "250px" : "60px", // Dynamic width
        }}
      >
        {/* Toggle Button inside Sidebar */}
        <button onClick={() => setIsOpen(!isOpen)} style={styles.toggleBtn}>
          {isOpen ? "◀" : "▶"}
        </button>

        <nav style={styles.nav}>
          <div style={styles.navItem}>🏠 {isOpen && "Dashboard"}</div>
          <div style={styles.navItem}>👤 {isOpen && "Profile"}</div>
          <div style={styles.navItem}>⚙️ {isOpen && "Settings"}</div>
        </nav>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h2>Main Content</h2>
        <p>
          The sidebar is currently{" "}
          <strong>{isOpen ? "Open" : "Collapsed"}</strong>.
        </p>
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    height: "100vh",
    backgroundColor: "#333",
    color: "white",
    transition: "width 0.3s ease", // Smooth sliding effect
    position: "relative",
    overflow: "hidden",
  },
  toggleBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#444",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  nav: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  navItem: { padding: "10px 20px", whiteSpace: "nowrap", cursor: "pointer" },
};

export default Sidebar;
