import { useState } from "react";

function BlurValidation() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);

  // Validation logic
  const isValid = email.includes("@");

  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setTouched(true)} // Set touched to true on blur
        placeholder="Enter email"
      />

      {/* Only show error if the field was blurred AND is invalid */}
      {touched && !isValid && (
        <p style={{ color: "red" }}>Please enter a valid email address.</p>
      )}
    </div>
  );
}
export default BlurValidation;
