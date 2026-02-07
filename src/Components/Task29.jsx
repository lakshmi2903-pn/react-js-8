import { useState } from "react";

export default function ItemManager() {
  const [items, setItems] = useState([
    { id: 1, name: "Camera" },
    { id: 2, name: "Sneakers" },
  ]);

  const addItem = () => {
    const newItem = { id: Date.now(), name: "New Product" };
    setItems([...items, newItem]);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={addItem} style={ui.addBtn}>
        + Add Item
      </button>

      <div style={ui.grid}>
        {items.map((item) => (
          <div key={item.id} style={ui.card}>
            <span>{item.name}</span>
            {/* Remove Button associated with each item */}
            <button onClick={() => removeItem(item.id)} style={ui.removeBtn}>
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Show "No results found" UI when list is empty */}
      {items.length === 0 && (
        <p style={{ textAlign: "center" }}>No items left!</p>
      )}
    </div>
  );
}

const ui = {
  grid: { display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" },
  card: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    width: "150px",
  },
  addBtn: {
    padding: "10px 20px",
    background: "#7c5dfa",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  removeBtn: {
    background: "none",
    border: "none",
    color: "red",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
