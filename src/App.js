import React from "react";
import { BrowserRouter as Routes, Router, Route , Link} from "react-router-dom";
import Home from "./components/Home";
import Exams from "./components/Exams";
import AboutUs from "./components/AboutUs";
import Modules from "./components/Modules";

function App(){
  return(
    <div>
      <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/modules">Modules</Link>
        <Link to="/exams">Exams</Link>
        <Link to="/about">AboutUs</Link>
      </nav>
    
        <Routes>
          <Route path="/" element={< Home />} />
          <Route path="/modules" element={< Modules />} />
          <Route path="/exams" element={< Exams />} />
          <Route path="/about" element={< AboutUs />} />
        </Routes>
      </Router>
    </div>
  );
}
export default App;