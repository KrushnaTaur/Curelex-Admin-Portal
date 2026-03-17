let patients = [

{
id:1,
name:"Alice Johnson",
age:34,
lastVisit:"Mar 13 2026",
status:"Active"
},

{
id:2,
name:"Bob Williams",
age:52,
lastVisit:"Mar 12 2026",
status:"Active"
},

{
id:3,
name:"Clara Nguyen",
age:28,
lastVisit:"Mar 10 2026",
status:"Inactive"
},

{
id:4,
name:"David Kim",
age:45,
lastVisit:"Mar 9 2026",
status:"Active"
},

{
id:5,
name:"Eva Martinez",
age:61,
lastVisit:"Mar 8 2026",
status:"Active"
},

{
id:6,
name:"Frank Osei",
age:39,
lastVisit:"Feb 28 2026",
status:"Inactive"
}

]

document.getElementById("searchPatient").addEventListener("input",renderPatients)

function renderPatients(){

const search=document.getElementById("searchPatient").value.toLowerCase()

const table=document.getElementById("patientTable")

table.innerHTML=""

const filtered=patients.filter(p=>

p.name.toLowerCase().includes(search) ||

p.status.toLowerCase().includes(search)

)

if(filtered.length===0){

table.innerHTML=`

<tr>
<td colspan="4" style="text-align:center;padding:20px">
No patients found.
</td>
</tr>

`

return

}

filtered.forEach(p=>{

table.innerHTML+=`

<tr>

<td>${p.name}</td>

<td>${p.age}</td>

<td>${p.lastVisit}</td>

<td>
<span class="status ${p.status}">
${p.status}
</span>
</td>

</tr>

`

})

}

renderPatients()
