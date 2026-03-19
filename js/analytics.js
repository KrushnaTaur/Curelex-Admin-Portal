/*
=====================================================
CURELEX ADMIN PORTAL
Patient Analytics Charts

NOTE FOR BACKEND TEAM
Currently this file uses static demo data.

Replace datasets with API responses.

Suggested APIs:
GET /api/analytics/patient-growth
GET /api/analytics/daily-visits
GET /api/analytics/age-distribution
GET /api/analytics/gender-distribution
GET /api/analytics/new-vs-returning
=====================================================
*/


/* ===============================
PATIENT GROWTH
=============================== */

new Chart(document.getElementById("growthChart"),{

type:"line",

data:{
labels:["Jan","Feb","Mar","Apr","May","Jun","Jul"],

datasets:[{
label:"Patients",

// TODO: Replace with backend API data
data:[3200,3400,3550,3700,3900,4050,4200],

borderColor:"#2563eb",
backgroundColor:"rgba(37,99,235,0.1)",
fill:true,
tension:0.4
}]

}

})


/* ===============================
DAILY ACTIVITY
=============================== */

new Chart(document.getElementById("dailyChart"),{

type:"bar",

data:{
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],

datasets:[{
label:"Visits",

// TODO: Replace with backend API data
data:[310,280,350,420,390,180,120],

backgroundColor:"#2563eb"
}]

}

})


/* ===============================
AGE DISTRIBUTION
=============================== */

new Chart(document.getElementById("ageChart"),{

type:"bar",

data:{
labels:["0-17","18-34","35-54","55-74","75+"],

datasets:[{
label:"Patients",

// TODO: Replace with backend data
data:[680,1120,1340,820,240],

backgroundColor:"#2563eb"
}]

},

options:{
indexAxis:"y"
}

})


/* ===============================
GENDER DISTRIBUTION
=============================== */

new Chart(document.getElementById("genderChart"),{

type:"pie",

data:{
labels:["Male","Female","Other"],

datasets:[{

// TODO: Replace with API
data:[48,44,8],

backgroundColor:[
"#2563eb",
"#ec4899",
"#f59e0b"
]

}]

}

})


/* ===============================
NEW VS RETURNING PATIENTS
=============================== */

new Chart(document.getElementById("returnChart"),{

type:"bar",

data:{
labels:["Jan","Feb","Mar","Apr","May","Jun","Jul"],

datasets:[

{
label:"New Patients",

// TODO: Replace with backend analytics
data:[85,72,110,95,130,142,158],

backgroundColor:"#2563eb"
},

{
label:"Returning",

// TODO: Replace with backend analytics
data:[335,308,400,375,460,478,522],

backgroundColor:"#16a34a"
}

]

}

})