import React,{use, useState} from 'react';
import NavBar from './NavBar';

function Exams(){
    const[names, setNames] = useState("");
    const[display, setDisplay] = useState("");

    const displaName = () =>{
        setDisplay(names);
    }

    return(
        <div>
            <NavBar/>
            
            <h1>Exams Page</h1>
            <div className='bg-gray-300 h-80 w-full items-center'>
                <label>Enter you name:</label><br/>
                <input type="text" value={names} onChange={(e) => setNames(e.target.value)} name='names' className='border border-default-medium'/>
                <button onClick={displaName} className='bg-blue-500 hover:bg-blue-700 text-white py-1 px-4 rounded'>Ok</button><hr/>
                <p>My name is: {display}</p>
            </div>
        </div>
    );
}
export default Exams;