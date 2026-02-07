import { useState } from "react";

const menuItems = [
  { id: 1, label: "Dashboard", icon: "📊" },
  { id: 2, label: "Tasks", icon: "✅" },
  { id: 3, label: "Settings", icon: "⚙️" },
];

function Sidebars() {
  const [activeId, setActiveId] = useState(1); // Default to first item

  return (
    <div className="sidebar">
      {menuItems.map((item) => (
        <div
          key={item.id}
          onClick={() => setActiveId(item.id)}
          className={`menu-item ${activeId === item.id ? "active" : ""}`}
        >
          <span>{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export default Sidebars; // Ensure no () here!
