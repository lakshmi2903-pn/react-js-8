import React, { useState } from "react";

export default function SimpleForms() {
  const [val, setVal] = useState("");
  const [blur, setBlur] = useState(false);
  const [done, setDone] = useState(false);

  const isValid = val.length >= 6;

  if (done) return <p>✅ Success! Form sent.</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <div style={{ position: "relative", width: "200px" }}>
        <input
          type="text"
          value={val}
          placeholder="Password..."
          onChange={(e) => setVal(e.target.value)}
          onBlur={() => setBlur(true)}
          style={{
            border: blur && !isValid ? "1px solid red" : "1px solid #ccc",
          }}
        />
        {/* Toggle Logic (Simplified) */}
        <button
          onClick={() => alert(`Value is: ${val}`)}
          style={{ marginLeft: "5px" }}
        >
          👁️
        </button>
      </div>

      {/* Logic: Show helper while typing, error after blur */}
      {!blur && val && (
        <small style={{ color: "blue" }}>
          Strength: {val.length > 8 ? "Strong" : "Weak"}
        </small>
      )}
      {blur && !isValid && (
        <small style={{ color: "red" }}>Min 6 chars required!</small>
      )}

      <br />
      <button
        disabled={!isValid}
        onClick={() => setDone(true)}
        style={{ marginTop: "10px" }}
      >
        Submit
      </button>
    </div>
  );
}
