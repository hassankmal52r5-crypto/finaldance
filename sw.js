/* Pomodoro fix (Dec 8 update): session no longer ends after the first break.
   The original advance() killed the session (st=null) when a break auto-finished; breaks now roll
   into the next focus round continuously until the user taps إنهاء الجلسة. This file replaces the module. */
(function(){
for(var __i=1;__i<100000;__i++)clearInterval(__i);
var __d;while(__d=document.getElementById("pm-pill"))__d.remove();while(__d=document.getElementById("pm-panel"))__d.remove();
var PK="my3go.pomo.v1",FOCUS=25*60e3,SHORT=5*60e3,LONG=15*60e3,ROUNDS=4;
var st=null;try{st=JSON.parse(localStorage.getItem(PK)||"null")}catch(e){st=null}
function save(){try{localStorage.setItem(PK,JSON.stringify(st))}catch(e){}}
function $(id){return document.getElementById(id)}
function mmss(ms){ms=Math.max(0,ms);var s=Math.round(ms/1000),m=Math.floor(s/60);return (m<10?"0":"")+m+":"+((s%60)<10?"0":"")+(s%60)}
function beep(f){try{var ac=beep.ac||(beep.ac=new (window.AudioContext||window.webkitAudioContext)());if(ac.resume)ac.resume();var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.22,ac.currentTime+.04);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.55);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.6)}catch(e){}}
function ensureDom(){
 if($("pm-pill"))return;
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
 pill.onclick=function(){togglePanel()};document.body.appendChild(pill);
 var panel=document.createElement("div");panel.id="pm-panel";panel.style.display="none";
 document.body.appendChild(panel);
}
function left(){return st?(st.paused?st.remain:st.endsAt-Date.now()):0}
function advance(silent,manual){
 if(!st)return;
 if(st.mode==="focus"){st.done=(st.done||0)+1;if(st.round>=ROUNDS){st.mode="long";st.endsAt=Date.now()+LONG}else{st.mode="short";st.endsAt=Date.now()+SHORT}}
 else{if(st.mode==="long")st.round=1;else st.round++;st.mode="focus";st.endsAt=Date.now()+FOCUS}
 st.paused=false;delete st.remain;save();paint();
 if(!silent){beep(st.mode==="focus"?880:520);setTimeout(function(){beep(st.mode==="focus"?1174:660)},180);if(navigator.vibrate)navigator.vibrate([160,90,160])}
}
function start(lec){
 st={mode:"focus",endsAt:Date.now()+FOCUS,round:1,done:0,paused:false,lec:lec||""};
 save();paint();beep(880);
}
function togglePause(){
 if(!st)return;
 if(st.paused){st.paused=false;st.endsAt=Date.now()+(st.remain||0);delete st.remain}
 else{st.paused=true;st.remain=Math.max(0,st.endsAt-Date.now())}
 save();paint();
}
function stopAll(){st=null;try{localStorage.removeItem(PK)}catch(e){}paint()}
function togglePanel(forceOpen){
 ensureDom();var p=$("pm-panel");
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
function paint(){
 ensureDom();var pill=$("pm-pill"),p=$("pm-panel");
 if(!st){pill.style.display="none"}
 else{pill.style.display="flex";pill.className=st.mode==="focus"?"":"brk";pill.textContent=pillTxt()}
 if(p.style.display==="none")return;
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
function offer(){if(st)return;ensureDom();var pill=$("pm-pill");pill.style.display="flex";pill.className="offer";pill.textContent="🍅 ابدأ جولة تركيز"}
function unoffer(){if(st)return;ensureDom();$("pm-pill").style.display="none"}
window.pomoOffer=offer;window.pomoUnoffer=unoffer;
// resume after reload: fast-forward through finished phases silently
if(st){while(st&&!st.paused&&Date.now()>=st.endsAt)advance(true)}
setInterval(function(){
 if(st&&!st.paused&&Date.now()>=st.endsAt)advance(false);
 if(st)paint(); 
},1000);
// entry hooks
var _gl=window.goLec;if(_gl)window.goLec=function(lid,t){_gl(lid,t);setTimeout(function(){if(!st)offer()},400)};
var _gh=window.goHome;if(_gh)window.goHome=function(){_gh();unoffer()};
var _gs=window.goSubj;if(_gs)window.goSubj=function(s){_gs(s);unoffer()};
document.addEventListener("DOMContentLoaded",function(){ensureDom();paint()});

})();
