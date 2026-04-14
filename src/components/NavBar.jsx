import React from 'react';
import {Link} from 'react-router-dom';

function NavBar(){
    return(
        <div>
            <div className='bg-black h-20 w-xl flex items-center justify-center'>
                <Link to="/" className="bg-red-200 p-2 mr-1 hover:bg-green-400">Home</Link>
                <Link to="/modules" className="bg-red-200 p-2 mr-1 hover:bg-green-400">Modules</Link>
                <Link to="/exams" className="bg-red-200 p-2 mr-1 hover:bg-green-400">Exams</Link>
                <Link to="/about-us" className="bg-red-200 p-2 mr-1 hover:bg-green-400">AboutUs</Link>

            </div>
        </div>
    );
}
export default NavBar;