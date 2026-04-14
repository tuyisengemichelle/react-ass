import react, { useState } from "react";

function AboutUs(){
    const [count, setCount] = useState(0);

    function updateCounter(action){
        if(action==="increment"){
            setCount(count+1);
        }
    }
    return(
        <div>
            <h1>Csamz</h1>
            <h2>Likes:{count}</h2>
            <button onClick={()=>updateCounter("increment")}>click To Like</button>
        </div>
    );
}
export default AboutUs;