import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Modules from "./pages/Modules";
import Exams from "./pages/Exams";
import AboutUs from "./pages/AboutUs";

export default function App() {
  return (
    <Router>
      <div>
      <Navbar />
      <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modules" element={<Modules />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
      </div>
      </div>
    </Router>
  );
}


