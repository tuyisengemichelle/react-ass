import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Components/Home";
import Module from "./Components/Module";
import Exams from "./Components/Exams";
import AboutUs from "./Components/AboutUs";

function App() {
  return (
    <Router>
      
      <nav className="bg-black text-white px-6 py-4">
        <ul className="flex space-x-6">
          <li>
            <Link to="/" className="hover:text-gray-300">Home</Link>
          </li>
          <li>
            <Link to="/module" className="hover:text-gray-300">Module</Link>
          </li>
          <li>
            <Link to="/exams" className="hover:text-gray-300">Exams</Link>
          </li>
          <li>
            <Link to="/aboutus" className="hover:text-gray-300">About Us</Link>
          </li>
        </ul>
      </nav>

    
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/module" element={<Module />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/aboutus" element={<AboutUs />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;