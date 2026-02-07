import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Phone", category: "Electronics" },
  { id: 2, name: "Shirt", category: "Apparel" },
  { id: 3, name: "Laptop", category: "Electronics" },
  { id: 4, name: "Shoes", category: "Apparel" },
];

export default function CategoryFilter() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Derive the list of unique categories + "All"
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];

  // Filter products based on selected category
  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div style={{ padding: "20px" }}>
      {/* Category Buttons */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 15px",
              backgroundColor: activeCategory === cat ? "#007bff" : "#f0f0f0",
              color: activeCategory === cat ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtered Count Display */}
      <p>
        Showing {filteredProducts.length} of {PRODUCTS.length} items
      </p>

      {/* Cards Grid */}
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              width: "120px",
            }}
          >
            <strong>{product.name}</strong>
            <p style={{ fontSize: "12px", color: "#666" }}>
              {product.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
