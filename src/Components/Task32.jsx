import { useState } from "react";

export default function StylishInput() {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState("");

  // Label floats if the input is focused OR has text inside
  const isFloating = isFocused || value.length > 0;

  return (
    <div style={styles.page}>
      <div style={styles.inputGroup}>
        {/* 1. Floating Label */}
        <label
          style={{
            ...styles.label,
            ...(isFloating ? styles.labelFloating : styles.labelResting),
            color: isFocused ? "#3b82f6" : "#666", // Changes color on focus
          }}
        >
          Username
        </label>

        {/* 2. Highlighted Input */}
        <input
          type="text"
          value={value}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          style={{
            ...styles.input,
            borderColor: isFocused ? "#3b82f6" : "#ccc", // Border highlight logic
            boxShadow: isFocused ? "0 0 0 4px rgba(59, 130, 246, 0.1)" : "none",
          }}
        />
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "100px",
    height: "10vh",
    backgroundColor: "#f9f9f9",
    fontFamily: "sans-serif",
  },
  inputGroup: {
    position: "relative",
    width: "300px",
    height: "50px",
  },
  label: {
    position: "absolute",
    left: "12px",
    pointerEvents: "none",
    transition: "0.2s ease all",
  },
  labelResting: {
    top: "14px",
    fontSize: "16px",
  },
  labelFloating: {
    top: "-20px",
    left: "4px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    height: "100%",
    padding: "12px",
    fontSize: "16px",
    border: "2px solid",
    borderRadius: "8px",
    outline: "none",
    backgroundColor: "white",
    transition: "0.3s ease",
  },
};
