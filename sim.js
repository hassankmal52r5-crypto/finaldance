/* تبويبات جيميناي لمحاضرات كلارك (My 3go): محاكي الحالات + اسأل الوضعية + كويز متولد.
   Loaded by sw.js HTML injection (no index.html edit). Each feature is its own tab
   in the Clark lecture tab row. Content generates with the student's own Gemini key
   and caches on-device. */
(function(){
var GAPI="https://generativelanguage.googleapis.com/v1beta/";
function gk(){try{return localStorage.getItem("my3go.gk")||localStorage.getItem("sheetat_gk")||localStorage.getItem("clarkpos.gk")||""}catch(e){return""}}
function setGk(k){try{localStorage.setItem("my3go.gk",k)}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function strip(h){var d=document.createElement("div");d.innerHTML=h||"";return d.textContent||""}
function lecText(sid){var d=DATA[sid],t="";(d.sections||[]).forEach(function(sec){t+=(sec.title_en||"")+". ";(sec.blocks||[]).forEach(function(b){t+=strip(b.en)+" "})});return t.slice(0,18000)}
function gText(prompt){
 return fetch(GAPI+"models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(gk()),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})})
 .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error((j&&j.error&&j.error.message)||("HTTP "+r.status));
  var ps=((j.candidates||[])[0]||{}).content;return ((ps&&ps.parts)||[]).map(function(p){return p.text||""}).join("")})})}
function isClark(sid){return String(sid).indexOf("clark")===0}

/* ---- key box (shared, live-validated) ---- */
function keyBox(sid){
 return '<div dir="rtl" style="text-align:right;font-size:14px;color:#57534e">عشان المميزات دي تشتغل، حط مفتاح جيميناي بتاعك (بيتخزن على جهازك بس):'
  +'<input id="aikey-'+sid+'" type="password" placeholder="AIza..." autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr" style="width:100%;box-sizing:border-box;padding:11px 14px;border-radius:12px;border:1px solid #d6d3d1;background:#fff;font-size:15px;margin:8px 0;text-align:left">'
  +'<div id="aikeymsg-'+sid+'" dir="rtl" style="display:none;font-size:13px;margin:0 0 8px;text-align:right"></div>'
  +'<button class="btn" onclick="aiSaveKey(\''+sid+'\')">حفظ المفتاح</button></div>'}
window.aiSaveKey=function(sid){
 var inp=document.getElementById("aikey-"+sid),msg=document.getElementById("aikeymsg-"+sid);
 var v=(inp.value||"").replace(/[^A-Za-z0-9_-]/g,"");
 if(!v){inp.style.borderColor="#dc2626";msg.style.display="block";msg.style.color="#dc2626";msg.textContent="الصق المفتاح الأول";return}
 inp.style.borderColor="";msg.style.display="block";msg.style.color="#78716c";msg.textContent="بيتأكد من المفتاح…";
 fetch(GAPI+"models?pageSize=1&key="+encodeURIComponent(v)).then(function(r){
  if(r.ok){setGk(v);msg.style.display="none";render();return}
  inp.style.borderColor="#dc2626";msg.style.color="#dc2626";msg.textContent="المفتاح مش مقبول — اتأكد إنك نسخته كامل، أو إن النت شغال، وجرب تاني"},
 function(){inp.style.borderColor="#dc2626";msg.style.color="#dc2626";msg.textContent="المفتاح مش مقبول — اتأكد إنك نسخته كامل، أو إن النت شغال، وجرب تاني"})};

