import './App.css';
import Home from './react-assesment/Home';
import{BrowserRouter as Router, Routes,Route} from 'react-router-dom';

function App() {
  return (
  <div className="bg-black text-white flex items-center justify-center h-screen">

      <h1>CSAMZ: santo antonio maria zaccaria</h1>
      <nav>
        
        <ul>
  <ul >
  <li><a href="home" className="hover:text-gray-300">Home</a></li>
  <li><a href="modules" className="hover:text-gray-300">Modules</a></li>
  <li><a href="exams" className="hover:text-gray-300">Exams</a></li>
  <li><a href="about-us" className="hover:text-gray-300">About Us</a></li>
</ul>
</ul>
<Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
        </Routes>
      </Router>
      </nav>
    </div>
  );
} 

export default App;
