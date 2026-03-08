import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard(){

const navigate = useNavigate();

return(

<div className="dashboard-layout">

{/* Sidebar */}

<div className="sidebar">

<h1 className="logo">HealthApp Dashboard</h1>

<ul>

<li><h2><Link to="/heart">Heart Rate Monitoring</Link></h2></li>

<li><h2><Link to="/temperature">Body Temperature</Link></h2></li>

<li><h2><Link to="/sleep">Sleep Monitoring</Link></h2></li>

<li><h2><Link to="/mood">Mood Detection</Link></h2></li>

<li><h2><Link to="/alerts">Health Alerts</Link></h2></li>

<li><h2><Link to="/adddata">Add Data</Link></h2></li>

<li><h2><Link to="/reports">Reports</Link></h2></li>

<li><h2><Link to="/profile">Profile</Link></h2></li>

<li><h2><Link to="/changepassword">Change Password</Link></h2></li>

</ul>

<div className="logout">
<button onClick={()=>navigate("/")}>Logout</button>
</div>

</div>

{/* Main Dashboard */}

<div className="dashboard-main">

<h1>Welcome User 👋</h1>

<div className="dashboard-container">

<div className="card" onClick={()=>navigate("/heart")}>
<h3>❤️ Heart Rate Monitoring</h3>
</div>

<div className="card" onClick={()=>navigate("/temperature")}>
<h3>🌡 Body Temperature</h3>
</div>

<div className="card" onClick={()=>navigate("/sleep")}>
<h3>😴 Sleep Monitoring</h3>
</div>

<div className="card" onClick={()=>navigate("/mood")}>
<h3>😊 Mood Detection</h3>
</div>

<div className="card" onClick={()=>navigate("/alerts")}>
<h3>🚨 Health Alerts</h3>
</div>

<div className="card" onClick={()=>navigate("/reports")}>
<h3>📊 Reports</h3>
</div>

<div className="card" onClick={()=>navigate("/adddata")}>
<h3>➕ Add Health Data</h3>
</div>

<div className="card" onClick={()=>navigate("/profile")}>
<h3>👤 Profile</h3>
</div>

</div>

</div>

</div>

)

}

export default Dashboard;