import react, { useState } from "react";

function Exams(){
    const [name, setName] = useState("");
    function handleChange(event){
        setName(event.target.value);
    }
    return(
        <div>
            <h1 className="text-lg m-10 font-bold">Exam Page</h1>
            <h2 className="text-md m-10">Enter your name:</h2>
            <input type="text" name="name" onChange={handleChange} value={name}  className="border-2 m-10 py-2 px-10 border-blue-300"/>
            <p className="text-lg m-10 font-bold">My Name Is:  {name}</p>
        </div>
    );
}
export default Exams;