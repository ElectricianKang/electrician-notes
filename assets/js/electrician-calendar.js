/* Public GitHub Pages UI toggle. NOT secure authentication; private data is public. */
(()=>{
"use strict";
const $=id=>document.getElementById(id);
const owner="ElectricianKang",repo="electrician-notes",branch="master",path="assets/data/calendar-events.json";
const raw="https://raw.githubusercontent.com/"+owner+"/"+repo+"/"+branch+"/"+path;
const api="https://api.github.com/repos/"+owner+"/"+repo+"/contents/"+path;
const expected="789cd9c73de7fd4867cc37edcd00a0f388f6da989b810cebbf9fcd26f45e7154";
let admin=sessionStorage.getItem("electrician-calendar-admin")==="yes",items=[],selected=null,sha=null;
const status=s=>{$("cal-status").textContent=s;};
const fmt=new Intl.DateTimeFormat("en-CA",{timeZone:"Australia/Perth",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const local=d=>{const p=Object.fromEntries(fmt.formatToParts(d).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day+"T"+p.hour+":"+p.minute;};
const date=s=>new Date(s+":00+08:00");
const b64=s=>btoa(Array.from(new TextEncoder().encode(s),b=>String.fromCharCode(b)).join(""));
function paint(){
 $("cal-login").hidden=admin;$("cal-logout").hidden=!admin;$("cal-add").hidden=!admin;$("cal-private-legend").hidden=!admin;
 calendar.removeAllEvents();
 calendar.addEventSource(items.filter(x=>admin||x.visibility==="public").map(x=>({...x,backgroundColor:x.visibility==="private"?"#b17b3b":"#298c6c",borderColor:x.visibility==="private"?"#b17b3b":"#298c6c"})));
 status(admin?"Admin view · Public + Private":"Public events");
}
async function load(){
 try{const r=await fetch(raw+"?v="+Date.now(),{cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);const data=await r.json();if(!Array.isArray(data))throw Error("Invalid event data");items=data;paint();}
 catch(e){status("Unable to load calendar: "+e.message);}
}
const calendar=new FullCalendar.Calendar($("electrician-calendar"),{
 initialView:"dayGridMonth",timeZone:"Australia/Perth",height:"auto",dayMaxEvents:true,
 headerToolbar:{left:"prev,next today",center:"title",right:"dayGridMonth,timeGridWeek,listMonth"},
 dateClick:i=>{if(admin)edit(null,i.dateStr);},
 eventClick:i=>{if(admin)edit(i.event);else {const e=items.find(x=>x.id===i.event.id);if(e)alert([e.title,e.category,e.description].filter(Boolean).join("\n"));}}
});
calendar.render();
function edit(ev,day){
 if(!admin)return;
 selected=ev?.id||null;
 $("cal-event-form").reset();$("cal-event-error").textContent="";
 $("cal-event-heading").textContent=selected?"Edit event":"Add event";$("cal-delete").hidden=!selected;
 const e=items.find(x=>x.id===selected);
 const start=e?new Date(e.start):new Date((day||local(new Date()).slice(0,10))+"T09:00:00+08:00");
 $("cal-title").value=e?.title||"";$("cal-start").value=local(start);$("cal-end").value=local(e?new Date(e.end):new Date(start.getTime()+3600000));
 $("cal-visibility").value=e?.visibility||"public";$("cal-category").value=e?.category||"";$("cal-description").value=e?.description||"";
 $("cal-event-dialog").showModal();
}
document.querySelectorAll("[data-close]").forEach(x=>x.onclick=()=>$(x.dataset.close).close());
$("cal-login").onclick=()=>$("cal-auth-dialog").showModal();
$("cal-logout").onclick=()=>{admin=false;sessionStorage.removeItem("electrician-calendar-admin");paint();};
$("cal-add").onclick=()=>edit(null);
$("cal-auth-form").onsubmit=async ev=>{
 ev.preventDefault();
 const value=$("cal-id").value+":"+$("cal-pass").value;
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value)))).map(x=>x.toString(16).padStart(2,"0")).join("");
 if(digest!==expected){$("cal-auth-error").textContent="Incorrect ID or password.";return;}
 admin=true;sessionStorage.setItem("electrician-calendar-admin","yes");$("cal-pass").value="";$("cal-auth-dialog").close();paint();
};
async function save(next){
 // The UI password is not GitHub authorization. Require an independently issued fine-grained token.
 const token=prompt("Enter a GitHub fine-grained personal access token with Contents: Read and write permission for this repository. It is used for this save only and is not stored.");
 if(!token)throw Error("GitHub token required. No changes saved.");
 const headers={Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"};
 const current=await fetch(api+"?ref="+branch,{headers});
 if(!current.ok)throw Error("Cannot read GitHub file ("+current.status+"). Check token permissions.");
 const file=await current.json();
 const response=await fetch(api,{method:"PUT",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({message:"Update calendar events",content:b64(JSON.stringify(next,null,2)+"\n"),sha:file.sha,branch})});
 if(!response.ok)throw Error("GitHub save failed ("+response.status+"). Reload and try again.");
 items=next;paint();status("Saved to GitHub. Changes will appear on other devices after Pages refresh.");$("cal-event-dialog").close();
}
$("cal-event-form").onsubmit=async ev=>{
 ev.preventDefault();if(!admin)return;
 const start=date($("cal-start").value),end=date($("cal-end").value);
 if(!(end>start)){$("cal-event-error").textContent="End must be after start.";return;}
 const event={id:selected||crypto.randomUUID(),title:$("cal-title").value.trim(),start:start.toISOString(),end:end.toISOString(),visibility:$("cal-visibility").value,category:$("cal-category").value.trim(),description:$("cal-description").value.trim()};
 if(!event.title)return;
 $("cal-save").disabled=true;
 try{await save(selected?items.map(x=>x.id===selected?event:x):[...items,event]);}
 catch(e){$("cal-event-error").textContent=e.message;}
 finally{$("cal-save").disabled=false;}
};
$("cal-delete").onclick=async()=>{if(!admin||!selected||!confirm("Delete this event?"))return;try{await save(items.filter(x=>x.id!==selected));}catch(e){$("cal-event-error").textContent=e.message;}};
load();
})();
