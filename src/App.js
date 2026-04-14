import React from "react";
import Home from "./component/Home";
import { BrowserRouter as Router,Routes,Route, Link } from "react-router-dom";
import About from "./component/About";
import Exam from "./component/Exam";
import Modules from "./component/Modules";
function App() {
  return (
  <>
  <div>

<Router>
  <nav className="flex gap-2"><Link to ="/" className="bg-pink-300">Home</Link>
  <Link to ="/" className="bg-pink-300">Modules</Link>
  <Link to ="/Exam" className="bg-pink-300">Exam</Link>
  <Link to ="/About" className="bg-pink-300">About us</Link>
  </nav>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/About" element={<About/>}/>
     <Route path="/Exam" element={<Exam/>}/>
        <Route path="/Modules" element={<Modules/>}/>
  </Routes>

</Router>

  </div>
  </>

  );
}

export default App;
