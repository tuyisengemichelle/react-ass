import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Modules from "./pages/Modules";
import Exams from "./pages/Exams";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <Router>
      <div className="p-4">
        
        {/* Navigation */}
        <nav className="space-x-4 mb-6">
          <Link to="/" className="text-blue-500">Home</Link>
          <Link to="/modules" className="text-blue-500">Modules</Link>
          <Link to="/exams" className="text-blue-500">Exams</Link>
          <Link to="/about" className="text-blue-500">About Us</Link>
        </nav>

        {/* Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/about" element={<AboutUs />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;
