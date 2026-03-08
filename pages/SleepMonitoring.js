import React from "react";
import "../App.css";
import {Bar} from "react-chartjs-2";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

function SleepMonitoring(){

const sleepHours = 6.5;

let status="Good";

if(sleepHours<6){
status="Poor";
}
else if(sleepHours<7){
status="Average";
}

const data={
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[
{
label:"Sleep Hours",
data:[7,6,5,8,6.5,7,8],
backgroundColor:"rgba(54,162,235,0.5)"
}
]
};

return(

<div className="health-page">

<h1>Sleep Monitoring</h1>

<div className="health-card">

<h2>Last Night Sleep</h2>

<p className="big-number">😴 {sleepHours} Hours</p>

<p>Sleep Quality: {status}</p>

</div>

<div className="health-card">

<h2>Weekly Sleep Pattern</h2>

<Bar data={data}/>

</div>

<div className="health-card">

<h2>Sleep Recommendation</h2>

<p>
Adults should sleep 7–8 hours daily.
Avoid screens before bedtime and maintain a consistent sleep schedule.
</p>

</div>

</div>

);

}

export default SleepMonitoring;