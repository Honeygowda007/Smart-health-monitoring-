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

function BodyTemperature(){

const temperature = 36.8;

let status="Normal";

if(temperature>38){
status="High Fever";
}
else if(temperature>37){
status="Mild Fever";
}

const data={
labels:["Morning","Afternoon","Evening","Night"],
datasets:[
{
label:"Body Temperature °C",
data:[36.5,37.0,36.8,36.7],
borderColor:"orange",
backgroundColor:"rgba(255,165,0,0.2)"
}
]
};

return(

<div className="health-page">

<h1>Body Temperature Monitoring</h1>

<div className="health-card">

<h2>Current Temperature</h2>

<p className="big-number">🌡 {temperature}°C</p>

<p>Status: {status}</p>

</div>

<div className="health-card">

<h2>Temperature Trend</h2>

<Line data={data}/>

</div>

<div className="health-card">

<h2>Health Advice</h2>

<p>
Normal body temperature is around 36–37°C.
Drink plenty of water and rest if temperature increases.
</p>

</div>

</div>

);

}

export default BodyTemperature;