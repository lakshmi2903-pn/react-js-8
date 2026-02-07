import { useState } from "react";

export default function SimpleDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  // Function to toggle the open/close state
  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button onClick={toggleDropdown}>
        Select Option {isOpen ? "▲" : "▼"}
      </button>

      {/* Conditionally render the menu based on state */}
      {isOpen && (
        <ul style={styles.menu}>
          <li style={styles.item} onClick={() => setIsOpen(false)}>
            Option 1
          </li>
          <li style={styles.item} onClick={() => setIsOpen(false)}>
            Option 2
          </li>
          <li style={styles.item} onClick={() => setIsOpen(false)}>
            Option 3
          </li>
        </ul>
      )}
    </div>
  );
}

const styles = {
  menu: {
    position: "absolute",
    top: "100%",
    left: 0,
    backgroundColor: "white",
    border: "1px solid #ccc",
    listStyle: "none",
    padding: "5px 0",
    zIndex: 1000,
    minWidth: "120px",
  },
  item: { padding: "8px 12px", cursor: "pointer" },
};
