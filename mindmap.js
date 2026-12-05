/* Mind Map tab (خريطة ذهنية): built from each lecture's own sections and terms. Fully client-side, works offline. */
(function(){
"use strict";
var FONT="Tahoma,'Segoe UI',system-ui,-apple-system,Arial,sans-serif";
var THEMES=[
 {id:"purple",name:"🟣 بنفسجي",bg:["#f5f3ff","#ede9fe"],root:["#2563eb","#7c3aed","#c026d3"],rootTxt:"#fff",
  cols:["#7c3aed","#db2777","#0891b2","#ea580c","#16a34a","#2563eb","#ca8a04","#9333ea","#e11d48","#0d9488"],
  subFill:"#ffffff",subTxt:"#1e1b4b",subMute:"#6b7280",mainTxt:"#fff",glow:false,deco:"bubbles",sticker:false},
 {id:"neon",name:"🌌 نيون",bg:["#0f0a1f","#1a1040"],root:["#22d3ee","#8b5cf6","#ec4899"],rootTxt:"#fff",
  cols:["#22d3ee","#a78bfa","#f472b6","#fbbf24","#34d399","#60a5fa","#fb7185","#c084fc","#2dd4bf","#f97316"],
  subFill:"#171033",subTxt:"#f5f3ff",subMute:"#a5a3c8",mainTxt:"#0f0a1f",glow:true,deco:"stars",sticker:false},
 {id:"paper",name:"🧡 ورقي",bg:["#fff7ed","#ffedd5"],root:["#fb923c","#f43f5e","#f43f5e"],rootTxt:"#fff",
  cols:["#fda4af","#fcd34d","#86efac","#93c5fd","#c4b5fd","#fdba74","#5eead4","#f9a8d4","#bef264","#a5b4fc"],
  subFill:"#fffdf8",subTxt:"#3b2f2f",subMute:"#7c6a5d",mainTxt:"#3b2f2f",glow:false,deco:"dots",sticker:true}
];
var MM={theme:0,tr:null,lid:null,lay:null};
try{var t0=+localStorage.getItem("jl_mm_theme");if(t0>=0&&t0<THEMES.length)MM.theme=t0}catch(e){}

var cv=document.createElement("canvas"),cx=cv.getContext&&cv.getContext("2d");
function tw(s,size,wt){if(cx){cx.font=wt+" "+size+"px "+FONT;return cx.measureText(s).width}return s.length*size*.55}
function plain(h){return String(h||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim()}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function isAr(s){return /[\u0600-\u06FF]/.test(s)}
function wrap(text,size,wt,maxW,maxLines){
 var words=text.split(" "),lines=[],cur="";
 words.forEach(function(w){var t=cur?cur+" "+w:w;if(cur&&tw(t,size,wt)>maxW){lines.push(cur);cur=w}else cur=t});
 if(cur)lines.push(cur);
 if(maxLines&&lines.length>maxLines){var keep=lines.slice(0,maxLines);keep[maxLines-1]=keep[maxLines-1].replace(/[\s،,:؛;.]+$/,"")+"…";lines=keep}
 return lines;
}
function clip(s,n){s=s.trim();if(s.length<=n)return s;var c=s.slice(0,n),i=Math.max(c.lastIndexOf(" "),n-12);return c.slice(0,i>8?i:n).replace(/[\s،,:؛;.]+$/,"")+"…"}
function gloss(s){s=plain(s);var m=s.split(/[:؛;]|\.\s/)[0];if(m&&m.length>=10)s=m;return clip(s,38)}

/* ---- data: lecture -> tree ---- */
function buildTree(lid){
 var d=window.DATA||(typeof DATA!=="undefined"?DATA:null);d=d&&d[lid];if(!d)return null;
 var lecT=String(d.lec||"").replace(/^Lecture\s*\d+\s*[-–:]\s*/i,"");
 var root={en:d.name||"",sub:lecT,kids:[]};
 (d.sections||[]).forEach(function(s){
  var ar=plain(s.title_ar),en=plain(s.title_en);
  var b={ar:ar,en:en,kids:[]};
  var seen={};
  (s.terms||[]).slice(0,4).forEach(function(t){var k=plain(t[0]);if(!k||seen[k.toLowerCase()])return;seen[k.toLowerCase()]=1;b.kids.push({en:clip(k,34),ar:gloss(t[2]||t[1]||"")})});
  if(b.kids.length<3){
   (s.blocks||[]).forEach(function(bl){
    if(b.kids.length>=3)return;
    var m=/<b>([^<]{3,60})<\/b>/.exec(bl.en||"");var k=m?plain(m[1]):"";
    if(!k||seen[k.toLowerCase()])return;seen[k.toLowerCase()]=1;
    var a=/<b>([^<]{2,60})<\/b>/.exec(bl.ar||"");
    b.kids.push({en:clip(k,34),ar:a?"":gloss(bl.ar||"")});
   });
  }
  if(b.kids.length===0&&(s.blocks||[]).length){var f=s.blocks[0];b.kids.push({en:clip(plain(f.en),40),ar:""})}
  if(ar||en)root.kids.push(b);
 });
 return root;
}

/* ---- layout: root in the middle, branches left and right, points beside each branch ---- */
function layout(root){
 var L={nodes:[],edges:[],W:0,H:0};
 var rootLines=wrap(root.en,34,"700",260,4),subLines=root.sub?wrap(root.sub,19,"400",300,2):[];
 var rw=0;rootLines.forEach(function(l){rw=Math.max(rw,tw(l,34,"700"))});subLines.forEach(function(l){rw=Math.max(rw,tw(l,19,"400"))});
 rw=Math.min(rw+64,330);var rh=rootLines.length*42+subLines.length*26+44;
 var N=root.kids.length,sides=[[],[]];
 root.kids.forEach(function(k,i){sides[(i%2===0)?0:1].push(k)});
 // right side gets the first (reading order), left gets the others
 var blocks=[];
 [0,1].forEach(function(si){
  var y=0,arr=[];
  sides[si].forEach(function(k){
   var mainLines=k.ar?wrap(k.ar,28,"700",210,3):[],enLines=k.en?wrap(k.en,18,"400",210,2):[];
   var mw=0;mainLines.forEach(function(l){mw=Math.max(mw,tw(l,28,"700"))});enLines.forEach(function(l){mw=Math.max(mw,tw(l,18,"400"))});
   mw=Math.max(mw+44,150);var mh=mainLines.length*34+enLines.length*23+30;
   var kids=k.kids.map(function(c){
    var tl=wrap(c.en,22,"700",250,2),al=c.ar?wrap(c.ar,18,"400",250,2):[];
    var w=0;tl.forEach(function(l){w=Math.max(w,tw(l,22,"700"))});al.forEach(function(l){w=Math.max(w,tw(l,18,"400"))});
    return {tl:tl,al:al,w:Math.max(w+34,110),h:tl.length*27+al.length*23+22};
   });
   var kh=0;kids.forEach(function(c){kh+=c.h+16});kh=Math.max(kh-16,0);
   var bh=Math.max(mh,kh);
   arr.push({k:k,mainLines:mainLines,enLines:enLines,mw:mw,mh:mh,kids:kids,kh:kh,bh:bh,y:y});
   y+=bh+34;
  });
  blocks.push({arr:arr,h:Math.max(y-34,0)});
 });
 var H=Math.max(blocks[0].h,blocks[1].h,rh);
 var gap1=56,gap2=56;
 var maxMW=[0,0],maxKW=[0,0];
 blocks.forEach(function(b,si){b.arr.forEach(function(x){maxMW[si]=Math.max(maxMW[si],x.mw);x.kids.forEach(function(c){maxKW[si]=Math.max(maxKW[si],c.w)})})});
 var halfL=rw/2+gap1+maxMW[1]+gap2+maxKW[1],halfR=rw/2+gap1+maxMW[0]+gap2+maxKW[0];
 var cxm=Math.max(halfL,halfR)+30,cym=H/2+30;
 L.W=cxm*2;L.H=H+60;
 L.root={x:cxm,y:cym,w:rw,h:rh,lines:rootLines,sub:subLines};
 L.core=rw/2+gap1+Math.max(maxMW[0],maxMW[1]);
 var ci=0;
 [0,1].forEach(function(si){
  var dir=si===0?1:-1,off=(H-blocks[si].h)/2+30;
  blocks[si].arr.forEach(function(x){
   var col=ci++;var by=off+x.y+x.bh/2;
   var mx=cxm+dir*(rw/2+gap1+x.mw/2);
   var node={x:mx,y:by,w:x.mw,h:x.mh,lines:x.mainLines,en:x.enLines,col:(col),dir:dir,kids:[]};
   var ky=off+x.y+(x.bh-x.kh)/2;
   x.kids.forEach(function(c){
    var kx=mx+dir*(x.mw/2+gap2+c.w/2);
    node.kids.push({x:kx,y:ky+c.h/2,w:c.w,h:c.h,tl:c.tl,al:c.al});ky+=c.h+16;
   });
   L.nodes.push(node);
  });
 });
 // keep branch colours in reading order (right first, then left, alternating like the source order)
 var order=[];root.kids.forEach(function(k,i){order.push(i)});
 var r=0,l=0,right=blocks[0].arr.length;
 L.nodes.forEach(function(n,i){var idx=i<right?i*2:(i-right)*2+1;n.col=idx});
 return L;
}

function curve(x1,y1,x2,y2){var mx=(x1+x2)/2;return "M"+x1.toFixed(1)+" "+y1.toFixed(1)+" C"+mx.toFixed(1)+" "+y1.toFixed(1)+" "+mx.toFixed(1)+" "+y2.toFixed(1)+" "+x2.toFixed(1)+" "+y2.toFixed(1)}
function textLines(lines,x,y,size,wt,fill,lh,extra){
 var out="",ar=0;
 lines.forEach(function(l,i){var rtl=isAr(l);out+="<tspan x=\""+x.toFixed(1)+"\" y=\""+(y+i*lh).toFixed(1)+"\""+(rtl?" direction=\"rtl\" unicode-bidi=\"plaintext\"":"")+">"+esc(l)+"</tspan>"});
 return "<text text-anchor=\"middle\" font-family=\""+FONT+"\" font-size=\""+size+"\" font-weight=\""+wt+"\" fill=\""+fill+"\""+(extra||"")+">"+out+"</text>";
}
function svgFor(L,T){
 var s="",id="mm"+T.id;
 var defs="<defs><linearGradient id=\""+id+"bg\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\""+L.W+"\" y2=\""+L.H+"\"><stop offset=\"0\" stop-color=\""+T.bg[0]+"\"/><stop offset=\"1\" stop-color=\""+T.bg[1]+"\"/></linearGradient>"+
  "<linearGradient id=\""+id+"rt\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\""+T.root[0]+"\"/><stop offset=\".55\" stop-color=\""+T.root[1]+"\"/><stop offset=\"1\" stop-color=\""+T.root[2]+"\"/></linearGradient>"+
  (T.glow?"<filter id=\""+id+"gl\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"5\" result=\"b\"/><feMerge><feMergeNode in=\"b\"/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter>":"")+"</defs>";
 var edges="",nodes="",deco="";
 // background decoration (deterministic)
 var seed=7;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
 var DW=L.W,DH=L.H,i;
 if(T.deco==="bubbles"){for(i=0;i<26;i++){deco+="<circle cx=\""+(rnd()*DW).toFixed(0)+"\" cy=\""+(rnd()*DH).toFixed(0)+"\" r=\""+(14+rnd()*60).toFixed(0)+"\" fill=\""+T.cols[i%T.cols.length]+"\" opacity=\".07\"/>"}}
 else if(T.deco==="stars"){for(i=0;i<70;i++){deco+="<circle cx=\""+(rnd()*DW).toFixed(0)+"\" cy=\""+(rnd()*DH).toFixed(0)+"\" r=\""+(1+rnd()*3).toFixed(1)+"\" fill=\"#fff\" opacity=\""+(.15+rnd()*.5).toFixed(2)+"\"/>"}}
 else {for(i=0;i<90;i++){deco+="<circle cx=\""+(rnd()*DW).toFixed(0)+"\" cy=\""+(rnd()*DH).toFixed(0)+"\" r=\"4\" fill=\"#fb923c\" opacity=\".18\"/>"}}
 var R=L.root,gl=T.glow?" filter=\"url(#"+id+"gl)\"":"";
 L.nodes.forEach(function(n){
  var col=T.cols[n.col%T.cols.length],d=n.dir;
  var x1=R.x+d*R.w/2-d*10,y1=R.y,x2=n.x-d*n.w/2+d*10,y2=n.y;
  edges+="<path d=\""+curve(x1,y1,x2,y2)+"\" fill=\"none\" stroke=\""+col+"\" stroke-width=\"12\" stroke-linecap=\"round\" opacity=\".92\""+gl+"/>";
  n.kids.forEach(function(c){
   var a1=n.x+d*n.w/2-d*8,b1=n.y,a2=c.x-d*c.w/2+d*8,b2=c.y;
   edges+="<path d=\""+curve(a1,b1,a2,b2)+"\" fill=\"none\" stroke=\""+col+"\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".8\"/>";
  });
 });
 var rr=Math.min(R.h/2,52);
 nodes+="<rect x=\""+(R.x-R.w/2).toFixed(1)+"\" y=\""+(R.y-R.h/2).toFixed(1)+"\" width=\""+R.w.toFixed(1)+"\" height=\""+R.h.toFixed(1)+"\" rx=\""+rr+"\" fill=\"url(#"+id+"rt)\""+(T.sticker?" stroke=\"#3b2f2f\" stroke-width=\"4\"":"")+gl+"/>";
 var ry=R.y-R.h/2+22+34*.8;
 nodes+=textLines(R.lines,R.x,ry,34,700,T.rootTxt,42);
 if(R.sub.length)nodes+=textLines(R.sub,R.x,ry+R.lines.length*42-4,19,400,T.rootTxt,26," opacity=\".9\"");
 L.nodes.forEach(function(n){
  var col=T.cols[n.col%T.cols.length];
  if(T.sticker)nodes+="<rect x=\""+(n.x-n.w/2+5).toFixed(1)+"\" y=\""+(n.y-n.h/2+6).toFixed(1)+"\" width=\""+n.w.toFixed(1)+"\" height=\""+n.h.toFixed(1)+"\" rx=\"20\" fill=\"#3b2f2f\"/>";
  nodes+="<rect x=\""+(n.x-n.w/2).toFixed(1)+"\" y=\""+(n.y-n.h/2).toFixed(1)+"\" width=\""+n.w.toFixed(1)+"\" height=\""+n.h.toFixed(1)+"\" rx=\"20\" fill=\""+col+"\""+(T.sticker?" stroke=\"#3b2f2f\" stroke-width=\"3\"":"")+gl+"/>";
  var ty=n.y-n.h/2+15+28*.8;
  nodes+=textLines(n.lines,n.x,ty,28,700,T.mainTxt,34);
  if(n.en.length)nodes+=textLines(n.en,n.x,ty+n.lines.length*34-6,18,400,T.mainTxt,23," opacity=\".85\"");
  n.kids.forEach(function(c){
   if(T.sticker)nodes+="<rect x=\""+(c.x-c.w/2+3).toFixed(1)+"\" y=\""+(c.y-c.h/2+4).toFixed(1)+"\" width=\""+c.w.toFixed(1)+"\" height=\""+c.h.toFixed(1)+"\" rx=\"16\" fill=\"#3b2f2f\" opacity=\".85\"/>";
   nodes+="<rect x=\""+(c.x-c.w/2).toFixed(1)+"\" y=\""+(c.y-c.h/2).toFixed(1)+"\" width=\""+c.w.toFixed(1)+"\" height=\""+c.h.toFixed(1)+"\" rx=\"16\" fill=\""+T.subFill+"\" stroke=\""+col+"\" stroke-width=\""+(T.sticker?3:3)+"\""+(T.sticker?"":"")+"/>";
   var cy=c.y-c.h/2+11+22*.8;
   nodes+=textLines(c.tl,c.x,cy,22,700,T.subTxt,27);
   if(c.al.length)nodes+=textLines(c.al,c.x,cy+c.tl.length*27-4,18,400,T.subMute,23);
  });
 });
 return {defs:defs,bg:"<rect x=\"-6000\" y=\"-6000\" width=\""+(DW+12000)+"\" height=\""+(DH+12000)+"\" fill=\"url(#"+id+"bg)\"/>",deco:deco,body:edges+nodes};
}

/* ---- view ---- */
function view(lid){
 var tree=buildTree(lid);
 if(!tree||!tree.kids.length)return "<div class=\"card\"><b>🧠 الخريطة الذهنية</b><p class=\"small\">مفيش محتوى كفاية للمحاضرة دي لعمل خريطة.</p></div>";
 if(MM.lid!==lid||!MM.lay){MM.lid=lid;MM.lay=layout(tree);MM.tr=null}
 var T=THEMES[MM.theme],S=svgFor(MM.lay,T);
 var tb="<div class=\"mmtb\">"+THEMES.map(function(t,i){return "<button class=\""+(i===MM.theme?"on":"")+"\" onclick=\"mmTheme("+i+")\">"+t.name+"</button>"}).join("")+"</div>";
 var ctl="<div class=\"mmctl\"><button onclick=\"mmZoom(1.3)\" aria-label=\"تكبير\">＋</button><button onclick=\"mmZoom(1/1.3)\" aria-label=\"تصغير\">－</button><button onclick=\"mmFit()\" aria-label=\"الكل\">⤢</button><button onclick=\"mmSave()\" aria-label=\"حفظ\">💾</button></div>";
 var svg="<svg id=\"mmsvg\" xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\">"+S.defs+"<g id=\"mmg\"><g>"+S.bg+S.deco+"</g>"+S.body+"</g></svg>";
 setTimeout(init,0);
 return "<div class=\"card mmcard\"><div class=\"mmhead\"><b>🧠 الخريطة الذهنية</b><span class=\"small\">اسحب بإصبعك وكبّر بإصبعين</span></div>"+tb+"<div class=\"mmbox\" id=\"mmbox\" style=\"background:"+T.bg[0]+"\">"+svg+ctl+"</div></div>";
}
function apply(){var g=document.getElementById("mmg");if(g&&MM.tr)g.setAttribute("transform","translate("+MM.tr.x.toFixed(1)+" "+MM.tr.y.toFixed(1)+") scale("+MM.tr.k.toFixed(4)+")")}
function fit(){
 var b=document.getElementById("mmbox"),L=MM.lay;if(!b||!L)return;
 var bw=b.clientWidth,bh=b.clientHeight;
 var k=Math.min(bw/L.W,bh/L.H);
 // start on the title and its main branches (points are one pan away)
 var kc=bw/(L.core*2+40),k0=Math.max(k,Math.min(kc,1)),x=bw/2-L.root.x*k0,y=bh/2-L.H/2*k0;
 if(k0<=k)x=bw/2-L.W/2*k0;
 MM.tr={x:x,y:y,k:k0,fit:k};apply();
}
function init(){var b=document.getElementById("mmbox");if(!b)return;if(!MM.tr||b.clientWidth===0)fit();else apply()}
function zoomAt(f,px,py){var t=MM.tr;if(!t)return;var k=Math.max(.12,Math.min(2.2,t.k*f));f=k/t.k;t.x=px-(px-t.x)*f;t.y=py-(py-t.y)*f;t.k=k;apply()}
window.mmZoom=function(f){var b=document.getElementById("mmbox");if(b)zoomAt(f,b.clientWidth/2,b.clientHeight/2)};
window.mmFit=function(){var b=document.getElementById("mmbox"),L=MM.lay;if(!b||!L)return;var k=Math.min(b.clientWidth/L.W,b.clientHeight/L.H);MM.tr={x:b.clientWidth/2-L.W/2*k,y:b.clientHeight/2-L.H/2*k,k:k};apply()};
window.mmTheme=function(i){MM.theme=i;try{localStorage.setItem("jl_mm_theme",String(i))}catch(e){}var keep=MM.tr;render();if(keep){MM.tr=keep;apply()}};
window.mmSave=function(){
 var L=MM.lay,T=THEMES[MM.theme];if(!L)return;
 var S=svgFor(L,T),sc=1.4,w=Math.round(L.W*sc),h=Math.round(L.H*sc);
 var xml="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\""+w+"\" height=\""+h+"\" viewBox=\"0 0 "+L.W+" "+L.H+"\">"+S.defs+S.bg+S.deco+S.body+"</svg>";
 var img=new Image();
 img.onload=function(){try{var c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);
  c.toBlob(function(bl){if(!bl)return;var a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="mindmap-"+(MM.lid||"lecture")+".png";document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)},"image/png")}catch(e){}};
 img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(xml);
};
/* pan + pinch + wheel on the map */
var ptr={};
function pd(e){var b=e.target.closest&&e.target.closest("#mmbox");if(!b||e.target.closest(".mmctl"))return;ptr[e.pointerId]={x:e.clientX,y:e.clientY};try{b.setPointerCapture(e.pointerId)}catch(x){}}
function pm(e){var p=ptr[e.pointerId];if(!p||!MM.tr)return;var b=document.getElementById("mmbox");if(!b)return;
 var ids=Object.keys(ptr);
 if(ids.length===1){MM.tr.x+=e.clientX-p.x;MM.tr.y+=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;apply()}
 else if(ids.length>=2){var o=ptr[ids[0]==e.pointerId?ids[1]:ids[0]];var d0=Math.hypot(p.x-o.x,p.y-o.y);p.x=e.clientX;p.y=e.clientY;var d1=Math.hypot(p.x-o.x,p.y-o.y);
  if(d0>5){var r=b.getBoundingClientRect();zoomAt(d1/d0,(p.x+o.x)/2-r.left,(p.y+o.y)/2-r.top)}}
}
function pu(e){delete ptr[e.pointerId]}
document.addEventListener("pointerdown",pd);document.addEventListener("pointermove",pm);document.addEventListener("pointerup",pu);document.addEventListener("pointercancel",pu);
document.addEventListener("wheel",function(e){var b=e.target.closest&&e.target.closest("#mmbox");if(!b)return;e.preventDefault();var r=b.getBoundingClientRect();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)},{passive:false});

