(function(){
var NAME="Final Dance"; var files=["s8-meta.js", "s8-1.js"]; var i=0;
function apply(){
 try{
  if(window.DATA){Object.keys(DATA).forEach(function(k){delete DATA[k]});Object.assign(DATA,window.__S8.DATA)}
  if(window.SUBJECTS&&window.__S8.SUBJECTS){Object.keys(SUBJECTS).forEach(function(k){delete SUBJECTS[k]});Object.assign(SUBJECTS,window.__S8.SUBJECTS)}
  if(window.LECTURES&&window.__S8.LECTURES){Object.keys(LECTURES).forEach(function(k){delete LECTURES[k]});Object.assign(LECTURES,window.__S8.LECTURES)}
 }catch(e){console.warn("s8 swap",e)}
 document.title=NAME;
 var m=document.querySelector('meta[name="apple-mobile-web-app-title"]'); if(m)m.setAttribute("content",NAME);
 if(typeof window.headerHome==="function"&&!window.__hh){window.__hh=1;var o=window.headerHome;
  window.headerHome=function(){o.apply(this,arguments);try{var h1=document.querySelector("#hdr h1");if(h1)h1.textContent=NAME+" \uD83E\uDDEA"}catch(e){}};
  try{window.headerHome()}catch(e){}}
 if(typeof window.render==="function"){try{window.render()}catch(e){}}
}
function next(){ if(i>=files.length){apply();return;} var s=document.createElement("script"); s.src=files[i++]; s.async=false; s.onload=next; s.onerror=next; document.head.appendChild(s); }
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",next); else next();
})();
