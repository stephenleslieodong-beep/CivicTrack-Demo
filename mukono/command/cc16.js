/* Mission 86 hub, v20: end-of-quarter digest.
   Mission 86 keeps its attention for the bigger questions. At the end of each quarter it sees totals: how much of each
   NDP IV cluster leaders checked, and where idle facilities stand. Every number has "see 5 examples": different scenarios
   behind the figure, for when the team wants to look deeper. Single cases reach Mission 86 only when they stay stuck. */
function q20(){const q=fyQ(),all=[...REG,...(D.regOwn||[]).filter(x=>x.council===REG_COUNCIL)],rc=D.regChecks||{};
  const cl=CL4.map(()=>({tot:0,chk:0,ex:[]}));
  all.forEach(it=>{const P=assetProg(it),c=cl[P.ci];c.tot++;const h=(rc[it.id]||[]).find(x=>inQ(x.ts,q));if(h){c.chk++;if(c.ex.length<12)c.ex.push({n:it.n,sub:subName(it.sub)||'',st:h.status,txt:(h.txt||'').slice(0,160),by:h.by||''})}});
  const L=(D.idle||[]),byStage=[0,0,0,0,0];L.filter(c=>c.stage<=5).forEach(c=>byStage[c.stage-1]++);
  const ex=L.slice(0,20).map(c=>({n:c.n,sub:subName(c.sub)||'',stage:c.stage,why:(c.why||[]).map(i=>IDLE_WHY[i]),fail:c.failNote||'',fix:(c.fix||[]).map(i=>IDLE_FIX[i]),prop:c.owcProp||'',m86:idleNeedsM86(c),pn:c.pn||''}));
  return {q:q?q.label:'',cl,idle:{open:L.filter(c=>c.stage<=5).length,closed:L.filter(c=>c.stage>5&&inQ(c.uts,q)).length,byStage,m86:L.filter(idleNeedsM86).length,newQ:L.filter(c=>inQ(c.ts,q)).length,ex}}}
