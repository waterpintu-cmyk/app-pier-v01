// สลิปสรุปหลังบันทึก: วาดเป็นรูป PNG แล้วแชร์ไป LINE (Web Share) / บันทึกรูป / เปิด LINE พร้อมข้อความ
(function(){
const TOT=r=>r.electric_pax+r.express_pax;
function slipText(r){
  const dt=r.day_type==="holiday"?"วันหยุด":"วันทำงาน";
  return [`สรุปผู้โดยสารประจำวัน`,`${(window.S&&S.station&&S.station.name)||"ท่าเรือสถานีสะพานพระนั่งเกล้า"}`,`วันที่ ${fdate(r.log_date)} (${dt})`,
   `เรือไฟฟ้า ${num(r.electric_pax)} คน`,`เรือด่วน ${num(r.express_pax)} คน`,`รวม ${num(TOT(r))} คน`,
   `เร่งด่วนเช้า ${num(r.morning_peak)} / เย็น ${num(r.evening_peak)}`,`HEAVEN GATE ${num(r.heaven_gate_rounds)} รอบ ${num(r.heaven_gate_pax)} คน`,
   r.note?`หมายเหตุ: ${r.note}`:null].filter(Boolean).join("\n");
}
const D=["ศูนย์","หนึ่ง","สอง","สาม","สี่","ห้า","หก","เจ็ด","แปด","เก้า"];
function thaiNum(n){ if(n===0) return "ศูนย์";
  const P=["","สิบ","ร้อย","พัน","หมื่น","แสน"]; const s=String(n); let o="";
  if(s.length>6) return String(n);
  for(let i=0;i<s.length;i++){const d=+s[i],p=s.length-i-1; if(!d) continue;
    if(p===1){o+=(d===1?"":d===2?"ยี่":D[d])+"สิบ"} else if(p===0){o+=(d===1&&s.length>1&&+s[i-1]>0?"เอ็ด":D[d])} else o+=D[d]+P[p]}
  return o}
const img=src=>new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src});
async function draw(r){
  const F='"ReportThai","Itim",sans-serif', NAVY="#1b1250", LINE="#b9b4d6";
  try{await Promise.all([document.fonts.load('700 30px ReportThai'),document.fonts.load('400 30px ReportThai')])}catch(e){}
  const [lg1,lg2]=await Promise.all([img("logo-smart.png"),img("logo-mrta.png")]);
  const W=720, items=[["เรือไฟฟ้า",r.electric_pax],["เรือด่วน",r.express_pax],["เร่งด่วนเช้า",r.morning_peak],["เร่งด่วนเย็น",r.evening_peak]];
  const hg=r.heaven_gate_rounds>0||r.heaven_gate_pax>0;
  const H=1020+(r.note?70:0), k=2, c=document.createElement("canvas");
  c.width=W*k;c.height=H*k;const x=c.getContext("2d");x.scale(k,k);
  const txt=(t,X,Y,px,al,col,w)=>{x.textAlign=al;x.fillStyle=col||"#222";x.font=`${w||400} ${px}px ${F}`;x.fillText(t,X,Y)};
  const box=(X,Y,w,h,fill,stroke)=>{if(fill){x.fillStyle=fill;x.fillRect(X,Y,w,h)}if(stroke){x.strokeStyle=stroke;x.lineWidth=1.5;x.strokeRect(X,Y,w,h)}};
  x.fillStyle="#e9e6f5";x.fillRect(0,0,W,H);                       // พื้นหลังโต๊ะ
  const M=22, PW=W-2*M; x.shadowColor="rgba(0,0,0,.18)";x.shadowBlur=14;x.fillStyle="#fff";x.fillRect(M,M,PW,H-2*M);x.shadowBlur=0;
  const L=M+24, R=W-M-24;
  // ส่วนหัว
  box(M,M,PW,10,NAVY);
  if(lg1) x.drawImage(lg1,L,M+30,70,70*lg1.height/lg1.width);
  if(lg2) x.drawImage(lg2,R-86,M+36,86,86*lg2.height/lg2.width);
  txt("ใบสรุปสถิติผู้โดยสารประจำวัน",W/2,M+66,31,"center",NAVY,700);
  txt((window.S&&S.station&&S.station.name)||"ท่าเรือสถานีสะพานพระนั่งเกล้า",W/2,M+100,21,"center","#444");
  txt("Smart Terminal Corporation Co., Ltd.",W/2,M+126,15,"center","#888");
  // เลขที่ + วันที่
  const no="SP-"+r.log_date.replace(/-/g,"");
  let y=M+152; x.strokeStyle=NAVY;x.lineWidth=2;x.beginPath();x.moveTo(L,y);x.lineTo(R,y);x.stroke(); y+=14;
  const cw=(R-L)/2-6;
  box(L,y,cw,76,"#f4f2fb",LINE); box(L+cw+12,y,cw,76,"#f4f2fb",LINE);
  txt("วันที่ให้บริการ",L+14,y+26,16,"left","#777"); txt(fdate(r.log_date),L+14,y+60,28,"left",NAVY,700);
  txt("เลขที่เอกสาร",L+cw+26,y+26,16,"left","#777"); txt(no,L+cw+26,y+60,26,"left",NAVY,700);
  y+=92; box(L,y,cw,64,"#f4f2fb",LINE); box(L+cw+12,y,cw,64,"#f4f2fb",LINE);
  txt("ประเภทวัน",L+14,y+24,16,"left","#777"); txt(r.day_type==="holiday"?"วันหยุด":"วันทำงาน",L+14,y+52,22,"left","#222",700);
  const n=new Date(Date.now()+(7*60+new Date().getTimezoneOffset())*60000),p=v=>String(v).padStart(2,"0");
  txt("ออกเอกสาร",L+cw+26,y+24,16,"left","#777"); txt(`${n.getDate()}/${n.getMonth()+1}/${n.getFullYear()+543}  ${p(n.getHours())}:${p(n.getMinutes())} น.`,L+cw+26,y+52,20,"left","#222",700);
  // ตารางรายการ
  y+=90; box(L,y,R-L,44,NAVY);
  txt("ลำดับ",L+14,y+30,19,"left","#fff",700); txt("รายการ",L+80,y+30,19,"left","#fff",700); txt("จำนวน (คน)",R-14,y+30,19,"right","#fff",700); y+=44;
  const row=(i,name,val,unit,strong)=>{ box(L,y,R-L,52,i%2?"#f7f6fc":"#fff"); x.strokeStyle=LINE;x.lineWidth=1;x.strokeRect(L,y,R-L,52);
    txt(String(i),L+14,y+34,22,"left","#666"); txt(name,L+80,y+34,23,"left","#222",strong?700:400); txt(val,R-14,y+34,24,"right","#111",700); y+=52};
  items.forEach((a,i)=>row(i+1,a[0],num(a[1]),""));
  row(5,"HEAVEN GATE ("+num(r.heaven_gate_rounds)+" รอบ)",num(r.heaven_gate_pax),"");
  // รวม
  const tot=r.electric_pax+r.express_pax; y+=14;
  box(L,y,R-L,96,NAVY); txt("รวมผู้โดยสารทั้งสิ้น",L+20,y+38,22,"left","#d9d4ff",700);
  txt("(เรือไฟฟ้า + เรือด่วน)",L+20,y+68,15,"left","#b9b4e8");
  txt(num(tot),R-96,y+66,52,"right","#fff",700); txt("คน",R-20,y+66,24,"right","#fff",700); y+=96;
  txt(`( ${thaiNum(tot)}คน )`,W/2,y+30,19,"center","#444"); y+=50;
  if(r.note){ box(L,y,R-L,54,"#fffbe9","#e2d8a4"); let t="หมายเหตุ: "+r.note;
    x.font=`400 19px ${F}`; while(x.measureText(t).width>R-L-28&&t.length>5)t=t.slice(0,-2); if(t!=="หมายเหตุ: "+r.note)t+="…";
    txt(t,L+14,y+34,19,"left","#554"); y+=70 }
  // เส้นปรุ
  y+=8; x.setLineDash([8,7]);x.strokeStyle="#999";x.lineWidth=1.5;x.beginPath();x.moveTo(M+6,y);x.lineTo(W-M-6,y);x.stroke();x.setLineDash([]);
  txt("✂",M+10,y+6,16,"left","#999");
  // ส่วนท้าย (ตอนล่าง): แท่งลวดลายจากเลขที่ + ข้อความ
  y+=28; let seed=0; for(const ch of no) seed=(seed*31+ch.charCodeAt(0))%100003;
  let bx=L; x.fillStyle="#222"; while(bx<L+250){ seed=(seed*1103515245+12345)%2147483648; const w=1+(seed>>8)%4; x.fillRect(bx,y,w,46); bx+=w+1+(seed>>12)%3 }
  txt(no,L,y+66,15,"left","#666");
  txt("ยอดผู้โดยสารวันที่ "+fdate(r.log_date),R,y+22,17,"right","#444");
  txt(num(tot)+" คน",R,y+54,28,"right",NAVY,700);
  txt("ออกโดยระบบ Smart Pier • ใช้เพื่อรายงานภายใน",W/2,H-M-14,14,"center","#999");
  return new Promise(res=>c.toBlob(res,"image/png"));
}
window.showSlip=async function(r){
  const old=document.getElementById("slipov");if(old)old.remove();
  const blob=await draw(r), url=URL.createObjectURL(blob), name=`slip-${r.log_date}.png`;
  const ov=document.createElement("div");ov.id="slipov";
  ov.style.cssText="position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.75);overflow:auto;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px";
  ov.innerHTML=`<img src="${url}" alt="สลิปสรุป" style="width:min(92vw,420px);border-radius:12px;background:#fff">
   <div style="display:flex;flex-direction:column;gap:8px;width:min(92vw,420px)">
   <button class="btn" id="slpLine" style="background:#06c755;color:#fff">ส่งไป LINE</button>
   <button class="btn alt" id="slpSave">บันทึกรูป</button>
   <button class="btn alt" id="slpClose">ปิด</button></div>`;
  document.body.appendChild(ov);
  const close=()=>{ov.remove();URL.revokeObjectURL(url)};
  ov.querySelector("#slpClose").onclick=close;
  ov.querySelector("#slpSave").onclick=()=>{const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()};
  ov.querySelector("#slpLine").onclick=async()=>{
    const file=new File([blob],name,{type:"image/png"});
    try{ if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:slipText(r)});return} }catch(e){ if(e&&e.name==="AbortError") return }
    // เครื่องที่แชร์รูปไม่ได้: เปิด LINE พร้อมข้อความสรุป (ส่งเป็นข้อความ ไม่มีรูป)
    location.href="https://line.me/R/msg/text/?"+encodeURIComponent(slipText(r));
  };
};
})();
