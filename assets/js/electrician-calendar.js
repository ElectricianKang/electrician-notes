/* Public GitHub Pages UI toggle. NOT secure authentication; private data is public. */
(()=>{
"use strict";
const $=id=>document.getElementById(id);
const owner="ElectricianKang",repo="electrician-notes",branch="master",path="assets/data/calendar-events.json";
const raw="https://raw.githubusercontent.com/"+owner+"/"+repo+"/"+branch+"/"+path;
const expected="789cd9c73de7fd4867cc37edcd00a0f388f6da989b810cebbf9fcd26f45e7154";
let admin=sessionStorage.getItem("electrician-calendar-admin")==="yes",items=[],viewMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);
const status=s=>{$("cal-status").textContent=s;};
const fmt=new Intl.DateTimeFormat("en-CA",{timeZone:"Australia/Perth",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const local=d=>{const p=Object.fromEntries(fmt.formatToParts(d).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day+"T"+p.hour+":"+p.minute;};
function paint(){
 $("cal-login").hidden=admin;$("cal-logout").hidden=!admin;$("cal-private-legend").hidden=!admin;
 renderMonth();
 status(admin?"Admin view · Public + Private":"Public events");
}
function renderMonth(){
 const y=viewMonth.getFullYear(),m=viewMonth.getMonth();
 $("cal-month-title").textContent=new Intl.DateTimeFormat("en-AU",{month:"long",year:"numeric"}).format(viewMonth);
 const grid=$("electrician-calendar");grid.replaceChildren();
 const first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
 const count=Math.ceil((first+days)/7)*7;
 const visible=items.filter(x=>admin||x.visibility==="public");
 const today=local(new Date()).slice(0,10);
 for(let i=0;i<count;i++){
  const n=i-first+1,cell=document.createElement("div");
  cell.className="cal-day"+(n<1||n>days?" outside":"");
  if(n>=1&&n<=days){
   const key=y+"-"+String(m+1).padStart(2,"0")+"-"+String(n).padStart(2,"0");
   if(key===today)cell.classList.add("today");
   const num=document.createElement("div");num.className="cal-number";num.textContent=n;cell.append(num);
   const events=visible.filter(e=>e.start&&local(new Date(e.start)).slice(0,10)<=key&&local(new Date(e.end||e.start)).slice(0,10)>=key);
   for(const e of events.slice(0,4)){
    const b=document.createElement("button");b.type="button";b.className="cal-entry"+(e.visibility==="private"?" private":"");b.textContent=e.title;b.title=e.title;
    b.onclick=ev=>{ev.stopPropagation();alert([e.title,e.category,e.description].filter(Boolean).join("\\n"));};cell.append(b);
   }
   if(events.length>4){const more=document.createElement("div");more.className="cal-more";more.textContent="+"+(events.length-4)+" more";cell.append(more);}
   cell.onclick=()=>{if(events.length>4)alert(events.map(e=>e.title).join("\\n"));};
  }
  grid.append(cell);
 }
}
$("cal-prev").onclick=()=>{viewMonth=new Date(viewMonth.getFullYear(),viewMonth.getMonth()-1,1);renderMonth();};
$("cal-next").onclick=()=>{viewMonth=new Date(viewMonth.getFullYear(),viewMonth.getMonth()+1,1);renderMonth();};
$("cal-today").onclick=()=>{viewMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);renderMonth();};
async function load(){
 try{const r=await fetch(raw+"?v="+Date.now(),{cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);const data=await r.json();if(!Array.isArray(data))throw Error("Invalid event data");items=data;paint();}
 catch(e){status("Unable to load calendar: "+e.message);}
}
document.querySelectorAll("[data-close]").forEach(x=>x.onclick=()=>$(x.dataset.close).close());
$("cal-login").onclick=()=>$("cal-auth-dialog").showModal();
$("cal-logout").onclick=()=>{admin=false;sessionStorage.removeItem("electrician-calendar-admin");paint();};
$("cal-auth-form").onsubmit=async ev=>{
 ev.preventDefault();
 const value=$("cal-id").value+":"+$("cal-pass").value;
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value)))).map(x=>x.toString(16).padStart(2,"0")).join("");
 if(digest!==expected){$("cal-auth-error").textContent="Incorrect ID or password.";return;}
 admin=true;sessionStorage.setItem("electrician-calendar-admin","yes");$("cal-pass").value="";$("cal-auth-dialog").close();paint();
};
paint();
load();
})();
