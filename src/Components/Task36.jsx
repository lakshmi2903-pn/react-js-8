import React, { useState } from "react";

export default function PasswordField() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState(false);

  // Validation: e.g., minimum 6 characters
  const isValid = password.length >= 6;
  const isInputEmpty = password.trim().length === 0;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <label style={{ display: "block", marginBottom: "8px" }}>Password:</label>

      <div style={{ position: "relative", width: "300px" }}>
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="Min 6 characters"
          style={{
            width: "100%",
            padding: "10px",
            paddingRight: "40px", // Space for the icon
            boxSizing: "border-box",
            borderRadius: "4px",
            border: touched && !isValid ? "1px solid red" : "1px solid #ccc",
          }}
        />

        {/* Toggle Icon Button */}
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      </div>

      {/* Helper / Error Text Logic */}
      {!isInputEmpty && !touched && (
        <p style={{ color: "blue", fontSize: "12px" }}>
          Strong passwords use numbers and symbols.
        </p>
      )}

      {touched && !isValid && !isInputEmpty && (
        <p style={{ color: "red", fontSize: "12px" }}>
          Password must be at least 6 characters.
        </p>
      )}

      {/* Submit Button logic */}
      <button
        disabled={isInputEmpty || !isValid}
        style={{ marginTop: "15px", padding: "8px 16px" }}
      >
        Login
      </button>
    </div>
  );
}
