import React from "react";
import "../App.css";
import { Line } from "react-chartjs-2";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
Title,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
Title,
Tooltip,
Legend
);

function HealthAlerts(){

// Hardcoded health data (later from backend)
const healthData={
heartRate:105,
temperature:38.5,
sleep:4,
steps:2000,
water:3
};

// Risk calculation (simple demo logic)
let risk=0;

if(healthData.heartRate>100) risk+=25;
if(healthData.temperature>38) risk+=25;
if(healthData.sleep<5) risk+=20;
if(healthData.steps<3000) risk+=15;
if(healthData.water<5) risk+=15;

let status="Normal";

if(risk>60){
status="Critical";
}else if(risk>30){
status="Warning";
}

// Risk graph data
const riskData={
labels:["Morning","Afternoon","Evening","Night"],
datasets:[
{
label:"Health Risk %",
data:[20,35,50,risk],
borderColor:"red",
backgroundColor:"rgba(255,0,0,0.2)"
}
]
};

return(

<div className="alerts-page">

<h1>Health Alerts</h1>

{/* Health Status */}
<div className="alert-status">

<h2>Current Status</h2>

<p className="status-text">
Status: <b>{status}</b>
</p>

<p>
Risk Percentage: <b>{risk}%</b>
</p>

</div>


{/* Risk Graph */}
<div className="risk-graph">

<h2>Health Risk Trend</h2>

<Line data={riskData}/>

</div>


{/* Alerts */}
<div className="alerts-box">

<h2>Detected Alerts</h2>

<ul>

{healthData.heartRate>100 && (
<li>⚠ High Heart Rate Detected</li>
)}

{healthData.temperature>38 && (
<li>⚠ High Body Temperature (Fever)</li>
)}

{healthData.sleep<5 && (
<li>⚠ Low Sleep Duration</li>
)}

{healthData.steps<3000 && (
<li>⚠ Low Physical Activity</li>
)}

{healthData.water<5 && (
<li>⚠ Low Water Intake</li>
)}

</ul>

</div>


{/* Precautions */}
<div className="precautions">

<h2>Recommended Precautions</h2>

<ul>

{healthData.heartRate>100 && (
<li>🧘 Rest and avoid heavy activity</li>
)}

{healthData.temperature>38 && (
<li>💊 Take fever medication and consult doctor</li>
)}

{healthData.sleep<5 && (
<li>😴 Try to sleep at least 7-8 hours</li>
)}

{healthData.water<5 && (
<li>💧 Drink more water</li>
)}

{healthData.steps<3000 && (
<li>🚶 Take a short walk or light exercise</li>
)}

</ul>

</div>


{/* Emergency Contact */}
<div className="emergency-box">

<h2>Emergency Contact</h2>

<p>If status becomes <b>Critical</b>, notification will be sent to:</p>

<ul>

<li>📞 Primary Contact: +91 9876543210</li>

<li>🚑 Emergency Contact: +91 9999999999</li>

</ul>

<button className="alert-btn">
Send Alert Message
</button>

</div>

</div>

);

}

export default HealthAlerts;