function updateClock(date,id){

const second=date.getSeconds();
const minute=date.getMinutes();
const hour=date.getHours();

document.getElementById("digital-"+id).innerHTML=

`${String(hour).padStart(2,"0")}:${String(minute).padStart(2,"0")}:${String(second).padStart(2,"0")}`;

document.getElementById("second-"+id).style.transform=
`translateX(-50%) rotate(${second*6}deg)`;

document.getElementById("minute-"+id).style.transform=
`translateX(-50%) rotate(${minute*6}deg)`;

document.getElementById("hour-"+id).style.transform=
`translateX(-50%) rotate(${hour*30+minute/2}deg)`;

}

function update(){

const now=new Date();

updateClock(new Date(now),"wib");

updateClock(new Date(now.getTime()+3600000),"wita");

updateClock(new Date(now.getTime()+7200000),"wit");

}

setInterval(update,1000);

update();
const branch=document.getElementById('branch');
const zoneText=document.getElementById('zoneText');
const live=document.getElementById('liveClock');
const body=document.getElementById('historyBody');
let current=null;
function zoneNow(){
 const n=new Date();
 let d=new Date(n);
 if(branch.value==='WITA')d=new Date(n.getTime()+3600000);
 if(branch.value==='WIT')d=new Date(n.getTime()+7200000);
 zoneText.textContent=branch.value;
 const t=[d.getHours(),d.getMinutes(),d.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':');
 live.textContent=t;
 return {d,t};
}
setInterval(zoneNow,1000);zoneNow();
branch.onchange=zoneNow;
document.getElementById('checkIn').onclick=()=>{
 const nm=document.getElementById('empName').value||'Karyawan';
 const {d,t}=zoneNow();
 const status=d.getHours()<8|| (d.getHours()==8&&d.getMinutes()==0)?'Tepat Waktu':'Terlambat';
 current={nm,zone:branch.value,cabang:branch.options[branch.selectedIndex].text,tin:t,status};
 document.getElementById('statusBox').innerHTML='✅ Masuk '+t+'<br>'+status;
};
document.getElementById('checkOut').onclick=()=>{
 if(!current)return alert('Lakukan presensi masuk dulu');
 const {t}=zoneNow();
 const tr=document.createElement('tr');
 tr.innerHTML=`<td>${current.nm}</td><td>${current.cabang}</td><td>${current.zone}</td><td>${current.tin}</td><td>${t}</td><td>${current.status}</td>`;
 body.prepend(tr);
 document.getElementById('statusBox').innerHTML='🎉 Presensi selesai';
 current=null;
};