/* ---- 🎭 محاكي الحالات ---- */
function cases(sid){try{return JSON.parse(localStorage.getItem("my3go.sim."+sid)||"[]")}catch(e){return[]}}
function saveCases(sid,a){try{localStorage.setItem("my3go.sim."+sid,JSON.stringify(a.slice(-10)))}catch(e){}}
var simBusy={},picks={};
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
 var box=document.querySelector('[data-sim="'+sid+'"]');if(!box)return;
 if(!gk()){box.innerHTML=keyBox(sid);return}
 if(simBusy[sid]===1){box.innerHTML='<div class="small" style="text-align:center;padding:14px" dir="rtl">جيميناي بيكتب حالة جديدة من المحاضرة… ⏳</div>';return}
 if(simBusy[sid]===-1){box.innerHTML='<div dir="rtl" style="text-align:center;color:#dc2626;font-size:14px;padding:8px">التوليد فشل، جرب تاني</div><button class="btn" onclick="simGen(\''+sid+'\')">🔄 جرب تاني</button>';return}
 var cs=cases(sid),h="";
 if(!cs.length){h='<div class="small" dir="rtl" style="text-align:right">جيميناي بيولّد حالة سريرية من محتوى المحاضرة، تختار الوضعية الصح، وهو يصححلك ويشرح ليه. كل حالة بتتخزن على جهازك.</div>'}
 for(var i=cs.length-1;i>=0;i--)h+=caseHtml(sid,cs[i],i);
 h+='<button class="btn" style="margin-top:10px" onclick="simGen(\''+sid+'\')">🎭 '+(cs.length?"حالة تانية":"ولّد أول حالة")+'</button>';
 box.innerHTML=h}
window.simPaint=simPaint;
window.simGen=function(sid){
 if(!gk()||simBusy[sid]===1)return;
 simBusy[sid]=1;simPaint(sid);
 var prompt="من محتوى محاضرة وضعيات الأشعة دي، اصنع حالة سريرية قصيرة لتختبر فهم الطالب: مريض جاي قسم الأشعة بشكوى أو إصابة معينة، والمطلوب يختار البروجكشن/الوضعية الصح من 3 اختيارات. رد بصيغة JSON فقط بدون أي كلام زيادة وبدون markdown: {\"case\":\"وصف الحالة بالعامية المصرية في سطرين\",\"options\":[\"اختيار1\",\"اختيار2\",\"اختيار3\"],\"a\":0,\"why\":\"شرح بالعامية المصرية ليه الاختيار الصح هو الصح وليه الباقي غلط، من نص المحاضرة\"}. الاختيارات أسماء بروجكشنز بالإنجليزي زي ما هي في الكتاب، والإجابة الصح لازم تكون مدعومة من المحتوى تحت. a هو رقم الاختيار الصح (0 أو 1 أو 2). نوّع الحالات كل مرة.\n\n=== محتوى المحاضرة ===\n"+lecText(sid);
 gText(prompt).then(function(out){
  var m=out.replace(/```json|```/g,"").match(/\{[\s\S]*\}/);if(!m)throw new Error("parse");
  var c=JSON.parse(m[0]);if(!c||!c.case||!Array.isArray(c.options)||c.options.length!==3||!(c.a>=0&&c.a<3)||!c.why)throw new Error("parse");
  var a=cases(sid);a.push(c);saveCases(sid,a);
  simBusy[sid]=0;simPaint(sid);
 },function(){simBusy[sid]=-1;simPaint(sid)})};
window.simAns=function(sid,ci,oi){
 if(!picks[sid])picks[sid]={};
 if(picks[sid][ci]!=null)return;
 picks[sid][ci]=oi;simPaint(sid)};

