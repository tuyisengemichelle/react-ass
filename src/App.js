import React from "react";
import AboutUs from "./component.js/AboutUs";
import Exams from "./component.js/Exams";
import Modules from "./component.js/Modules";
import Home from "./component.js/Home";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">

    
        <nav className="bg-blue-600 text-white flex gap-6 p-4 shadow-md">
          <Link className="hover:text-gray-200" to="/">HOME</Link>
          <Link className="hover:text-gray-200" to="/Modules">MODULES</Link>
          <Link className="hover:text-gray-200" to="/Exams">EXAMS</Link>
          <Link className="hover:text-gray-200" to="/AboutUs">ABOUT US</Link>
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