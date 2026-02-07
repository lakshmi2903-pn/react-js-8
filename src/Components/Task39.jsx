import React, { useState, useEffect } from "react";

export default function AutoClearForm() {
  const [val, setVal] = useState("");
  const [done, setDone] = useState(false);

  // Auto-clear effect
  useEffect(() => {
    if (done) {
      const timer = setTimeout(() => {
        setDone(false); // Hide message
        setVal(""); // Optionally clear input
      }, 3000);

      // Cleanup function to prevent memory leaks
      return () => clearTimeout(timer);
    }
  }, [done]); // Only runs when 'done' changes

  if (done) return <p style={{ color: "green" }}>✅ Success! Sent.</p>;

  return (
    <div>
      <input value={val} onChange={(e) => setVal(e.target.value)} />
      <button onClick={() => setDone(true)}>Submit</button>
    </div>
  );
}
