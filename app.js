"use strict";
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TH = ["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
const MONTHS = ["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
const STATUS = {draft:"ฉบับร่าง",submitted:"ส่งตรวจแล้ว",returned:"ส่งกลับแก้ไข",approved:"อนุมัติแล้ว"};
const ROLE_TH = {admin:"ผู้ดูแลระบบ",manager:"ผู้จัดการท่าเรือ",assistant:"ผู้ช่วยผู้จัดการ",security:"รปภ.",cleaner:"พนักงานทำความสะอาด",hr:"ฝ่ายบุคคล",finance:"การเงิน/บัญชี",rfm_officer:"เจ้าหน้าที่ รฟม.",committee:"คณะกรรมการตรวจรับ"};
const bkk = () => new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Bangkok"}));
const ymd = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const fdate = s => { const [y,m,d] = s.split("-"); return `${+d} ${TH[m-1]} ${+y+543}`; };   // แสดงเป็น พ.ศ.
const sb = window.supabase.createClient(CFG.url, CFG.anonKey, {auth:{persistSession:true,autoRefreshToken:true}});
let S = {station:null, roles:[], period:{y:bkk().getFullYear(), m:bkk().getMonth()+1}};
try{const q=JSON.parse(localStorage.getItem("period")||"null");if(q&&q.y&&q.m>=1&&q.m<=12)S.period=q}catch(e){}
const has = (...r) => r.some(x => S.roles.includes(x));
const canWrite = () => has("admin","manager","assistant");

function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display="none",3200)}
function showErr(el,m){el.textContent=m;el.style.display="block"}
function dbMsg(e){  // แปลงข้อผิดพลาดฐานข้อมูลเป็นข้อความไทย (ไม่กลืนข้อผิดพลาด)
  if(!e) return "";
  if(e.code==="23505") return "มีรายการของวันนี้อยู่แล้ว ไม่บันทึกซ้ำ";
  if(e.code==="P0001"&&/report_locked/.test(e.message)) return "เดือนนี้ส่งตรวจ/อนุมัติแล้ว ต้องส่งกลับแก้ไขก่อน";
  if(e.code==="42501") return "ไม่มีสิทธิ์ทำรายการนี้";
  if(e.code==="23514") return "ข้อมูลไม่ผ่านเงื่อนไข (เช่น ยอดเช้า+เย็นต้องเท่ากับยอดรวมเรือ)";
  return "บันทึกไม่สำเร็จ: " + e.message;
}

// ---------- auth ----------
const loginEmail = v => (CFG.usernames && CFG.usernames[v.trim().toLowerCase()]) || v.trim();
$("#go").onclick = async () => {
  const x=$("#lerr"), email=loginEmail($("#em").value), pw=$("#pw").value;
  if(!/^\S+@\S+\.\S+$/.test(email)) return showErr(x,"ไม่รู้จักชื่อผู้ใช้นี้ หรืออีเมลไม่ถูกต้อง");
  if(!pw) return showErr(x,"กรอกรหัสผ่าน");
  $("#go").disabled=true; x.style.display="none";
  const {error} = await sb.auth.signInWithPassword({email,password:pw});
  $("#go").disabled=false;
  if(error) return showErr(x,"เข้าสู่ระบบไม่สำเร็จ ตรวจชื่อผู้ใช้และรหัสผ่าน");
  boot();
};
$("#forgot").onclick = async () => {
  const x=$("#lerr"), email=loginEmail($("#em").value);
  if(!/^\S+@\S+\.\S+$/.test(email)||/\.test$/.test(email)) return showErr(x,"รีเซ็ตรหัสผ่านต้องใช้อีเมลจริง บัญชีทดสอบให้ผู้ดูแลระบบเปลี่ยนรหัสให้");
  const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
  showErr(x, error ? "ส่งลิงก์ไม่สำเร็จ" : "ส่งลิงก์รีเซ็ตรหัสผ่านไปที่อีเมลแล้ว");
};

