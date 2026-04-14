
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Components/Home";
import Module from "./Components/Module";
import Exams from "./Components/Exams";
import AboutUs from "./Components/AboutUs";

function App() {
  return (
    <>
    <div className="bg-black h-30 w-30 "></div>
    <Router>
      <div>
        <nav>
          
            <li><Link to="/">Home</Link></li>
            <li><Link to="/module">Module</Link></li>
            <li><Link to="/exams">Exams</Link></li>
            <li><Link to="/aboutus">About Us</Link></li>
          
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/module" element={<Module />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/aboutus" element={<AboutUs />} />
        </Routes>
      </div>
    </Router>
    </>
  );
}

export default App;
