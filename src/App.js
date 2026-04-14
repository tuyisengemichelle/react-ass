import React from "react";
import AboutUs from "./component.js/AboutUs";
import Exams from "./component.js/Exams";
import Modules from "./component.js/Modules";
import Home from "./component.js/Home";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white-100">

    
       <nav className="bg-black text-white flex items-center justify-center gap-8 p-4 shadow-md">
  <Link className="hover:text-gray-300 px-3 py-1 bg-red-400 rounded" to="/">HOME</Link>
  <Link className="hover:text-gray-300 px-3 py-1 bg-red-400 rounded" to="/Modules">MODULES</Link>
  <Link className="hover:text-gray-300 px-3 py-1 bg-red-400 rounded" to="/Exams">EXAMS</Link>
  <Link className="hover:text-gray-300 px-3 py-1 bg-red-400 rounded" to="/AboutUs">ABOUT US</Link>
</nav>
      
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/AboutUs" element={<AboutUs />} />
            <Route path="/Modules" element={<Modules />} />
            <Route path="/Exams" element={<Exams />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;