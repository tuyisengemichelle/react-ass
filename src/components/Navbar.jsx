import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ marginRight: 10 }}>Home</Link>
      <Link to="/modules" style={{ marginRight: 10 }}>Modules</Link>
      <Link to="/exams" style={{ marginRight: 10 }}>Exams</Link>
      <Link to="/about">About Us</Link>
    </nav>
  );
}