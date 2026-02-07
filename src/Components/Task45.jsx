import { useState } from "react";

export default function ProgressStepper() {
  const [activeStep, setActiveStep] = useState(1);
  const stages = ["Cart", "Delivery", "Payment", "Confirm"];

  return (
    <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
        {stages.map((name, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              flex: index === stages.length - 1 ? 0 : 1,
            }}
          >
            {/* Circle UI */}
            <div style={{ position: "relative", textAlign: "center" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: index <= activeStep ? "#10b981" : "#d1d5db",
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                {index < activeStep ? "✓" : index + 1}
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "38px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  fontSize: "12px",
                }}
              >
                {name}
              </div>
            </div>

            {/* Path Line */}
            {index < stages.length - 1 && (
              <div
                style={{
                  height: "3px",
                  flex: 1,
                  margin: "0 12px",
                  backgroundColor: index < activeStep ? "#10b981" : "#d1d5db",
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "80px" }}>
        <button onClick={() => setActiveStep((s) => Math.max(0, s - 1))}>
          Back
        </button>
        <button
          onClick={() =>
            setActiveStep((s) => Math.min(stages.length - 1, s + 1))
          }
          style={{ marginLeft: "10px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
