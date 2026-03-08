import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Register() {

const [formData, setFormData] = useState({
username: "",
email: "",
dob: "",
mobile: "",
password: "",
confirmPassword: "",
secretQuestion: "",
secretAnswer: ""
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
});
};

const handleSubmit = (e) => {
e.preventDefault();
console.log(formData);
alert("Registration Successful (Frontend)");
};

return (

<div className="register-page">

<div className="register-container">

<h2>Create Account</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="username"
placeholder="Username"
onChange={handleChange}
required
/>

<input
type="email"
name="email"
placeholder="Email ID"
onChange={handleChange}
required
/>

<input
type="date"
name="dob"
onChange={handleChange}
required
/>

<input
type="tel"
name="mobile"
placeholder="Mobile Number"
onChange={handleChange}
required
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
required
/>

<input
type="password"
name="confirmPassword"
placeholder="Confirm Password"
onChange={handleChange}
required
/>

<select
name="secretQuestion"
onChange={handleChange}
required
>

<option value="">Select Secret Question</option>
<option value="pet">What is your first pet name?</option>
<option value="school">What is your school name?</option>
<option value="city">Which city were you born in?</option>
<option value="food">What is your favorite food?</option>

</select>

<input
type="text"
name="secretAnswer"
placeholder="Answer"
onChange={handleChange}
required
/>

<button type="submit">Register</button>

</form>

<p>
Already have an account? <Link to="/login">Login</Link>
</p>

</div>

</div>

);

}

export default Register;