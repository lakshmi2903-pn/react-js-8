import { useState, useEffect, useRef } from "react";

export default function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  // 1. Create a ref to track the dropdown container
  const dropdownRef = useRef(null);

  useEffect(() => {
    // 2. Define function to check if click was outside
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    // 3. Attach the event listener to the whole document
    document.addEventListener("mousedown", handleClickOutside);

    // 4. Cleanup: Remove the listener when the component unmounts
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    // 5. Attach the ref to the parent div
    <div
      ref={dropdownRef}
      style={{ position: "relative", display: "inline-block" }}
    >
      <button onClick={() => setIsOpen(!isOpen)}>
        Menu {isOpen ? "▲" : "▼"}
      </button>

      {isOpen && (
        <ul style={styles.menu}>
          <li>Option 1</li>
          <li>Option 2</li>
        </ul>
      )}
    </div>
  );
}

const styles = {
  menu: {
    position: "absolute",
    background: "white",
    border: "1px solid #ccc",
    padding: "10px",
    listStyle: "none",
  },
};
