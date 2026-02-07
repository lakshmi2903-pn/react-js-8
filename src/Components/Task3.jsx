import { useState } from "react";

const MENU_DATA = [
  { id: "dash", label: "Dashboard", icon: "📊" },
  {
    id: "tasks",
    label: "Tasks",
    icon: "📋",
    children: [
      { id: "t1", label: "Pending Tasks" },
      { id: "t2", label: "Completed" },
    ],
  },
  {
    id: "user",
    label: "Account",
    icon: "👤",
    children: [
      { id: "p1", label: "Profile" },
      { id: "s1", label: "Settings" },
    ],
  },
];

export default function CollapsibleSidebar() {
  const [activeId, setActiveId] = useState("dash");
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleExpand = (id) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div style={ui.container}>
      <h3 style={{ padding: "0 15px", color: "#666" }}>Menu</h3>
      {MENU_DATA.map((item) => {
        const hasSub = item.children && item.children.length > 0;
        const isExpanded = expandedMenus[item.id];
        const isActive = activeId === item.id;

        return (
          <div key={item.id} style={{ marginBottom: "4px" }}>
            {/* Parent Item */}
            <div
              onClick={() => {
                setActiveId(item.id);
                if (hasSub) toggleExpand(item.id);
              }}
              style={{
                ...ui.menuItem,
                ...(isActive ? ui.activeItem : {}),
              }}
            >
              <div
                style={{ display: "flex", gap: "12px", alignItems: "center" }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {hasSub && (
                <span style={{ fontSize: "12px" }}>
                  {isExpanded ? "▼" : "▶"}
                </span>
              )}
            </div>

            {/* Submenu rendering using conditional logic */}
            {hasSub && isExpanded && (
              <div style={ui.submenuBox}>
                {item.children.map((child) => (
                  <div
                    key={child.id}
                    onClick={() => setActiveId(child.id)}
                    style={{
                      ...ui.subItem,
                      ...(activeId === child.id ? ui.activeSub : {}),
                    }}
                  >
                    {child.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const ui = {
  container: {
    width: "250px",
    background: "#f8f9fa",
    height: "100vh",
    borderRight: "1px solid #ddd",
    fontFamily: "system-ui, sans-serif",
    paddingTop: "20px",
  },
  menuItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 15px",
    cursor: "pointer",
    borderRadius: "0 20px 20px 0",
    marginRight: "10px",
    transition: "0.2s",
  },
  activeItem: {
    background: "#e7f1ff",
    color: "#0d6efd",
    fontWeight: "600",
  },
  submenuBox: {
    paddingLeft: "15px",
    marginTop: "2px",
  },
  subItem: {
    padding: "8px 15px 8px 35px",
    fontSize: "14px",
    cursor: "pointer",
    color: "#555",
    borderRadius: "0 20px 20px 0",
    marginRight: "10px",
  },
  activeSub: {
    color: "#0d6efd",
    background: "#f0f7ff",
    fontWeight: "500",
  },
};
