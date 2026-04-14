import React from "react";
import Home from "./component/Home";
import { BrowserRouter as Router,Routes,Route, Link } from "react-router-dom";
function App() {
  return (
  <>
  <div>
<nav>
<Router>
  <Routes>
    <Route path="/" element={<Home/>}/>
  </Routes>
<Link to ="/" className="bg-pink-200">Home</Link>
</Router>

</nav>
  </div>
  </>

  );
}

export default App;
