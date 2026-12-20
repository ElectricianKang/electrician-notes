import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore, collection, getDocs, doc, addDoc, updateDoc, deleteDoc, Timestamp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { firebaseConfig, adminUid } from "./calendar-config.js";

const $ = id => document.getElementById(id);
const status = message => { $("calendar-status").textContent = message; };
const configured = !Object.values(firebaseConfig).some(v => String(v).startsWith("REPLACE_WITH_")) && !adminUid.startsWith("REPLACE_WITH_");
let auth, db, currentUser = null, admin = false, selected = null, events = [];
const perthFormatter = new Intl.DateTimeFormat("en-CA", {timeZone:"Australia/Perth",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
function perthLocal(date) {
  const p = Object.fromEntries(perthFormatter.formatToParts(date).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));
  return p.year+"-"+p.month+"-"+p.day+"T"+p.hour+":"+p.minute;
}
function parsePerth(value) {
  // Perth is UTC+08:00 year-round; datetime-local input has no timezone.
  return new Date(value+":00+08:00");
}
function errorMessage(e) { return e?.code ? "Operation failed ("+e.code+")." : "Operation failed. Please try again."; }
function viewEvent(item, visibility, id) {
  const d=item.data();
  return {id:visibility+":"+id,title:d.title,start:d.start.toDate(),end:d.end.toDate(),allDay:d.allDay,backgroundColor:visibility==="private"?"#b17b3b":"#298c6c",borderColor:visibility==="private"?"#b17b3b":"#298c6c",extendedProps:{visibility,category:d.category||"",description:d.description||""}};
}
async function loadEvents(){
  if(!configured) return;
  status("Loading events…");
  try {
    const publicSnap=await getDocs(collection(db,"publicEvents"));
    const list=publicSnap.docs.map(x=>viewEvent(x,"public",x.id));
    if(admin) {
      const privateSnap=await getDocs(collection(db,"privateEvents"));
      list.push(...privateSnap.docs.map(x=>viewEvent(x,"private",x.id)));
    }
    events=list;
    calendar.removeAllEvents();
    calendar.addEventSource(events);
    status(admin?"Admin mode · Public and private events":"Public events");
  } catch(e) {
    calendar.removeAllEvents();
    status("Unable to load events ("+(e.code||"network error")+").");
  }
}
const calendar=new FullCalendar.Calendar($("electrician-calendar"),{
  initialView:"dayGridMonth",timeZone:"Australia/Perth",height:"auto",
  headerToolbar:{left:"prev,next today",center:"title",right:"dayGridMonth,timeGridWeek,listMonth"},
  buttonText:{today:"Today",month:"Month",week:"Week",list:"List"},
  dateClick(info){if(admin) openEditor(null,info.dateStr);},
  eventClick(info){
    if(admin) openEditor(info.event);
    else {
      const p=info.event.extendedProps;
      const details=[info.event.title,p.category,p.description].filter(Boolean).join("\n");
      window.alert(details);
    }
  }
});
calendar.render();
function openEditor(event, dateStr){
  if(!admin)return;
  selected=event||null;
  $("calendar-event-form").reset();
  $("calendar-event-error").textContent="";
  $("calendar-event-heading").textContent=event?"Edit event":"Add event";
  $("calendar-delete").hidden=!event;
  const start=event?.start||new Date((dateStr||perthLocal(new Date()).slice(0,10))+"T09:00:00+08:00");
  const end=event?.end||new Date(start.getTime()+60*60*1000);
  $("event-title").value=event?.title||"";
  $("event-start").value=perthLocal(start);
  $("event-end").value=perthLocal(end);
  $("event-visibility").value=event?.extendedProps.visibility||"public";
  $("event-category").value=event?.extendedProps.category||"";
  $("event-description").value=event?.extendedProps.description||"";
  $("calendar-event-dialog").showModal();
}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.close).close()));
$("calendar-login").addEventListener("click",()=>{$("calendar-auth-error").textContent="";$("calendar-auth-dialog").showModal();});
$("calendar-logout").addEventListener("click",()=>signOut(auth).catch(e=>status(errorMessage(e))));
$("calendar-add").addEventListener("click",()=>openEditor());
$("calendar-auth-form").addEventListener("submit",async e=>{
  e.preventDefault();
  $("calendar-auth-error").textContent="";
  try {
    const credential=await signInWithEmailAndPassword(auth,$("calendar-email").value,$("calendar-password").value);
    if(credential.user.uid!==adminUid){await signOut(auth);throw {code:"auth/not-authorized"};}
    $("calendar-password").value="";
    $("calendar-auth-dialog").close();
  } catch(err){$("calendar-auth-error").textContent=errorMessage(err);}
});
$("calendar-event-form").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!admin)return;
  const start=parsePerth($("event-start").value),end=parsePerth($("event-end").value);
  if(!Number.isFinite(start.getTime())||!Number.isFinite(end.getTime())||end<=start){$("calendar-event-error").textContent="End must be after start.";return;}
  const visibility=$("event-visibility").value;
  const payload={title:$("event-title").value.trim(),start:Timestamp.fromDate(start),end:Timestamp.fromDate(end),allDay:false,visibility,category:$("event-category").value.trim(),description:$("event-description").value.trim()};
  if(!payload.title){$("calendar-event-error").textContent="Title is required.";return;}
  $("calendar-save").disabled=true;
  try {
    if(selected){
      const [oldVisibility,id]=selected.id.split(":");
      if(oldVisibility===visibility)await updateDoc(doc(db,visibility==="private"?"privateEvents":"publicEvents",id),payload);
      else {
        // Write the destination before deleting the source; an interrupted move may leave a duplicate.
        await addDoc(collection(db,visibility==="private"?"privateEvents":"publicEvents"),payload);
        await deleteDoc(doc(db,oldVisibility==="private"?"privateEvents":"publicEvents",id));
      }
    } else await addDoc(collection(db,visibility==="private"?"privateEvents":"publicEvents"),payload);
    $("calendar-event-dialog").close();
    await loadEvents();
  }catch(err){$("calendar-event-error").textContent=errorMessage(err);}
  finally{$("calendar-save").disabled=false;}
});
$("calendar-delete").addEventListener("click",async()=>{
  if(!admin||!selected||!window.confirm("Delete this event?"))return;
  const [visibility,id]=selected.id.split(":");
  try{await deleteDoc(doc(db,visibility==="private"?"privateEvents":"publicEvents",id));$("calendar-event-dialog").close();await loadEvents();}
  catch(err){$("calendar-event-error").textContent=errorMessage(err);}
});
if(!configured){
  status("Calendar setup required: configure Firebase to enable events and admin login.");
}else{
  try{
    const app=initializeApp(firebaseConfig);
    auth=getAuth(app);db=getFirestore(app);
    onAuthStateChanged(auth,async user=>{
      currentUser=user;
      admin=!!user&&user.uid===adminUid;
      $("calendar-login").hidden=admin;
      $("calendar-logout").hidden=!admin;
      $("calendar-add").hidden=!admin;
      $("private-legend").hidden=!admin;
      $("calendar-user").textContent=admin?"Administrator":"";
      if(user&&!admin){await signOut(auth);return;}
      await loadEvents();
    },err=>status(errorMessage(err)));
  }catch(e){status("Firebase initialization failed. Check configuration.");}
}
