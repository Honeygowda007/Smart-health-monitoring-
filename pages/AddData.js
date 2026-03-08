import React, { useState } from "react";
import "../App.css";

function AddData(){

const [data,setData] = useState({
date:"",
heartRate:"",
temperature:"",
sleep:"",
steps:"",
water:"",
mood:""
});

const handleChange=(e)=>{
setData({
...data,
[e.target.name]:e.target.value
});
};

const handleSubmit=(e)=>{
e.preventDefault();

console.log(data);

alert("Health Data Saved Successfully");

setData({
date:"",
heartRate:"",
temperature:"",
sleep:"",
steps:"",
water:"",
mood:""
});
};

return(

<div className="adddata-page">

<h1>Add Health Data</h1>

<form className="adddata-form" onSubmit={handleSubmit}>

<label>Date</label>
<input
type="date"
name="date"
value={data.date}
onChange={handleChange}
required
/>

<label>Heart Rate (bpm)</label>
<input
type="number"
name="heartRate"
placeholder="Enter Heart Rate"
value={data.heartRate}
onChange={handleChange}
required
/>

<label>Body Temperature (°C)</label>
<input
type="number"
step="0.1"
name="temperature"
placeholder="Enter Temperature"
value={data.temperature}
onChange={handleChange}
required
/>

<label>Sleep Hours</label>
<input
type="number"
name="sleep"
placeholder="Enter Sleep Hours"
value={data.sleep}
onChange={handleChange}
required
/>

<label>Steps Walked</label>
<input
type="number"
name="steps"
placeholder="Enter Steps Count"
value={data.steps}
onChange={handleChange}
required
/>

<label>Water Intake (Glasses)</label>
<input
type="number"
name="water"
placeholder="Enter Water Intake"
value={data.water}
onChange={handleChange}
required
/>

<label>Mood</label>
<select
name="mood"
value={data.mood}
onChange={handleChange}
required
>

<option value="">Select Mood</option>
<option>Happy</option>
<option>Neutral</option>
<option>Sad</option>
<option>Stressed</option>

</select>

<button type="submit">
Save Data
</button>

</form>

</div>

);

}

export default AddData;