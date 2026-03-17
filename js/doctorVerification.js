let doctors = [

{
id:1,
name:"Dr Sarah Chen",
specialization:"Cardiology",
license:"MC-2024-8891",
status:"Pending",
email:"[s.chen@mail.com](mailto:s.chen@mail.com)",
date:"Mar 14 2026"
},

{
id:2,
name:"Dr James Okoro",
specialization:"Neurology",
license:"MC-2024-7723",
status:"Pending",
email:"[j.okoro@mail.com](mailto:j.okoro@mail.com)",
date:"Mar 13 2026"
},

{
id:3,
name:"Dr Priya Sharma",
specialization:"Pediatrics",
license:"MC-2024-6654",
status:"Pending",
email:"[p.sharma@mail.com](mailto:p.sharma@mail.com)",
date:"Mar 12 2026"
},

{
id:4,
name:"Dr Marcus Webb",
specialization:"Orthopedics",
license:"MC-2024-5512",
status:"Pending",
email:"[m.webb@mail.com](mailto:m.webb@mail.com)",
date:"Mar 12 2026"
},

{
id:5,
name:"Dr Lena Müller",
specialization:"Dermatology",
license:"MC-2024-4401",
status:"Approved",
email:"[l.muller@mail.com](mailto:l.muller@mail.com)",
date:"Mar 11 2026"
},

{
id:6,
name:"Dr Tomás Rivera",
specialization:"Radiology",
license:"MC-2024-3390",
status:"Rejected",
email:"[t.rivera@mail.com](mailto:t.rivera@mail.com)",
date:"Mar 10 2026"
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

<button onclick="approve(${d.id})" class="approve-btn">Approve</button> <button onclick="reject(${d.id})" class="reject-btn">Reject</button>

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

function approve(id){

doctors=doctors.map(d=>{

if(d.id===id){

d.status="Approved"

}

return d

})

renderDoctors()

}

function reject(id){

doctors=doctors.map(d=>{

if(d.id===id){

d.status="Rejected"

}

return d

})

renderDoctors()

}

renderDoctors()
