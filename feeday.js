// ใบบันทึกค่าธรรมเนียมท่าเรือรายวัน + หน้าแนบสลิป 2x2 (แนบรูปอย่างเดียว)
(function(){
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const m2=n=>Number(n||0).toLocaleString("th",{minimumFractionDigits:2,maximumFractionDigits:2});
const css=document.createElement("style");css.textContent=`
#fdv{position:fixed;inset:0;z-index:9999;background:#6b6b78;overflow:auto;-webkit-overflow-scrolling:touch;font-family:ReportThai,AppFont,sans-serif;color:#1d1f4a}
#fdv .bar{position:sticky;top:0;z-index:2;background:#1b1250;color:#fff;padding:8px 10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
#fdv .bar b{flex:1 1 100%;font-size:15px}#fdv .bar input,#fdv .bar button{font:inherit;font-size:14px;border-radius:8px;border:0;padding:8px 12px}
#fdv .bar button{background:#fff;color:#1b1250;font-weight:600}#fdv .bar .ln{background:#06c755;color:#fff}
#fdv .wrap{padding:10px 0;zoom:var(--fz,1)}
#fdv .pg{width:210mm;height:297mm;background:#fff;margin:0 auto 12px;padding:8mm 9mm 7mm;box-sizing:border-box;position:relative;display:flex;flex-direction:column;overflow:hidden;font-size:9.5pt;line-height:1.3}
#fdv .pg:before{content:"";position:absolute;top:0;right:0;width:46mm;height:16mm;background:linear-gradient(115deg,transparent 0 30%,#d9dbf2 30% 44%,transparent 44% 52%,#2f3280 52% 66%,transparent 66% 74%,#d9dbf2 74% 86%,transparent 86%)}
#fdv .top{display:flex;align-items:center;gap:4mm;position:relative}
#fdv .top img{height:15mm}#fdv .top i{width:.6mm;height:13mm;background:#2f3280}
#fdv .top b{display:block;font-size:13.5pt;color:#2f3280}#fdv .top span{font-size:9.5pt;color:#555}
#fdv .ttl{text-align:center;margin-top:2mm;position:relative}
#fdv .ttl h1{margin:0;font-size:23pt;color:#2f3280;line-height:1.2}#fdv .ttl h2{margin:0;font-size:15pt;font-weight:400}#fdv .ttl p{margin:0;font-size:10.5pt;color:#444}
#fdv .ban{height:16mm;margin:-11mm 0 2mm;position:relative;z-index:0}#fdv .ban svg{width:100%;height:100%}
#fdv .ttl{z-index:1}
#fdv .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5mm;margin-bottom:3mm}
#fdv .cards div{background:#eef0fa;border-radius:2.5mm;padding:2mm 3mm}
#fdv .cards small{display:block;font-size:8.5pt;color:#555}#fdv .cards b{font-size:11.5pt}
#fdv .mid{display:grid;grid-template-columns:1fr 58mm;gap:3mm;margin-bottom:3mm}
#fdv .tb h3{margin:0;background:#2f3280;color:#fff;font-size:12pt;padding:1.5mm 3mm;border-radius:2mm 2mm 0 0}
#fdv table{width:100%;border-collapse:collapse;font-size:9pt}
#fdv th{background:#e4e6f6;padding:1.5mm 1mm;border:1px solid #c9cbe6;font-weight:600}
#fdv td{padding:1.4mm 1.5mm;border:1px solid #d5d7ec;text-align:center}#fdv td.l{text-align:left}
#fdv tr.tot td{background:#2f3280;color:#fff;font-weight:700}
#fdv .sum{background:linear-gradient(160deg,#3a3d8f,#262869);color:#fff;border-radius:3mm;padding:4mm;display:flex;flex-direction:column;justify-content:center;text-align:center}
#fdv .sum small{font-size:11pt}#fdv .sum big{display:block;font-size:30pt;font-weight:700;line-height:1.2;margin:1mm 0}
#fdv .sum em{font-style:normal;border-top:1px solid rgba(255,255,255,.5);padding-top:2mm;margin-top:2mm;font-size:10.5pt}
#fdv .sh{display:flex;justify-content:space-between;align-items:center;background:#2f3280;color:#fff;padding:1.5mm 3mm;border-radius:2mm 2mm 0 0;font-size:12pt;font-weight:600}
#fdv .sh span{font-size:9.5pt;font-weight:400}
#fdv .grid{display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;padding:2.5mm;background:#f4f5fc;border:1px solid #d5d7ec;border-radius:0 0 2.5mm 2.5mm;flex:0 0 auto}
#fdv .grid.full{flex:1;grid-template-rows:1fr 1fr;gap:3mm}
#fdv .cell{display:flex;gap:2.5mm;background:#fff;border:1px solid #d5d7ec;border-radius:2mm;padding:2mm;height:32mm;min-width:0;overflow:hidden}#fdv .grid.full .cell{height:auto}
#fdv .cell .ph{flex:0 0 46%;position:relative;background:#eceef8;border-radius:1.5mm;overflow:hidden}#fdv .cell .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#fdv .cell .in{flex:1;font-size:9pt;display:flex;flex-direction:column;justify-content:center;gap:1mm;min-width:0}
#fdv .cell .in b{font-size:11.5pt;color:#2f3280}#fdv .chip{background:#e3f4ea;color:#23764a;border-radius:4mm;padding:.8mm 2mm;font-size:8.5pt;font-weight:600;align-self:flex-start}
#fdv .rec{margin-top:2mm;display:grid;grid-template-columns:repeat(4,1fr);background:#f4f5fc;border:1px solid #d5d7ec;border-radius:2.5mm}
#fdv .rec div{padding:2mm 3mm;border-right:1px solid #d5d7ec;text-align:center}#fdv .rec div:last-child{border:0}
#fdv .rec small{display:block;font-size:8.5pt;color:#555}#fdv .rec b{font-size:14pt}
#fdv .rh{margin-top:2mm;background:#2f3280;color:#fff;display:inline-block;padding:1mm 6mm 1mm 3mm;font-weight:600;font-size:11pt;border-radius:2mm 2mm 0 0;clip-path:polygon(0 0,92% 0,100% 100%,0 100%)}
#fdv .note{border-bottom:1px dotted #777;margin:2mm 0 1mm;padding-bottom:0;font-size:9.5pt}
#fdv .sign{margin-top:auto;display:flex;justify-content:space-around;text-align:center;font-size:10pt;break-inside:avoid}
#fdv .sign div{width:62mm}#fdv .sign .ln{border-bottom:1px solid #333;height:9mm;margin-bottom:1mm}
#fdv .foot{border-top:1.5px solid #2f3280;margin-top:2mm;padding-top:1.5mm;text-align:center;font-size:9pt;color:#555}
#fdv .empty{text-align:center;padding:12mm 0;color:#777}
@media print{@page{size:A4;margin:0}body>*:not(#fdv){display:none!important}html,body{background:#fff!important;height:auto!important;overflow:visible!important}
#fdv{position:static;overflow:visible;background:#fff}#fdv .bar{display:none}#fdv .wrap{zoom:1;padding:0}#fdv .pg{margin:0;break-after:page}#fdv .pg:last-child{break-after:auto}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
document.head.appendChild(css);
const ymd=d=>d.toISOString().slice(0,10), today=()=>ymd(new Date(Date.now()+7*3600e3));
const MT=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
const bdate=s=>{const [y,m,d]=s.split("-");return `${+d} ${MT[m-1]} ${+y+543}`};
async function load(date){
  const {data:fees,error}=await sb.from("pier_fees").select("*").eq("station_id",S.station.id).eq("fee_date",date).order("created_at");
  if(error) throw new Error(error.message);
  const L=fees||[], ids=L.map(f=>f.id), slips=[];
  if(ids.length){
    const {data:at}=await sb.from("attachments").select("pier_fee_id,storage_path,mime_type,created_at").in("pier_fee_id",ids).order("created_at");
    const im=(at||[]).filter(a=>/^image\//.test(a.mime_type||""));
    if(im.length){const {data:u}=await sb.storage.from("attachments").createSignedUrls(im.map(a=>a.storage_path),3600);
      const map={};(u||[]).forEach(x=>{if(x.signedUrl)map[x.path]=x.signedUrl});
      L.forEach((fe,i)=>im.filter(a=>a.pier_fee_id===fe.id&&map[a.storage_path]).forEach(a=>{fe._s=fe._s||[];slips.push({url:map[a.storage_path],fee:fe,n:slips.length+1});fe._s.push(slips.length)}));}
  }
  return {fees:L,slips};
}
const hm=s=>{if(!s) return "–";const d=new Date(new Date(s).getTime()+7*3600e3);return d.toISOString().slice(11,16).replace(":",".")+" น."};
const boat='<svg viewBox="0 0 800 70" preserveAspectRatio="none"><path d="M0 60 Q50 48 100 60 T200 60 T300 60 T400 60 T500 60 T600 60 T700 60 T800 60 V70 H0Z" fill="#e4e6f6"/><g fill="#3a3d8f"><path d="M40 52 L120 52 L108 66 L52 66Z"/><rect x="66" y="40" width="40" height="12"/><rect x="76" y="32" width="22" height="8"/></g><g fill="#3a3d8f"><rect x="600" y="44" width="190" height="6"/><rect x="610" y="36" width="170" height="4" opacity=".6"/><rect x="620" y="50" width="6" height="18"/><rect x="660" y="50" width="6" height="18"/><rect x="700" y="50" width="6" height="18"/><rect x="740" y="50" width="6" height="18"/><rect x="775" y="50" width="6" height="18"/></g></svg>';
function html(date,{fees,slips}){
  const ce=date.replace(/-/g,""), no="DFR-"+ce, stn=esc(S.station.name||"");
  const total=fees.reduce((s,f)=>s+Number(f.amount||0),0), cnt=fees.reduce((s,f)=>s+Number(f.boat_count||0),0);
  const w=window.bahtWords?window.bahtWords(total):"", who=[...new Set(fees.map(f=>(f.requester||"").trim()).filter(Boolean))];
  const withSlip=fees.filter(f=>f._s&&f._s.length).length;
  const now=new Date(Date.now()+7*3600e3), gen=bdate(now.toISOString().slice(0,10)).replace(/ (\S+) /," $1 ")+" "+now.toISOString().slice(11,16).replace(":",".")+" น.";
  const top=`<div class="top"><img src="logo-smart.png" alt=""><i></i><div><b>บริษัท สมาร์ทเทอร์มินอลคอร์ปอเรชั่น จำกัด</b><span>Smart Terminal Corporation Co., Ltd.</span></div></div>`;
  const ttl=`<div class="ttl"><h1>ใบบันทึกค่าธรรมเนียมท่าเรือ</h1><h2>ท่าเรือ${stn}</h2><p>Daily Harbor Fee Record &amp; Payment Slip Attachments</p></div><div class="ban">${boat}</div>`;
  const cell=s=>`<div class="cell"><div class="ph"><img src="${esc(s.url)}" alt=""></div><div class="in"><b>สลิปที่ ${s.n}</b><span>${esc(s.fee.requester||"ไม่ระบุผู้ชำระ")}</span><span>วันที่ ${bdate(date)}</span><span>เวลาบันทึก ${hm(s.fee.created_at)}</span><span><b style="font-size:11pt">${m2(s.fee.amount)} บาท</b></span><span class="chip">แนบสลิปแล้ว</span></div></div>`;
  const inline=fees.length<=6&&slips.length<=4;
  let h=`<div class="pg">${top}${ttl}
  <div class="cards"><div><small>วันที่</small><b>${bdate(date)}</b></div><div><small>เลขที่เอกสาร</small><b>${no}</b></div><div><small>จำนวนรายการ</small><b>${fees.length} รายการ</b></div>
   <div><small>ผู้ขอใช้ / ผู้ชำระ</small><b>${who.length?esc(who.slice(0,2).join(", "))+(who.length>2?" +"+(who.length-2):""):"ไม่ระบุ"}</b></div><div><small>จุดบริการ / ท่าเรือ</small><b>ท่าเรือ${stn}</b></div><div><small>ระบบออกเอกสาร</small><b>Smart Pier</b></div></div>`+
  (fees.length?`<div class="mid"><div class="tb"><h3>รายการค่าธรรมเนียมท่าเรือประจำวัน</h3><table><tr><th>ลำดับ</th><th>เวลาบันทึก</th><th>ผู้ชำระ</th><th>ขนาดเรือ</th><th>จำนวน</th><th>ค่าธรรมเนียม<br>ต่อลำ</th><th>ยอดเงิน</th><th>หลักฐาน</th></tr>
   ${fees.map((f,i)=>`<tr><td>${i+1}</td><td>${hm(f.created_at)}</td><td class="l">${esc(f.requester||"–")}</td><td>${esc(f.boat_size||"")}</td><td>${f.boat_count??""} ลำ</td><td>${f.boat_count>0?m2(f.amount/f.boat_count):"–"}</td><td><b>${m2(f.amount)}</b></td><td>${f._s?"สลิป "+f._s.join(","):"–"}</td></tr>`).join("")}
   <tr class="tot"><td>รวม</td><td colspan=3>${fees.length} รายการ</td><td>${cnt} ลำ</td><td>${m2(total)}</td><td>${m2(total)}</td><td>${slips.length} ภาพ</td></tr></table></div>
   <div class="sum"><small>จำนวนเงินรวม</small><big>${m2(total)}</big><small>บาท</small>${w?`<em>( ${w} )</em>`:""}</div></div>`:`<div class="empty">ไม่มีรายการค่าธรรมเนียมในวันนี้</div>`);
  if(inline&&slips.length) h+=`<div class="sh">แนบหลักฐานการโอนเงินประจำวัน<span>จำนวน ${slips.length} รูป</span></div><div class="grid">${slips.map(cell).join("")}</div>`;
  else if(slips.length) h+=`<p class="note" style="border:0">แนบสลิป ${slips.length} รูป ดูในหน้าถัดไป</p>`;
  h+=`<div class="rec"><div><small>ยอดค่าธรรมเนียมรวม</small><b>${m2(total)} บาท</b></div><div><small>จำนวนรายการค่าธรรมเนียม</small><b>${fees.length}</b></div><div><small>รายการที่แนบสลิปแล้ว</small><b>${withSlip}</b></div><div><small>รายการที่ยังไม่แนบสลิป</small><b ${fees.length-withSlip?'style="color:#b7571f"':""}>${fees.length-withSlip}</b></div></div>
  <div class="rh">หมายเหตุ</div><div class="note">&nbsp;</div>
  <div class="sign"><div><div class="ln"></div>ผู้จัดทำ<br>(................................)</div><div><div class="ln"></div>ผู้ตรวจสอบ<br>(................................)</div></div>
  <div class="foot">ออกเอกสาร ${gen} • ออกโดยระบบ Smart Pier</div></div>`;
  if(!inline&&slips.length){const n=Math.ceil(slips.length/4), tp=1+n;
    for(let p=0;p<n;p++) h+=`<div class="pg">${top}<div class="ttl"><h2 style="color:#2f3280;font-weight:600">แนบหลักฐานการโอนเงินประจำวัน</h2><p>ท่าเรือ${stn} · ${bdate(date)} · ${no}</p></div><div class="sh" style="margin-top:3mm">รูปสลิป<span>หน้า ${p+2}/${tp} · ทั้งหมด ${slips.length} รูป</span></div><div class="grid full">${slips.slice(p*4,p*4+4).map(cell).join("")}</div><div class="foot">ออกโดยระบบ Smart Pier</div></div>`;}
  return h;
}
function lineText(date,fees){const t=fees.reduce((s,f)=>s+Number(f.amount||0),0);
  return `ใบบันทึกค่าธรรมเนียมท่าเรือ ${S.station.name||""}\nวันที่ ${bdate(date)}\n${fees.length} รายการ รวม ${m2(t)} บาท${window.bahtWords?"\n("+window.bahtWords(t)+")":""}`}
window.showFeeDay=async function(date0){
  const old=document.getElementById("fdv"); if(old) old.remove();
  const v=document.createElement("div"); v.id="fdv";
  v.innerHTML=`<div class="bar"><b>ใบค่าธรรมเนียมรายวัน</b><input type="date" id="fdD" value="${date0||today()}" max="${today()}"><button id="fdP">พิมพ์ / บันทึก PDF</button><button class="ln" id="fdL">ส่งสรุปไป LINE</button><button id="fdC">ปิด</button></div><div class="wrap" id="fdW"><div class="empty" style="color:#fff">กำลังโหลด…</div></div>`;
  document.body.appendChild(v);
  let cur=null;
  const fit=()=>v.style.setProperty("--fz",String(Math.max(.4,(innerWidth-8)/794)));
  fit(); window.addEventListener("resize",fit);
  const close=()=>{window.removeEventListener("resize",fit);v.remove()};
  $("#fdC").onclick=close;
  $("#fdP").onclick=()=>{try{window.print()}catch(e){toast("พิมพ์ไม่ได้บนอุปกรณ์นี้")}};
  $("#fdL").onclick=()=>{ if(!cur) return; const tx=lineText($("#fdD").value,cur.fees);
    if(navigator.share) navigator.share({text:tx}).catch(()=>{}); else location.href="https://line.me/R/msg/text/?"+encodeURIComponent(tx); };
  const go=async()=>{ const d=$("#fdD").value; if(!d) return;
    $("#fdW").innerHTML=`<div class="empty" style="color:#fff">กำลังโหลด…</div>`;
    try{ cur=await load(d); $("#fdW").innerHTML=html(d,cur);
      await Promise.all([...$("#fdW").querySelectorAll("img")].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));
    }catch(e){ $("#fdW").innerHTML=`<div class="empty" style="color:#fff">โหลดไม่สำเร็จ: ${esc(e.message)}</div>`; } };
  $("#fdD").onchange=go; go();
};
})();
