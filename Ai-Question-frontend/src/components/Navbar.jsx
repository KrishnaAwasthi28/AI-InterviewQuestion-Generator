import React from 'react'
import { Link } from 'react-router-dom'
import { FaRobot } from "react-icons/fa6"

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <FaRobot id="logo" />
        <h2>SmartAsk</h2>
      </div>
      <div className="nav-links">
        <Link to="/about" className="td-none">About</Link>
        <Link to="https://github.com/KrishnaAwasthi28" target="_blank" className="td-none">GitHub</Link>
      </div>
    </nav>
  )
}

export default Navbar
