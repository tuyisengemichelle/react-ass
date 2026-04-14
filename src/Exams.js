import React, { useState } from "react";

function Exams() {
  const [name, setName] = useState("");
  const [displayName, setDisplayName] = useState("");

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">Exams Page</h1>

      <h3>Enter your name:</h3>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => setDisplayName(name)}>Submit</button>
      <p>My Name is: {displayName}</p>
    </div>
  );
}

export default Exams;
