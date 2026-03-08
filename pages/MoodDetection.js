import React, { useState } from "react";
import "../App.css";

function MoodDetection(){

const [text,setText] = useState("");
const [mood,setMood] = useState("");
const [stress,setStress] = useState(0);

const startListening = () => {

const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.lang="en-US";

recognition.start();

recognition.onresult=(event)=>{

const transcript = event.results[0][0].transcript;

setText(transcript);

detectMood(transcript);

};

};

const detectMood=(sentence)=>{

let moodResult="Neutral";
let stressLevel=20;

sentence = sentence.toLowerCase();

if(sentence.includes("happy") || sentence.includes("good") || sentence.includes("great")){
moodResult="Happy";
stressLevel=10;
}

else if(sentence.includes("sad") || sentence.includes("bad")){
moodResult="Sad";
stressLevel=60;
}

else if(sentence.includes("tired") || sentence.includes("stress") || sentence.includes("pressure")){
moodResult="Stressed";
stressLevel=80;
}

setMood(moodResult);
setStress(stressLevel);

};

return(

<div className="mood-page">

<h1>Mood Detection</h1>

{/* Question */}
<div className="question-box">

<h2>How are you feeling today?</h2>

<p>Please answer using your voice.</p>

<button onClick={startListening} className="voice-btn">

🎤 Start Speaking

</button>

</div>


{/* Voice Text */}
<div className="voice-text">

<h3>Your Response:</h3>

<p>{text}</p>

</div>


{/* Mood Result */}
<div className="mood-result">

<h2>Mood Result</h2>

<p>

Detected Mood: <b>{mood}</b>

</p>

<p>

Stress Level: <b>{stress}%</b>

</p>

</div>


{/* Recommendation */}
<div className="recommendation-box">

<h2>Recommendation</h2>

{mood==="Happy" && (
<p>😊 Keep maintaining your positive mood and stay active.</p>
)}

{mood==="Sad" && (
<p>🌿 Try relaxation, music, or talking to friends.</p>
)}

{mood==="Stressed" && (
<p>🧘 Practice meditation, deep breathing, and take rest.</p>
)}

{mood==="Neutral" && (
<p>🙂 Maintain a balanced lifestyle and stay hydrated.</p>
)}

</div>

</div>

);

}

export default MoodDetection;