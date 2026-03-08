import React, { useState } from "react";
import {
LineChart,
Line,
BarChart,
Bar,
PieChart,
Pie,
Cell,
XAxis,
YAxis,
CartesianGrid,
Tooltip
} from "recharts";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import "../App.css";

function Reports(){

const [reportType,setReportType] = useState("daily");

/* ---------------- DATA ---------------- */

const reportData = {

daily:{

heart:[
{day:"Mon",rate:72},
{day:"Tue",rate:75},
{day:"Wed",rate:78}
],

temp:[
{day:"Mon",temp:36.5},
{day:"Tue",temp:36.7},
{day:"Wed",temp:36.6}
],

sleep:[
{day:"Mon",hours:6},
{day:"Tue",hours:7},
{day:"Wed",hours:8}
],

steps:[
{day:"Mon",count:4500},
{day:"Tue",count:6000},
{day:"Wed",count:7200}
],

water:[
{day:"Mon",glasses:6},
{day:"Tue",glasses:7},
{day:"Wed",glasses:8}
],

mood:[
{name:"Happy",value:2},
{name:"Neutral",value:1},
{name:"Sad",value:0}
]

},

weekly:{

heart:[
{day:"Week1",rate:74},
{day:"Week2",rate:77},
{day:"Week3",rate:79}
],

temp:[
{day:"Week1",temp:36.6},
{day:"Week2",temp:36.8},
{day:"Week3",temp:37.0}
],

sleep:[
{day:"Week1",hours:7},
{day:"Week2",hours:6},
{day:"Week3",hours:8}
],

steps:[
{day:"Week1",count:30000},
{day:"Week2",count:35000},
{day:"Week3",count:40000}
],

water:[
{day:"Week1",glasses:45},
{day:"Week2",glasses:48},
{day:"Week3",glasses:50}
],

mood:[
{name:"Happy",value:4},
{name:"Neutral",value:2},
{name:"Sad",value:1}
]

},

monthly:{

heart:[
{day:"Jan",rate:76},
{day:"Feb",rate:78},
{day:"Mar",rate:80}
],

temp:[
{day:"Jan",temp:36.6},
{day:"Feb",temp:36.7},
{day:"Mar",temp:36.8}
],

sleep:[
{day:"Jan",hours:7},
{day:"Feb",hours:6},
{day:"Mar",hours:8}
],

steps:[
{day:"Jan",count:120000},
{day:"Feb",count:130000},
{day:"Mar",count:150000}
],

water:[
{day:"Jan",glasses:200},
{day:"Feb",glasses:210},
{day:"Mar",glasses:230}
],

mood:[
{name:"Happy",value:10},
{name:"Neutral",value:5},
{name:"Sad",value:2}
]

}

};

/* -------- SELECT DATA -------- */

const data = reportData[reportType];

/* -------- PDF DOWNLOAD -------- */

const downloadPDF = () => {

const input = document.getElementById("report-content");

html2canvas(input).then((canvas)=>{

const imgData = canvas.toDataURL("image/png");

const pdf = new jsPDF("p","mm","a4");

const imgWidth = 190;
const imgHeight = canvas.height * imgWidth / canvas.width;

pdf.addImage(imgData,"PNG",10,10,imgWidth,imgHeight);

pdf.save("Health_Report.pdf");

});

};

/* -------- UI -------- */

return(

<div className="reports-page">

<h1>Health Reports</h1>

{/* Buttons */}

<div className="report-buttons">

<button onClick={()=>setReportType("daily")}>Daily</button>
<button onClick={()=>setReportType("weekly")}>Weekly</button>
<button onClick={()=>setReportType("monthly")}>Monthly</button>

</div>


<div className="reports-container">

{/* HEART RATE */}

<div className="chart-card">

<h3>❤️ Heart Rate</h3>

<LineChart width={350} height={220} data={data.heart}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>
<Line type="monotone" dataKey="rate" stroke="#ff4d4d"/>
</LineChart>

</div>


{/* TEMPERATURE */}

<div className="chart-card">

<h3>🌡 Body Temperature</h3>

<LineChart width={350} height={220} data={data.temp}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>
<Line type="monotone" dataKey="temp" stroke="#ff9f43"/>
</LineChart>

</div>


{/* SLEEP */}

<div className="chart-card">

<h3>😴 Sleep Hours</h3>

<BarChart width={350} height={220} data={data.sleep}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="hours" fill="#6c63ff"/>
</BarChart>

</div>


{/* STEPS */}

<div className="chart-card">

<h3>👣 Steps Walked</h3>

<BarChart width={350} height={220} data={data.steps}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="count" fill="#20c997"/>
</BarChart>

</div>


{/* WATER */}

<div className="chart-card">

<h3>💧 Water Intake</h3>

<BarChart width={350} height={220} data={data.water}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="glasses" fill="#3498db"/>
</BarChart>

</div>


{/* MOOD */}

<div className="chart-card">

<h3>😊 Mood Distribution</h3>

<PieChart width={300} height={220}>

<Pie
data={data.mood}
dataKey="value"
cx="50%"
cy="50%"
outerRadius={80}
label
>

{data.mood.map((entry,index)=>(
<Cell key={index} fill={["#6c63ff","#ff9f43","#2ecc71"][index]} />
))}

</Pie>

<Tooltip/>

</PieChart>

</div>

</div>


{/* A4 REPORT */}

<div id="report-content" className="a4-report">

<h2>Smart Health Monitoring Report</h2>

<p><b>Name:</b> User</p>

<p><b>Date:</b> {new Date().toLocaleDateString()}</p>

<p><b>Report Type:</b> {reportType}</p>

<hr/>

<p>Average Heart Rate: 76 bpm</p>
<p>Average Temperature: 36.7°C</p>
<p>Average Sleep: 7 hours</p>
<p>Total Steps: 7200</p>
<p>Water Intake: 8 glasses</p>
<p>Mood Status: Happy</p>

<hr/>

<p>Health Status: Normal</p>

</div>

<button className="download-btn" onClick={downloadPDF}>
Download PDF
</button>

</div>

)

}

export default Reports;