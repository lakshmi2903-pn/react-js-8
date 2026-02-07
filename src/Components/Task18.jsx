import { useState } from "react";

const DATA = [
  { id: 1, title: "Standard Plan", price: "$10" },
  { id: 2, title: "Premium Plan", price: "$20" },
  { id: 3, title: "Enterprise Plan", price: "$50" },
];

export default function SelectableCards() {
  // Store the ID of the selected card
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div style={ui.grid}>
      {DATA.map((item) => {
        const isSelected = selectedId === item.id;

        return (
          <div
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            style={{
              ...ui.card,
              ...(isSelected ? ui.selectedCard : {}),
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.price}</p>
            {isSelected && <span style={ui.badge}>Selected ✓</span>}
          </div>
        );
      })}
    </div>
  );
}

const ui = {
  grid: { display: "flex", gap: "20px", padding: "20px" },
  card: {
    padding: "20px",
    border: "2px solid #ddd",
    borderRadius: "12px",
    width: "180px",
    cursor: "pointer",
    transition: "0.2s",
    position: "relative",
  },
  selectedCard: {
    borderColor: "#0d6efd",
    backgroundColor: "#f0f7ff",
    transform: "scale(1.05)",
    boxShadow: "0 4px 15px rgba(13, 110, 253, 0.2)",
  },
  badge: {
    position: "absolute",
    top: "10px",
    right: "10px",
    fontSize: "12px",
    color: "#0d6efd",
    fontWeight: "bold",
  },
};
