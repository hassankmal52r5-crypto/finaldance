const SC_ABBR={
 ct1:[["TAT","Transverse Axial Tomography"],["CAT","Computerized Axial Tomography"],["CTAT","Computerized Transaxial Tomography"],["DAT","Digital Axial Tomography"]],
 ct2:[["EBT","Electron Beam Tomography (5th generation)"]],
 ct3:[["DAS","Data Acquisition System"],["HVG","High Voltage Generator"]],
 ct4:[["DAS","Data Acquisition System"]],
 ct6:[["HU","Hounsfield Units (CT numbers)"],["WW","Window Width"],["WL","Window Level"],["FOV","Field Of View"]],
 ct7:[["ART","Algebraic Reconstruction Technique"],["MIP","Maximum Intensity Projection"],["MPR","Multiplanar Reconstruction"],["PACS","Picture Archiving and Communication System"]],
 ct9:[["QA","Quality Assurance"],["QC","Quality Control"]],
 ct11:[["CTA","CT Angiography"],["MDCT","Multi-Detector row CT"]],
 ct12:[["CBCT","Cone Beam CT"],["DSCT","Dual-Source CT"],["VC","Virtual Colonoscopy"],["CTA","CT Angiography"]],
 bio9:[["LET","Linear Energy Transfer"]],
 bio10:[["TBI","Total Body Irradiation"]],
 np4:[["SA","Specific Activity"]],
 np10:[["PET","Positron Emission Tomography"],["FDG","Fluorodeoxyglucose"]],
 np11:[["ALI","Annual Limit on Intake"]],
 photo3:[["AE","Absorption Efficiency"],["CE","Conversion Efficiency"]],
 photo4:[["AEC","Automatic Exposure Control (phototimer)"]]
};
/* ---------- shortcuts tab: abbreviations, keywords, quick facts ---------- */
const SCACHE={};
const SC_DULL=new Set("after before body define defined defines equals which what about between during called following correct answer units unit type types from into than that this with when where does used uses using ______ likely mean means value values result results other each both more less most least many much only also same their there these those first second third high higher low lower large small list name give state explain describe".split(" "));
function scStrip(s){return String(s||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim()}
function scData(sid){
 if(SCACHE[sid])return SCACHE[sid];
 const d=DATA[sid];
 const texts=[];
 d.sections.forEach(sc=>{sc.blocks.forEach(b=>texts.push(scStrip(b.en)));(sc.terms||[]).forEach(t=>texts.push(scStrip(t[0]+" "+t[1])))});
 d.flash.forEach(c=>texts.push(scStrip(c.f+": "+c.b)));
 d.quiz.forEach(q=>texts.push(scStrip(q.q)));
 d.recall.forEach(q=>texts.push(scStrip(q.q+" "+q.a)));
 const abl=(SC_ABBR[sid]||[]).map(x=>({a:x[0],f:x[1]}));
 // keywords
 const kw=[],seen=new Set();
 d.sections.forEach(sc=>(sc.terms||[]).forEach(tm=>{const k=tm[0].trim().toLowerCase();if(seen.has(k))return;seen.add(k);kw.push({t:tm[0].trim(),e:tm[1],a:tm[2]||""})}));
 // exam-focus words (how often a word appears in the lecture's questions)
 const cnt={};
 const qt=d.quiz.map(q=>q.q+" "+(q.o&&q.o[q.a]!=null?q.o[q.a]:"")).concat(d.recall.map(q=>q.q+" "+q.a));
 qt.forEach(q=>nToks(q).forEach(w=>{cnt[w]=(cnt[w]||0)+1}));
 const dfL={};
 texts.forEach(t=>nToks(t).forEach(w=>{dfL[w]=(dfL[w]||0)+1}));
 const focus=Object.keys(cnt).filter(w=>cnt[w]>=2&&!SC_DULL.has(w)).sort((x,y)=>cnt[y]-cnt[x]||x.localeCompare(y)).slice(0,14).map(w=>({w:w,n:cnt[w]}));
 // quick facts: flash cards with numbers / lists / limits
 const facts=[];
 const trig=/\d|\bnot\b|\bonly\b|\balways\b|\bnever\b|\bexcept\b|\bversus\b|\bvs\b|\bhigher\b|\blower\b|\bmost\b|\bfirst\b|\blargest\b|\bsmallest\b/i;
 const nd=noteData(sid);
 nd.cards.forEach(c=>{
  const b=scStrip(c.b);
  if(!trig.test(b)&&!/\d/.test(c.f))return;
  facts.push({f:scStrip(c.f),b:b.length>170?b.slice(0,167).replace(/\s+\S*$/,"")+"...":b,hits:c.hits,tier:c.tier});
 });
 return SCACHE[sid]={abbr:abl,kw:kw,focus:focus,facts:facts.slice(0,14)};
}

function shortcuts(sid){
 const r=scData(sid);
 let h=`<div class="card"><div dir="rtl" style="text-align:right"><b>⚡ اختصارات المحاضرة · Shortcuts</b><div class="small">كل اللي محتاجه تراجع بيه بسرعة قبل الامتحان: أرقام وقواعد، اختصارات المصطلحات، وكل الكلمات المفتاحية. كله مجمّع من المحاضرة نفسها.</div></div></div>`;
 if(r.abbr.length){
  h+=`<div class="card"><div class="ntier" style="margin-top:0">🔤 اختصارات المصطلحات · Abbreviations</div>`+r.abbr.map(x=>`<div class="nterm"><b>${x.a}</b> = ${x.f}</div>`).join("")+`</div>`;
 }
 if(r.facts.length){
  h+=`<div class="card"><div class="ntier" style="margin-top:0">🎯 أرقام وقواعد سريعة · Quick facts</div>`+r.facts.map((c,i)=>`<div class="note t${c.tier===1?1:2}"><div class="nq"><span class="nn">${i+1}</span>${c.f}</div><div class="na">${c.b}</div></div>`).join("")+`</div>`;
 }
 if(r.kw.length){
  h+=`<div class="card"><div class="ntier" style="margin-top:0">🔑 كلمات مفتاحية · Keywords (${r.kw.length})</div>`+r.kw.map(x=>`<div class="nterm"><b>${x.t}</b> - ${x.e}${x.a?`<span class="ar">${x.a}</span>`:""}</div>`).join("")+`</div>`;
 }
 if(r.focus.length){
  h+=`<div class="card"><div class="ntier" style="margin-top:0">📝 كلمات بتتكرر في أسئلة المحاضرة · Words the questions keep using</div><div class="chips" style="margin-top:6px">`+r.focus.map(x=>`<span class="chip" style="cursor:default">${x.w} <small>×${x.n}</small></span>`).join("")+`</div></div>`;
 }
 return h;
}


/* hook the new tab into the app without touching the main file */
(function(){
 const _th=tabsHtml;
 tabsHtml=function(sid){
  const h=_th(sid);
  const k="onclick=\"setTab('notes')\"";
  const i=h.indexOf(k);
  if(i<0)return h;
  const e=h.indexOf("</button>",i)+9;
  return h.slice(0,e)+`<button class="${tab==="sc"?"on":""}" onclick="setTab('sc')">⚡ اختصارات</button>`+h.slice(e);
 };
 const _pg=prog;
 prog=function(sid){return tab==="sc"?shortcuts(sid):_pg(sid)};
})();
