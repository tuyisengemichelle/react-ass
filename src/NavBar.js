import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="bg-black p-4 flex justify-center">
      <Link to="/" className="bg-orange-300 text-white mr-4 px-6 py-3 hover:bg-green-500 text-lg font-bold"> Home</Link>
      <Link to="/Modules" className="bg-orange-300 text-white mr-4 px-6 py-3 hover:bg-green-500 text-lg font-bold" >Modules </Link>
      <Link to="/Exams" className="bg-orange-300 text-white mr-4 px-6 py-3 hover:bg-green-500 text-lg font-bold" > Exams</Link>
      <Link to="/About"  className="bg-orange-300 text-white px-6 py-3 hover:bg-green-500 text-lg font-bold">About </Link>
    </nav>
  );
}

export default NavBar;
