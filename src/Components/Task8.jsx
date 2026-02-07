export default function FloatingActionButton() {
  const handleClick = () => {
    alert("FAB Clicked!");
  };

  return (
    <button onClick={handleClick} style={ui.fab} aria-label="Add item">
      +
    </button>
  );
}

const ui = {
  fab: {
    position: "fixed", // Keeps button in same place during scroll
    bottom: "30px", // Distance from bottom
    right: "30px", // Distance from right
    width: "60px",
    height: "60px",
    borderRadius: "50%", // Circular shape
    backgroundColor: "#0d6efd",
    color: "white",
    fontSize: "30px",
    border: "none",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    cursor: "pointer",
    zIndex: 1000, // Ensures it stays on top of other content
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "transform 0.2s ease",
  },
};