/* ---- 💬 اسأل الوضعية ---- */
function askMsgs(sid){try{return JSON.parse(localStorage.getItem("my3go.ask."+sid)||"[]")}catch(e){return[]}}
function saveAsk(sid,a){try{localStorage.setItem("my3go.ask."+sid,JSON.stringify(a.slice(-20)))}catch(e){}}
var askBusy={};
function askPaint(sid){
 var box=document.querySelector('[data-ask="'+sid+'"]');if(!box)return;
 if(!gk()){box.innerHTML=keyBox(sid);return}
 var ms=askMsgs(sid),h='<div dir="rtl" style="text-align:right">'
  +'<div class="small" style="margin-bottom:8px">اسأل أي سؤال عن وضعيات المحاضرة دي، وجيميناي هيجاوبك من نص المحاضرة نفسها بالعامية المصري.</div>';
 ms.forEach(function(m){
  h+='<div style="background:#ede9fe;border-radius:14px 14px 4px 14px;padding:9px 13px;margin:6px 0 6px 40px;font-size:14px">'+esc(m.q)+'</div>'
   +'<div style="background:#f5f5f4;border-radius:14px 14px 14px 4px;padding:9px 13px;margin:6px 40px 6px 0;font-size:14px">'+esc(m.a)+'</div>'});
 if(askBusy[sid])h+='<div class="small" style="text-align:center;padding:8px">جيميناي بيفكر… ⏳</div>';
 h+='<input id="askin-'+sid+'" type="text" placeholder="اكتب سؤالك هنا…" style="width:100%;box-sizing:border-box;padding:11px 14px;border-radius:12px;border:1px solid #d6d3d1;font-size:15px;margin:8px 0;text-align:right">'
  +'<button class="btn" onclick="askSend(\''+sid+'\')">💬 اسأل</button>'
  +(ms.length?'<button class="btn" style="background:#e7e5e4;color:#44403c;margin-top:6px" onclick="askClear(\''+sid+'\')">🗑️ امسح المحادثة</button>':"")
  +'<div class="small" style="margin-top:8px;color:#78716c">بيشتغل بمفتاح جيميناي بتاعك، والمحادثة بتتخزن على جهازك بس.</div></div>';
 box.innerHTML=h}
window.askSend=function(sid){
 var inp=document.getElementById("askin-"+sid),q=(inp.value||"").trim();
 if(!q||askBusy[sid]||!gk())return;
 var ms=askMsgs(sid);ms.push({q:q});saveAsk(sid,ms);askBusy[sid]=1;askPaint(sid);
 var ctx="";ms.slice(-4,-1).forEach(function(m){ctx+="س: "+m.q+"\nج: "+m.a+"\n"});
 var prompt="أنت مساعد طالب في مادة وضعيات الأشعة. جاوب على سؤاله بالعامية المصرية في 2-4 جمل، معتمدًا على محتوى المحاضرة تحت بس. المصطلحات العلمية تفضل بالإنجليزي زي ما هي في الكتاب. لو الإجابة مش موجودة في المحتوى، قول بوضوح إن المحاضرة مش بتغطي النقطة دي ومتخترعش إجابة.\n"+(ctx?"=== آخر أسئلة ===\n"+ctx:"")+"=== سؤال الطالب ===\n"+q+"\n\n=== محتوى المحاضرة ===\n"+lecText(sid);
 gText(prompt).then(function(out){
  var ms2=askMsgs(sid);ms2[ms2.length-1].a=out.trim()||"معنديش إجابة واضحة من المحاضرة.";
  saveAsk(sid,ms2);askBusy[sid]=0;askPaint(sid)},
 function(){var ms2=askMsgs(sid);ms2[ms2.length-1].a="حصلت مشكلة في الاتصال، جرب تاني.";saveAsk(sid,ms2);askBusy[sid]=0;askPaint(sid)})};
window.askClear=function(sid){saveAsk(sid,[]);askPaint(sid)};

