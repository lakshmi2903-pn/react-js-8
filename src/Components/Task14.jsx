import { useState } from "react";

export default function ToggleIcon() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <button onClick={() => setIsPlaying(!isPlaying)} style={ui.btn}>
      {/* The ternary operator handles the state switch */}
      {isPlaying ? "⏸️ Pause" : "▶️ Play"}
    </button>
  );
}

// Defining the missing styles object
const ui = {
  btn: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "#fff",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "background-color 0.2s",
  },
};
