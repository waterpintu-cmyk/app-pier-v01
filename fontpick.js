// ตัวเลือกแบบอักษร (ชุด ThaiGraph Thai Font Pack): ใช้กับทั้งแอป สลิป และรายงาน PDF. ค่าเริ่มต้น Sarabun
(function(){
const LIST=[["Chonburi", "chonburi", "woff2", 0, 0], ["Srisakdi", "srisakdi", "woff2", 0, 1], ["TH Sarabun New", "th-sarabun-new", "ttf", 0, 1], ["TH Sarabun PSK", "th-sarabun-psk", "ttf", 0, 1], ["Charm", "charm", "woff2", 0, 1], ["Charmonman", "charmonman", "woff2", 0, 1], ["Itim", "itim", "woff2", 0, 0], ["Mali", "mali", "woff2", 0, 1], ["Playpen Sans Thai", "playpen-sans-thai", "woff2", 1, 0], ["Sriracha", "sriracha", "woff2", 0, 0], ["Anuphan", "anuphan", "woff2", 1, 0], ["Athiti", "athiti", "woff2", 0, 1], ["Bai Jamjuree", "bai-jamjuree", "woff2", 0, 1], ["Chakra Petch", "chakra-petch", "woff2", 0, 1], ["Fahkwang", "fahkwang", "woff2", 0, 1], ["IBM Plex Sans Thai", "ibm-plex-sans-thai", "woff2", 0, 1], ["IBM Plex Sans Thai Looped", "ibm-plex-sans-thai-looped", "woff2", 0, 1], ["K2D", "k2d", "woff2", 0, 1], ["Kanit", "kanit", "woff2", 0, 1], ["KoHo", "koho", "woff2", 0, 1], ["Kodchasan", "kodchasan", "woff2", 0, 1], ["Krub", "krub", "woff2", 0, 1], ["Mitr", "mitr", "woff2", 0, 1], ["Niramit", "niramit", "woff2", 0, 1], ["Noto Sans Thai", "noto-sans-thai", "woff2", 1, 0], ["Noto Sans Thai Looped", "noto-sans-thai-looped", "woff2", 1, 0], ["Pattaya", "pattaya", "woff2", 0, 0], ["Prompt", "prompt", "woff2", 0, 1], ["Sarabun", "sarabun", "woff2", 0, 1], ["Thasadith", "thasadith", "woff2", 0, 1], ["Maitree", "maitree", "woff2", 0, 1], ["Noto Serif Thai", "noto-serif-thai", "woff2", 1, 0], ["Pridi", "pridi", "woff2", 0, 1], ["Taviraj", "taviraj", "woff2", 0, 1], ["Trirong", "trirong", "woff2", 0, 1], ["ThaiGraph Condensed", "thaigraph-condensed", "woff2", 0, 1]]; // [ชื่อ, slug, นามสกุลไฟล์, variable, มี Bold]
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
