import React, { useState } from "react";

export default function ActionState() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleAction = () => {
    setLoading(true);
    setSuccess(false);

    // Simulate an API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      {/* 1. Show Success Message if finished */}
      {success ? (
        <div
          style={{
            color: "#22c55e",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span>✅ Action Completed Successfully!</span>
          <button
            onClick={() => setSuccess(false)}
            style={{ fontSize: "12px", marginLeft: "10px" }}
          >
            Undo
          </button>
        </div>
      ) : (
        /* 2. Show Button with Spinner if loading, else normal Button */
        <button
          onClick={handleAction}
          disabled={loading}
          style={{
            padding: "10px 20px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? <div className="spinner"></div> : "Submit Task"}
        </button>
      )}

      {/* Basic Spinner CSS */}
      <style>{`
        .spinner {
          width: 14px; height: 14px;
          border: 2px solid #ccc; border-top: 2px solid #000;
          border-radius: 50%; animation: spin 0.8s linear infinite;
        }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
