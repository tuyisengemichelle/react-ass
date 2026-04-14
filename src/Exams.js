import React, { useState } from "react";

function Exams() {
  const [name, setName] = useState("");
  const [displayName, setDisplayName] = useState("");

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <h1 className="text-xl font-bold mb-4">Exams Page</h1>
      <h3 className="text-lg font-semibold mb-2">Enter your name:</h3>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="border border-gray-300 px-4 py-2 mb-4" />
      <button onClick={() => setDisplayName(name)} className="bg-blue-700 text-white px-4 py-2 rounded">Submit</button>
      <p className="mt-4 text-lg">My Name is: {displayName}</p>
    </div>
  );
}

export default Exams;
