/* CivicTrack field app · part 10: My Responsibilities, and "your part" on every screen. Loaded last. */
const RORDER=['lead','support','monitor','report','view'];
const SHEET_AREA=[[/^revplan/,'rev'],[/^(budget|bq:|q1lim)/,'budget'],[/^(assets|asset:)/,'assets'],[/^(proj:|alert:)/,'proj'],[/^(contacts|ct:|onote|onv:)/,'staff'],[/^(tools|opp:)/,'mobil']];
const areaOf=key=>(SHEET_AREA.find(([re])=>re.test(key))||[])[1];
const RSHORT={uw:'Local Governments Act, Cap. 243',cab:'Cabinet Handbook (2012)',cc:'Constitutional Court (2011)',par:'Constitution, Art. 79',demo:'Demo assignment, to be confirmed'};
const srcLine=(k,pg)=>RSRC[k]?`<div class="exsrc">📄 ${esc(RSHORT[k])}${pg?', '+esc(pg):''}</div>`:'';
function openBtn(a){const o=RAREAS[a].open;if(!o)return '';if(o.startsWith('tab:'))return `<button class="btn ghost sm" data-a="tab" data-v="${o.slice(4)}">Open</button>`;
  if(o==='revplan'&&!['lc3','lc5','rdc','mp'].includes(role()))return '';if(o==='budget'&&!['mp','lc5','rdc','lc3'].includes(role()))return '';return `<button class="btn ghost sm" data-a="open" data-v="${o}">Open</button>`}
function respSheet(){const r=role(),rows=Object.keys(RAREAS).map(a=>[a,respFor(r,a)]);
  return `<div class="card sm">What CivicTrack asks of you follows your office. Where another office is responsible, you can see the work and report what you notice, but you are not asked to do it.</div>
  <div class="rlegend">${RORDER.map(l=>`<span class="chip ${RLEVEL[l][2]}">${RLEVEL[l][3]} ${RLEVEL[l][0]}</span>`).join(' ')}</div>
  ${RORDER.map(l=>{const it=rows.filter(([,v])=>v[0]===l);if(!it.length)return '';return `<div class="sec">${RLEVEL[l][3]} ${RLEVEL[l][0]} · <span class="mut" style="font-weight:600;text-transform:none;letter-spacing:0">${RLEVEL[l][1]}</span></div><div class="card" style="padding:4px 12px">${it.map(([a,v])=>`<div class="rrow"><div class="grow"><div class="sm" style="font-weight:800">${esc(RAREAS[a].n)}</div>${v[1]?`<div class="sm">${esc(v[1])}</div>`:''}${srcLine(v[2],v[3])}</div>${openBtn(a)}</div>`).join('')}</div>`}).join('')}
  <details class="card xs"><summary style="font-weight:800;cursor:pointer">Sources</summary>${Object.keys(RSRC).map(k=>`<div style="margin-top:6px">📄 ${esc(RSRC[k][0])}${RSRC[k][1]?` · <a href="${RSRC[k][1]}" target="_blank" rel="noopener">${RSRC[k][1].replace(/^https?:\/\//,'').split('/')[0]}</a>`:''}</div>`).join('')}<div class="mut" style="margin-top:6px">These are plain summaries of official role descriptions. Lines marked as a demo assignment should be confirmed before real use.</div></details>`}

const _sh10=sheetHTML;
sheetHTML=function(key){
  if(key==='resp')return `<div class="sheet" data-key="resp"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>My Responsibilities</h2></div><div class="sh-body">${respSheet()}</div></div>`;
  let h=_sh10(key);if(!S.user||!h)return h;
  if(key==='myrole')h=h.replace(/<div class="sh-body">/,'<div class="sh-body"><button class="btn y" style="width:100%;margin-bottom:10px" data-a="open" data-v="resp">🧭 My Responsibilities: what you lead, support, monitor and report</button>');
  const a=areaOf(key);if(!a)return h;const v=respFor(role(),a),L=RLEVEL[v[0]];
  const bar=`<div class="yourpart lvl-${v[0]}"><span class="chip ${L[2]}">${L[3]} Your part: ${L[0]}</span> <span class="sm">${esc(v[1]||L[1])}</span> <button class="linkbtn xs" data-a="open" data-v="resp">All my responsibilities</button></div>`;
  h=h.replace(/<div class="sh-body([^"]*)">/,`<div class="sh-body$1">${bar}`);
  // View-only: show the facts, not a form to act
  if(v[0]==='view'&&a==='assets')h=h.replace(/<div class="card"><b class="sm">Report what you see<\/b>[\s\S]*?Send Status<\/button><\/div>/,'<div class="card sm mut">You can see this facility\'s record. The custodian office and local leaders report on it.</div>');
  return h};

