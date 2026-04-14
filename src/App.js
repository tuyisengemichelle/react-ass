import React from "react";
import { Routes, BrowserRouter, Route , Link} from "react-router-dom";
import Home from "./components/Home";
import Exams from "./components/Exams";
import AboutUs from "./components/AboutUs";
import Modules from "./components/Modules";

function App(){
  return(
    <div>
      <BrowserRouter>
      <nav className="bg-gray-500 text-center text-lg h-20 p-5">
        <Link to="/" className="bg-orange-500 rounded hover:bg-orange-700 py-3 px-5 m-2">Home</Link>
        <Link to="/modules" className="bg-orange-500 rounded hover:bg-orange-700 py-3 px-5 m-2">Modules</Link>
        <Link to="/exams" className="bg-orange-500 rounded hover:bg-orange-700 py-3 px-5 m-2">Exams</Link>
        <Link to="/about" className="bg-orange-500 rounded hover:bg-orange-700 py-3 px-5 m-2">AboutUs</Link>
      </nav>
    
        <Routes>
          <Route path="/" element={< Home />} />
          <Route path="/modules" element={< Modules />} />
          <Route path="/exams" element={< Exams />} />
          <Route path="/about" element={< AboutUs />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;