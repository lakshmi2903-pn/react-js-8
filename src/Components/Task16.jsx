const userList = [
  { id: "1", name: "John Smith", email: "john@example.com" },
  { id: "2", name: "Jane Doe", email: "jane@example.com" },
];

export default function CardList() {
  return (
    <div style={styles.container}>
      {userList.map((user) => (
        <div key={user.id} style={styles.card}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { display: "flex", gap: "16px", padding: "20px" },
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "8px",
    width: "200px",
  },
};
