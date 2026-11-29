// ใบบันทึกค่าธรรมเนียมท่าเรือรายวัน + หน้าแนบสลิป 2x2 (แนบรูปอย่างเดียว)
(function(){
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const m2=n=>Number(n||0).toLocaleString("th",{minimumFractionDigits:2,maximumFractionDigits:2});
const css=document.createElement("style");css.textContent=`
#fdv{position:fixed;inset:0;z-index:9999;background:#6b6b78;overflow:auto;-webkit-overflow-scrolling:touch;font-family:ReportThai,AppFont,sans-serif;color:#1b1535}
#fdv .bar{position:sticky;top:0;z-index:2;background:#1b1250;color:#fff;padding:8px 10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
#fdv .bar b{flex:1 1 100%;font-size:15px}#fdv .bar input,#fdv .bar button{font:inherit;font-size:14px;border-radius:8px;border:0;padding:8px 12px}
#fdv .bar button{background:#fff;color:#1b1250;font-weight:600}#fdv .bar .ln{background:#06c755;color:#fff}
#fdv .wrap{padding:10px 0;zoom:var(--fz,1)}
#fdv .pg{width:210mm;min-height:297mm;background:#fff;margin:0 auto 12px;padding:14mm 16mm;box-sizing:border-box;position:relative;display:flex;flex-direction:column}
#fdv .hd{display:flex;align-items:center;gap:10px;border-bottom:2px solid #4b2e83;padding-bottom:8px}
#fdv .hd img{height:16mm}#fdv .hd .t{flex:1;text-align:center}
#fdv .hd h1{margin:0;font-size:20pt;color:#4b2e83;line-height:1.3}#fdv .hd p{margin:2px 0 0;font-size:11pt}
#fdv .meta{display:flex;justify-content:space-between;margin:10px 0;font-size:11.5pt}
#fdv table{width:100%;border-collapse:collapse;font-size:11.5pt}
#fdv th{background:#4b2e83;color:#fff;padding:6px;border:1px solid #4b2e83}
#fdv td{padding:6px 8px;border:1px solid #aaa}#fdv td.c{text-align:center}#fdv td.r{text-align:right}
#fdv tr.tot td{background:#efeaf8;font-weight:700}
#fdv .words{margin:8px 0 0;font-size:11.5pt;text-align:right}
#fdv .sign{margin-top:auto;padding-top:24mm;display:flex;justify-content:space-around;text-align:center;font-size:11.5pt;break-inside:avoid}
#fdv .sign div{width:60mm}#fdv .sign .ln{border-bottom:1px dotted #333;height:16mm;margin-bottom:4px}
#fdv .grid{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:8mm;height:215mm;margin-top:8mm}
#fdv .cell{border:1px solid #bbb;border-radius:4px;padding:3mm;display:flex;flex-direction:column;min-height:0;overflow:hidden}
#fdv .cell b{font-size:10.5pt;margin-bottom:2mm}#fdv .cell img{flex:1;min-height:0;max-width:100%;object-fit:contain;background:#f1f1f6}
#fdv .ft{margin-top:auto;font-size:9pt;color:#666;text-align:center;padding-top:4mm}
#fdv .empty{text-align:center;padding:30mm 0;color:#777}
@media print{@page{size:A4;margin:0}body>*:not(#fdv){display:none!important}html,body{background:#fff!important;height:auto!important;overflow:visible!important}
#fdv{position:static;overflow:visible;background:#fff}#fdv .bar{display:none}#fdv .wrap{zoom:1;padding:0}#fdv .pg{margin:0;height:297mm;min-height:0;overflow:hidden;break-after:page}#fdv .pg:last-child{break-after:auto}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
document.head.appendChild(css);
const ymd=d=>d.toISOString().slice(0,10), today=()=>ymd(new Date(Date.now()+7*3600e3));
const MT=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
const bdate=s=>{const [y,m,d]=s.split("-");return `${+d} ${MT[m-1]} ${+y+543}`};
async function load(date){
  const {data:fees,error}=await sb.from("pier_fees").select("*").eq("station_id",S.station.id).eq("fee_date",date).order("created_at");
  if(error) throw new Error(error.message);
  const ids=(fees||[]).map(f=>f.id), slips=[];
  if(ids.length){
    const {data:at}=await sb.from("attachments").select("pier_fee_id,storage_path,mime_type,created_at").in("pier_fee_id",ids).order("created_at");
    const im=(at||[]).filter(a=>/^image\//.test(a.mime_type||""));
    if(im.length){const {data:u}=await sb.storage.from("attachments").createSignedUrls(im.map(a=>a.storage_path),3600);
      const map={};(u||[]).forEach(x=>{if(x.signedUrl)map[x.path]=x.signedUrl});
      ids.forEach((id,i)=>im.filter(a=>a.pier_fee_id===id&&map[a.storage_path]).forEach(a=>slips.push({url:map[a.storage_path],who:fees[i].requester||"–"})));}
  }
  return {fees:fees||[],slips};
}
function head(title,sub){return `<div class="hd"><img src="logo-smart.png" alt=""><div class="t"><h1>${title}</h1><p>${sub}</p></div><img src="logo-mrta.png" alt=""></div>`}
function html(date,{fees,slips}){
  const no="FE-"+date.replace(/-/g,"").replace(/^\d{4}/,y=>+y+543), stn=esc(S.station.name||"");
  const total=fees.reduce((s,f)=>s+Number(f.amount||0),0), cnt=fees.reduce((s,f)=>s+Number(f.boat_count||0),0);
  const w=window.bahtWords?window.bahtWords(total):"";
  let h=`<div class="pg">${head("ใบบันทึกค่าธรรมเนียมท่าเรือ","ท่าเรือ"+stn)}
   <div class="meta"><span>วันที่ <b>${bdate(date)}</b></span><span>เลขที่เอกสาร <b>${no}</b></span></div>`+
   (fees.length?`<table><tr><th width=50>ลำดับ</th><th>ผู้ขอใช้ท่า/ผู้ชำระ</th><th>ขนาดเรือ</th><th width=60>จำนวน (ลำ)</th><th width=105>จำนวนเงิน (บาท)</th></tr>
    ${fees.map((f,i)=>`<tr><td class=c>${i+1}</td><td>${esc(f.requester||"–")}</td><td>${esc(f.boat_size||"")}</td><td class=c>${f.boat_count??""}</td><td class=r>${m2(f.amount)}</td></tr>`).join("")}
    <tr class=tot><td colspan=3 class=r>รวมทั้งสิ้น (${fees.length} รายการ)</td><td class=c>${cnt}</td><td class=r>${m2(total)}</td></tr></table>
    ${w?`<p class=words>ตัวอักษร: <b>(${w})</b></p>`:""}`:`<div class=empty>ไม่มีรายการค่าธรรมเนียมในวันนี้</div>`)+
   `<div class="sign"><div><div class=ln></div>ผู้จัดทำ<br>(................................)<br>วันที่ ........./........./.........</div><div><div class=ln></div>ผู้ตรวจสอบ<br>(................................)<br>วันที่ ........./........./.........</div></div></div>`;
  const n=Math.max(1,Math.ceil(slips.length/4)), tp=1+(slips.length?n:0);
  if(slips.length) for(let p=0;p<n;p++){
    h+=`<div class="pg">${head("หลักฐานการชำระเงิน (สลิป)","ท่าเรือ"+stn+" · "+bdate(date)+" · "+no)}<div class="grid">${slips.slice(p*4,p*4+4).map((s,i)=>`<div class="cell"><b>สลิปที่ ${p*4+i+1} · ${esc(s.who)}</b><img src="${esc(s.url)}" alt=""></div>`).join("")}</div><div class="ft">หน้า ${p+2}/${tp} · รูปสลิปที่แนบไว้กับรายการค่าธรรมเนียมของวันนี้ (${slips.length} รูป)</div></div>`;
  }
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
