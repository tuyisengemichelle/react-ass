import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="bg-gray-800 p-4">
      <Link to="/" className="text-white mr-4">
        <label>Home</label>
      </Link>
      <Link to="/Modules" className="text-white mr-4">
        <label>Modules</label>
      </Link>
      <Link to="/Exams" className="text-white mr-4">
        <label>Exams</label>
      </Link>
      <Link to="/About" className="text-white">
        <label>About</label>
      </Link>
    </nav>
  );
}

export default NavBar;
