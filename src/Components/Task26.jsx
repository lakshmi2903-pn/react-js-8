import { useState } from "react";

const DATA = [
  { id: 1, name: "Camera", category: "Electronics" },
  { id: 2, name: "Sneakers", category: "Fashion" },
];

export default function FilterView() {
  const [filter, setFilter] = useState("All");

  const filteredItems =
    filter === "All" ? DATA : DATA.filter((item) => item.category === filter);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* Filter Buttons */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {["All", "Electronics", "Fashion", "Toys"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "10px 20px",
              borderRadius: "20px",
              border: "1px solid #7c5dfa",
              cursor: "pointer",
              backgroundColor: filter === cat ? "#7c5dfa" : "white",
              color: filter === cat ? "white" : "#7c5dfa",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ✅ Conditional Rendering: Check if list has items */}
      {filteredItems.length > 0 ? (
        <div style={{ display: "flex", gap: "15px" }}>
          {filteredItems.map((item) => (
            <div key={item.id} style={styles.card}>
              <strong>{item.name}</strong>
            </div>
          ))}
        </div>
      ) : (
        /* ❌ This UI shows only when the list is empty */
        <div style={styles.emptyState}>
          <p style={{ fontSize: "24px" }}>🔍</p>
          <p>No results found for "{filter}"</p>
          <button onClick={() => setFilter("All")} style={styles.resetBtn}>
            Clear Filter
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    padding: "40px 20px",
    border: "1px solid #eee",
    borderRadius: "10px",
    width: "150px",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  emptyState: {
    textAlign: "center",
    padding: "40px",
    border: "2px dashed #ccc",
    borderRadius: "10px",
    color: "#666",
  },
  resetBtn: {
    marginTop: "10px",
    color: "#7c5dfa",
    background: "none",
    border: "none",
    textDecoration: "underline",
    cursor: "pointer",
  },
};
