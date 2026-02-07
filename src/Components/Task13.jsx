import { useState } from "react";

export default function DropdownWithArrow() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setIsOpen(!isOpen)} style={styles.button}>
        Settings
        {/* Replace your old span with this one for the smooth rotation effect */}
        <span
          style={{
            display: "inline-block",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "0.2s ease",
            fontSize: "12px",
          }}
        >
          ▼
        </span>
      </button>

      {isOpen && (
        <div style={styles.menu}>
          <div style={styles.item}>Profile</div>
          <div style={styles.item}>Account</div>
        </div>
      )}
    </div>
  );
}

const styles = {
  button: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 15px",
    cursor: "pointer",
    border: "1px solid #ccc",
    borderRadius: "4px",
    background: "#fff",
  },
  menu: {
    marginTop: "5px",
    border: "1px solid #ccc",
    width: "125px",
    borderRadius: "4px",
    background: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  item: {
    padding: "8px 12px",
    cursor: "pointer",
  },
};
