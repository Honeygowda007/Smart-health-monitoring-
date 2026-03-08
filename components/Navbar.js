import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Navbar() {

const navigate = useNavigate();

return (

<nav className="navbar">

{/* Logo */}

<div className="logo" onClick={() => navigate("/dashboard")}>
🩺 HealthAI
</div>

{/* Navigation Links */}

<div className="nav-links">

<Link to="/">Home</Link>

<Link to="/login">Login</Link>

<Link to="/register">Register</Link>

<Link to="/dashboard">Dashboard</Link>

<button 
className="back-btn"
onClick={() => navigate(-1)}
>
⬅ Back
</button>

</div>

</nav>

);

}

export default Navbar;