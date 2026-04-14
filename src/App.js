import './App.css';
import Home from './components/Home';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Modules from './components/Modules';
import Exams from './components/Exams';
import About from './components/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/modules' element={<Modules/>} />
        <Route path='/exams' element={<Exams/>} />
        <Route path='/about-us' element={<About/>} />
      </Routes>
    </Router>
  );
}

export default App;
