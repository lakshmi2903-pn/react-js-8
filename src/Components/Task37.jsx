import React, { useState } from "react";

export default function PasswordWithStrength() {
  const [password, setPassword] = useState("");

  // Function to calculate strength level
  const getStrength = (pass) => {
    let score = 0;
    if (!pass) return "";
    if (pass.length > 6) score++;
    if (pass.length > 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score < 2) return { label: "Weak", color: "red" };
    if (score < 4) return { label: "Medium", color: "orange" };
    return { label: "Strong", color: "green" };
  };

  const strength = getStrength(password);

  return (
    <div style={{ padding: "20px" }}>
      <label>Password:</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", margin: "10px 0", padding: "8px" }}
      />

      {/* Display Strength Text */}
      {password && (
        <p style={{ color: strength.color, fontWeight: "bold" }}>
          Strength: {strength.label}
        </p>
      )}
    </div>
  );
}
