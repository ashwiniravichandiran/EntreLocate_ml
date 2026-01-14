

import React from "react";
import { Link } from "react-router-dom";
// import logo from "../../assets/logo.png";
import "./Newnavbar.css";
import logo from "../../assets/newlogob.png"

const Newnavbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
      </ul>
      <img src ={logo} className="logo" alt="Company Logo" />
    </nav>
  );
};

export default Newnavbar;
