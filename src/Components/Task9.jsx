import { useState } from "react";

export default function IconWithTooltip({ icon, text }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      style={styles.container}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <span style={styles.icon}>{icon}</span>

      {/* Tooltip appears only when hovered */}
      {isVisible && (
        <div style={styles.tooltip}>
          {text}
          {/* Small triangle arrow */}
          <div style={styles.arrow}></div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    display: "inline-block",
    cursor: "pointer",
  },
  icon: {
    fontSize: "24px",
  },
  tooltip: {
    position: "absolute",
    bottom: "125%", // Position above the icon
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#333",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "4px",
    whiteSpace: "nowrap",
    fontSize: "12px",
    zIndex: 10,
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
  },
  arrow: {
    position: "absolute",
    top: "100%",
    left: "50%",
    marginLeft: "-5px",
    borderWidth: "5px",
    borderStyle: "solid",
    borderColor: "#333 transparent transparent transparent",
  },
};
