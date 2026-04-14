import React from "react";
import { useState } from "react";
function AboutUs() {
    const [count,setCount]= useState(0);
  return (
    <div>
      <h1>About Us</h1>
      <p>like:{count}</p>
      <button onClick={(()=>setCount(count+1))}> click here to like</button>
    </div>

  );
}
export default AboutUs;