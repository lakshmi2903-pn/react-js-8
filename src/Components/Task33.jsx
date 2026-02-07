import { useState } from "react";

function HelperInput() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
      {/* Show helper text only when typing */}
      {text.length > 0 && (
        <p style={{ fontSize: "12px", color: "gray" }}>
          You are currently typing: {text.length} characters
        </p>
      )}
    </div>
  );
}
export default HelperInput;