/* ---- 📝 كويز متولد ---- */
var QZ={},quizBusy={};
function quizCache(sid){try{var q=JSON.parse(localStorage.getItem("my3go.quiz."+sid)||"null");return q&&q.qs?q:null}catch(e){return null}}
function saveQuizCache(sid,q){try{localStorage.setItem("my3go.quiz."+sid,JSON.stringify(q))}catch(e){}}
function quizPaint(sid){
 var box=document.querySelector('[data-gquiz="'+sid+'"]');if(!box)return;
 if(!gk()){box.innerHTML=keyBox(sid);return}
 if(quizBusy[sid]){box.innerHTML='<div class="small" style="text-align:center;padding:14px" dir="rtl">جيميناي بيولّد 5 أسئلة من المحاضرة… ⏳</div>';return}
 var z=QZ[sid];
 if(!z){
  var c=quizCache(sid);
  var h='<div dir="rtl" style="text-align:right"><div class="small" style="margin-bottom:8px">جيميناي بيولّد 5 أسئلة اختيار من متعدد من محتوى المحاضرة، ويصححلك كل إجابة فورًا ويشرح ليه. الكويز بيتخزن على جهازك.</div>'
   +'<button class="btn" onclick="quizStart(\''+sid+'\')">📝 '+(c?"ابدأ الكويز":"ولّد كويز")+'</button>'
   +(c?'<button class="btn" style="background:#e7e5e4;color:#44403c;margin-top:6px" onclick="quizGen(\''+sid+'\')">🔄 ولّد أسئلة جديدة</button>':"")+'</div>';
  box.innerHTML=h;return}
 if(z.done){
  var em=z.score>=4?"🏆":(z.score>=3?"💪":"📚");
  box.innerHTML='<div dir="rtl" style="text-align:center;padding:10px"><div style="font-size:34px">'+em+'</div>'
   +'<div style="font-size:18px;font-weight:700;margin:6px 0">خلّصت! نتيجتك '+z.score+' من '+z.qs.length+'</div>'
   +'<div class="small" style="margin-bottom:10px">'+(z.score>=4?"ممتاز، ثابت المعلومة!":(z.score>=3?"كويس، راجع الغلطات فوق":"راجع المحاضرة وجرب كويز جديد"))+'</div>'
   +'<button class="btn" onclick="quizGen(\''+sid+'\')">🔄 ولّد كويز جديد</button></div>';return}
 var q=z.qs[z.i];
 var h='<div dir="rtl" style="text-align:right">'
  +'<div style="display:flex;justify-content:space-between;font-size:13px;color:#57534e;margin:4px 0 8px"><span>السؤال '+(z.i+1)+' من '+z.qs.length+'</span><span>نتيجتك: '+z.score+'/'+(z.i+(z.pick!=null?1:0))+'</span></div>'
  +'<p style="margin:4px 0 8px;font-weight:600">'+esc(q.q)+'</p>';
 q.options.forEach(function(op,i){
  var cls="opt";
  if(z.pick!=null){if(i===q.a)cls+=" ok";else if(i===z.pick)cls+=" bad"}
  h+='<button class="'+cls+'" '+(z.pick!=null?"disabled":"")+' onclick="quizAns(\''+sid+'\','+i+')" style="text-align:left;direction:ltr">'+esc(op)+'</button>'});
 if(z.pick!=null){
  var right=z.pick===q.a;
  h+='<div class="fb '+(right?"ok":"bad")+'">'+(right?"✅ صح عليك!":"❌ غلط — الصح: "+esc(q.options[q.a]))+'<span class="ar">'+esc(q.why)+'</span></div>'
   +'<button class="btn" style="margin-top:10px" onclick="quizNext(\''+sid+'\')">'+(z.i+1<z.qs.length?"← السؤال اللي بعده":"🏁 النتيجة")+'</button>'}
 box.innerHTML=h+"</div>"}
window.quizStart=function(sid){
 var c=quizCache(sid);
 if(c){QZ[sid]={qs:c.qs,i:0,score:0,pick:null,done:false};quizPaint(sid)}
 else quizGen(sid)};
