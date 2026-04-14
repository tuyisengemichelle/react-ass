import React from 'react';
import NavBar from './NavBar';

function Home(){

    return(
        <div>
             <div className='bg-gray-500'> <NavBar/> </div>
             <div className='bg-gray-300 w-xl h-80'>
                <p> Welcome to CSAMZ – Collegio Santo Antonio Maria Zaccaria e-learning system</p>
             </div>   
        </div>
    );
}
export default Home;