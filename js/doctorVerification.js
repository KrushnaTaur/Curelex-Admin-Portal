/*
=====================================================
DOCTOR VERIFICATION MODULE

NOTE FOR BACKEND TEAM

Replace static applications with API data.

Suggested APIs:
GET /api/doctor-applications
POST /api/doctors/approve
POST /api/doctors/reject
=====================================================
*/


let doctors = [

{
id:1,
name:"Dr Sarah Chen",
specialization:"Cardiology",
license:"MC-2024-8891",
status:"Pending",
email:"s.chen@mail.com",
date:"Mar 14 2026"
},

{
id:2,
name:"Dr James Okoro",
specialization:"Neurology",
license:"MC-2024-7723",
status:"Pending",
email:"j.okoro@mail.com",
date:"Mar 13 2026"
}

]

let currentTab="All"


function setTab(tab){

currentTab=tab

document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"))

event.target.classList.add("active")

renderDoctors()

}


document.getElementById("searchDoctor").addEventListener("input",renderDoctors)


function renderDoctors(){

const search=document.getElementById("searchDoctor").value.toLowerCase()

const table=document.getElementById("doctorTable")

table.innerHTML=""

const filtered=doctors.filter(d=>{

const tabMatch=currentTab==="All" || d.status===currentTab

const searchMatch=
d.name.toLowerCase().includes(search) ||
d.specialization.toLowerCase().includes(search) ||
d.license.toLowerCase().includes(search)

return tabMatch && searchMatch

})


filtered.forEach(d=>{

let actions="—"

if(d.status==="Pending"){

actions=`
<button class="approve-btn">Approve</button>
<button class="reject-btn">Reject</button>
`

}

table.innerHTML+=`

<tr>

<td>
<strong>${d.name}</strong>
<br>
<span class="small">${d.email}</span>
</td>

<td>${d.specialization}</td>
<td>${d.license}</td>
<td>${d.date}</td>

<td>
<span class="status ${d.status}">
${d.status}
</span>
</td>

<td>${actions}</td>

</tr>

`

})

}

renderDoctors()