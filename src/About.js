import { useState } from "react";

function About() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4"> CSAMZ - Collegio Santo Antonio Maria Zaccaria </h1>
      Likes: {count}
      <button
        className="mt-4 p-1 px-4 py-2 bg-blue-700 text-white rounded" onClick={() => setCount(count + 1)} >click to like
      </button>
    </div>
  );
}
export default About;
