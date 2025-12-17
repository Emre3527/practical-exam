/*
script.js
This file contains all JavaScript task logics.
Each task is selected dynamically based on the URL parameter.
*/

// ================= GET TASK NUMBER =================
var params = new URLSearchParams(window.location.search);
var taskNo = Number(params.get("task"));

// ================= HTML ELEMENTS =================
var titleEl = document.getElementById("taskTitle");
var descEl = document.getElementById("taskDesc");
var inputEl = document.getElementById("taskInput");
var outputEl = document.getElementById("taskOutput");

var arraySection = document.getElementById("arraySection");
var arrayDisplay = document.getElementById("arrayDisplay");
var arithmeticSection = document.getElementById("arithmeticSection");

var signupForm = document.getElementById("signupForm");
var countForm = document.getElementById("countForm");
var personForm = document.getElementById("personForm");

// ================= GLOBAL VARIABLES =================
var createdPerson = null;        // Task 27 → used in Task 28
var stopwatchTimer = null;       // Task 29
var stopwatchSeconds = 0;        // Task 29
var clockTimer = null;           // Task 30

// ================= TASK DEFINITIONS =================
var tasks = {

  1:{title:"Reverse String",description:"Reverses a string.",
    run:v=>v.split("").reverse().join("")},

  2:{title:"Extract Characters",description:"Extracts 3rd and 4th characters.",
    run:v=>v.length<4?"Too short":v[2]+v[3]},

  3:{title:"Longest Word",description:"Finds the longest word.",
    run:v=>v.split(" ").reduce((a,b)=>b.length>a.length?b:a,"")},

  4:{title:"Lowercase",description:"Converts to lowercase.",run:v=>v.toLowerCase()},
  5:{title:"Uppercase",description:"Converts to uppercase.",run:v=>v.toUpperCase()},

  6:{title:"Count Special Symbols",description:"Counts special symbols.",
    run:v=>{
      let c=0;
      for(let ch of v){
        if(!(/[a-zA-Z0-9]/.test(ch))) c++;
      }
      return "Number of special symbols: "+c;
    }},

  7:{title:"Create Array",description:"Creates array from input.",
    run:v=>"Array: "+v.split(",").join(", ")},

  8:{title:"Third Element",description:"Finds third element.",
    run:v=>{let a=v.split(",");return a.length<3?"Not enough elements":"Third element: "+a[2];}},

  9:{title:"Last Element",description:"Finds last element.",
    run:v=>{let a=v.split(",");return "Last element: "+a[a.length-1];}},

  10:{title:"10th Character",description:"Finds 10th character.",
    run:v=>v.length<10?"Too short":v[9]},

  11:{title:"Double Array",description:"Doubles array numbers.",
    run:v=>v.split(",").map(n=>n*2).join(", ")},

  12:{title:"Sort Descending",description:"Sorts numbers descending.",
    run:v=>v.split(",").map(Number).sort((a,b)=>b-a).join(", ")},

  13:{title:"Insert Array Element",description:"Insert element into array.",
    run:v=>{
      let a=[10,20,30,40,50];
      arrayDisplay.innerText="Before: "+a.join(", ");
      a.splice(2,0,v);
      return "After: "+a.join(", ");
    }},

  14:{title:"Delete Array Element",description:"Delete element from array.",
    run:v=>{
      let a=[10,20,30,40,50];
      arrayDisplay.innerText="Before: "+a.join(", ");
      let i=Number(v);
      if(i<0||i>=a.length) return "Invalid index";
      a.splice(i,1);
      return "After: "+a.join(", ");
    }},

  15:{title:"Arithmetic Operations",description:"Select arithmetic operation.",
    run:()=>{
      let a=+num1.value, b=+num2.value;
      if(operation.value==="add") return a+b;
      if(operation.value==="sub") return a-b;
      if(operation.value==="mul") return a*b;
      if(operation.value==="div") return b===0?"Error":a/b;
    }},

  16:{title:"Add Numbers",description:"Adds two numbers.",
    run:()=>+num1.value + +num2.value},

  17:{title:"Multiply Numbers",description:"Multiplies two numbers.",
    run:()=>num1.value * num2.value},

  18:{title:"Divide Numbers",description:"Divides two numbers.",
    run:()=>num2.value==0?"Error":num1.value/num2.value},

  19:{title:"Even or Odd",description:"Checks even or odd.",
    run:v=>v%2===0?"Even":"Odd"},

  20:{title:"10 Digit Check",description:"Checks input length.",
    run:v=>v.length===10?"Valid":"Invalid"},

  21:{title:"Number or String",description:"Detects type.",
    run:v=>isNaN(v)?"String":"Number"},

  22:{title:"Email Validation",description:"Validates email.",
    run:v=>v.includes("@")&&v.includes(".")?"Valid":"Invalid"},

  23:{title:"Password Length",description:"Checks password length.",
    run:v=>v.length>=8?"Valid":"Too short"},

  24:{title:"Signup Form",description:"Signup with submit and reset.",
    run:()=> "Fill the form and click Submit."},

  25:{title:"Display Data",description:"Displays input.",
    run:v=>"You entered: "+v},

  26:{title:"Count Filled Fields",description:"Counts filled form fields.",
    run:()=> "Fill the form and click the button."},

  27:{title:"Create Person Object",description:"Creates a person object.",
    run:()=> "Fill the form and create person."},

  28:{title:"Person Card Layout",description:"Displays person in card layout.",
    run:()=>{
      if(!createdPerson) return "No person object found.";
      return `
        <div style="
          width:260px;
          padding:15px;
          border-radius:10px;
          background:#fff;
          box-shadow:0 4px 10px rgba(0,0,0,0.2);
        ">
          <h3>${createdPerson.name}</h3>
          <p><strong>Age:</strong> ${createdPerson.age}</p>
          <p><strong>City:</strong> ${createdPerson.city}</p>
        </div>`;
    }},

  29:{title:"Stopwatch",description:"Start, stop and reset stopwatch.",
    run:()=>`
      <button onclick="startStopwatch()">Start</button>
      <button onclick="stopStopwatch()">Stop</button>
      <button onclick="resetStopwatch()">Reset</button>
      <div style="margin-top:10px;font-size:20px;">
        ${formatTime(stopwatchSeconds)}
      </div>
    `},

  30:{title:"Live Clock",description:"Updates every second.",
    run:()=>{
      if(!clockTimer){
        clockTimer=setInterval(updateClock,1000);
      }
      return `<div id="clockDisplay" style="font-size:22px;"></div>`;
    }}
};

