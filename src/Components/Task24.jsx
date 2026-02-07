import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "iPhone 15", category: "Electronics" },
  { id: 2, name: "Leather Jacket", category: "Apparel" },
  { id: 3, name: "MacBook Air", category: "Electronics" },
  { id: 4, name: "Denim Jeans", category: "Apparel" },
  { id: 5, name: "Coffee Mug", category: "Home" },
];

export default function CategoryManager() {
  const [activeCat, setActiveCat] = useState("All");

  // Dynamically generate unique categories + "All"
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];

  // Logic: Filter based on state
  const filteredData =
    activeCat === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCat);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* 1. Category Buttons with Active Highlighting */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {categories.map((cat) => {
          const isActive = activeCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              style={{
                padding: "10px 20px",
                cursor: "pointer",
                borderRadius: "25px",
                border: "2px solid #007bff",
                transition: "0.3s",
                // Conditional Highlight Logic
                backgroundColor: isActive ? "#007bff" : "white",
                color: isActive ? "white" : "#007bff",
                fontWeight: isActive ? "bold" : "normal",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 2. Total Count Display */}
      <h3 style={{ color: "#444" }}>
        Showing {filteredData.length} of {PRODUCTS.length} Items
      </h3>

      {/* 3. Cards Grid */}
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {filteredData.map((item) => (
          <div key={item.id} style={ui.card}>
            <div style={ui.tag}>{item.category}</div>
            <h4 style={{ margin: "10px 0" }}>{item.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

const ui = {
  card: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    width: "160px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  tag: {
    fontSize: "10px",
    background: "#f0f0f0",
    padding: "2px 8px",
    borderRadius: "10px",
    display: "inline-block",
    color: "#666",
  },
};