// ---------- Budget Follow-up: what government plans to spend in Mukono, by kind of money ----------
function lgbBlock(){const T=LGB.total,pc=v=>Math.round(v/T*1000)/10,dev=LGB.split[2][1]+LGB.split[3][1],rest=dev-LGB.big.amt;
  const L=LGB27,P=L.perf;
  const y27=`<div class="sec">This Year · FY2026/27</div><div class="card"><div class="row"><b class="grow">${ugxK(L.total)} proposed</b><span class="chip c-demo">Plan · not fully funded</span></div><div class="xs mut">${esc(L.stage)}</div>
   ${L.bySource.map(([n,v])=>`<div class="brow"><span class="grow sm">${esc(n)}</span><b class="sm">${ugxK(v)}</b><span class="xs mut" style="width:46px;text-align:right">${Math.round(v/L.total*1000)/10}%</span></div>`).join('')}
   <div class="sm" style="margin-top:6px"><b>Named in the plan:</b> ${L.named.map(esc).join(' · ')}</div>
   <div class="why" style="margin-top:8px">⚠️ <b>Not all of this money is guaranteed.</b> More than 90% depends on central government. ${ugxK(L.bySource[2][1])} of "other government transfers" is mostly the World Bank-funded Greater Kampala (GKMA) roads (Ntenjeru–Bule, Kigombya–Seeta), and the ${ugxK(L.bySource[3][1])} of external financing is expected, not confirmed. The Budget Speech lists <b>${ugxK(L.speech.amt)}</b> for Mukono, about ${ugxK(L.total-L.speech.amt)} less than the plan, and the CAO cited <b>UGX 193bn</b> at the May 2026 handover. Treat the plan as what the district hopes to receive, not what is funded.</div>
   <div class="xs mut" style="margin-top:6px">The split into wages, running costs and development for FY2026/27 is not yet published; the figures below are from the last approved budget (FY2025/26). The district put last year's shortfall down to delays in releases from central government agencies and other institutions.</div>
   <div class="sm" style="margin-top:6px">Last year by ${esc(P.asOf)}: ${ugxK(P.recv)} of ${ugxK(P.plan)} received (${Math.round(P.recv/P.plan*100)}%). Local revenue ${ugxK(P.lrRecv)} of ${ugxK(P.lrPlan)} (${Math.round(P.lrRecv/P.lrPlan*100)}%).</div>
   <div class="src">📄 ${L.src[1]?`<a href="${L.src[1]}" target="_blank" rel="noopener">${esc(L.src[0])}</a>`:esc(L.src[0])} · <a href="${L.speech.src[1]}" target="_blank" rel="noopener">${esc(L.speech.src[0])}</a></div></div>`;
  return y27+`<div class="sec">Last Approved Budget · FY${LGB.fy}</div><div class="card">
   <div class="row"><b class="grow">${ugxK(T)} approved</b><span class="xs mut">Vote ${esc(LGB.vote)}</span></div>
   <div class="stackbar" role="img" aria-label="Budget split">${LGB.split.map(([n,v,c])=>`<i style="width:${pc(v)}%;background:${c}" title="${esc(n)}"></i>`).join('')}</div>
   ${LGB.split.map(([n,v,c])=>`<div class="brow"><span class="dot" style="background:${c}"></span><span class="grow sm">${esc(n)}</span><b class="sm">${ugxK(v)}</b><span class="xs mut" style="width:46px;text-align:right">${pc(v)}%</span></div>`).join('')}
   <div class="why" style="margin-top:10px">⚠️ <b>Read the development figure carefully.</b> ${ugxK(LGB.big.amt)} of the ${ugxK(dev)} development money (${Math.round(LGB.big.amt/dev*100)}%) is one programme, the ${esc(LGB.big.n)}, mostly roads. All other development spending comes to about <b>${ugxK(rest)}</b>.</div>
   <details style="margin-top:8px"><summary class="sm" style="font-weight:800;cursor:pointer">What the ${esc(LGB.big.n.split(' (')[0])} money pays for</summary>${LGB.big.items.map(([n,v])=>`<div class="brow"><span class="grow sm">${esc(n)}</span><b class="sm">${ugxK(v)}</b></div>`).join('')}</details></div>
  <div class="sec">Money Linked to ATMS and Enablers</div><div class="card" style="padding:4px 12px">${LGB.atms.map(([L,n,v,note])=>`<div class="brow"><span class="chip" style="background:${L==='E'?'var(--n-50)':ATMS[L].c+'22'};min-width:24px;text-align:center">${L}</span><div class="grow"><div class="sm">${esc(n)}</div>${note?`<div class="xs mut">${esc(note)}</div>`:''}</div><b class="sm">${ugxK(v)}</b></div>`).join('')}
   <div class="sm" style="margin:8px 0">Tourism has no development money in the district budget, although NDP IV names the Kasuulo eco-tourism project in Mukono. These are questions to raise during the budget framework paper and budget conference period.</div></div>
  <div class="sec">Where the Money Comes From</div><div class="card" style="padding:4px 12px">${LGB.bySource.map(([n,v])=>`<div class="brow"><span class="grow sm">${esc(n)}</span><b class="sm">${ugxK(v)}</b><span class="xs mut" style="width:46px;text-align:right">${pc(v)}%</span></div>`).join('')}
   <div class="xs mut" style="margin:6px 0">Locally raised revenue is ${pc(LGB.bySource[0][1])}% of the budget. This quarter (Q1 FY2026/27) the district's release has <b>no development money</b>: ${ugxK(Q1LIM.district.wage/1000)} of ${ugxK(Q1LIM.district.total/1000)} is wages.</div></div>
  <div class="src">📄 ${esc(LGB.src[0])} · <a href="${LGB.src[1]}" target="_blank" rel="noopener">mukono.go.ug</a>. FY2026/27 approved estimates not yet loaded. Municipal Council (Vote 724) shown separately when added.</div>`}
