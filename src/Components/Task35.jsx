import React, { useState } from "react";

export default function SingleFileForm() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);

  // Validation: Must contain @ and a dot
  const isValid = email.includes("@") && email.includes(".");

  // Button is disabled until there is some text
  const isInputEmpty = email.trim().length === 0;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <label style={{ display: "block", marginBottom: "8px" }}>
        Email Address:
      </label>

      <input
        type="email"
        value={email}
        placeholder="example@mail.com"
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setTouched(true)}
        style={{
          padding: "8px",
          borderRadius: "4px",
          border: touched && !isValid ? "1px solid red" : "1px solid #ccc",
        }}
      />

      {/* 1. Show Helper Text while typing (only if not empty) */}
      {!isInputEmpty && !touched && (
        <p style={{ color: "blue", fontSize: "12px" }}>
          Keep typing your email...
        </p>
      )}

      {/* 2. Show Error Message ONLY after blur */}
      {touched && !isValid && (
        <p style={{ color: "red", fontSize: "12px" }}>
          Please enter a valid email.
        </p>
      )}

      {/* 3. Disable Submit until input is filled */}
      <div style={{ marginTop: "15px" }}>
        <button
          type="submit"
          disabled={isInputEmpty || !isValid}
          onClick={() => alert("Form Submitted!")}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
