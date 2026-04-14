import React, {useState} from "react";
import NavBar from "./NavBar";

function About(){
    const [like, setLike] = useState(0);

    const handleLikes = () =>{
        setLike(like+1);
    };

    return(
        <div>
            <NavBar/>
            <div>
                <p>CSAMZ – Collegio Santo Antonio Maria Zaccaria</p><br/>
                <p>Likes: {like}</p> <br/>
                <button onClick={handleLikes} className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded">click to Like</button>
            </div>
        </div>
    );

}

export default About;