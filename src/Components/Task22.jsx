import { useState } from "react";

export default function CardCountDisplay() {
  // Your data array
  const cardData = [
    { id: 1, title: "Card One" },
    { id: 2, title: "Card Two" },
    { id: 3, title: "Card Three" },
    { id: 4, title: "Card Four" },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* 1. Header showing the total count */}
      <div style={ui.header}>
        <h2>My Collection</h2>
        <span style={ui.badge}>Total: {cardData.length}</span>
      </div>

      {/* 2. The grid of cards */}
      <div style={ui.grid}>
        {cardData.map((item) => (
          <div key={item.id} style={ui.card}>
            {item.title}
          </div>
        ))}
      </div>
    </div>
  );
}

const ui = {
  header: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
  },
  badge: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "bold",
  },
  grid: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },
  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    width: "120px",
    textAlign: "center",
    backgroundColor: "#f8f9fa",
  },
};
