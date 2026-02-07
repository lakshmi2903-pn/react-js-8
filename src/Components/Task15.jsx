import { useState, useEffect } from "react";

export default function OverlayManager() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // 1. Disable scrolling when overlay is active
      document.body.style.overflow = "hidden";
    } else {
      // 2. Re-enable scrolling when closed
      document.body.style.overflow = "unset";
    }

    // 3. Cleanup: Always reset if the component is removed
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setIsOpen(true)}>Open Overlay</button>

      {isOpen && (
        <div style={ui.overlay}>
          <div style={ui.modal}>
            <h2>Active Overlay</h2>
            <p>You cannot scroll the background now!</p>
            <button onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

const ui = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "white",
    padding: "30px",
    borderRadius: "8px",
    textAlign: "center",
  },
};
