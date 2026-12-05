/* محاكي الحالات — Gemini case simulator for Clark lectures (My 3go).
   Loaded by sw.js HTML injection (no index.html edit). Wraps learn() to add
   a "🎭 محاكي الحالات" card at the top of the Learn view of clark* lectures.
   Cases generate with the student's own Gemini key and cache on-device. */
(function(){
var GAPI="https://generativelanguage.googleapis.com/v1beta/";
function gk(){try{return localStorage.getItem("sheetat_gk")||localStorage.getItem("clarkpos.gk")||localStorage.getItem("my3go.gk")||""}catch(e){return""}}
function setGk(k){try{localStorage.setItem("my3go.gk",k)}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function cases(sid){try{return JSON.parse(localStorage.getItem("my3go.sim."+sid)||"[]")}catch(e){return[]}}
function saveCases(sid,a){try{localStorage.setItem("my3go.sim."+sid,JSON.stringify(a.slice(-10)))}catch(e){}}
function strip(h){var d=document.createElement("div");d.innerHTML=h||"";return d.textContent||""}
function lecText(sid){var d=DATA[sid],t="";(d.sections||[]).forEach(function(sec){t+=(sec.title_en||"")+". ";(sec.blocks||[]).forEach(function(b){t+=strip(b.en)+" "})});return t.slice(0,18000)}
function gText(prompt){
 return fetch(GAPI+"models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(gk()),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})})
 .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error((j&&j.error&&j.error.message)||("HTTP "+r.status));
  var ps=((j.candidates||[])[0]||{}).content;return ((ps&&ps.parts)||[]).map(function(p){return p.text||""}).join("")})})}
var busy={},picks={};
function cardHtml(sid){
 return '<div class="card sec sim" data-sim="'+sid+'"><div class="sechead"><h3>🎭 محاكي الحالات</h3></div><div class="simbody"></div></div>'}
function keyBox(sid){
 return '<div dir="rtl" style="text-align:right;font-size:14px;color:#57534e">عشان محاكي الحالات يشتغل، حط مفتاح جيميناي بتاعك (بيتخزن على جهازك بس):'
  +'<input id="simkey-'+sid+'" type="password" placeholder="AIza..." style="width:100%;box-sizing:border-box;padding:11px 14px;border-radius:12px;border:1px solid #d6d3d1;background:#fff;font-size:15px;margin:8px 0;direction:ltr;text-align:left">'
  +'<button class="btn" onclick="simSaveKey(\''+sid+'\')">حفظ المفتاح</button></div>'}
window.simSaveKey=function(sid){var i=document.getElementById("simkey-"+sid);var v=(i.value||"").trim();if(v.indexOf("AIza")!==0){i.style.borderColor="#dc2626";return}setGk(v);simPaint(sid)};
function caseHtml(sid,c,ci){
 var pick=(picks[sid]||{})[ci];
 var h='<div dir="rtl" style="text-align:right;border-top:1px solid #e7e5e4;padding-top:8px;margin-top:8px">';
 h+='<p style="margin:4px 0 8px"><b>الحالة:</b> '+esc(c.case)+'</p>';
 c.options.forEach(function(op,i){
  var cls="opt";
  if(pick!=null){if(i===c.a)cls+=" ok";else if(i===pick)cls+=" bad"}
  h+='<button class="'+cls+'" '+(pick!=null?"disabled":"")+' onclick="simAns(\''+sid+'\','+ci+','+i+')" style="text-align:right">'+esc(op)+'</button>'});
 if(pick!=null){
  var right=pick===c.a;
  h+='<div class="fb '+(right?"ok":"bad")+'">'+(right?"✅ صح عليك!":"❌ غلط — الصح: "+esc(c.options[c.a]))+'<span class="ar">'+esc(c.why)+'</span></div>'}
 return h+"</div>"}
