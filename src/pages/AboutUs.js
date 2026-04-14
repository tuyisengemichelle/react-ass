import { useState } from "react";

function AboutUs() {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">About Us</h1>

      <button
        className="bg-green-500 text-white px-4 py-2"
        onClick={() => setLikes(likes + 1)}
      >
         Like
      </button>

      <p className="mt-4">Likes: {likes}</p>
    </div>
  );
}

export default AboutUs;
