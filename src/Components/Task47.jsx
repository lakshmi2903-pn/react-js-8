import { useState } from "react";

export default function PopupToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setIsOpen(true)}>Open Action</button>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "5px",
            }}
          >
            <p>Confirm this action?</p>

            {/* The Cancel Button */}
            <button onClick={() => setIsOpen(false)}>Cancel</button>

            <button
              onClick={() => {
                alert("Done!");
                setIsOpen(false);
              }}
              style={{ marginLeft: "10px", color: "blue" }}
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
