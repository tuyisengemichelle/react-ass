import React, { useState } from "react";

function Exams() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Enter your name</h2>

      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>{name}</p>
    </div>
  );
}

export default Exams;