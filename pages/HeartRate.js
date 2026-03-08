import React from "react";
import "../App.css";
import {Line} from "react-chartjs-2";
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

function HeartRate(){

const currentHeartRate = 78;

let status="Normal";

if(currentHeartRate>100){
status="High";
}
else if(currentHeartRate<60){
status="Low";
}

const data={
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[
{
label:"Heart Rate (BPM)",
data:[72,75,70,85,78,80,76],
borderColor:"red",
backgroundColor:"rgba(255,0,0,0.2)"
}
]
};

return(

<div className="health-page">

<h1>Heart Rate Monitoring</h1>

<div className="health-card">

<h2>Current Heart Rate</h2>

<p className="big-number">❤️ {currentHeartRate} BPM</p>

<p>Status: {status}</p>

</div>

<div className="health-card">

<h2>Weekly Heart Rate Trend</h2>

<Line data={data}/>

</div>

<div className="health-card">

<h2>Heart Health Insights</h2>

<p>
Normal heart rate range is 60 – 100 BPM.
Maintain regular exercise and reduce stress.
</p>

</div>

</div>

);

}

export default HeartRate;