const _cs16=councilSummary;councilSummary=function(){const s=_cs16();try{s.q20=q20()}catch(e){}s.v20=1;return s};
(function(){try{COUNCILS.forEach(c=>{const s=getSummary(c.id);if(s&&!s.v20&&c.id!==CID)localStorage.removeItem(SUMKEY(c.id))})}catch(e){}})();
if(typeof SUMMARY_MODE!=='undefined'&&SUMMARY_MODE){try{storeSummary()}catch(e){}}
// pick up to five examples that differ from each other (different council, status or reason first)
function five(list,key){const out=[],seen=new Set();list.forEach(x=>{const k=key(x);if(out.length<5&&!seen.has(k)){seen.add(k);out.push(x)}});list.forEach(x=>{if(out.length<5&&!out.includes(x))out.push(x)});return out}
function exBox(items,fmt){if(!items.length)return '<span class="xs mut">no examples yet</span>';return `<details><summary class="xs" style="cursor:pointer;color:var(--info)">See ${items.length} example${items.length>1?'s':''}</summary><ul class="xs" style="margin:6px 0 0;padding-left:16px">${items.map(x=>'<li style="margin:4px 0">'+fmt(x)+'</li>').join('')}</ul></details>`}
function digest(cs){const S=cs.map(c=>({c,s:(c.id===CID?councilSummary():getSummary(c.id))||{}})).filter(x=>x.s.q20);if(!S.length)return '';
  const q=S[0].s.q20.q,cl=CL4.map((c,i)=>{let tot=0,chk=0,ex=[];S.forEach(({c:co,s})=>{const x=s.q20.cl[i];tot+=x.tot;chk+=x.chk;ex.push(...x.ex.map(e=>({...e,co:CNAME(co.short||co.n)})))});return {c,tot,chk,ex}});
  const I={open:0,closed:0,m86:0,newQ:0,byStage:[0,0,0,0,0],ex:[]};S.forEach(({c:co,s})=>{const x=s.q20.idle;I.open+=x.open;I.closed+=x.closed;I.m86+=x.m86;I.newQ+=x.newQ;x.byStage.forEach((n,k)=>I.byStage[k]+=n);I.ex.push(...x.ex.map(e=>({...e,co:CNAME(co.short||co.n)})))});
  const pct=(a,b)=>b?Math.round(a/b*100)+'%':'—',fmtC=e=>`<b>${esc(e.n)}</b>, ${esc(e.sub?e.sub+', ':'')}${esc(e.co)}: ${esc(e.st)}${e.txt?'. '+esc(e.txt):''}`,
    fmtI=e=>`<b>${esc(e.n)}</b>, ${esc(e.co)}: stage ${Math.min(e.stage,5)} (${esc((IDLE_ST[Math.min(e.stage,5)-1]||[''])[0])}). ${e.why.length?'Idle because: '+esc(e.why.join('; '))+'. ':''}${e.fail?'First failed: '+esc(e.fail)+'. ':''}${e.fix.length?'Agreed: '+esc(e.fix.join('; '))+'. ':''}${e.prop?'OWC proposal: '+esc(e.prop):''}`;
  return `<div class="card"><h3 style="margin:0">End-of-quarter digest · ${esc(q)}</h3><p class="xs mut" style="margin:2px 0 8px">Totals for ${S.length} council${S.length>1?'s':''}. Each number has examples behind it, for when you want to look deeper. Single cases come here only when they stay stuck.</p>
   <table class="sm" style="width:100%"><tr><th style="text-align:left">Assets checked this quarter</th><th>Assets</th><th>Checked</th><th>Share</th><th style="text-align:left">Behind the number</th></tr>
   ${cl.map(r=>`<tr><td>${r.c[2]} ${esc(r.c[0])}</td><td class="n">${r.tot}</td><td class="n">${r.chk}</td><td class="n">${pct(r.chk,r.tot)}</td><td>${exBox(five(r.ex,e=>e.co+e.st),fmtC)}</td></tr>`).join('')}</table>
   <table class="sm" style="width:100%;margin-top:10px"><tr><th style="text-align:left">Facilities built but idle</th><th>Number</th><th style="text-align:left">Behind the number</th></tr>
   <tr><td>Open cases (found this quarter: ${I.newQ})</td><td class="n">${I.open}</td><td>${exBox(five(I.ex.filter(e=>e.stage<=5),e=>e.co+(e.why[0]||'')),fmtI)}</td></tr>
   ${IDLE_ST.map((st,k)=>`<tr><td style="padding-left:18px">Stage ${k+1}: ${esc(st[0])}</td><td class="n">${I.byStage[k]}</td><td>${exBox(five(I.ex.filter(e=>e.stage===k+1),e=>e.co+(e.why[0]||'')),fmtI)}</td></tr>`).join('')}
   <tr><td>Back to serving people this quarter</td><td class="n">${I.closed}</td><td>${exBox(five(I.ex.filter(e=>e.stage>5),e=>e.co),fmtI)}</td></tr>
   <tr><td><b>Stuck: may need a Mission 86 decision</b><div class="xs mut">OWC proposed a solution more than 60 days ago and it is not back in use</div></td><td class="n"><b>${I.m86}</b></td><td>${exBox(five(I.ex.filter(e=>e.m86),e=>e.co),fmtI)}</td></tr></table>
   <p class="xs mut" style="margin:6px 0 0">OWC leads idle-facility follow-up with local leaders. Quarters follow the government financial year (July to June).</p></div>`}
const _nat16=SECTIONS.national;SECTIONS.national=function(){const h=_nat16(),d=digest(natRows().map(r=>r.c));const a=h.indexOf('<div class="card"><h3 style="margin:0">NDP IV in the field');return a>0?h.slice(0,a)+d+h.slice(a):h+d};
const _ov16=SECTIONS.overview;SECTIONS.overview=function(){const c=COUNCILS.find(x=>x.id===CID);return _ov16()+(c?digest([c]):'')};

// ---------- computer sign-in: a welcome panel beside the steps ----------
function hubHero(){if(document.body.classList.contains('m'))return;const root=document.getElementById('root');if(!root||!root.querySelector(':scope > .login')||root.querySelector('.hhero'))return;
  const h=document.createElement('div');h.className='hhero';
  h.innerHTML=`<div class="hb"><img src="../logo.svg" alt=""><h1>Mission 86</h1></div>
   <p class="tag">Guided by the historic mission of socio-economic transformation, household by household.</p>
   <ul><li><span class="i">📊</span><span><b>One picture of the country.</b> Indicators by council, region and NDP IV programme, from leaders' checks and reports.</span></li>
   <li><span class="i">🧭</span><span><b>Each council on its own journey.</b> Progress toward its own targets against the time gone in the plan; no league tables.</span></li>
   <li><span class="i">🗂️</span><span><b>Totals each quarter, examples on demand.</b> A short digest, with real cases behind every number when you want to look deeper.</span></li>
   <li><span class="i">🤝</span><span><b>Follow-up through the right offices.</b> Requests, referrals and coordination, within each office's mandate.</span></li></ul>
   <div class="foot">Working demo · 13 councils · sample data · Ordel</div>`;
  const l=root.querySelector(':scope > .login');root.insertBefore(h,l)}
new MutationObserver(()=>{try{hubHero()}catch(e){}}).observe(document.getElementById('root')||document.body,{childList:true});

render();
try{hubHero()}catch(e){}
