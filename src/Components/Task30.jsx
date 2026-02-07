import { useState } from "react";

export default function AnimatedList() {
  const [items, setItems] = useState([]);

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      text: `Item ${items.length + 1}`,
      isRemoving: false,
    };
    setItems([...items, newItem]);
  };

  const handleRemove = (id) => {
    // 1. Mark item as "removing" to trigger CSS exit animation
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, isRemoving: true } : item,
      ),
    );

    // 2. Wait for animation to finish (300ms) before actual state removal
    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 300);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={addItem} style={styles.addBtn}>
        + Add Item
      </button>

      <div style={{ marginTop: "20px" }}>
        {items.map((item) => (
          <div
            key={item.id}
            className={`list-item ${item.isRemoving ? "exit" : "enter"}`}
            style={styles.card}
          >
            <span>{item.text}</span>
            <button
              onClick={() => handleRemove(item.id)}
              style={styles.removeBtn}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideOut {
          from { opacity: 1; transform: scale(1); }
          to { opacity: 0; transform: scale(0.9); }
        }
        .list-item.enter { animation: slideIn 0.3s ease forwards; }
        .list-item.exit { animation: slideOut 0.3s ease forwards; }
      `}</style>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "10px",
    backgroundColor: "white",
  },
  addBtn: {
    padding: "10px 20px",
    backgroundColor: "#7c5dfa",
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
