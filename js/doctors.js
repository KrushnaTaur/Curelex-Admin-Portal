let doctors = [

{
id:1,
name:"Dr Lena Müller",
specialization:"Dermatology",
status:"Active"
},

{
id:2,
name:"Dr Sarah Chen",
specialization:"Cardiology",
status:"Active"
},

{
id:3,
name:"Dr James Okoro",
specialization:"Neurology",
status:"Suspended"
},

{
id:4,
name:"Dr Priya Sharma",
specialization:"Pediatrics",
status:"Active"
},

{
id:5,
name:"Dr Marcus Webb",
specialization:"Orthopedics",
status:"Active"
},

{
id:6,
name:"Dr Tomás Rivera",
specialization:"Radiology",
status:"Suspended"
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

d.specialization.toLowerCase().includes(search)

return tabMatch && searchMatch

})

if(filtered.length===0){

table.innerHTML=`

<tr>

<td colspan="4" style="text-align:center;padding:20px">
No doctors found.
</td>

</tr>

`

return

}

filtered.forEach(d=>{

table.innerHTML+=`

<tr>

<td>${d.name}</td>

<td>${d.specialization}</td>

<td>
<span class="status ${d.status}">
${d.status}
</span>
</td>

<td>

<button class="view-btn">View</button>

</td>

</tr>

`

})

}

renderDoctors()
