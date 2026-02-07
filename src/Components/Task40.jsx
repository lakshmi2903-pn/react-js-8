import React, { useState } from "react";

export default function DisableForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [val, setVal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true); // Disable everything instantly
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      {/* fieldset disables all children automatically */}
      <fieldset disabled={isSubmitted} style={{ border: "none", padding: 0 }}>
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Type here..."
          required
        />
        <button type="submit" style={{ marginLeft: "10px" }}>
          Submit
        </button>
      </fieldset>

      {isSubmitted && (
        <p style={{ color: "green" }}>Form locked after submission. ✅</p>
      )}
    </form>
  );
}
