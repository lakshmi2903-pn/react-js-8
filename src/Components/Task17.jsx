export default function HoverCards() {
  const data = [
    { id: 1, title: "Card One" },
    { id: 2, title: "Card Two" },
  ];

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {data.map((item) => (
        <div key={item.id} className="card-hover-effect" style={ui.card}>
          <h4>{item.title}</h4>
          <p>Hover over me to see the highlight!</p>
        </div>
      ))}

      {/* Add this CSS to your global stylesheet or a <style> tag */}
      <style>{`
        .card-hover-effect {
          transition: all 0.3s ease;
        }
        .card-hover-effect:hover {
          transform: translateY(-5px); /* Lift up */
          box-shadow: 0 10px 20px rgba(0,0,0,0.15); /* Stronger shadow */
          border-color: #0d6efd !important; /* Blue border */
          background-color: #f8fbff;
        }
      `}</style>
    </div>
  );
}

const ui = {
  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    width: "200px",
    cursor: "pointer",
  },
};
