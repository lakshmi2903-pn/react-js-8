import { useState } from "react";

export default function ViewToggler() {
  const [isGridView, setIsGridView] = useState(true);
  const data = [
    { id: 1, name: "Item 1", desc: "Short description" },
    { id: 2, name: "Item 2", desc: "Another description" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      {/* Toggle Button */}
      <button
        onClick={() => setIsGridView(!isGridView)}
        style={{ marginBottom: "20px" }}
      >
        Switch to {isGridView ? "List View" : "Card View"}
      </button>

      {/* Dynamic Container Layout */}
      <div
        style={{
          display: isGridView ? "grid" : "flex",
          flexDirection: isGridView ? "unset" : "column",
          gridTemplateColumns: isGridView
            ? "repeat(auto-fill, minmax(150px, 1fr))"
            : "none",
          gap: "15px",
        }}
      >
        {data.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              display: isGridView ? "block" : "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <strong>{item.name}</strong>
            <p style={{ margin: isGridView ? "10px 0 0" : "0" }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
