import React from "react";
import NavBar from "./NavBar";

function Modules(){
    return(
        <div>
            <NavBar/>
            <div className="bg-blue-300 h-80 w-full">
                <p className="text-blue-500 font-bold">Modules in Software development(SOD L4)</p>
                <ul className="ml-4">
                    <li>Backend System Design (SWDBS401)</li>
                    <li>Database Development (SWDDD401)</li> 
                    <li>Backend Application Development (SWDBD401)</li>
                    <li>Data Structure and Algorithm Fundamentals (SWDDA401)</li>
                    <li>Windows Server Administration (SWDWS401)</li>
                    <li>PHP Programming (SWDPP401).</li>
                </ul>
            </div>
        </div>
    );
}
export default Modules;