const _sh10b=sheetHTML;
sheetHTML=function(key){let h=_sh10b(key);if(key!=='budget'||!h)return h;const i=h.indexOf('<div class="sec">How Mukono');return i<0?h:h.slice(0,i)+lgbBlock()+h.slice(i)};


// ---------- LC1 and LC2: a simpler home and fewer tiles at first ----------
const SIMPLE=()=>['lc1','lc2'].includes(role());
function todayCard(){const T=threads(),todo=T.filter(t=>!t.st.done),top=todo[0],mine=allReports(D).filter(r=>inScope(r.sub)&&Date.now()-r.ts<30*864e5).length;
  return `<div class="today"><div class="xs today-h">TODAY · ${esc(S.user.area.split(',')[0])}</div>
   <button class="today-row" ${top?`data-a="thr" data-v="${esc(top.key)}"`:'data-a="mf" data-v="all"'}><span class="tq">⭐</span><span class="grow"><b>What is important now</b><br><span class="sm">${top?esc(top.title):'Nothing urgent. Well done.'}</span></span><span class="go">›</span></button>
   <button class="today-row" data-a="mf" data-v="todo"><span class="tq">✅</span><span class="grow"><b>What I am expected to do</b><br><span class="sm">${todo.length?`${todo.length} thing${todo.length===1?'':'s'} to do`:'All done'}</span></span><span class="go">›</span></button>
   <button class="today-row" data-a="tab" data-v="4"><span class="tq">📍</span><span class="grow"><b>What is happening in my area</b><br><span class="sm">${mine} report${mine===1?'':'s'} in the last 30 days</span></span><span class="go">›</span></button>
   <div class="today-2"><button class="btn y" data-a="newReport" data-v="issue">📷 Report progress or a problem</button><button class="btn ghost" data-a="open" data-v="resp">🧭 Guidance: my role</button></div></div>`}
const _mv10=messagesView;messagesView=function(){const h=_mv10();return S.user&&SIMPLE()&&!WEB&&(V.mf||'all')!=='done'?todayCard()+h:h};
const SIMPLE_KEEP={ATMS:{lc1:['resp','eng:A','eng:T','eng:M','eng:S','Village Data'],lc2:['resp','eng:A','eng:T','eng:M','eng:S','eng:E','Village Data','My Commitments']},'NDP IV':{lc1:['In Your Area','Funded This Year','NDP IV at a Glance','assets'],lc2:['In Your Area','Funded This Year','Committed in NDP IV','NDP IV at a Glance','assets','Budget Follow-up']},Money:{lc1:['Weekly Revenue Check-ins','Salaries & Attendance Checks','Spending on the Ground'],lc2:['Weekly Revenue Check-ins','Salaries & Attendance Checks','Spending on the Ground','Money In & Out']}};
const _bf10=blocksFor;blocksFor=function(tab){let B=_bf10(tab);const n=tabList()[tab]?.n;if(!S.user||!SIMPLE()||!SIMPLE_KEEP[n])return B;
  if(n==='ATMS'&&!B.some(b=>b.key==='resp'))B=[{key:'resp',ic:'🧭',t:'My Responsibilities',sub:'What you lead, support and report'},...B];
  V.more=V.more||{};if(V.more[tab])return B;
  const keep=SIMPLE_KEEP[n][role()],hit=b=>keep.findIndex(k=>b.key===k||b.t.startsWith(k)),first=B.filter(b=>hit(b)>=0).sort((a,b)=>hit(a)-hit(b)),rest=B.filter(b=>hit(b)<0);
  return rest.length?[...first,{key:'more:'+tab,ic:'➕',t:`More (${rest.length})`,sub:'Fuller tools, also used by sub-county and district leaders'}]:first};
