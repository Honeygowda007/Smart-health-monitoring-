import React, { useState } from "react";
import "../App.css";

function Profile(){

const [editMode,setEditMode] = useState(false);

const [profilePic,setProfilePic] = useState(
"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
);

const [user,setUser] = useState({
username:"Shiva",
email:"user@email.com",
mobile:"9876543210",
dob:"2002-01-01",
gender:"",
height:"",
weight:"",
bloodGroup:"",
emergencyContact:"",
medicalCondition:""
});



const handleChange=(e)=>{
setUser({
...user,
[e.target.name]:e.target.value
})
};


const handleSave=()=>{
setEditMode(false);
alert("Profile Updated Successfully");
};

const handleImageUpload=(e)=>{
const file = e.target.files[0];
if(file){
setProfilePic(URL.createObjectURL(file));
}
};


return(

<div className="profile-page">

<h1>User Profile</h1>

<div className="profile-container">

{/* Profile Picture */}

<div className="profile-picture">

<img src={profilePic} alt="profile"/>

<input
type="file"
onChange={handleImageUpload}
/>

</div>

{/* Profile Details */}

<div className="profile-form">

<input
type="text"
name="username"
value={user.username}
disabled={!editMode}
onChange={handleChange}
/>

<input
type="email"
name="email"
value={user.email}
disabled={!editMode}
onChange={handleChange}
/>

<input
type="text"
name="mobile"
value={user.mobile}
disabled={!editMode}
onChange={handleChange}
/>

<input
type="date"
name="dob"
value={user.dob}
disabled={!editMode}
onChange={handleChange}
/>

<select
name="gender"
disabled={!editMode}
onChange={handleChange}
>
<option value="">Select Gender</option>
<option>Male</option>
<option>Female</option>
<option>Other</option>
</select>

<input
type="text"
name="height"
placeholder="Height (cm)"
disabled={!editMode}
onChange={handleChange}
/>

<input
type="text"
name="weight"
placeholder="Weight (kg)"
disabled={!editMode}
onChange={handleChange}
/>

<input
type="text"
name="bloodGroup"
placeholder="Blood Group"
disabled={!editMode}
onChange={handleChange}
/>

<input
type="text"
name="emergencyContact"
placeholder="Emergency Contact"
disabled={!editMode}
onChange={handleChange}
/>

<textarea
name="medicalCondition"
placeholder="Medical Conditions"
disabled={!editMode}
onChange={handleChange}
/>

{editMode ? (
<button onClick={handleSave}>Save Changes</button>
) : (
<button onClick={()=>setEditMode(true)}>Edit Profile</button>
)}

</div>

</div>

</div>

)

}

export default Profile