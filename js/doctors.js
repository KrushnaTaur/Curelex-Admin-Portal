/*
=====================================================
DOCTOR MANAGEMENT MODULE

NOTE FOR BACKEND TEAM

Replace static doctor list with API response.

Suggested API:
GET /api/doctors
=====================================================
*/


// Sample doctors list
// TODO: Replace with backend API

const doctors = [

{
name:"Dr. Sarah Chen",
specialization:"Cardiology",
experience:"8 yrs",
status:"Active"
},

{
name:"Dr. James Okoro",
specialization:"Neurology",
experience:"5 yrs",
status:"Suspended"
},

{
name:"Dr. Priya Sharma",
specialization:"Pediatrics",
experience:"7 yrs",
status:"Active"
},

{
name:"Dr. Marcus Webb",
specialization:"Orthopedics",
experience:"10 yrs",
status:"Active"
},

{
name:"Dr. Lena Müller",
specialization:"Dermatology",
experience:"6 yrs",
status:"Suspended"
}

];

let currentTab="All";

function renderDoctors(){

const table=document.getElementById("doctorTable");
table.innerHTML="";

const search=document
.getElementById("searchDoctor")
.value
.toLowerCase();

doctors
.filter(doc=>{

const matchName=doc.name.toLowerCase().includes(search);
const matchTab=currentTab==="All" || doc.status===currentTab;

return matchName && matchTab;

})
.forEach(doc=>{

table.innerHTML+=`

<tr>

<td>${doc.name}</td>

<td>${doc.specialization}</td>

<td>${doc.experience}</td>

<td>
<span class="status ${doc.status}">
${doc.status}
</span>
</td>

<td>
<button class="view-btn">View</button>
</td>

</tr>

`;

});

}

function setTab(tab){

currentTab=tab;

document
.querySelectorAll(".tab")
.forEach(t=>t.classList.remove("active"));

event.target.classList.add("active");

renderDoctors();

}

document
.getElementById("searchDoctor")
.addEventListener("input",renderDoctors);

renderDoctors();