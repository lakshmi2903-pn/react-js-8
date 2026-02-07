import { useState, useEffect } from "react";

export default function StickyScrollFooter() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle visibility based on scroll position (e.g., 200 pixels)
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup the listener on component unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <footer style={styles.stickyFooter}>
      <p>I only appear when you scroll! ✅</p>
    </footer>
  );
}

const styles = {
  stickyFooter: {
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100%",
    backgroundColor: "#333",
    color: "white",
    textAlign: "center",
    padding: "10px 0",
    zIndex: 1000,
    boxShadow: "0 -2px 10px rgba(0,0,0,0.3)",
    marginTop: "30px",
  },
};
