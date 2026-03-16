const API = "http://localhost:3000";

async function register(){

const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

await fetch(API+"/students/register",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,email,password})
});

alert("Registration Successful");

}

async function login(){

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

const res=await fetch(API+"/students/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email,password})
});

const data=await res.json();

if(data._id){
localStorage.setItem("studentId",data._id);
window.location="courses.html";
}else{
alert("Login Failed");
}

}

async function loadCourses(){

const res=await fetch(API+"/courses");
const courses=await res.json();

const table=document.getElementById("courseTable");

courses.forEach(c=>{
table.innerHTML+=`
<tr>
<td>${c.courseName}</td>
<td>${c.instructor}</td>
<td>${c.credits}</td>
<td>
<button onclick="enroll('${c._id}')">Enroll</button>
</td>
</tr>`;
});

}

async function enroll(courseId){

const studentId=localStorage.getItem("studentId");

await fetch(API+"/enrollments",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({studentId,courseId})
});

alert("Course Enrolled");

}