function simPaint(sid){
 var box=document.querySelector('[data-sim="'+sid+'"] .simbody');if(!box)return;
 if(!gk()){box.innerHTML=keyBox(sid);return}
 if(busy[sid]===1){box.innerHTML='<div class="small" style="text-align:center;padding:14px" dir="rtl">جيميناي بيكتب حالة جديدة من المحاضرة… ⏳</div>';return}
 if(busy[sid]===-1){box.innerHTML='<div dir="rtl" style="text-align:center;color:#dc2626;font-size:14px;padding:8px">التوليد فشل، جرب تاني</div><button class="btn" onclick="simGen(\''+sid+'\')">🔄 جرب تاني</button>';return}
 var cs=cases(sid),h="";
 if(!cs.length){h='<div class="small" dir="rtl" style="text-align:right">جيميناي بيولّد حالة سريرية من محتوى المحاضرة، تختار الوضعية الصح، وهو يصححلك ويشرح ليه. كل حالة بتتخزن على جهازك.</div>'}
 for(var i=cs.length-1;i>=0;i--)h+=caseHtml(sid,cs[i],i);
 h+='<button class="btn" style="margin-top:10px" onclick="simGen(\''+sid+'\')">🎭 '+(cs.length?"حالة تانية":"ولّد أول حالة")+'</button>';
 box.innerHTML=h}
window.simPaint=simPaint;
window.simGen=function(sid){
 if(!gk()||busy[sid]===1)return;
 busy[sid]=1;simPaint(sid);
 var prompt="من محتوى محاضرة وضعيات الأشعة دي، اصنع حالة سريرية قصيرة لتختبر فهم الطالب: مريض جاي قسم الأشعة بشكوى أو إصابة معينة، والمطلوب يختار البروجكشن/الوضعية الصح من 3 اختيارات. رد بصيغة JSON فقط بدون أي كلام زيادة وبدون markdown: {\"case\":\"وصف الحالة بالعامية المصرية في سطرين\",\"options\":[\"اختيار1\",\"اختيار2\",\"اختيار3\"],\"a\":0,\"why\":\"شرح بالعامية المصرية ليه الاختيار الصح هو الصح وليه الباقي غلط، من نص المحاضرة\"}. الاختيارات أسماء بروجكشنز بالإنجليزي زي ما هي في الكتاب، والإجابة الصح لازم تكون مدعومة من المحتوى تحت. a هو رقم الاختيار الصح (0 أو 1 أو 2). نوّع الحالات كل مرة.\n\n=== محتوى المحاضرة ===\n"+lecText(sid);
 gText(prompt).then(function(out){
  var m=out.replace(/```json|```/g,"").match(/\{[\s\S]*\}/);if(!m)throw new Error("parse");
  var c=JSON.parse(m[0]);if(!c||!c.case||!Array.isArray(c.options)||c.options.length!==3||!(c.a>=0&&c.a<3)||!c.why)throw new Error("parse");
  var a=cases(sid);a.push(c);saveCases(sid,a);
  busy[sid]=0;simPaint(sid);
 },function(){busy[sid]=-1;simPaint(sid)})};
window.simAns=function(sid,ci,oi){
 if(!picks[sid])picks[sid]={};
 if(picks[sid][ci]!=null)return;
 picks[sid][ci]=oi;simPaint(sid)};
/* wrap learn(): inject the card at the top of Clark lectures' Learn view */
function wrap(){
 if(typeof window.learn!=="function")return false;
 var ol=window.learn;
 window.learn=function(sid){
  var h=ol.apply(this,arguments);
  if(String(sid).indexOf("clark")===0)h=cardHtml(sid)+h;
  return h};
 return true}
if(!wrap())var tw=setInterval(function(){if(wrap())clearInterval(tw)},300);
/* hydrate the card body whenever it appears */
new MutationObserver(function(){
 document.querySelectorAll(".card.sim .simbody").forEach(function(b){
  if(!b.innerHTML){var c=b.closest("[data-sim]");if(c)simPaint(c.getAttribute("data-sim"))}})}).observe(document.documentElement,{childList:true,subtree:true});
})();