/* ---- styles ---- */
var st=document.createElement("style");
st.textContent=".mmcard{padding:12px}.mmhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.mmhead .small{font-size:11.5px;color:var(--muted)}"+
".mmtb{display:flex;gap:6px;margin-bottom:8px}.mmtb button{flex:1;border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:7px 2px;font-size:12px;font-weight:700;color:var(--muted);cursor:pointer}.mmtb button.on{background:var(--grad);color:#fff;border-color:transparent}"+
".mmbox{position:relative;height:min(68vh,560px);border-radius:16px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;border:1px solid var(--line)}.mmbox svg{display:block;touch-action:none}"+
".mmctl{position:absolute;left:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}.mmctl button{width:38px;height:38px;border-radius:12px;border:0;background:rgba(255,255,255,.92);box-shadow:0 2px 8px rgba(30,27,75,.25);font-size:18px;font-weight:800;color:#4c1d95;cursor:pointer}"+
".tabs{overflow-x:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}.tabs button{flex:1 0 auto!important;padding:9px 7px!important}";
document.head.appendChild(st);

/* ---- hook into the app (same pattern as the shortcuts tab) ---- */
function hook(){
 if(window.__mmHooked||typeof tabsHtml!=="function"||typeof prog!=="function")return;window.__mmHooked=1;
 var _th=tabsHtml;
 tabsHtml=function(sid){
  var h=_th(sid),k="onclick=\"setTab('learn')\"",i=h.indexOf(k);
  if(i<0)return h;
  var e=h.indexOf("</button>",i)+9;
  return h.slice(0,e)+"<button class=\""+(tab==="mm"?"on":"")+"\" onclick=\"setTab('mm')\">🧠 خريطة</button>"+h.slice(e);
 };
 var _pg=prog;
 prog=function(sid){return tab==="mm"?view(sid):_pg(sid)};
}
if(document.readyState==="complete")hook();else addEventListener("load",hook);
})();
