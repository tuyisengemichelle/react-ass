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
            <h1 className="text-lg m-10 font-bold">Csamz</h1>
            <h2 className="text-md m-10 ">Likes:  {count}</h2>
            <button onClick={()=>updateCounter("increment")} className="bg-green-500 m-10 rounded px-2 py-5 font-bold text-lg text-white">click To Like</button>
        </div>
    );
}
export default AboutUs;