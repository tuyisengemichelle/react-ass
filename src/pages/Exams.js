import { useState } from "react";

function Exams() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Exams</h1>

      <input
        type="text"
        placeholder="Enter your name"
        className="border p-2 mr-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2"
        onClick={() => setSubmittedName(name)}
      >
        OK
      </button>

      <p className="mt-4">
        {submittedName && `Your name is: ${submittedName}`}
      </p>
    </div>
  );
}

export default Exams;
