(function(){
var NAME="Final Dance";
var files=["s8m-v3.js","s8d-v3.js"];
function load(i,cb){
  if(i>=files.length){cb();return;}
  var s=document.createElement("script");
  s.src=files[i]; s.async=false;
  s.onload=function(){load(i+1,cb)};
  s.onerror=function(){load(i+1,cb)};
  document.head.appendChild(s);
}
function apply(){
  var S8=window.__S8||{};
  if(!S8.DATA||Object.keys(S8.DATA).length===0) return false;
  try{
    if(typeof DATA!=="undefined"&&DATA){
      Object.keys(DATA).forEach(function(k){delete DATA[k]});
      Object.assign(DATA,S8.DATA);
    }
    if(typeof SUBJECTS!=="undefined"&&SUBJECTS&&S8.SUBJECTS){
      Object.keys(SUBJECTS).forEach(function(k){delete SUBJECTS[k]});
      Object.assign(SUBJECTS,S8.SUBJECTS);
    }
    if(typeof SUBJ!=="undefined"&&SUBJ&&S8.SUBJECTS){
      SUBJ.length=0;
      Object.keys(S8.SUBJECTS).forEach(function(k){SUBJ.push(k)});
    }
    if(typeof LECTURES!=="undefined"&&LECTURES&&S8.LECTURES){
      Object.keys(LECTURES).forEach(function(k){delete LECTURES[k]});
      Object.assign(LECTURES,S8.LECTURES);
    }
  }catch(e){return false}
  document.title=NAME;
  var h1=document.querySelector("#hdr h1");
  if(h1) h1.textContent=NAME+" \uD83E\uDDEA";
  return Object.keys(DATA).length===Object.keys(S8.DATA).length;
}
function go(){
  load(0,function(){
    var n=0;
    (function tick(){
      var ok=apply();
      if(ok&&typeof render==="function"){try{render()}catch(e){}}
      if(n++<24) setTimeout(tick,400);
    })();
  });
}
if(document.readyState==="complete") go();
else window.addEventListener("load",go);
})();