// ================= PAGE SETUP =================
titleEl.innerText="Task "+taskNo+": "+tasks[taskNo].title;
descEl.innerText=tasks[taskNo].description;

if(taskNo===13||taskNo===14) arraySection.style.display="block";
if([15,16,17,18].includes(taskNo)){
  inputEl.style.display="none";
  arithmeticSection.style.display="block";
}
if(taskNo===24){inputEl.style.display="none";signupForm.style.display="block";}
if(taskNo===26){inputEl.style.display="none";countForm.style.display="block";}
if(taskNo===27){inputEl.style.display="none";personForm.style.display="block";}

// ================= RUN TASK =================
function runTask(){
  let result=tasks[taskNo].run(inputEl.value);
  if([28,29,30].includes(taskNo)){
    outputEl.innerHTML=result;
  }else{
    outputEl.innerText=result;
  }
}

// ================= TASK 24 =================
function submitForm(){
  if(!signupName.value||!signupEmail.value||!signupPassword.value)
    outputEl.innerText="Fill all fields";
  else outputEl.innerText="Signup successful";
}
function resetForm(){outputEl.innerText="Form reset";}

// ================= TASK 26 =================
function countFields(){
  let c=0;
  if(cName.value)c++;
  if(cEmail.value)c++;
  if(cCity.value)c++;
  if(cPhone.value)c++;
  outputEl.innerText="Filled fields: "+c;
}

// ================= TASK 27 =================
function createPerson(){
  if(!pName.value||!pAge.value||!pCity.value){
    outputEl.innerText="Fill all fields";
    return;
  }
  createdPerson={
    name:pName.value,
    age:pAge.value,
    city:pCity.value
  };
  outputEl.innerText="Person object created successfully.";
}

// ================= TASK 29 =================
function startStopwatch(){
  if(stopwatchTimer) return;
  stopwatchTimer=setInterval(()=>{
    stopwatchSeconds++;
    outputEl.innerHTML=tasks[29].run();
  },1000);
}
function stopStopwatch(){
  clearInterval(stopwatchTimer);
  stopwatchTimer=null;
}
function resetStopwatch(){
  stopStopwatch();
  stopwatchSeconds=0;
  outputEl.innerHTML=tasks[29].run();
}
function formatTime(sec){
  let m=Math.floor(sec/60);
  let s=sec%60;
  return m.toString().padStart(2,"0")+":"+s.toString().padStart(2,"0");
}

// ================= TASK 30 =================
function updateClock(){
  let el=document.getElementById("clockDisplay");
  if(el) el.innerText=new Date().toLocaleTimeString();
}
