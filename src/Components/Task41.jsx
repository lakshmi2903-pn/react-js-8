import { useState } from "react";

export default function SimpleTabs() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: "Profile", content: "User Profile Information" },
    { label: "Settings", content: "Manage App Settings" },
    { label: "Help", content: "Support and FAQ" },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* Tab Navigation Bar */}
      <div style={{ display: "flex", borderBottom: "2px solid #eee" }}>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
              background: "none",
              border: "none",
              // Highlight active tab with a bottom border
              borderBottom: activeTab === index ? "2px solid blue" : "none",
              color: activeTab === index ? "blue" : "gray",
              fontWeight: activeTab === index ? "bold" : "normal",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Area */}
      <div style={{ marginTop: "20px", padding: "10px" }}>
        <h3>{tabs[activeTab].label}</h3>
        <p>{tabs[activeTab].content}</p>
      </div>
    </div>
  );
}
