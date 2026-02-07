import { useState } from "react";

export default function CardSelectionWithDetails() {
  const [selectedId, setSelectedId] = useState(null);

  const cardData = [
    {
      id: 1,
      title: "Basic Plan",
      price: "$10",
      desc: "Includes basic support and 5GB storage.",
    },
    {
      id: 2,
      title: "Pro Plan",
      price: "$25",
      desc: "Priority support, 50GB storage, and analytics.",
    },
    {
      id: 3,
      title: "Business Plan",
      price: "$50",
      desc: "Dedicated manager and unlimited storage.",
    },
  ];

  // 1. Find the full object based on the selected ID
  const selectedDetails = cardData.find((item) => item.id === selectedId);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* List of Cards */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
        {cardData.map((item) => (
          <div
            key={item.id}
            onClick={() =>
              setSelectedId(item.id === selectedId ? null : item.id)
            }
            style={{
              padding: "20px",
              border: "2px solid",
              borderColor: selectedId === item.id ? "#007bff" : "#ccc",
              borderRadius: "8px",
              cursor: "pointer",
              background: selectedId === item.id ? "#f0f7ff" : "#fff",
            }}
          >
            <strong>{item.title}</strong>
          </div>
        ))}
      </div>

      {/* 2. Display Details Section Conditionally */}
      {selectedDetails ? (
        <div style={styles.detailsBox}>
          <h2>{selectedDetails.title} Details</h2>
          <p>
            <strong>Price:</strong> {selectedDetails.price}/mo
          </p>
          <p>{selectedDetails.desc}</p>
        </div>
      ) : (
        <p style={{ color: "#666" }}>Please select a plan to see details.</p>
      )}
    </div>
  );
}

const styles = {
  detailsBox: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
    maxWidth: "400px",
  },
};
