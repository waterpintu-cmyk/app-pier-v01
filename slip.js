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
window.showFeeSlip=async function(f,photos){
  const {blob,no}=await drawFee(f,photos||[]);
  const text=["ใบสรุปค่าธรรมเนียมท่าเรือ",(window.S&&S.station&&S.station.name)||"",`เลขที่ ${no}`,`วันที่ ${fdate(f.fee_date)}`,`ผู้ขอใช้/ผู้ชำระ: ${f.requester||"–"}`,`ขนาดเรือ ${f.boat_size||"–"} จำนวน ${num(f.boat_count)} ลำ`,`จำนวนเงิน ${baht2(f.amount)} บาท`].filter(Boolean).join("\n");
  return present(blob,`${no}.png`,text,photos||[]);
};
})();
