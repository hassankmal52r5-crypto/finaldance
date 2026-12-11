(function(){
var NAME="Final Dance"; var files=["s8-meta.js", "s8-1.js"]; var i=0; var tries=0;
function swap(){
 try{
  var S8=window.__S8||{};
  if(!S8.SUBJECTS||!S8.DATA||Object.keys(S8.DATA).length===0) return false;
  if(typeof DATA!=="undefined"&&DATA){Object.keys(DATA).forEach(function(k){delete DATA[k]});Object.assign(DATA,S8.DATA)}
  if(typeof SUBJECTS!=="undefined"&&SUBJECTS){Object.keys(SUBJECTS).forEach(function(k){delete SUBJECTS[k]});Object.assign(SUBJECTS,S8.SUBJECTS)}
  if(typeof LECTURES!=="undefined"&&LECTURES&&S8.LECTURES){Object.keys(LECTURES).forEach(function(k){delete LECTURES[k]});Object.assign(LECTURES,S8.LECTURES)}
  return (typeof DATA!=="undefined")&&Object.keys(DATA).length>0;
 }catch(e){console.warn("s8 swap",e);return false}
}
function names(){
 document.title=NAME;
 var m=document.querySelector('meta[name="apple-mobile-web-app-title"]'); if(m)m.setAttribute("content",NAME);
 if(typeof headerHome==="function"&&!window.__hh){window.__hh=1;var o=headerHome;
  window.headerHome=function(){o.apply(this,arguments);try{var h1=document.querySelector("#hdr h1");if(h1)h1.textContent=NAME+" \uD83E\uDDEA"}catch(e){}};
  try{window.headerHome()}catch(e){}}
}
function finish(){
 if(!swap() && tries++<60){ setTimeout(finish,120); return; }
 names();
 if(typeof render==="function"){try{render()}catch(e){}}
}
function next(){ if(i>=files.length){finish();return;} var s=document.createElement("script"); s.src=files[i++]; s.async=false; s.onload=next; s.onerror=next; document.head.appendChild(s); }
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",next); else next();
})();
