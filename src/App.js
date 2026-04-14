import { Routes, Route } from "react-router-dom";

import NavBar from "./NavBar";
import Home from "./Home";
import Modules from "./Modules";
import Exams from "./Exams";
import About from "./About";

function App() {
  return (
    <div className="App">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Modules" element={<Modules />} />
        <Route path="/Exams" element={<Exams />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
