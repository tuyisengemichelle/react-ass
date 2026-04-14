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
      <Link to="/Home" className="bg-pink-200 p-2 m-1 hover-green">Home</Link>
      <Link to="/Modules" className=" bg-pink-200 p-2 m-1">Modules</Link>
      <Link to="/Exams"  className=" bg-pink-200 p-2" m-1>Exams</Link>
      <Link to="/AboutUs"  className=" bg-pink-200 p-2 m-1 " >AboutUs</Link>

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