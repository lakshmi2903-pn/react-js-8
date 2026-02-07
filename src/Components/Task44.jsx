import { useState } from "react";

const steps = ["Account", "Profile", "Payment", "Review"];

export default function StepIndicator() {
  const [current, setCurrent] = useState(0);

  return (
    <div
      style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "400px" }}
    >
      {/* 1. The Indicator Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          position: "relative",
          marginBottom: "30px",
        }}
      >
        {/* Background Connector Line */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: "2px",
            background: "#eee",
            zIndex: 0,
            transform: "translateY(-50%)",
          }}
        />

        {steps.map((label, index) => (
          <div key={index} style={{ zIndex: 1, textAlign: "center" }}>
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: index <= current ? "#007bff" : "#fff",
                color: index <= current ? "#fff" : "#aaa",
                border: `2px solid ${index <= current ? "#007bff" : "#eee"}`,
                fontWeight: "bold",
                transition: "0.3s",
              }}
            >
              {index + 1}
            </div>
            <small
              style={{
                display: "block",
                marginTop: "5px",
                color: index === current ? "#000" : "#aaa",
              }}
            >
              {label}
            </small>
          </div>
        ))}
      </div>

      {/* 2. Step Content */}
      <div
        style={{
          padding: "20px",
          border: "1px shadow #eee",
          borderRadius: "8px",
          background: "#f9f9f9",
        }}
      >
        <h3>
          Step {current + 1}: {steps[current]}
        </h3>
        <p>This is the content for the {steps[current]} section.</p>
      </div>

      {/* 3. Navigation Controls */}
      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button
          disabled={current === 0}
          onClick={() => setCurrent((prev) => prev - 1)}
        >
          Back
        </button>
        <button
          onClick={() =>
            current === steps.length - 1
              ? alert("Finished!")
              : setCurrent((prev) => prev + 1)
          }
          style={{
            background: "#007bff",
            color: "white",
            border: "none",
            padding: "5px 15px",
            cursor: "pointer",
          }}
        >
          {current === steps.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
