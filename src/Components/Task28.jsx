import { useState, useEffect } from "react";

export default function ContentLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [content, setContent] = useState(null);

  useEffect(() => {
    // 1. Start a timer to simulate an API fetch
    const timer = setTimeout(() => {
      setContent({
        title: "Success! Data Loaded",
        body: "This content replaced the placeholder after a 3-second delay.",
      });
      setIsLoading(false); // 2. Switch state to hide placeholder
    }, 3000);

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      {isLoading ? (
        /* 3. Placeholder UI (Skeleton) */
        <div style={styles.skeletonCard}>
          <div className="pulse" style={styles.skeletonTitle}></div>
          <div className="pulse" style={styles.skeletonBody}></div>
          <div
            className="pulse"
            style={{ ...styles.skeletonBody, width: "60%" }}
          ></div>
        </div>
      ) : (
        /* 4. Actual Content UI */
        <div style={styles.realCard}>
          <h2 style={{ color: "#2c3e50" }}>{content.title}</h2>
          <p style={{ color: "#7f8c8d", lineHeight: "1.6" }}>{content.body}</p>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0% { background-color: #eee; }
          50% { background-color: #ddd; }
          100% { background-color: #eee; }
        }
        .pulse { animation: pulse 1.5s infinite ease-in-out; border-radius: 4px; }
      `}</style>
    </div>
  );
}

const styles = {
  skeletonCard: {
    width: "350px",
    padding: "20px",
    border: "1px solid #eee",
    borderRadius: "10px",
  },
  skeletonTitle: { height: "24px", width: "70%", marginBottom: "20px" },
  skeletonBody: { height: "14px", width: "100%", marginBottom: "10px" },
  realCard: {
    width: "350px",
    padding: "20px",
    border: "1px solid #3498db",
    borderRadius: "10px",
    backgroundColor: "#ebf5fb",
  },
};