// ---------- โหมดสว่าง/มืด: อัตโนมัติ (ตามเครื่อง) → สว่าง → มืด → อัตโนมัติ ----------
const THEMES=["auto","light","dark"], TH_ICON={auto:"🌗",light:"☀️",dark:"🌙"}, TH_NAME={auto:"อัตโนมัติ (ตามเครื่อง)",light:"สว่าง",dark:"มืด"};
function curTheme(){try{const t=localStorage.getItem("theme");return THEMES.includes(t)?t:"auto"}catch(e){return "auto"}}
function applyTheme(t){
  const r=document.documentElement; if(t==="auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme",t);
  const dark=t==="dark"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);
  const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content=dark?"#0e0b24":"#1b2a6b";
  const b=$("#themebtn"); if(b){b.textContent=TH_ICON[t]; b.title="โหมด: "+TH_NAME[t]}
}
function initTheme(){
  applyTheme(curTheme());
  const b=$("#themebtn"); if(b) b.onclick=()=>{const n=THEMES[(THEMES.indexOf(curTheme())+1)%3]; try{localStorage.setItem("theme",n)}catch(e){} applyTheme(n); toast("โหมด: "+TH_NAME[n])};
  try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(curTheme()==="auto") applyTheme("auto")})}catch(e){}
}
initTheme();

async function boot(){
  const {data:{session}} = await sb.auth.getSession();
  if(!session) return;
  const {data,error} = await sb.from("station_members").select("role,station_id,stations(name_th)").eq("user_id",session.user.id).eq("active",true);
  if(error) return showErr($("#lerr"),dbMsg(error));
  if(!data.length){ await sb.auth.signOut(); return showErr($("#lerr"),"บัญชีนี้ยังไม่ได้รับสิทธิ์ใช้งาน ติดต่อผู้ดูแลระบบ"); }
  S.station = {id:data[0].station_id, name:data[0].stations.name_th};
  S.roles = data.filter(r=>r.station_id===S.station.id).map(r=>r.role);
  S.email = session.user.email;
  $("#login").style.display="none"; $("#shell").style.display="flex";
  $("#stn").textContent=S.station.name;
  go("home");
}

// ---------- screens ----------
const TABS=[["menu","▦","เมนู"],["home","🏠","ภาพรวม"],["add","＋","บันทึก"],["rep","📄","รายงาน"],["me","👤","ฉัน"]];
const TITLES={home:"ภาพรวม",menu:"เมนูทั้งหมด",add:"บันทึกสถิติผู้โดยสาร",rep:"รายงานประจำเดือน",me:"บัญชีและสิทธิ์",inc:"เหตุการณ์และความปลอดภัย",rdy:"ตรวจความพร้อมท่าเรือ",mnt:"เหตุขัดข้อง/ซ่อมบำรุง",fee:"ค่าธรรมเนียม/นำส่งรายได้",sch:"ตารางเรือ/คุณภาพบริการ",ppl:"บุคลากร/เวร/เข้าออก",cmp:"ปัญหา/ข้อร้องเรียน/ทรัพย์สิน",eqp:"ตรวจอุปกรณ์"};

