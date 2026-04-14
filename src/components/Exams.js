import react, { useState } from "react";

function Exams(){
    const [name, setName] = useState("");
    function handleChange(event){
        setName(event.target.value);
    }
    return(
        <div>
            <h1>Exam Page</h1>
            <h2>Enter your name:</h2>
            <input type="text" value={name} onChange={handleChange} />
            <p>My Name Is:{name}</p>
        </div>
    );
}
export default Exams;