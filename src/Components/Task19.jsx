import { useState } from "react";

export default function ToggleSelectCards() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div style={{ display: "flex", gap: "15px", padding: "20px" }}>
      {/* ✅ You must have the array [1, 2, 3] before the .map() */}
      {[1, 2, 3].map((item) => {
        const isSelected = selectedId === item;

        return (
          <div
            key={item}
            // Logic: If already selected, set to null. Otherwise, select it.
            onClick={() => setSelectedId(isSelected ? null : item)}
            style={{
              padding: "20px",
              border: "2px solid",
              borderColor: isSelected ? "#007bff" : "#ccc",
              backgroundColor: isSelected ? "#e7f1ff" : "#fff",
              cursor: "pointer",
              borderRadius: "8px",
              transition: "0.2s",
            }}
          >
            Card {item}
          </div>
        );
      })}
    </div>
  );
}
