/*
=====================================================
CURELEX ADMIN DASHBOARD

NOTE FOR BACKEND TEAM
Replace static data with API responses.

Suggested API:
GET /api/dashboard/overview
GET /api/dashboard/recent-doctors
=====================================================
*/


/* ===============================
PATIENT ACTIVITY CHART
=============================== */

// Sample chart data
// TODO: Replace with API data

const patients=[420,380,510,470,590,620,680]
const newPatients=[85,72,110,95,130,142,158]

new Chart(document.getElementById("patientChart"),{

type:"line",

data:{

labels:["Jan","Feb","Mar","Apr","May","Jun","Jul"],

datasets:[

{
label:"Total Visits",
data:patients,
borderColor:"#2563eb",
tension:0.4
},

{
label:"New Patients",
data:newPatients,
borderColor:"#16a34a",
borderDash:[5,5],
tension:0.4
}

]

}

})


/* ===============================
RECENT DOCTOR APPLICATIONS TABLE
=============================== */

// TODO: Replace with API
// Example endpoint: GET /api/doctors/recent

const doctors=[

{ name:"Dr Sarah Chen", specialization:"Cardiology", license:"MC-2024-8891", status:"Pending", date:"Mar 14 2026"},
{ name:"Dr James Okoro", specialization:"Neurology", license:"MC-2024-7723", status:"Pending", date:"Mar 13 2026"},
{ name:"Dr Priya Sharma", specialization:"Pediatrics", license:"MC-2024-6654", status:"Approved", date:"Mar 12 2026"},
{ name:"Dr Marcus Webb", specialization:"Orthopedics", license:"MC-2024-5512", status:"Pending", date:"Mar 12 2026"},
{ name:"Dr Lena Müller", specialization:"Dermatology", license:"MC-2024-4401", status:"Approved", date:"Mar 11 2026"}

]

const table=document.getElementById("doctorTable")

doctors.forEach(d=>{

table.innerHTML+=`

<tr>

<td>${d.name}</td>
<td>${d.specialization}</td>
<td>${d.license}</td>
<td>${d.status}</td>
<td>${d.date}</td>

</tr>

`

})