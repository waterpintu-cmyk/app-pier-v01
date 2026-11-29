// สลิปสรุปหลังบันทึก: วาดเป็นรูป PNG แล้วแชร์ไป LINE (Web Share) / บันทึกรูป / เปิด LINE พร้อมข้อความ
(function(){
const TOT=r=>r.electric_pax+r.express_pax;
function slipText(r){
  const [yy,mm,dd]=r.log_date.split("-"), t=v=>v==null?"–":num(v);
  return [`ปริมาณผู้ใช้บริการ${(window.S&&S.station&&S.station.name)||"ท่าเรือสถานีสะพานพระนั่งเกล้า"}`,`ประจำวันที่ ${dd}/${mm}/${String((+yy+543)%100).padStart(2,"0")}`,"",
   "ไทย สมายล์ โบ๊ท (Urban Line พระนั่งเกล้า-สาทร)",`ผู้ใช้บริการ ${t(r.electric_pax)} คน`,`เที่ยวเรือให้บริการ ${t(r.electric_trips)} เที่ยว`,"",
   "เรือด่วนเจ้าพระยา ธงเขียวเหลือง",`ผู้ใช้บริการ ${t(r.express_pax)} คน`,`เที่ยวเรือให้บริการ ${t(r.express_trips)} เที่ยว`,"",
   "เรือชนิดอื่นๆ",`ผู้ใช้บริการ ${t(r.heaven_gate_pax)} คน`,`เที่ยวเรือให้บริการ ${t(r.heaven_gate_rounds)} เที่ยว`,
   r.note?`\nหมายเหตุ: ${r.note}`:null,"","จัดทำโดย SMART TERMINAL"].filter(x=>x!==null).join("\n");
}
const D=["ศูนย์","หนึ่ง","สอง","สาม","สี่","ห้า","หก","เจ็ด","แปด","เก้า"];
function thaiNum(n){ if(n===0) return "ศูนย์";
  const P=["","สิบ","ร้อย","พัน","หมื่น","แสน"]; const s=String(n); let o="";
  if(s.length>6) return String(n);
  for(let i=0;i<s.length;i++){const d=+s[i],p=s.length-i-1; if(!d) continue;
    if(p===1){o+=(d===1?"":d===2?"ยี่":D[d])+"สิบ"} else if(p===0){o+=(d===1&&s.length>1&&+s[i-1]>0?"เอ็ด":D[d])} else o+=D[d]+P[p]}
  return o}
const img=src=>new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src});
const T2=(v,u)=>v==null?"–":num(v);
async function draw(r){
  const F='"ReportThai",sans-serif', INK="#111";
  try{await Promise.all([document.fonts.load('700 30px ReportThai'),document.fonts.load('400 30px ReportThai')])}catch(e){}
  const [lg,qr]=await Promise.all([img("logo-smart.png"),img("qr-app.png")]);
  const W=600, k=2, M=26, L=M+34, R=W-M-34, c=document.createElement("canvas");
  const blocks=[
    {t1:"ไทย สมายล์ โบ๊ท",t2:"Urban Line พระนั่งเกล้า-สาทร",pax:r.electric_pax,trips:r.electric_trips},
    {t1:"เรือด่วนเจ้าพระยา",t2:"ธงเขียวเหลือง",pax:r.express_pax,trips:r.express_trips},
    {t1:"เรือชนิดอื่นๆ",t2:"",pax:r.heaven_gate_pax,trips:r.heaven_gate_rounds}];
  const BH=[188,188,150], noteH=r.note?64:0;
  const H=64+150+36+130+blocks.length*0+BH.reduce((a,b)=>a+b,0)+noteH+210;
  c.width=W*k;c.height=H*k;const x=c.getContext("2d");x.scale(k,k);
  const txt=(t,X,Y,px,al,col,w)=>{x.textAlign=al;x.fillStyle=col||INK;x.font=`${w||400} ${px}px ${F}`;x.fillText(t,X,Y)};
  x.fillStyle="#e4e2ea";x.fillRect(0,0,W,H);
  // กระดาษใบเสร็จ (ขอบฟันปลาบน/ล่าง)
  x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=16;x.shadowOffsetY=4;x.fillStyle="#fff";
  x.beginPath();x.moveTo(M,M+8);for(let X=M;X<W-M;X+=12){x.lineTo(X+6,M);x.lineTo(X+12,M+8)}
  x.lineTo(W-M,H-M-8);for(let X=W-M;X>M;X-=12){x.lineTo(X-6,H-M);x.lineTo(X-12,H-M-8)}x.closePath();x.fill();x.shadowColor="transparent";
  let y=M+34;
  if(lg){const w=150,h=w*lg.height/lg.width;x.drawImage(lg,W/2-w/2,y,w,h);y+=h+22}
  txt("บริษัท สมาร์ท เทอร์มินอล คอร์ปอเรชั่น จำกัด",W/2,y+10,22,"center",INK,700);y+=34;
  x.fillStyle=INK;x.fillRect(L-6,y,R-L+12,2.5);y+=36;
  const st=(window.S&&S.station&&S.station.name)||"ท่าเรือสถานีสะพานพระนั่งเกล้า";
  txt("ปริมาณผู้ใช้บริการ"+st,W/2,y,24,"center",INK,700);y+=40;
  const [yy,mm,dd]=r.log_date.split("-");
  x.font=`400 24px ${F}`;const lab="ประจำวันที่ ",dt=`${dd}/${mm}/${String((+yy+543)%100).padStart(2,"0")}`;
  x.font=`400 24px ${F}`;const w1=x.measureText(lab).width;x.font=`700 28px ${F}`;const w2=x.measureText(dt).width;
  const sx=W/2-(w1+w2+8)/2;txt(lab,sx,y,24,"left");txt(dt,sx+w1+8,y,28,"left",INK,700);y+=30;
  const dash=Y=>{x.setLineDash([5,4]);x.strokeStyle="#333";x.lineWidth=1.2;x.beginPath();x.moveTo(L-6,Y);x.lineTo(R+6,Y);x.stroke();x.setLineDash([])};
  const boat=(X,Y)=>{x.save();x.translate(X,Y);x.fillStyle=INK;
    x.beginPath();x.moveTo(6,26);x.lineTo(58,26);x.lineTo(50,38);x.lineTo(14,38);x.closePath();x.fill();           // ตัวเรือ
    x.fillRect(18,12,30,12);x.fillRect(26,4,14,8);                                                                  // ห้องโดยสาร
    x.fillStyle="#fff";x.fillRect(22,15,6,5);x.fillRect(31,15,6,5);x.fillRect(40,15,5,5);x.fillStyle=INK;
    x.lineWidth=3;x.strokeStyle=INK;for(const o of[44,50]){x.beginPath();x.moveTo(2,o);for(let i=0;i<4;i++){x.quadraticCurveTo(2+i*16+8,o-7,2+i*16+16,o)}x.stroke()}
    x.restore()};
  const leader=(label,val,unit,Y)=>{
    txt(label,L,Y,22,"left");x.font=`400 22px ${F}`;const lw=x.measureText(label).width;
    x.font=`700 34px ${F}`;const vw=x.measureText(val).width;
    const dx=L+lw+10, ex=R-62-vw-12; x.font=`400 22px ${F}`;x.fillStyle="#444";const dw=x.measureText(".").width;
    if(ex>dx) x.fillText(".".repeat(Math.floor((ex-dx)/dw)),dx,Y);
    txt(val,R-62,Y+2,34,"right",INK,700);txt(unit,R,Y,22,"right");};
  blocks.forEach((b,i)=>{
    y+=14;dash(y);y+=30;
    boat(L-4,y);
    x.fillStyle=INK;x.fillRect(L+72,y,2.5,b.t2?56:46);
    if(b.t2){txt(b.t1,L+88,y+26,28,"left",INK,700);txt(b.t2,L+88,y+54,21,"left","#222")}
    else txt(b.t1,L+88,y+34,28,"left",INK,700);
    y+=(b.t2?56:46)+34;
    leader("ผู้ใช้บริการ",T2(b.pax),"คน",y);y+=44;
    leader("เที่ยวเรือให้บริการ",T2(b.trips),"เที่ยว",y);y+=18;
  });
  y+=10;
  if(r.note){x.font=`400 19px ${F}`;let t="หมายเหตุ: "+r.note;while(x.measureText(t).width>R-L&&t.length>5)t=t.slice(0,-2);if(t!=="หมายเหตุ: "+r.note)t+="…";txt(t,L,y+16,19,"left","#444");y+=40}
  y+=6;x.fillStyle=INK;x.fillRect(L-6,y,R-L+12,2.5);y+=24;
  if(qr) x.drawImage(qr,L-6,y,96,96);
  x.fillStyle="#999";x.fillRect(L+104,y+4,1.5,88);
  txt("จัดทำโดย",L+120,y+30,22,"left",INK,400);x.font=`400 22px ${F}`;const jw=x.measureText("จัดทำโดย ").width;txt("SMART TERMINAL",L+120+jw,y+30,22,"left",INK,700);
  txt("รายงานปริมาณผู้ใช้บริการท่าเรือ",L+120,y+56,19,"left","#333");
  x.fillStyle="#999";x.fillRect(L+120,y+64,R-L-116,1);
  x.font=`italic 400 17px ${F}`;txt("ขอบคุณที่ใช้บริการระบบ SMART TERMINAL",L+120,y+86,17,"left","#333");
  y+=96+30;
  const out=document.createElement("canvas");out.width=W*k;out.height=Math.ceil((y+M)*k);const ox=out.getContext("2d");ox.drawImage(c,0,0);
  return new Promise(res=>out.toBlob(res,"image/png"));
}
// ---- หน้าต่างแสดงสลิป + ปุ่มส่ง LINE (ใช้ร่วมกัน) ----
async function present(blob,name,text,photos){
  const old=document.getElementById("slipov");if(old)old.remove();
  const url=URL.createObjectURL(blob), ph=(photos||[]);
  const ov=document.createElement("div");ov.id="slipov";
  ov.style.cssText="position:fixed;inset:0;z-index:99;background:#0a0719;overflow:auto;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px";
  ov.innerHTML=`<img src="${url}" alt="สลิปสรุป" style="width:min(92vw,420px);border-radius:12px;background:#fff">
   <div style="display:flex;flex-direction:column;gap:8px;width:min(92vw,420px)">
   <button class="btn" id="slpLine" style="background:#06c755;color:#fff">ส่งไป LINE${ph.length?` (สลิป + รูปแนบ ${ph.length})`:""}</button>
   <button class="btn alt" id="slpTxt">ส่งเป็นข้อความไป LINE</button>
   <button class="btn alt" id="slpSave">บันทึกรูป</button>
   <button class="btn alt" id="slpClose">ปิด</button></div>`;
  document.body.appendChild(ov);
  const close=()=>{ov.remove();URL.revokeObjectURL(url)};
  ov.querySelector("#slpClose").onclick=close;
  ov.querySelector("#slpTxt").onclick=()=>{location.href="https://line.me/R/msg/text/?"+encodeURIComponent(text)};
  ov.querySelector("#slpSave").onclick=()=>{const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()};
  ov.querySelector("#slpLine").onclick=async()=>{
    const files=[new File([blob],name,{type:"image/png"}),...ph.map((b,i)=>new File([b],`photo-${i+1}.jpg`,{type:b.type||"image/jpeg"}))];
    try{ if(navigator.canShare&&navigator.canShare({files})){await navigator.share({files,text});return}
         if(files.length>1&&navigator.canShare&&navigator.canShare({files:[files[0]]})){await navigator.share({files:[files[0]],text});return} }
    catch(e){ if(e&&e.name==="AbortError") return; try{toast("แชร์รูปไม่ได้ ส่งเป็นข้อความแทน")}catch(_){} }
    location.href="https://line.me/R/msg/text/?"+encodeURIComponent(text);
  };
}
window.showSlip=async function(r){ const blob=await draw(r); return present(blob,`slip-${r.log_date}.png`,slipText(r)); };

