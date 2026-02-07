import { useState } from "react";

export default function ActionWithConfirm() {
  const [showPopup, setShowPopup] = useState(false);

  const performAction = () => {
    console.log("Action completed!");
    setShowPopup(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setShowPopup(true)}>Submit Task</button>

      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <h3>Confirm Action</h3>
            <p>Are you sure you want to submit Task 46?</p>
            <button onClick={() => setShowPopup(false)}>Cancel</button>
            <button
              onClick={performAction}
              style={{ marginLeft: "10px", background: "blue", color: "white" }}
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
