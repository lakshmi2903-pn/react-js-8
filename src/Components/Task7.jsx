import { useState, useEffect } from "react";

export default function AutoHideBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    let timer;
    if (showBanner) {
      // Set a timer to hide the banner after 3000ms (3 seconds)
      timer = setTimeout(() => {
        setShowBanner(false);
      }, 3000);
    }

    // Cleanup: Clear the timer if the component unmounts or showBanner changes
    return () => clearTimeout(timer);
  }, [showBanner]);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setShowBanner(true)}>Show Notification</button>

      {showBanner && (
        <div style={ui.banner}>
          <span>📢 This message will vanish in 3 seconds.</span>
          <button onClick={() => setShowBanner(false)} style={ui.closeBtn}>
            &times;
          </button>
        </div>
      )}
    </div>
  );
}

const ui = {
  banner: {
    background: "#4CAF50",
    color: "white",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
  },
  closeBtn: {
    background: "none",
    border: "none",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
  },
};