// ---- สลิปค่าธรรมเนียม + รูปแนบ ----
const baht2=n=>Number(n||0).toLocaleString("th",{minimumFractionDigits:2,maximumFractionDigits:2});
function bahtWords(n){const b=Math.floor(n+1e-9), s=Math.round((n-b)*100); if(b>999999) return "";
  return thaiNum(b)+"บาท"+(s?thaiNum(s)+"สตางค์":"ถ้วน")}
window.bahtWords=bahtWords;
const blobImg=b=>new Promise(res=>{const u=URL.createObjectURL(b),i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=u});
async function drawFee(f,photos){
  const F='"ReportThai",sans-serif', NAVY="#1b1250", LINE="#b9b4d6";
  try{await Promise.all([document.fonts.load('700 30px ReportThai'),document.fonts.load('400 30px ReportThai')])}catch(e){}
  const [lg1,lg2]=await Promise.all([img("logo-smart.png"),img("logo-mrta.png")]);
  const ims=(await Promise.all(photos.slice(0,6).map(blobImg))).filter(Boolean);
  const W=720, cols=3, th=(W-2*46-2*12)/cols, prow=Math.ceil(ims.length/cols);
  const H=840+(ims.length?60+prow*(th+12):0), k=2, c=document.createElement("canvas");
  c.width=W*k;c.height=H*k;const x=c.getContext("2d");x.scale(k,k);
  const txt=(t,X,Y,px,al,col,w)=>{x.textAlign=al;x.fillStyle=col||"#222";x.font=`${w||400} ${px}px ${F}`;x.fillText(t,X,Y)};
  const box=(X,Y,w,h,fill,stroke)=>{if(fill){x.fillStyle=fill;x.fillRect(X,Y,w,h)}if(stroke){x.strokeStyle=stroke;x.lineWidth=1.5;x.strokeRect(X,Y,w,h)}};
  x.fillStyle="#e9e6f5";x.fillRect(0,0,W,H);
  const M=22,PW=W-2*M;x.shadowColor="rgba(0,0,0,.18)";x.shadowBlur=14;x.fillStyle="#fff";x.fillRect(M,M,PW,H-2*M);x.shadowBlur=0;
  const L=M+24,R=W-M-24; box(M,M,PW,10,NAVY);
  if(lg1) x.drawImage(lg1,L,M+30,70,70*lg1.height/lg1.width);
  if(lg2) x.drawImage(lg2,R-86,M+36,86,86*lg2.height/lg2.width);
  txt("ใบสรุปค่าธรรมเนียมท่าเรือ",W/2,M+66,31,"center",NAVY,700);
  txt((window.S&&S.station&&S.station.name)||"ท่าเรือสถานีสะพานพระนั่งเกล้า",W/2,M+100,21,"center","#444");
  txt("Smart Terminal Corporation Co., Ltd.",W/2,M+126,15,"center","#888");
  let y=M+152;x.strokeStyle=NAVY;x.lineWidth=2;x.beginPath();x.moveTo(L,y);x.lineTo(R,y);x.stroke();y+=14;
  const no="FE-"+f.fee_date.replace(/-/g,"")+"-"+String(f.id||"0000").replace(/-/g,"").slice(0,4).toUpperCase();
  const cw=(R-L)/2-6;
  box(L,y,cw,76,"#f4f2fb",LINE);box(L+cw+12,y,cw,76,"#f4f2fb",LINE);
  txt("วันที่",L+14,y+26,16,"left","#777");txt(fdate(f.fee_date),L+14,y+60,28,"left",NAVY,700);
  txt("เลขที่เอกสาร",L+cw+26,y+26,16,"left","#777");txt(no,L+cw+26,y+60,24,"left",NAVY,700);
  y+=92;box(L,y,R-L,64,"#f4f2fb",LINE);
  txt("ผู้ขอใช้/ผู้ชำระ",L+14,y+24,16,"left","#777");
  let who=f.requester||"–";x.font=`700 24px ${F}`;while(x.measureText(who).width>R-L-28&&who.length>3)who=who.slice(0,-1);
  txt(who,L+14,y+52,24,"left","#222",700);
  y+=90;box(L,y,R-L,44,NAVY);txt("รายการ",L+14,y+30,19,"left","#fff",700);txt("รายละเอียด",R-14,y+30,19,"right","#fff",700);y+=44;
  [["ขนาดเรือ",f.boat_size||"–"],["จำนวนเรือ",num(f.boat_count)+" ลำ"]].forEach((a,i)=>{box(L,y,R-L,52,i%2?"#f7f6fc":"#fff");x.strokeStyle=LINE;x.lineWidth=1;x.strokeRect(L,y,R-L,52);txt(a[0],L+14,y+34,23,"left");txt(a[1],R-14,y+34,24,"right","#111",700);y+=52});
  y+=14;box(L,y,R-L,92,NAVY);txt("จำนวนเงินรวม",L+20,y+54,22,"left","#d9d4ff",700);
  txt(baht2(f.amount),R-84,y+62,46,"right","#fff",700);txt("บาท",R-20,y+62,22,"right","#fff",700);y+=92;
  const w=bahtWords(Number(f.amount||0)); if(w){txt(`( ${w} )`,W/2,y+30,19,"center","#444");y+=44}else y+=14;
  if(f.note){}
  if(ims.length){y+=14;txt(`รูปแนบ (${ims.length})`,L,y+10,17,"left","#777");y+=22;
    ims.forEach((im,i)=>{const cx=L+(i%cols)*(th+12),cy=y+Math.floor(i/cols)*(th+12);
      x.save();x.beginPath();x.rect(cx,cy,th,th);x.clip();const s=Math.max(th/im.width,th/im.height);x.drawImage(im,cx+(th-im.width*s)/2,cy+(th-im.height*s)/2,im.width*s,im.height*s);x.restore();x.strokeStyle=LINE;x.strokeRect(cx,cy,th,th)});
    y+=prow*(th+12)}
  y+=10;x.setLineDash([8,7]);x.strokeStyle="#999";x.lineWidth=1.5;x.beginPath();x.moveTo(M+6,y);x.lineTo(W-M-6,y);x.stroke();x.setLineDash([]);
  const n=new Date(Date.now()+(7*60+new Date().getTimezoneOffset())*60000),p=v=>String(v).padStart(2,"0");
  txt(`ออกเอกสาร ${n.getDate()}/${n.getMonth()+1}/${n.getFullYear()+543} ${p(n.getHours())}:${p(n.getMinutes())} น. • ออกโดยระบบ Smart Pier`,W/2,y+34,15,"center","#999");
  const out=document.createElement("canvas");out.width=W*k;out.height=Math.ceil((y+60)*k);out.getContext("2d").drawImage(c,0,0);
  return {blob:await new Promise(res=>out.toBlob(res,"image/png")),no};
}
// ---- ใบสรุปค่าธรรมเนียมรายวัน (แบบใหม่) เป็นรูป PNG สำหรับส่ง LINE ----
const hmT=v=>{if(!v) return "–";const d=new Date(new Date(v).getTime()+7*3600e3);return d.toISOString().slice(11,16).replace(":",".")+" น."};
async function drawDay(date,fees,slips){
  const F='"ReportThai",sans-serif', NV="#2f3280", LT="#eef0fa", LN="#d5d7ec";
  try{await Promise.all([document.fonts.load('700 30px ReportThai'),document.fonts.load('400 30px ReportThai')])}catch(e){}
  const lg=await img("logo-smart.png");
  const W=794,k=2,M=34, stn=(window.S&&S.station&&S.station.name)||"สถานีสะพานพระนั่งเกล้า";
  const total=fees.reduce((s,f)=>s+Number(f.amount||0),0), cnt=fees.reduce((s,f)=>s+Number(f.boat_count||0),0);
  const withSlip=fees.filter(f=>f._s&&f._s.length).length;
  const rowsH=Math.max(fees.length,1)*30, tblH=34+38+rowsH+32, slipRows=Math.ceil(slips.length/2), sectH=slips.length?36+slipRows*158+14:0;
  const H=Math.max(1123,270+130+Math.max(tblH,210)+14+sectH+80+80+80+40);
  const c=document.createElement("canvas");c.width=W*k;c.height=(H+120)*k;const x=c.getContext("2d");x.scale(k,k);
  const txt=(t,X,Y,px,al,col,w)=>{x.textAlign=al;x.fillStyle=col||"#222";x.font=`${w||400} ${px}px ${F}`;x.fillText(t,X,Y)};
  const fit=(t,wd,px,w)=>{x.font=`${w||400} ${px}px ${F}`;t=String(t);while(x.measureText(t).width>wd&&t.length>2)t=t.slice(0,-1);return t};
  const rr=(X,Y,w,h,r,fill,st)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=1;x.stroke()}};
  x.fillStyle="#fff";x.fillRect(0,0,W,H+120);
  x.fillStyle="#d9dbf2";x.beginPath();x.moveTo(W-150,0);x.lineTo(W-120,0);x.lineTo(W-150+35,0);x.lineTo(W-185,50);x.lineTo(W-215,50);x.fill();
  x.fillStyle=NV;x.beginPath();x.moveTo(W-100,0);x.lineTo(W-60,0);x.lineTo(W-100-40,60);x.lineTo(W-140,60);x.closePath();x.fill();
  x.fillStyle="#d9dbf2";x.beginPath();x.moveTo(W-50,0);x.lineTo(W,0);x.lineTo(W,40);x.lineTo(W-90,40);x.closePath();x.fill();
  if(lg) x.drawImage(lg,M,26,70,70*lg.height/lg.width);
  x.fillStyle=NV;x.fillRect(M+84,32,2,48);
  txt("บริษัท สมาร์ทเทอร์มินอลคอร์ปอเรชั่น จำกัด",M+98,54,21,"left",NV,700);txt("Smart Terminal Corporation Co., Ltd.",M+98,76,14,"left","#666");
  txt("ใบบันทึกค่าธรรมเนียมท่าเรือ",W/2,138,40,"center",NV,700);
  txt("ท่าเรือ"+stn.replace(/^ท่าเรือ/,""),W/2,172,23,"center","#222");
  txt("Daily Harbor Fee Record & Payment Slip Attachments",W/2,196,15,"center","#555");
  x.fillStyle="#e4e6f6";x.beginPath();x.moveTo(M,246);for(let i=0;i<=(W-2*M);i+=4)x.lineTo(M+i,232+Math.sin(i/45)*4);x.lineTo(W-M,246);x.closePath();x.fill();
  x.fillStyle="#3a3d8f";x.beginPath();x.moveTo(M+30,226);x.lineTo(M+110,226);x.lineTo(M+98,242);x.lineTo(M+42,242);x.closePath();x.fill();x.fillRect(M+56,212,40,14);x.fillRect(M+66,203,22,9);
  x.fillRect(W-M-190,222,190,6);for(let i=0;i<5;i++)x.fillRect(W-M-180+i*40,228,6,18);
  const ce=date, no="DFR-"+date.replace(/-/g,"");
  const who=[...new Set(fees.map(f=>(f.requester||"").trim()).filter(Boolean))];
  const cw=(W-2*M-20)/3, cards=[["วันที่",fdate(date)],["เลขที่เอกสาร",no],["จำนวนรายการ",fees.length+" รายการ"],["ผู้ขอใช้ / ผู้ชำระ",who.length?who.slice(0,2).join(", ")+(who.length>2?" +"+(who.length-2):""):"ไม่ระบุ"],["จุดบริการ / ท่าเรือ","ท่าเรือ"+stn.replace(/^ท่าเรือ/,"")],["ระบบออกเอกสาร","Smart Pier"]];
  cards.forEach((cd,i)=>{const X=M+(i%3)*(cw+10),Y=262+Math.floor(i/3)*62;rr(X,Y,cw,54,8,LT);txt(cd[0],X+12,Y+20,12,"left","#555");txt(fit(cd[1],cw-24,17,700),X+12,Y+43,17,"left","#1d1f4a",700)});
  let y=262+62*2+6;
  const tw=500,cols=[34,60,100,96,46,54,56,54], hd=["ลำดับ","เวลาบันทึก","ผู้ชำระ","ขนาดเรือ","จำนวน","ต่อลำ","ยอดเงิน","หลักฐาน"];
  rr(M,y,tw,34,0,NV);txt("รายการค่าธรรมเนียมท่าเรือประจำวัน",M+12,y+23,16,"left","#fff",700);
  let ty=y+34;x.fillStyle="#e4e6f6";x.fillRect(M,ty,tw,38);
  const colX=[];let cx=M;cols.forEach(w=>{colX.push(cx);cx+=w});
  hd.forEach((h,i)=>txt(h,colX[i]+cols[i]/2,ty+24,12,"center","#222",700));ty+=38;
  const rows=fees.length?fees:[];
  rows.forEach((f,r)=>{
    const vals=[r+1,hmT(f.created_at),f.requester||"–",f.boat_size||"",(f.boat_count??"")+" ลำ",f.boat_count>0?baht2(f.amount/f.boat_count):"–",baht2(f.amount),f._s?"สลิป "+f._s.join(","):"–"];
    vals.forEach((v,i)=>{const left=i==2;txt(fit(v,cols[i]-8,12,i==6?700:400),left?colX[i]+5:colX[i]+cols[i]/2,ty+20,12,left?"left":"center","#222",i==6?700:400)});
    x.strokeStyle=LN;x.lineWidth=1;x.strokeRect(M,ty,tw,30);ty+=30});
  if(!rows.length){txt("ไม่มีรายการค่าธรรมเนียมในวันนี้",M+tw/2,ty+20,14,"center","#777");ty+=30}
  x.fillStyle=NV;x.fillRect(M,ty,tw,32);
  txt("รวม",colX[0]+17,ty+21,12,"center","#fff",700);txt(fees.length+" รายการ",colX[2],ty+21,12,"center","#fff",700);
  txt(cnt+" ลำ",colX[4]+23,ty+21,12,"center","#fff",700);txt(baht2(total),colX[5]+27,ty+21,12,"center","#fff",700);txt(baht2(total),colX[6]+28,ty+21,12,"center","#fff",700);txt(slips.length+" ภาพ",colX[7]+27,ty+21,12,"center","#fff",700);ty+=32;
  const sx=M+tw+12,sw=W-M-sx,sh=Math.max(ty-y,200);
  const g=x.createLinearGradient(sx,y,sx+sw,y+sh);g.addColorStop(0,"#3a3d8f");g.addColorStop(1,"#262869");rr(sx,y,sw,sh,12,g);
  txt("จำนวนเงินรวม",sx+sw/2,y+sh/2-44,17,"center","#fff");txt(baht2(total),sx+sw/2,y+sh/2+8,38,"center","#fff",700);txt("บาท",sx+sw/2,y+sh/2+32,17,"center","#fff");
  const w=bahtWords(total);if(w){x.fillStyle="rgba(255,255,255,.5)";x.fillRect(sx+16,y+sh/2+46,sw-32,1);txt(fit("( "+w+" )",sw-20,14),sx+sw/2,y+sh/2+68,14,"center","#fff")}
  y=y+Math.max(ty-y,sh)+16;
  if(slips.length){
    rr(M,y,W-2*M,36,0,NV);txt("แนบหลักฐานการโอนเงินประจำวัน",M+12,y+25,17,"left","#fff",700);txt("จำนวน "+slips.length+" รูป",W-M-12,y+24,13,"right","#fff");y+=36;
    const gh=slipRows*158+8;rr(M,y,W-2*M,gh,0,"#f4f5fc",LN);
    const cw2=(W-2*M-30)/2;
    slips.forEach((s,i)=>{const X=M+10+(i%2)*(cw2+10),Y=y+10+Math.floor(i/2)*158;rr(X,Y,cw2,148,8,"#fff",LN);
      const pw=cw2*.46;rr(X+8,Y+8,pw,132,6,"#eceef8");
      if(s.im){x.save();x.beginPath();x.rect(X+8,Y+8,pw,132);x.clip();const sc=Math.min(pw/s.im.width,132/s.im.height);x.drawImage(s.im,X+8+(pw-s.im.width*sc)/2,Y+8+(132-s.im.height*sc)/2,s.im.width*sc,s.im.height*sc);x.restore()}
      const tx=X+pw+20;txt("สลิปที่ "+s.n,tx,Y+34,19,"left",NV,700);
      txt(fit(s.fee.requester||"ไม่ระบุผู้ชำระ",cw2-pw-30,14),tx,Y+56,14,"left","#222");txt("วันที่ "+fdate(date),tx,Y+76,13,"left","#222");txt("เวลาบันทึก "+hmT(s.fee.created_at),tx,Y+94,13,"left","#222");
      txt(baht2(s.fee.amount)+" บาท",tx,Y+116,17,"left",NV,700);rr(tx,Y+122,92,20,10,"#e3f4ea");txt("แนบสลิปแล้ว",tx+46,Y+136,12,"center","#23764a",700)});
    y+=gh+14}
  rr(M,y,W-2*M,56,10,"#f4f5fc",LN);const q=(W-2*M)/4;
  [["ยอดค่าธรรมเนียมรวม",baht2(total)+" บาท"],["จำนวนรายการค่าธรรมเนียม",String(fees.length)],["รายการที่แนบสลิปแล้ว",String(withSlip)],["รายการที่ยังไม่แนบสลิป",String(fees.length-withSlip)]].forEach((a,i)=>{txt(a[0],M+q*i+q/2,y+21,12,"center","#555");txt(a[1],M+q*i+q/2,y+45,19,"center",i==3&&fees.length-withSlip?"#b7571f":"#1d1f4a",700)});
  y+=70;rr(M,y,110,28,0,NV);txt("หมายเหตุ",M+12,y+20,15,"left","#fff",700);y+=40;
  x.setLineDash([2,3]);x.strokeStyle="#777";x.beginPath();x.moveTo(M,y);x.lineTo(W-M,y);x.stroke();x.setLineDash([]);y+=70;
  [W*.28,W*.72].forEach((cx2,i)=>{x.strokeStyle="#333";x.beginPath();x.moveTo(cx2-110,y);x.lineTo(cx2+110,y);x.stroke();txt(i?"ผู้ตรวจสอบ":"ผู้จัดทำ",cx2,y+22,16,"center");txt("(................................)",cx2,y+44,15,"center")});
  y+=70;x.strokeStyle=NV;x.lineWidth=1.5;x.beginPath();x.moveTo(M,y);x.lineTo(W-M,y);x.stroke();
  const n=new Date(Date.now()+7*3600e3),p=v=>String(v).padStart(2,"0");
  txt(`ออกเอกสาร ${n.getUTCDate()}/${n.getUTCMonth()+1}/${n.getUTCFullYear()+543} ${p(n.getUTCHours())}:${p(n.getUTCMinutes())} น. • ออกโดยระบบ Smart Pier`,W/2,y+22,13,"center","#555");
  const out=document.createElement("canvas");out.width=W*k;out.height=Math.ceil((y+40)*k);out.getContext("2d").drawImage(c,0,0);
  const bl=await new Promise(res=>out.toBlob(res,"image/png"));return {blob:bl,no,total};
}
async function dayData(date){
  const {data:fees,error}=await sb.from("pier_fees").select("*").eq("station_id",S.station.id).eq("fee_date",date).order("created_at");
  if(error) throw new Error(error.message);
  const L=fees||[], slips=[];
  if(L.length){
    const {data:at}=await sb.from("attachments").select("pier_fee_id,storage_path,mime_type,created_at").in("pier_fee_id",L.map(f=>f.id)).order("created_at");
    for(const f of L){ for(const a of (at||[]).filter(a=>a.pier_fee_id===f.id&&/^image\//.test(a.mime_type||""))){
      const d=await sb.storage.from("attachments").download(a.storage_path); if(!d.data) continue;
      slips.push({im:await blobImg(d.data),fee:f,n:slips.length+1}); (f._s=f._s||[]).push(slips.length)}}
  }
  return {fees:L,slips};
}
window.showFeeSlip=async function(f){
  const date=(f&&f.fee_date)||(typeof f==="string"?f:null); if(!date) throw new Error("ไม่พบวันที่");
  const {fees,slips}=await dayData(date), {blob,no,total}=await drawDay(date,fees,slips);
  const text=["ใบบันทึกค่าธรรมเนียมท่าเรือ",(S.station&&S.station.name)||"",`เลขที่ ${no}`,`วันที่ ${fdate(date)}`,`${fees.length} รายการ รวม ${baht2(total)} บาท`,`( ${bahtWords(total)} )`,"","จัดทำโดย SMART TERMINAL"].join("\n");
  return present(blob,`${no}.png`,text,[]);
};
})();
