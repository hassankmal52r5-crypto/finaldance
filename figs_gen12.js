/* figs_gen12.js — Pomodoro mirror.
   This file used to carry a second, independent copy of the Pomodoro module (it cleared every
   interval on the page and fought the copy inside index.html, which is why the timer froze).
   The single module now lives in index.html; this file keeps the same guarded module so a stale
   cache of either file still yields exactly one working timer. */
/* 🍅 Pomodoro (floating, offline, persisted) — wall-clock based, survives background/lock.
   Single instance per page (guarded by window.__pomoV2). Remaining time is always computed from
   the stored end timestamp, never from a counter that only ticks while the page is visible. */
(function(){
if(window.__pomoV2)return;window.__pomoV2=true;
var PK="my3go.pomo.v1",FOCUS=25*60e3,SHORT=5*60e3,LONG=15*60e3,ROUNDS=4;
var st=null;try{st=JSON.parse(localStorage.getItem(PK)||"null")}catch(e){st=null}
if(st&&(!st.mode||(st.paused?typeof st.remain!=="number":typeof st.endsAt!=="number")))st=null;
function save(){try{localStorage.setItem(PK,JSON.stringify(st))}catch(e){}}
function $(id){return document.getElementById(id)}
function mmss(ms){ms=Math.max(0,ms);var s=Math.ceil(ms/1000),m=Math.floor(s/60);return (m<10?"0":"")+m+":"+((s%60)<10?"0":"")+(s%60)}
function beep(f){try{var ac=beep.ac||(beep.ac=new (window.AudioContext||window.webkitAudioContext)());if(ac.resume)ac.resume();var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.22,ac.currentTime+.04);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.55);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.6)}catch(e){}}
function ensureDom(){
 if($("pm-pill"))return true;
 var root=document.body||document.documentElement;
 if(!root)return false;
 var css=document.createElement("style");
 css.textContent="#pm-pill{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:990;background:#3b2f8f;color:#fff;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:700;box-shadow:0 4px 16px rgba(40,20,120,.35);display:flex;align-items:center;gap:8px;cursor:pointer;font-family:inherit;white-space:nowrap}"
 +"#pm-pill.brk{background:#166534}#pm-pill.offer{background:#5b4bc4;animation:pmPulse 2s infinite}@keyframes pmPulse{50%{box-shadow:0 0 0 8px rgba(91,75,196,.18)}}"
 +"#pm-panel{position:fixed;bottom:62px;left:50%;transform:translateX(-50%);z-index:991;width:min(330px,92vw);background:#fff;border-radius:18px;box-shadow:0 10px 40px rgba(30,10,90,.28);padding:16px 18px;font-family:inherit;direction:rtl;color:#1e293b}"
 +"#pm-panel h3{margin:0 0 2px;font-size:16px;display:flex;justify-content:space-between;align-items:center;gap:8px}"
 +"#pm-panel .pm-x{border:0;background:none;font-size:18px;color:#94a3b8;cursor:pointer}"
 +"#pm-panel .pm-lec{font-size:12px;color:#94a3b8;font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px}"
 +"#pm-panel .pm-time{font-size:44px;font-weight:800;text-align:center;color:#5b4bc4;direction:ltr;margin:6px 0 2px;letter-spacing:1px}"
 +"#pm-panel .pm-time.brk{color:#16a34a}"
 +"#pm-panel .pm-sub{text-align:center;font-size:13px;color:#64748b;margin-bottom:10px}"
 +"#pm-panel .pm-rounds{display:flex;justify-content:center;gap:7px;margin-bottom:12px;direction:ltr}"
 +"#pm-panel .pm-rounds i{width:11px;height:11px;border-radius:50%;background:#e2e8f0}"
 +"#pm-panel .pm-rounds i.on{background:#5b4bc4}"
 +"#pm-panel .pm-btns{display:flex;gap:8px}"
 +"#pm-panel .pm-btns button{flex:1;border:0;border-radius:11px;padding:10px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}"
 +"#pm-panel .pm-main{background:#5b4bc4;color:#fff}#pm-panel .pm-main.brk{background:#16a34a}"
 +"#pm-panel .pm-ghost{background:#eef2ff;color:#5b4bc4}"
 +"#pm-panel .pm-note{text-align:center;font-size:12px;color:#94a3b8;margin-top:10px}"
 +"#pm-panel .pm-stop{display:block;margin:8px auto 0;border:0;background:none;color:#cbd5e1;font-size:12px;cursor:pointer;text-decoration:underline}";
 document.head.appendChild(css);
 var pill=document.createElement("div");pill.id="pm-pill";pill.style.display="none";
 pill.onclick=function(){togglePanel()};root.appendChild(pill);
 var panel=document.createElement("div");panel.id="pm-panel";panel.style.display="none";
 root.appendChild(panel);
 return true;
}
function left(){return st?(st.paused?Math.max(0,st.remain||0):Math.max(0,st.endsAt-Date.now())):0}
function advance(silent,manual){
 if(!st)return;
 if(st.mode==="focus"){
  st.done=(st.done||0)+1;
  if((st.round||1)>=ROUNDS){st.mode="long";st.endsAt=Date.now()+LONG}
  else{st.round=Math.min(ROUNDS,(st.round||1)+1);st.mode="short";st.endsAt=Date.now()+SHORT}
 }else{
  if(st.mode==="long")st.round=1;
  st.mode="focus";st.endsAt=Date.now()+FOCUS;
 }
 st.paused=false;delete st.remain;save();paint();
 if(!silent){var m=st.mode;beep(m==="focus"?880:520);setTimeout(function(){if(st)beep(m==="focus"?1174:660)},180);if(navigator.vibrate)navigator.vibrate([160,90,160])}
}
function start(lec){
 st={mode:"focus",endsAt:Date.now()+FOCUS,round:1,done:0,paused:false,lec:lec||""};
 lastKey="";save();paint();beep(880);
}
function togglePause(){
 if(!st)return;
 if(st.paused){st.paused=false;st.endsAt=Date.now()+(st.remain||0);delete st.remain}
 else{st.paused=true;st.remain=Math.max(0,st.endsAt-Date.now())}
 save();paint();
}
function stopAll(){st=null;lastKey="";try{localStorage.removeItem(PK)}catch(e){}paint()}
function togglePanel(forceOpen){
 if(!ensureDom())return;
 var p=$("pm-panel");
 var open=forceOpen===true?true:(p.style.display==="none");
 p.style.display=open?"block":"none";paint();
}
window.pomoOpen=togglePanel;
function lecTitle(){
 try{var h=document.querySelector("h1");var p=h&&h.parentElement&&h.parentElement.parentElement;var d=h&&hdr.querySelector("p");return d?d.textContent.trim():""}catch(e){return ""}
}
function pillTxt(){
 var t=mmss(left());
 if(st.mode==="focus")return (st.paused?"⏸️ ":"")+"🍅 "+t+" · جولة "+st.round+" من "+ROUNDS;
 if(st.mode==="short")return "☕ "+t+" · راحة قصيرة";
 return "🛋️ "+t+" · راحة طويلة";
}
var lastKey="";
function paint(){
 if(!ensureDom())return;
 var pill=$("pm-pill"),p=$("pm-panel");
 if(!pill||!p)return;
 var open=p.style.display!=="none";
 var key=(st?(st.mode+"|"+(st.round||1)+"|"+(st.paused?1:0)+"|"+mmss(left())+"|"+(st.lec||"")):"idle")+"|"+(open?1:0)+"|"+pill.style.display+"|"+pill.className;
 if(key===lastKey)return;lastKey=key;
 if(!st){pill.style.display="none";pill.className=""}
 else{pill.style.display="flex";pill.className=st.mode==="focus"?"":"brk";pill.textContent=pillTxt()}
 if(!open)return;
 if(!st){
   p.innerHTML='<h3>🍅 بومودورو <button class="pm-x" onclick="pomoOpen()">✕</button></h3>'
   +'<div class="pm-time">25:00</div><div class="pm-sub">جاهز؟ ابدأ أول جولة تركيز وخلي الموبايل بعيد عنك 💪</div>'
   +'<div class="pm-rounds"><i></i><i></i><i></i><i></i></div>'
   +'<div class="pm-btns"><button class="pm-main" id="pm-start">ابدأ التركيز</button></div>'
   +'<div class="pm-note">25 دقيقة تركيز + 5 راحة · بعد 4 جولات راحة طويلة 15 دقيقة · الجولات بتكمل لوحدها لحد ما توقفها</div>';
   p.querySelector("#pm-start").onclick=function(){start(lecTitle())};
   return;
 }
 var brk=st.mode!=="focus";
 var dots="";for(var i=1;i<=ROUNDS;i++)dots+='<i class="'+(i<=st.round?"on":"")+'"></i>';
 var sub=st.mode==="focus"?(st.paused?"متوقف مؤقتًا ⏸️":"وقت تركيز — الموبايل بعيد عنك دلوقتي 💪"):(st.mode==="short"?"راحة — خد نفسك ☕ بعد الراحة بتبدأ جولة جديدة لوحدها":"راحة طويلة — استحقيتها 🌟");
 var mainBtn=brk?'<button class="pm-main brk" id="pm-now">ابدأ الجولة دلوقتي</button>':'<button class="pm-main" id="pm-pause">'+(st.paused?"متابعة":"إيقاف مؤقت")+"</button>";
 p.innerHTML='<h3>🍅 بومودورو <span class="pm-lec">'+(st.lec||"")+'</span><button class="pm-x" onclick="pomoOpen()">✕</button></h3>'
 +'<div class="pm-time'+(brk?" brk":"")+'">'+mmss(left())+'</div>'
 +'<div class="pm-sub">'+sub+'</div>'
 +'<div class="pm-rounds">'+dots+'</div>'
 +'<div class="pm-btns">'+mainBtn+'<button class="pm-ghost" id="pm-skip">تخطي</button></div>'
 +'<div class="pm-note">25 دقيقة تركيز + 5 راحة · بعد 4 جولات راحة طويلة 15 دقيقة · الجولات بتكمل لوحدها لحد ما توقفها</div>'
 +'<button class="pm-stop" id="pm-stop">إنهاء الجلسة</button>';
 var b;
 if(b=p.querySelector("#pm-pause"))b.onclick=togglePause;
 if(b=p.querySelector("#pm-now"))b.onclick=function(){advance(true,true);paint()};
 if(b=p.querySelector("#pm-skip"))b.onclick=function(){advance(true,true);paint()};
 if(b=p.querySelector("#pm-stop"))b.onclick=stopAll;
}
function offer(){if(st)return;if(!ensureDom())return;var pill=$("pm-pill");pill.style.display="flex";pill.className="offer";pill.textContent="🍅 ابدأ جولة تركيز"}
function unoffer(){if(st)return;if(!ensureDom())return;$("pm-pill").style.display="none"}
window.pomoOffer=offer;window.pomoUnoffer=unoffer;
var ivId=0,lastTick=Date.now();
function tick(){
 lastTick=Date.now();
 if(st&&!st.paused){
  var n=0;
  while(st&&!st.paused&&Date.now()>=st.endsAt&&n<600){advance(n>0);n++}
 }
 if(st)paint();          // no session: leave the "start a round" pill alone
}
function arm(){try{if(ivId)clearInterval(ivId)}catch(e){}ivId=setInterval(tick,1000)}
function init(){
 if(!ensureDom())return;
 if(st&&!st.paused){var g=0;while(st&&!st.paused&&Date.now()>=st.endsAt&&g<600){advance(true);g++}}
 paint();arm();
 if(window.requestAnimationFrame){
  var loop=function(){if(Date.now()-lastTick>=900)tick();window.requestAnimationFrame(loop)};
  try{window.requestAnimationFrame(loop)}catch(e){}
 }
 setInterval(function(){if(Date.now()-lastTick>3000){arm();tick()}},3000);
 document.addEventListener("visibilitychange",function(){tick()});
 window.addEventListener("focus",function(){tick()});
 window.addEventListener("pageshow",function(){tick()});
}
// entry hooks
var _gl=window.goLec;if(_gl)window.goLec=function(lid,t){_gl(lid,t);setTimeout(function(){if(!st)offer()},400)};
var _gh=window.goHome;if(_gh)window.goHome=function(){_gh();unoffer()};
var _gs=window.goSubj;if(_gs)window.goSubj=function(s){_gs(s);unoffer()};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();