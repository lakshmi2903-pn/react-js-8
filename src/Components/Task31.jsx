import { useState } from "react";

export default function FloatingLabelInput({ label, type = "text" }) {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState("");

  // Label should float if field is focused OR has content
  const isFloating = isFocused || value !== "";

  return (
    <div style={styles.container}>
      <label
        style={{
          ...styles.label,
          ...(isFloating ? styles.labelFloating : styles.labelResting),
        }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={(e) => setValue(e.target.value)}
        style={styles.input}
      />
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    marginTop: "20px",
    width: "100%",
  },
  label: {
    position: "absolute",
    left: "10px",
    pointerEvents: "none",
    transition: "0.2s ease all",
    color: "#666",
  },
  labelResting: {
    top: "12px",
    fontSize: "16px",
  },
  labelFloating: {
    top: "-18px",
    left: "5px",
    fontSize: "12px",
    color: "#3b82f6",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    outline: "none",
  },
};