window.quizGen=function(sid){
 if(!gk()||quizBusy[sid])return;
 quizBusy[sid]=1;QZ[sid]=null;quizPaint(sid);
 var prompt="من محتوى محاضرة وضعيات الأشعة دي، اصنع كويز 5 أسئلة اختيار من متعدد لتختبر فهم الطالب للمحاضرة. رد بصيغة JSON فقط بدون أي كلام زيادة وبدون markdown: [{\"q\":\"السؤال بالعربي\",\"options\":[\"اختيار1\",\"اختيار2\",\"اختيار3\",\"اختيار4\"],\"a\":0,\"why\":\"شرح بالعامية المصرية ليه الإجابة الصح هي الصح، من نص المحاضرة\"}]. القواعد: 5 أسئلة بالظبط، كل سؤال 4 اختيارات، a هو رقم الاختيار الصح (0-3)، الأسئلة بالعامية المصرية لكن المصطلحات العلمية والبروجكشنز والأرقام والمسافات بالإنجليزي زي ما هي في المحتوى، والإجابة الصح لازم تكون مدعومة من المحتوى تحت، ونوّع مواضيع الأسئلة على أجزاء المحاضرة.\n\n=== محتوى المحاضرة ===\n"+lecText(sid);
 gText(prompt).then(function(out){
  var m=out.replace(/```json|```/g,"").match(/\[[\s\S]*\]/);if(!m)throw new Error("parse");
  var qs=JSON.parse(m[0]);
  if(!Array.isArray(qs)||qs.length!==5)throw new Error("parse");
  qs.forEach(function(q){if(!q||!q.q||!Array.isArray(q.options)||q.options.length!==4||!(q.a>=0&&q.a<4)||!q.why)throw new Error("parse")});
  saveQuizCache(sid,{qs:qs});
  quizBusy[sid]=0;QZ[sid]={qs:qs,i:0,score:0,pick:null,done:false};quizPaint(sid)},
 function(){quizBusy[sid]=0;quizPaint(sid);
  var box=document.querySelector('[data-gquiz="'+sid+'"]');
  if(box)box.innerHTML='<div dir="rtl" style="text-align:center;color:#dc2626;font-size:14px;padding:8px">التوليد فشل، جرب تاني</div><button class="btn" onclick="quizGen(\''+sid+'\')">🔄 جرب تاني</button>'})};
window.quizAns=function(sid,i){
 var z=QZ[sid];if(!z||z.pick!=null)return;
 z.pick=i;if(i===z.qs[z.i].a)z.score++;
 quizPaint(sid)};
window.quizNext=function(sid){
 var z=QZ[sid];if(!z)return;
 if(z.i+1<z.qs.length){z.i++;z.pick=null}else z.done=true;
 quizPaint(sid)};

/* ---- hook into the app (same pattern as the mindmap tab) ---- */
var st=document.createElement("style");
st.textContent=".tabs{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}.tabs button{flex:0 0 auto;padding:9px 10px}";
document.head.appendChild(st);
function shell(sid,kind,title){
 return '<div class="card sec"><div class="sechead"><h3>'+title+'</h3></div><div class="aibody" data-'+kind+'="'+sid+'"></div></div>'}
function hook(){
 if(window.__aitabsHooked||typeof tabsHtml!=="function"||typeof prog!=="function")return false;
 window.__aitabsHooked=1;
 var _th=tabsHtml;
 tabsHtml=function(sid){
  var h=_th(sid);
  if(!isClark(sid))return h;
  var k="onclick=\"setTab('learn')\"",i=h.indexOf(k);
  if(i<0)return h;
  var e=h.indexOf("</button>",i)+9;
  return h.slice(0,e)
   +'<button class="'+(tab==="sim"?"on":"")+'" onclick="setTab(\'sim\')">🎭 محاكي</button>'
   +'<button class="'+(tab==="ask"?"on":"")+'" onclick="setTab(\'ask\')">💬 اسأل</button>'
   +'<button class="'+(tab==="gquiz"?"on":"")+'" onclick="setTab(\'gquiz\')">📝 كويز</button>'
   +h.slice(e)};
 var _pg=prog;
 prog=function(sid){
  if(!isClark(sid))return _pg(sid);
  if(tab==="sim")return shell(sid,"sim","🎭 محاكي الحالات");
  if(tab==="ask")return shell(sid,"ask","💬 اسأل الوضعية");
  if(tab==="gquiz")return shell(sid,"gquiz","📝 كويز متولد");
  return _pg(sid)};
 return true}
if(!hook())var tw=setInterval(function(){if(hook())clearInterval(tw)},300);
/* hydrate tab bodies whenever they appear */
new MutationObserver(function(){
 document.querySelectorAll(".aibody").forEach(function(b){
  if(b.innerHTML)return;
  var sid=b.getAttribute("data-sim");if(sid){simPaint(sid);return}
  sid=b.getAttribute("data-ask");if(sid){askPaint(sid);return}
  sid=b.getAttribute("data-gquiz");if(sid)quizPaint(sid)})}).observe(document.documentElement,{childList:true,subtree:true});
})();
