import { useState } from "react";

const DATA_ITEMS = [
  { id: 1, name: "Camera", category: "Electronics" },
  { id: 2, name: "Sneakers", category: "Fashion" },
  { id: 3, name: "Headphones", category: "Electronics" },
  { id: 4, name: "Watch", category: "Fashion" },
  { id: 5, name: "Desk Lamp", category: "Home" },
];

export default function FilterDashboard() {
  const [currentFilter, setCurrentFilter] = useState("All");

  // Get unique categories from data
  const categoryList = [
    "All",
    ...new Set(DATA_ITEMS.map((item) => item.category)),
  ];

  // Logic: Show all if "All" is active, otherwise filter by category
  const visibleItems =
    currentFilter === "All"
      ? DATA_ITEMS
      : DATA_ITEMS.filter((item) => item.category === currentFilter);

  return (
    <div style={{ padding: "25px", fontFamily: "sans-serif" }}>
      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        {/* Category Buttons */}
        {categoryList.map((cat) => {
          const isActive = currentFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setCurrentFilter(cat)}
              style={{
                padding: "8px 18px",
                cursor: "pointer",
                borderRadius: "20px",
                border: "2px solid #6366f1",
                backgroundColor: isActive ? "#6366f1" : "white",
                color: isActive ? "white" : "#6366f1",
                fontWeight: isActive ? "bold" : "normal",
                transition: "0.2s",
              }}
            >
              {cat}
            </button>
          );
        })}

        {/* ✅ Reset Filter Button: Only visible when a filter is applied */}
        {currentFilter !== "All" && (
          <button
            onClick={() => setCurrentFilter("All")}
            style={styles.resetBtn}
          >
            Clear Filters ✕
          </button>
        )}
      </div>

      {/* Count Display */}
      <h3 style={{ color: "#444" }}>Found {visibleItems.length} products</h3>

      {/* Item Grid */}
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {visibleItems.map((product) => (
          <div key={product.id} style={styles.card}>
            <small style={{ color: "#888" }}>{product.category}</small>
            <h4 style={{ margin: "5px 0" }}>{product.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: "15px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    width: "150px",
    backgroundColor: "#fff",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  resetBtn: {
    background: "none",
    border: "none",
    color: "#ef4444",
    cursor: "pointer",
    fontSize: "14px",
    textDecoration: "underline",
    marginLeft: "10px",
  },
};
