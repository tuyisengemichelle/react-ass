import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Home from './component/Home';
import Modules from './component/Modules';
import Exams from './component/Exams';
import AboutUs from './component/AboutUs';

function App() {
  return (
    <BrowserRouter>

      {/* Navigation */}
      <Link to="/Home" className="bg-gray-200 p-4 rounded mb-6 flex gap-4 justify-center">Home</Link>
      <Link to="/Modules">Modules</Link>
      <Link to="/Exams">Exams</Link>
      <Link to="/AboutUs">AboutUs</Link>

      {/* Routes */}
      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/Modules" element={<Modules />} />
        <Route path="/Exams" element={<Exams />} />
        <Route path="/AboutUs" element={<AboutUs />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;