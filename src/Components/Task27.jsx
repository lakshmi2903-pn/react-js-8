import { useState, useEffect } from "react";

export default function LoadingDashboard() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Function to simulate fetching data from an API
  const fetchData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setItems([
        { id: 1, title: "Modern Camera", price: "$599" },
        { id: 2, title: "Wireless Headphones", price: "$199" },
        { id: 3, title: "Smart Watch", price: "$299" },
      ]);
      setIsLoading(false);
    }, 2000); // 2 second delay
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Product Catalog</h2>
        <button onClick={fetchData} style={ui.refreshBtn} disabled={isLoading}>
          {isLoading ? "Loading..." : "Refresh Data"}
        </button>
      </div>

      <div style={ui.grid}>
        {isLoading
          ? // 1. Display 3 Placeholder Skeletons while loading
            [1, 2, 3].map((n) => <SkeletonCard key={n} />)
          : // 2. Display Actual Data after loading
            items.map((item) => (
              <div key={item.id} style={ui.card}>
                <div style={ui.imagePlaceholder}>🖼️</div>
                <h4>{item.title}</h4>
                <p style={{ color: "#007bff", fontWeight: "bold" }}>
                  {item.price}
                </p>
              </div>
            ))}
      </div>

      {/* Global CSS for the Pulse Animation */}
      <style>{`
        @keyframes pulse {
          0% { background-color: #f0f0f0; }
          50% { background-color: #e0e0e0; }
          100% { background-color: #f0f0f0; }
        }
        .skeleton {
          animation: pulse 1.5s infinite ease-in-out;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}

// Sub-component for the Placeholder UI
function SkeletonCard() {
  return (
    <div style={ui.card}>
      <div
        className="skeleton"
        style={{ height: "120px", marginBottom: "15px" }}
      />
      <div
        className="skeleton"
        style={{ height: "20px", width: "80%", marginBottom: "10px" }}
      />
      <div className="skeleton" style={{ height: "15px", width: "40%" }} />
    </div>
  );
}

const ui = {
  grid: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap",
  },
  card: {
    width: "200px",
    padding: "15px",
    border: "1px solid #eee",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  imagePlaceholder: {
    height: "120px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "30px",
    marginBottom: "15px",
  },
  refreshBtn: {
    padding: "8px 16px",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
  },
};
