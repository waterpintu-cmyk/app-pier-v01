// ตัวเลือกแบบอักษร (ชุด ThaiGraph Thai Font Pack): ใช้กับทั้งแอป สลิป และรายงาน PDF. ค่าเริ่มต้น Sarabun
(function(){
const LIST=[["Sarabun","sarabun","woff2",0,1]]; // [ชื่อ, slug, นามสกุลไฟล์, variable, มี Bold]
const KEY="appfont"; window.FONT_LIST=LIST;
const get=()=>{try{return localStorage.getItem(KEY)||"sarabun"}catch(e){return "sarabun"}};
window.applyFont=function(s,quiet){
  let st=document.getElementById("appfont"); if(!st){st=document.createElement("style");st.id="appfont";document.head.appendChild(st)}
  const f=LIST.find(x=>x[1]===s);
  if(!f||s==="sarabun"){st.textContent="";return}
  const u=n=>`fonts/f/${s}${n}.${f[2]}`, fmt=f[2]==="ttf"?"truetype":"woff2";
  let css="";
  for(const fam of ["AppFont","ReportThai"]){
    if(f[3]) css+=`@font-face{font-family:${fam};src:url(${u("")}) format("woff2");font-weight:100 900;font-display:swap}`;
    else { css+=`@font-face{font-family:${fam};src:url(${u("-r")}) format("${fmt}");font-weight:400 500;font-display:swap}`;
      css+=`@font-face{font-family:${fam};src:url(${u(f[4]?"-b":"-r")}) format("${fmt}");font-weight:600 900;font-display:swap}` }
  }
  css+=`:root{--font:AppFont,SarabunLocal,system-ui,sans-serif}`;
  st.textContent=css;
};
window.fontPicker=function(box){ if(LIST.length<2){box.style.display="none";return}
  const cur=get();
  box.innerHTML=`<label class="l" for="fpSel">แบบอักษร (ใช้ทั้งแอป สลิป และรายงาน PDF)</label>
   <select class="in" id="fpSel">${LIST.map(f=>`<option value="${f[1]}" ${f[1]===cur?"selected":""}>${f[0]}</option>`).join("")}</select>
   <div id="fpPrev" class="note" style="font-size:20px;margin-top:8px">ท่าเรือสถานีสะพานพระนั่งเกล้า 0123456789</div>`;
  box.querySelector("#fpSel").onchange=e=>{const v=e.target.value;try{localStorage.setItem(KEY,v)}catch(_){}applyFont(v);try{toast("เปลี่ยนแบบอักษรแล้ว")}catch(_){}};
};
applyFont(get());
})();