document.addEventListener('click',e=>{const b=e.target.closest('[data-v^="more:"]');if(!b)return;e.preventDefault();e.stopPropagation();V.more=V.more||{};V.more[+b.dataset.v.slice(5)]=true;if(WEB&&typeof refreshLeft==='function'){refreshLeft();refreshHome()}else render()},true);


// ---------- Projects: only two kinds — funded this year, and committed in NDP IV ----------
function projCats(pjs,ids){const nd=NDP_MUKONO;
  return `<div class="sec">Funded This Year · FY2026/27</div><div class="card" style="padding:2px 12px">${pjs.map(projRow).join('')||'<p class="sm mut">None recorded in your area.</p>'}<div class="xs mut" style="margin:6px 0">${PROJ_CAT.fy[1]}. Sources: district budget FY2025/26 and FY2026/27 plan; Pearl Insights development tracker; NPA.</div></div>
  <div class="sec">Committed in NDP IV</div><div class="card" style="padding:2px 12px">${nd.map(p=>`<button class="list-item" data-a="open" data-v="ndpp:${p.id}"><div class="av soft">📘</div><div class="grow"><div class="t1">${esc(p.n)}</div><div class="t2 wrap">${esc(p.mda)} · ${esc(p.cost)} · ${esc(p.status)}</div></div><span class="chip c-demo">Not yet funded</span></button>`).join('')||'<p class="sm mut">None named for your area.</p>'}<div class="xs mut" style="margin:6px 0">${PROJ_CAT.ndp[1]}. MPs and district leaders can ask when funding starts.</div></div>`}
if(typeof TILE_IC!=='undefined'){TILE_IC['Funded This Year · FY2026/27']='💰';TILE_IC['Committed in NDP IV']='📘'}
const _sh10c=sheetHTML;
sheetHTML=function(key){if(!key.startsWith('ndpp:'))return _sh10c(key);const p=NDP_MUKONO.find(x=>x.id===key.slice(5));if(!p)return '';
  const src=p.src[1]?SRC[p.src[0]](p.src[1]):SRC[p.src[0]],canAsk=['mp','lc5','rdc','lc3'].includes(role()),q=D.budgetQs.filter(x=>x.pid===p.id);
  return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>Committed in NDP IV</h2></div><div class="sh-body">
   <div class="card" style="border-left:5px solid var(--y)"><span class="chip c-demo">Not yet funded</span><h3 style="margin-top:8px">${esc(p.n)}</h3><table class="sm" style="width:100%;margin-top:6px">${[['Where',subName(p.sub)],['Responsible',p.mda],['Cost',p.cost],['Period',p.period],['Stage',p.status],['How',p.mode],['Programme',(PROG[p.prog]||{}).n||'']].map(([a,b])=>`<tr><td class="mut" style="padding:3px 8px 3px 0">${a}</td><td><b>${esc(b)}</b></td></tr>`).join('')}</table><div class="src">📄 ${esc(src[0])}</div></div>
   ${q.length?`<div class="card sm">${q.map(x=>`✓ Asked ${esc(x.to)} (${esc(x.how)}), ${timeLbl(x.ts)}${x.ans?`: <b>${esc(x.ans)}</b>`:' · waiting for an answer'}`).join('<br>')}</div>`:''}
   ${canAsk?`<button class="btn y" style="width:100%" data-a="open" data-v="bq:${p.id}">Ask When Funding Starts</button>`:`<div class="card sm mut">Your MP and district leaders follow up on funding. You can report what you see on the ground.</div>`}</div></div>`};

// Menu: My Responsibilities first
document.addEventListener('click',e=>{if(!e.target.closest('[data-a="menu"]'))return;setTimeout(()=>{const m=document.querySelector('.menu');if(m&&!m.querySelector('[data-v="resp"]'))m.insertAdjacentHTML('afterbegin','<button data-a="open" data-v="resp">🧭 My Responsibilities</button>')},0)});

