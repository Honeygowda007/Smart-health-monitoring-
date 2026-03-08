import React from "react";
import { Link } from "react-router-dom";

function Login() {

return (

<div className="login-page">

<div className="login-container">

<h2>Login</h2>

<input type="email" placeholder="Enter Email"/>

<input type="password" placeholder="Enter Password"/>

<button>Login</button>

<div className="login-links">

<Link to="/forgot">Forgot Password?</Link>

<p>
New User? <Link to="/register">Register</Link>
</p>

</div>

</div>

</div>

)

}

export default Login;