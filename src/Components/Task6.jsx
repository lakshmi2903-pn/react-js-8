import { useState } from "react";

export default function NotificationManager() {
  const [showBanner, setShowBanner] = useState(false);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* 1. Trigger to show the banner */}
      {!showBanner && (
        <button onClick={() => setShowBanner(true)} style={ui.btnShow}>
          Show Notification
        </button>
      )}

      {/* 2. Conditionally rendered banner */}
      {showBanner && (
        <div style={ui.banner}>
          <span>📢 Important: New updates are available!</span>

          {/* 3. Manual close button */}
          <button onClick={() => setShowBanner(false)} style={ui.btnClose}>
            &times;
          </button>
        </div>
      )}
    </div>
  );
}

const ui = {
  banner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#3b82f6",
    color: "white",
    padding: "15px 20px",
    borderRadius: "8px",
    marginTop: "10px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  btnShow: {
    padding: "10px 20px",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  btnClose: {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "20px",
    cursor: "pointer",
    marginLeft: "20px",
  },
};