// เลือกเดือน/ปีที่ดู (ค่าเริ่มต้น = เดือนปัจจุบัน) — จำค่าไว้ในเครื่องนี้เท่านั้น
function periodPicker(){
  const now=bkk().getFullYear(), ys=[now-1,now,now+1];
  const w=$("#who"); if(!w) return;
  w.innerHTML=`<select id="pm" aria-label="เดือน">${MONTHS.map((n,i)=>`<option value="${i+1}"${i+1===S.period.m?" selected":""}>${n}</option>`).join("")}</select>`+
    `<select id="py" aria-label="ปี">${ys.map(y=>`<option value="${y}"${y===S.period.y?" selected":""}>${y+543}</option>`).join("")}</select>`;
  const ch=()=>{S.period={y:+$("#py").value,m:+$("#pm").value};try{localStorage.setItem("period",JSON.stringify(S.period))}catch(e){}go(S.tab||"home")};
  $("#pm").onchange=ch; $("#py").onchange=ch;
}
function go(t){
  const tabs = TABS.filter(([k])=> k!=="add" || canWrite());
  $("#nav").innerHTML = tabs.map(([k,i,n])=>`<button class="${k===t?"on":""}" data-t="${k}"><b>${i}</b>${n}</button>`).join("");
  $("#nav").querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.t));
  $("#ttl").textContent = TITLES[t]||"";
  S.tab=t; periodPicker();
  $("#main").scrollTop=0; V[t]();
}
const num = v => v==null ? "–" : Number(v).toLocaleString("th");
const V = {
 async home(){
  $("#main").innerHTML = `<div class="card">กำลังโหลด…</div>`;
  const {data,error} = await sb.rpc("report_overview",{p_station:S.station.id,p_year:S.period.y,p_month:S.period.m});
  if(error) return $("#main").innerHTML=`<div class="card err">${esc(dbMsg(error))}</div>`;
  const p = data.passengers || {};
  $("#main").innerHTML = `
   <div class="card" style="background:linear-gradient(160deg,#1b2a6b,#5a2a8c);color:#fff"><small style="opacity:.75">ผู้โดยสารรวม (เรือไฟฟ้า + เรือด่วน)</small>
    <div style="font-size:30px;font-weight:700">${num(p.total_pax)}</div><small>บันทึกแล้ว ${data.days_recorded} วัน</small></div>
   <div class="grid2">
    <div class="card kpi"><b>${num(p.workday_avg_ceil)}</b><span>เฉลี่ยวันทำงาน (ปัดขึ้น ÷ ${p.workday_count ?? 0} วัน)</span></div>
    <div class="card kpi"><b>${num(p.holiday_avg_ceil)}</b><span>เฉลี่ยวันหยุด (ปัดขึ้น ÷ ${p.holiday_count ?? 0} วัน)</span></div>
    <div class="card kpi"><b>${num(data.incident_count)}</b><span>เหตุการณ์</span></div>
    <div class="card kpi"><b>${num(data.open_maintenance)}</b><span>งานซ่อมค้าง</span></div>
    <div class="card kpi"><b>${num(data.fee_total)}</b><span>ค่าธรรมเนียม (บาท)</span></div>
    <div class="card kpi"><b>${esc(STATUS[data.status]||"ยังไม่มีรายงาน")}</b><span>สถานะรายงาน</span></div></div>
   <p class="note">เรือ HEAVEN GATE นับแยกจากยอดเรือหลัก: ${num(p.heaven_gate_pax)} คน ${num(p.heaven_gate_rounds)} รอบ · ค่าเฉลี่ยปัดขึ้นอาจต่างจากรายงานเล่มก่อน</p>
   <h3 class="sec">รายการรายวัน</h3><div id="dl"><div class="card">กำลังโหลด…</div></div>`;
  const {y,m}=S.period, a=`${y}-${String(m).padStart(2,"0")}-01`, e=`${y}-${String(m).padStart(2,"0")}-${String(new Date(y,m,0).getDate()).padStart(2,"0")}`;
  const {data:L,error:le}=await sb.from("passenger_logs").select("*").eq("station_id",S.station.id).gte("log_date",a).lte("log_date",e).order("log_date");
  if(le) return $("#dl").innerHTML=`<div class="card err">${esc(dbMsg(le))}</div>`;
  $("#dl").innerHTML=(L&&L.length)?L.map(r=>`<button class="dayrow" data-id="${r.id}"><span><b>${fdate(r.log_date)}</b><small>${r.day_type==="holiday"?"วันหยุด":"วันทำงาน"}${r.note?" · "+esc(r.note):""}</small></span><span class="dtot">${num(r.electric_pax+r.express_pax)} คน ›</span></button>`).join(""):`<div class="card"><small>ยังไม่มีข้อมูลที่บันทึกในเดือนนี้</small></div>`;
  $("#dl").querySelectorAll(".dayrow").forEach(b=>b.onclick=()=>V.day(L.find(r=>r.id===b.dataset.id)));
 },
 day(r){
  const w=canWrite(), f=(id,l,k)=>`<div><label class="l" for="${id}">${l}</label><input class="in" id="${id}" type="number" inputmode="numeric" min="0" value="${r[k]??""}" ${w?"":"disabled"}></div>`;
  $("#main").scrollTop=0;
  $("#main").innerHTML=`<button class="btn alt" id="bk" style="margin:0 0 12px">‹ กลับ</button>
   <div class="card"><b style="font-size:18px">${fdate(r.log_date)}</b>
   <label class="l" for="ft">ประเภทวัน</label><select class="in" id="ft" ${w?"":"disabled"}><option value="workday">วันทำงาน</option><option value="holiday">วันหยุด</option></select>
   <div class="grid2">${f("fe","เรือไฟฟ้า (คน)","electric_pax")}${f("fx","เรือด่วน (คน)","express_pax")}${f("fm","เร่งด่วนเช้า","morning_peak")}${f("fv","เร่งด่วนเย็น","evening_peak")}${f("fhr","HEAVEN GATE (รอบ)","heaven_gate_rounds")}${f("fhp","HEAVEN GATE (คน)","heaven_gate_pax")}${f("fet","เที่ยวเรือไฟฟ้า (ถ้ามี)","electric_trips")}${f("fxt","เที่ยวเรือด่วน (ถ้ามี)","express_trips")}</div>
   <div class="err" id="r2"></div>
   <label class="l" for="fn">หมายเหตุ</label><input class="in" id="fn" value="${esc(r.note||"")}" ${w?"":"disabled"}>
   <button class="btn alt" id="slp" style="background:#06c755;color:#fff;margin-bottom:8px">สลิป / ส่งไป LINE</button>
   ${w?`<button class="btn" id="sv">บันทึกการแก้ไข</button>`:`<p class="note">ดูอย่างเดียว (ไม่มีสิทธิ์แก้ไข)</p>`}</div>`;
  $("#ft").value=r.day_type; $("#bk").onclick=()=>go("home");
  $("#slp").onclick=async()=>{try{await showSlip(r)}catch(e){toast("สร้างสลิปไม่สำเร็จ: "+e.message)}};
  if(w) $("#sv").onclick=async()=>{
   const v=id=>$(id).value, n=id=>v(id)===""?NaN:Number(v(id));
   const u={day_type:v("#ft"),electric_pax:n("#fe"),express_pax:n("#fx"),morning_peak:n("#fm"),evening_peak:n("#fv"),heaven_gate_rounds:n("#fhr"),heaven_gate_pax:n("#fhp"),electric_trips:v("#fet")===""?null:Number(v("#fet")),express_trips:v("#fxt")===""?null:Number(v("#fxt")),note:v("#fn").trim()||null};
   const ks=["electric_pax","express_pax","morning_peak","evening_peak","heaven_gate_rounds","heaven_gate_pax"];
   $("#r2").textContent="";
   if(ks.some(k=>!Number.isInteger(u[k])||u[k]<0)) return $("#r2").textContent="กรอกจำนวนเป็นเลขจำนวนเต็มตั้งแต่ 0 ขึ้นไปให้ครบ";
   if([u.electric_trips,u.express_trips].some(x=>x!==null&&(!Number.isInteger(x)||x<0))) return $("#r2").textContent="เที่ยวเรือต้องเป็นเลขจำนวนเต็มตั้งแต่ 0 ขึ้นไป (หรือเว้นว่าง)";
   if(u.day_type==="holiday"&&u.express_pax>0) return $("#r2").textContent="เรือด่วนไม่วิ่งวันหยุด ต้องเป็น 0";
   if(u.morning_peak+u.evening_peak!==u.electric_pax+u.express_pax) return $("#r2").textContent=`เช้า+เย็น (${u.morning_peak+u.evening_peak}) ต้องเท่ากับ ไฟฟ้า+เรือด่วน (${u.electric_pax+u.express_pax})`;
   const uSend={...u}; for(const k of ["electric_trips","express_trips"]) if(uSend[k]===null&&r[k]===undefined) delete uSend[k];
   $("#sv").disabled=true;
   const {error}=await sb.from("passenger_logs").update(uSend).eq("id",r.id);
   $("#sv").disabled=false;
   if(error) return toast(dbMsg(error));
   toast("บันทึกการแก้ไขแล้ว"); go("home"); try{await showSlip({...r,...u})}catch(e){toast("สร้างสลิปไม่สำเร็จ: "+e.message)}
  };
 },
 add(){
  const t = ymd(bkk());
  $("#main").innerHTML = `<div class="card">
   <label class="l" for="fd">วันที่</label><input class="in" id="fd" type="date" max="${t}" value="${t}"><div class="err" id="r1"></div>
   <label class="l" for="ft">ประเภทวัน</label><select class="in" id="ft"><option value="workday">วันทำงาน</option><option value="holiday">วันหยุด</option></select>
   <div class="grid2"><div><label class="l" for="fe">เรือไฟฟ้า (คน)</label><input class="in" id="fe" type="number" inputmode="numeric" min="0"></div>
   <div><label class="l" for="fx">เรือด่วน (คน)</label><input class="in" id="fx" type="number" inputmode="numeric" min="0" value="0"></div>
   <div><label class="l" for="fm">เร่งด่วนเช้า</label><input class="in" id="fm" type="number" inputmode="numeric" min="0"></div>
   <div><label class="l" for="fv">เร่งด่วนเย็น</label><input class="in" id="fv" type="number" inputmode="numeric" min="0"></div>
   <div><label class="l" for="fhr">HEAVEN GATE (รอบ)</label><input class="in" id="fhr" type="number" inputmode="numeric" min="0" value="0"></div>
   <div><label class="l" for="fhp">HEAVEN GATE (คน)</label><input class="in" id="fhp" type="number" inputmode="numeric" min="0" value="0"></div>
   <div><label class="l" for="fet">เที่ยวเรือไฟฟ้า (ถ้ามี)</label><input class="in" id="fet" type="number" inputmode="numeric" min="0"></div>
   <div><label class="l" for="fxt">เที่ยวเรือด่วน (ถ้ามี)</label><input class="in" id="fxt" type="number" inputmode="numeric" min="0"></div></div>
   <div class="err" id="r2"></div>
   <label class="l" for="fn">หมายเหตุ</label><input class="in" id="fn" placeholder="ถ้ามี">
   <button class="btn" id="sv">บันทึก</button></div>
   <p class="note">วันหยุดนักขัตฤกษ์ต้องเลือก "วันหยุด" เอง (ระบบเดาจากวันเสาร์–อาทิตย์เท่านั้น)</p>`;
  const guess=()=>{const d=new Date($("#fd").value+"T00:00:00").getDay(); $("#ft").value=(d===0||d===6)?"holiday":"workday"};
  $("#fd").onchange=guess; guess();
  $("#sv").onclick=savePassenger;
 },
 async rep(){
  const {y,m}=S.period;
  const {data:r,error}=await sb.from("monthly_reports").select("*").eq("station_id",S.station.id).eq("period_year",y).eq("period_month",m).maybeSingle();
  if(error) return $("#main").innerHTML=`<div class="card err">${esc(dbMsg(error))}</div>`;
  if(!r) return $("#main").innerHTML=`<div class="card"><p>ยังไม่มีรายงานเดือน ${MONTHS[m-1]} ${y+543}</p>
   ${canWrite()?`<button class="btn" id="mk">สร้างรายงานฉบับร่าง</button>`:""}</div>`, canWrite()&&($("#mk").onclick=async()=>{
     const {error:e}=await sb.from("monthly_reports").insert({station_id:S.station.id,period_year:y,period_month:m,status:"draft"});
     e?toast(dbMsg(e)):go("rep")});
  const order=["draft","submitted","approved"], cur=r.status==="returned"?"draft":r.status;
  const acts=[];
  if(has("manager","admin")&&(r.status==="draft"||r.status==="returned")) acts.push(["submitted","ส่งตรวจ"]);
  if(has("admin")&&r.status==="submitted") acts.push(["approved","อนุมัติ"]);
  if(has("admin","manager")&&r.status==="submitted") acts.push(["returned","ส่งกลับแก้ไข"]);
  if(has("admin")&&r.status==="approved") acts.push(["returned","เปิดแก้ไข (ส่งกลับ)"]);
  $("#main").innerHTML=`<div class="card"><div class="steps">${order.map(k=>`<button class="${k===cur?"on":""}" data-step="${k}">${STATUS[k]}</button>`).join("")}</div>
   <p class="note">กดที่สถานะเพื่อเปลี่ยน (เฉพาะผู้มีสิทธิ์): ผู้จัดการและผู้ดูแลระบบกด "ส่งตรวจแล้ว" ได้ · เฉพาะผู้ดูแลระบบกด "อนุมัติแล้ว"</p>
   <p class="note">สถานะ: ${esc(STATUS[r.status])} · รุ่นที่ ${r.revision}</p>
   ${acts.map(([to,l])=>`<button class="btn ${to==="returned"?"alt":""}" data-to="${to}">${l}</button>`).join("")}
   <button class="btn alt" id="pv">ดูตัวอย่าง/พิมพ์ PDF${r.status==="approved"?"":" (ฉบับร่าง)"}</button>
   ${r.status==="approved"&&has("admin")?`<button class="btn alt" id="up">อัปโหลด PDF ที่ส่งจริง (รุ่น ${r.revision})</button>`:""}</div>
   <p class="note">กดพิมพ์ แล้วเลือก "บันทึกเป็น PDF" (ตารางกว้างใช้กระดาษแนวนอนอัตโนมัติบน Chrome/Edge)</p>
   <p class="note">การอนุมัติในแอปไม่ใช่ลายเซ็นกรรมการ · กำหนดส่ง รฟม. ภายในวันที่ 10 ของเดือนถัดไป</p>`;
  const doTrans=async(to,btn)=>{
    let c=null; if(to==="returned"){ c=prompt("ระบุเหตุผลที่ส่งกลับ"); if(!c||!c.trim()) return; }
    else if(!confirm(to==="submitted"?"ยืนยันส่งรายงานเดือนนี้เพื่อตรวจ? (หลังส่งจะแก้ข้อมูลไม่ได้จนกว่าจะส่งกลับ)":"ยืนยันอนุมัติรายงานเดือนนี้?")) return;
    if(btn) btn.disabled=true;
    const {error:e}=await sb.rpc("transition_report",{p_report:r.id,p_to:to,p_comment:c});
    e?(toast(dbMsg(e)),btn&&(btn.disabled=false)):(toast("เปลี่ยนสถานะแล้ว"),go("rep"));
  };
  $("#main").querySelectorAll("[data-to]").forEach(b=>b.onclick=()=>doTrans(b.dataset.to,b));
  $("#main").querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{
    const k=b.dataset.step; if(k===cur) return toast("รายงานอยู่ในสถานะนี้แล้ว");
    const hit=acts.find(([to])=>k==="draft"?to==="returned":to===k);
    if(hit) return doTrans(hit[0],null);
    toast(k==="submitted"?(cur==="approved"?"อนุมัติแล้ว — ต้องให้ผู้ดูแลระบบเปิดแก้ไขก่อน":"เฉพาะผู้จัดการหรือผู้ดูแลระบบเท่านั้นที่ส่งตรวจได้"):k==="approved"?(cur==="draft"?"ต้องส่งตรวจก่อนจึงจะอนุมัติได้":"เฉพาะผู้ดูแลระบบเท่านั้นที่อนุมัติได้"):"ส่งกลับแก้ไขได้เฉพาะรายงานที่ส่งตรวจ/อนุมัติแล้ว โดยผู้จัดการหรือผู้ดูแลระบบ");
  });
  $("#pv").onclick=()=>printReport(r.status!=="approved");
  if($("#up")) $("#up").onclick=()=>uploadFinalPdf(r);
 },
 me(){
  $("#main").innerHTML=`<div class="card" style="margin-top:44px"><b>${esc(S.email)}</b>
   <p class="note">บทบาท: ${S.roles.map(r=>esc(ROLE_TH[r]||r)).join(", ")}</p></div>
   <div class="card" id="fpBox" style="margin:0 0 12px"></div><button class="btn alt" id="out">ออกจากระบบ</button><p class="muted" style="text-align:center;font-size:12px;margin-top:10px">เวอร์ชันแอป v61</p>`;
  if(window.fontPicker) fontPicker($("#fpBox"));
  $("#out").onclick=async()=>{await sb.auth.signOut();location.reload()};
 }
};
async function savePassenger(){
  const v=id=>$(id).value, n=id=>v(id)===""?NaN:Number(v(id));
  $("#r1").textContent=$("#r2").textContent="";
  const row={station_id:S.station.id,log_date:v("#fd"),day_type:v("#ft"),electric_pax:n("#fe"),express_pax:n("#fx"),
    morning_peak:n("#fm"),evening_peak:n("#fv"),heaven_gate_rounds:n("#fhr"),heaven_gate_pax:n("#fhp"),electric_trips:v("#fet")===""?null:Number(v("#fet")),express_trips:v("#fxt")===""?null:Number(v("#fxt")),note:v("#fn").trim()||null};
  for(const k of ["electric_trips","express_trips"]) if(row[k]===null) delete row[k];
  if(!row.log_date) return $("#r1").textContent="เลือกวันที่";
  if(row.log_date>ymd(bkk())) return $("#r1").textContent="วันที่ห้ามเป็นอนาคต";
  const f=["electric_pax","express_pax","morning_peak","evening_peak","heaven_gate_rounds","heaven_gate_pax"];
  if(f.some(k=>!Number.isInteger(row[k])||row[k]<0)) return $("#r2").textContent="กรอกจำนวนเป็นเลขจำนวนเต็มตั้งแต่ 0 ขึ้นไปให้ครบ";
  if([row.electric_trips,row.express_trips].some(x=>x!==null&&(!Number.isInteger(x)||x<0))) return $("#r2").textContent="เที่ยวเรือต้องเป็นเลขจำนวนเต็มตั้งแต่ 0 ขึ้นไป (หรือเว้นว่าง)";
  if(row.day_type==="holiday"&&row.express_pax>0) return $("#r2").textContent="เรือด่วนไม่วิ่งวันหยุด ต้องเป็น 0";
  if(row.morning_peak+row.evening_peak!==row.electric_pax+row.express_pax)
    return $("#r2").textContent=`เช้า+เย็น (${row.morning_peak+row.evening_peak}) ต้องเท่ากับ ไฟฟ้า+เรือด่วน (${row.electric_pax+row.express_pax})`;
  $("#sv").disabled=true;
  const {error}=await sb.from("passenger_logs").insert(row);
  $("#sv").disabled=false;
  if(error) return toast(dbMsg(error));     // ไม่ล้างฟอร์ม ข้อมูลที่กรอกไม่หาย
  toast("บันทึกแล้ว"); go("home"); try{await showSlip(row)}catch(e){toast("สร้างสลิปไม่สำเร็จ: "+e.message)}
}
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
boot();
