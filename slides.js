/* Presentation tab (🎬 عرض): turns a lecture into a slide deck.
   Slides: title -> per-section (section title, content slides, image slides) -> end.
   Paragraphs and bullets reveal one by one on tap, on-screen buttons or arrow keys.
   Bilingual EN/AR, fully client-side, no dependencies, works offline. */
(function(){
"use strict";
var FONT="Tahoma,'Segoe UI',system-ui,-apple-system,Arial,sans-serif";
var PR={lid:null,slides:[],i:0,step:1,total:1};

function plain(h){return String(h||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim()}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function arNum(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}

/* split a block's HTML into reveal elements: paragraphs and list items, keeping inline formatting */
function elems(h){
 var out=[],re=/<li>[\s\S]*?<\/li>|<p>[\s\S]*?<\/p>/g,m;
 while((m=re.exec(h)))out.push(m[0]);
 if(!out.length&&plain(h))out.push("<p>"+h+"</p>");
 return out;
}

/* ---- build the deck for one lecture ---- */
function build(lid){
 var D=window.DATA||(typeof DATA!=="undefined"?DATA:null);var d=D&&D[lid];if(!d)return null;
 var subj=String(lid).replace(/\d+$/,"");
 var S=(typeof SUBJECTS!=="undefined"&&SUBJECTS[subj])||{};
 var slides=[];
 slides.push({t:"title",en:String(d.lec||lid),ar:"عرض المحاضرة",sub:S.name||"",steps:1});
 (d.sections||[]).forEach(function(sec,si){
  slides.push({t:"sec",n:si+1,ar:plain(sec.title_ar),en:plain(sec.title_en),steps:1});
  /* content slides: chunk reveal elements, max 2 per slide or ~640 chars */
  var chunk=[],clen=0;
  function flush(){
   if(!chunk.length)return;
   slides.push({t:"body",els:chunk.slice(),steps:chunk.length,sec:si+1});
   chunk=[];clen=0;
  }
  (sec.blocks||[]).forEach(function(bl){
   var ee=elems(bl.en||""),aa=elems(bl.ar||""),n=Math.max(ee.length,aa.length);
   for(var k=0;k<n;k++){
    var e=ee[Math.min(k,ee.length-1)]||"",a=aa[Math.min(k,aa.length-1)]||"";
    var l=plain(e).length+plain(a).length;
    if(chunk.length&&(chunk.length>=2||clen+l>480))flush();
    chunk.push({en:e,ar:a});clen+=l;
   }
  });
  flush();
  /* image slides for this section, same distribution as picsFor() */
  var ps=((typeof PICS!=="undefined"&&PICS[lid])||[]);
  var mine=[];
  ps.forEach(function(p,j){if(Math.min(d.sections.length-1,Math.floor((j+0.5)*d.sections.length/ps.length))===si)mine.push(p)});
  for(var g=0;g<mine.length;g+=2){
   slides.push({t:"pics",sec:si+1,pics:mine.slice(g,g+2),steps:mine.slice(g,g+2).length});
  }
 });
 var nb=(d.sections||[]).reduce(function(a,s){return a+(s.blocks||[]).length},0);
 slides.push({t:"end",secs:(d.sections||[]).length,blocks:nb,steps:1});
 var total=0;slides.forEach(function(s){total+=s.steps});
 PR.lid=lid;PR.slides=slides;PR.i=0;PR.step=1;PR.total=total;
 return slides;
}

/* ---- slide html ---- */
function slideHtml(s){
 if(s.t==="title"){
  return "<div class=\"prc prt\">"+
   "<div class=\"prkicker\">🎬 "+esc(s.ar)+"</div>"+
   "<h1 dir=\"ltr\">"+esc(s.en)+"</h1>"+
   (s.sub?"<div class=\"prsub\" dir=\"ltr\">"+esc(s.sub)+"</div>":"")+
   "<div class=\"prhint\">اضغط في أي مكان أو السهم عشان تكمل · tap or use arrow keys</div></div>";
 }
 if(s.t==="sec"){
  return "<div class=\"prc prs\">"+
   "<div class=\"prsecno\">القسم "+arNum(s.n)+"</div>"+
   "<h2>"+esc(s.ar||s.en)+"</h2>"+
   (s.ar&&s.en?"<div class=\"prsub\" dir=\"ltr\">"+esc(s.en)+"</div>":"")+"</div>";
 }
 if(s.t==="body"){
  var h="<div class=\"prc prb\">";
  s.els.forEach(function(el,k){
   var vis=k<PR.step,nw=k===PR.step-1;
   h+="<div class=\"prel"+(vis?" on":"")+(nw?" new":"")+"\">"+
      "<div class=\"pren\" dir=\"ltr\">"+el.en+"</div>"+
      "<div class=\"prar\" dir=\"rtl\">"+el.ar+"</div></div>";
  });
  return h+"</div>";
 }
 if(s.t==="pics"){
  var h="<div class=\"prc prp\">";
  s.pics.forEach(function(p,k){
   var vis=k<PR.step,nw=k===PR.step-1;
   h+="<div class=\"prel prfig"+(vis?" on":"")+(nw?" new":"")+"\">"+
      "<div class=\"primg\" onclick=\"event.stopPropagation();openPic('"+p[0]+"')\">"+
      "<img alt=\"slide "+p[1]+"\" data-f=\""+p[0]+"\">"+
      "<div class=\"figcap\">صورة من سلايدات المحاضرة · slide "+p[1]+" · اضغط للتكبير</div></div></div>";
  });
  return h+"</div>";
 }
 /* end */
 return "<div class=\"prc pre\">"+
  "<div class=\"prfin\">🎉</div><h2>خلصنا المحاضرة!</h2>"+
  "<p class=\"prsub\">"+arNum(s.secs)+" قسم · "+arNum(s.blocks)+" نقطة · راجعها تاني أو ارجع للتعلّم</p>"+
  "<button class=\"prback\" onclick=\"event.stopPropagation();setTab('learn')\">📖 رجوع للمحاضرة</button></div>";
}

/* ---- progress + shell ---- */
function doneSteps(){
 var n=0;
 for(var k=0;k<PR.i;k++)n+=PR.slides[k].steps;
 return n+PR.step;
}
function dots(s){
 if(s.steps<2)return "";
 var h="<span class=\"prdots\">";
 for(var k=0;k<s.steps;k++)h+="<i class=\""+(k<PR.step?"on":"")+"\"></i>";
 return h+"</span>";
}
function view(lid){
 if(PR.lid!==lid||!PR.slides.length){if(!build(lid))return "<div class=\"card\"><b>🎬 العرض التقديمي</b><p class=\"small\">المحاضرة دي مفيهاش محتوى للعرض.</p></div>"}
 setTimeout(function(){prShow(0)},0);
 return "<div class=\"card prcard\">"+
  "<div class=\"prtop\"><b>🎬 العرض التقديمي</b><span class=\"prcount\" id=\"prcount\"></span></div>"+
  "<div class=\"prbar\"><i id=\"prbari\"></i></div>"+
  "<div class=\"prstage\" id=\"prstage\"></div>"+
  "<div class=\"prnav\">"+
   "<button class=\"prbtn prmain\" id=\"prnext\" onclick=\"event.stopPropagation();prGo(1)\">التالي ←</button>"+
   "<span class=\"prmid\" id=\"prmid\"></span>"+
   "<button class=\"prbtn\" id=\"prprev\" onclick=\"event.stopPropagation();prGo(-1)\">→ السابق</button>"+
  "</div></div>";
}
function prShow(dir){
 var st=document.getElementById("prstage");if(!st)return;
 var s=PR.slides[PR.i];
 st.innerHTML="<div class=\"pranim "+(dir>0?"fw":dir<0?"bw":"")+"\">"+slideHtml(s)+"</div>";
 var c=document.getElementById("prcount");if(c)c.textContent=arNum(PR.i+1)+" / "+arNum(PR.slides.length);
 var m=document.getElementById("prmid");if(m)m.innerHTML=dots(s);
 var b=document.getElementById("prbari");if(b)b.style.width=(doneSteps()/PR.total*100).toFixed(1)+"%";
 var pv=document.getElementById("prprev");if(pv)pv.disabled=PR.i===0&&PR.step===1;
 var nx=document.getElementById("prnext");
 if(nx){var last=PR.i===PR.slides.length-1&&PR.step===s.steps;nx.disabled=last;nx.textContent=last?"النهاية 🎉":"التالي ←"}
 if(typeof hydrate==="function")hydrate();
}
window.prGo=function(d){
 if(!PR.slides.length)return;
 var s=PR.slides[PR.i];
 if(d>0){
  if(PR.step<s.steps)PR.step++;
  else if(PR.i<PR.slides.length-1){PR.i++;PR.step=1}
  else return;
 }else{
  if(PR.step>1)PR.step--;
  else if(PR.i>0){PR.i--;PR.step=PR.slides[PR.i].steps}
  else return;
 }
 prShow(d);
};
/* tap anywhere on the slide advances; arrows too */
document.addEventListener("click",function(e){
 var st=e.target.closest&&e.target.closest("#prstage");
 if(!st||e.target.closest("button,a,.primg"))return;
 window.prGo(1);
});
document.addEventListener("keydown",function(e){
 if(typeof tab==="undefined"||tab!=="pres")return;
 if(!document.getElementById("prstage"))return;
 if(document.getElementById("vfull")||window.__vfull)return;
 var t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
 if(e.key==="ArrowLeft"||e.key===" "||e.key==="Enter"||e.key==="PageDown"){e.preventDefault();window.prGo(1)}
 else if(e.key==="ArrowRight"||e.key==="PageUp"){e.preventDefault();window.prGo(-1)}
});

/* ---- styles ---- */
var st=document.createElement("style");
st.textContent=
".prcard{padding:12px;direction:rtl}"+
".prtop{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}"+
".prcount{font-size:12px;color:var(--muted);font-weight:700}"+
".prbar{height:5px;border-radius:99px;background:var(--line,#e5e7eb);overflow:hidden;margin-bottom:8px}"+
".prbar i{display:block;height:100%;width:0;background:var(--grad,linear-gradient(90deg,#7c3aed,#db2777));border-radius:99px;transition:width .45s ease}"+
".prstage{position:relative;min-height:320px;height:min(56vh,500px);border-radius:18px;overflow:hidden;background:linear-gradient(160deg,#f5f3ff,#fdf2f8);border:1px solid var(--line,#e5e7eb);cursor:pointer;touch-action:manipulation}"+
".pranim{height:100%;overflow-y:auto;padding:22px 18px}"+
".pranim.fw{animation:prfw .45s ease}.pranim.bw{animation:prbw .45s ease}"+
"@keyframes prfw{from{opacity:0;transform:translateX(-26px)}to{opacity:1;transform:none}}"+
"@keyframes prbw{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:none}}"+
".prc{min-height:100%;display:flex;flex-direction:column;justify-content:center;gap:10px}"+
".prt{align-items:center;text-align:center}"+
".prkicker{font-weight:800;font-size:15px;color:#7c3aed;background:#ede9fe;border-radius:99px;padding:6px 16px}"+
".prt h1{font-size:23px;line-height:1.5;margin:10px 0 2px;color:#1e1b4b}"+
".prsub{font-size:13.5px;color:var(--muted,#6b7280)}"+
".prhint{margin-top:18px;font-size:12.5px;color:#9ca3af}"+
".prs{align-items:center;text-align:center}"+
".prsecno{font-weight:800;font-size:13px;color:#fff;background:var(--grad,linear-gradient(90deg,#7c3aed,#db2777));border-radius:99px;padding:5px 16px}"+
".prs h2{font-size:24px;line-height:1.7;margin:12px 0 2px;color:#1e1b4b}"+
".prb{justify-content:flex-start;gap:14px}"+
".prel{display:none;background:#fff;border-radius:16px;padding:13px 15px;box-shadow:0 3px 12px rgba(30,27,75,.08);border:1px solid #ede9fe}"+
".prel.on{display:block}"+
".prel.new{animation:prin .55s cubic-bezier(.2,.8,.3,1)}"+
"@keyframes prin{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:none}}"+
".pren{font-size:15.5px;line-height:1.8;color:#111827;text-align:left}"+
".pren b{color:#6d28d9}"+
".prar{font-size:15px;line-height:1.9;color:#374151;margin-top:8px;padding-top:8px;border-top:1px dashed #e5e7eb}"+
".prar b{color:#be185d}"+
".prp{justify-content:flex-start;gap:14px;align-items:center}"+
".prfig{width:100%}"+
".primg{background:#fff;border-radius:16px;padding:10px;box-shadow:0 3px 12px rgba(30,27,75,.1);text-align:center;cursor:zoom-in}"+
".primg img{max-width:100%;max-height:240px;border-radius:10px;background:#fff}"+
".primg .figcap{font-size:11.5px;color:var(--muted,#6b7280);margin-top:6px}"+
".pre{align-items:center;text-align:center}"+
".prfin{font-size:52px}"+
".pre h2{color:#1e1b4b;margin:6px 0}"+
".prback{margin-top:14px;border:0;border-radius:14px;padding:11px 22px;font-weight:800;font-size:14px;color:#fff;background:var(--grad,linear-gradient(90deg,#7c3aed,#db2777));cursor:pointer}"+
".prnav{display:flex;align-items:center;gap:8px;margin-top:10px}"+
".prbtn{border:1.5px solid var(--line,#e5e7eb);background:#fff;border-radius:13px;padding:9px 14px;font-size:13.5px;font-weight:800;color:#4b5563;cursor:pointer}"+
".prbtn:disabled{opacity:.35;cursor:default}"+
".prmain{flex:1;border:0;color:#fff;background:var(--grad,linear-gradient(90deg,#7c3aed,#db2777))}"+
".prmid{min-width:60px;text-align:center}"+
".prdots i{display:inline-block;width:7px;height:7px;border-radius:99px;background:#d1d5db;margin:0 2.5px;transition:all .3s}"+
".prdots i.on{background:#7c3aed;width:16px}"+
".tabs{overflow-x:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}.tabs button{flex:1 0 auto!important;padding:9px 7px!important}";
document.head.appendChild(st);

/* ---- hook into the app (same pattern, idempotent) ---- */
function hook(){
 if(window.__prHooked||typeof tabsHtml!=="function"||typeof prog!=="function")return;window.__prHooked=1;
 var _th=tabsHtml;
 tabsHtml=function(sid){
  var h=_th(sid).replace(/<button[^>]*onclick="setTab\('pres'\)"[^>]*>.*?<\/button>/g,""),k="onclick=\"setTab('learn')\"",i=h.indexOf(k);
  if(i<0)return h;
  var e=h.indexOf("</button>",i)+9;
  return h.slice(0,e)+"<button class=\""+(tab==="pres"?"on":"")+"\" onclick=\"setTab('pres')\">🎬 عرض</button>"+h.slice(e);
 };
 var _pg=prog;
 prog=function(sid){return tab==="pres"?view(sid):_pg(sid)};
}
if(document.readyState==="complete")hook();else addEventListener("load",hook);
})();
