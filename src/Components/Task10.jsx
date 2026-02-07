import { useState } from "react";

export default function TooltipIcon() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div style={{ padding: "50px" }}>
      <div
        style={ui.container}
        // 1. Show on enter
        onMouseEnter={() => setShowTooltip(true)}
        // 2. Hide on leave
        onMouseLeave={() => setShowTooltip(false)}
      >
        <span style={{ fontSize: "30px" }}>ℹ️</span>

        {/* 3. Conditional rendering */}
        {showTooltip && <div style={ui.tooltip}>Helpful information here!</div>}
      </div>
    </div>
  );
}

const ui = {
  container: {
    position: "relative",
    display: "inline-block",
    cursor: "help",
  },
  tooltip: {
    position: "absolute",
    bottom: "100%", // Position above the icon
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#222",
    color: "white",
    padding: "8px 12px",
    borderRadius: "4px",
    fontSize: "12px",
    whiteSpace: "nowrap",
    marginBottom: "8px",
    zIndex: 100,
  },
};
