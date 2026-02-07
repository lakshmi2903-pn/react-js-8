import React, { useState } from "react";

export default function LoadingAction() {
  const [loading, setLoading] = useState(false);

  const handleAction = () => {
    setLoading(true);

    // Simulate an API call (2 seconds)
    setTimeout(() => {
      setLoading(false);
      alert("Task Completed!");
    }, 2000);
  };

  return (
    <div style={{ padding: "40px" }}>
      <button
        onClick={handleAction}
        disabled={loading}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px 20px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading && <Spinner />}
        {loading ? "Processing..." : "Submit Task"}
      </button>
    </div>
  );
}

// Simple CSS Spinner Component
const Spinner = () => (
  <div
    style={{
      width: "16px",
      height: "16px",
      border: "2px solid #f3f3f3",
      borderTop: "2px solid #3498db",
      borderRadius: "50%",
      animation: "spin 1s linear infinite",
    }}
  >
    <style>{`
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    `}</style>
  </div>
);
