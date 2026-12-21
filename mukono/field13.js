/* CivicTrack field app · part 13: Money tailored by role.
   Same data for everyone; each office sees its own first three tiles, the rest under More. Loaded last. */
const PDM_RULE={amt:100,tranche:50,src:'Ministry of Finance media briefing on PDM SACCO capitalisation, FY2025/26'};
const parishesIn=subs=>subs.reduce((a,s)=>a+Object.keys((VILLAGES||{})[s]||{}).length,0);
const MONEY_ORDER={
 lc1:['moneyArea','Weekly Revenue Check-ins','Salaries & Attendance Checks'],
 lc2:['moneyArea','Weekly Revenue Check-ins','Salaries & Attendance Checks'],
 lc3:['My Revenue Plan','moneyArea','Weekly Revenue Check-ins'],
 lc5:['Money In & Out','Last Full Year','Revenue Plans'],
 mp:['lgplan',"This Quarter's Limits",'budget'],
 rdc:['watch','Money In & Out','Spending on the Ground'],
 owc:['inputs','moneyArea','Spending on the Ground'],
 cimic:['verifyPay','Spending on the Ground','Salaries & Attendance Checks']};
const MONEY_NEW={
 moneyArea:{key:'moneyArea',ic:'📍',t:'Money in My Area',sub:'Funded projects and the PDM parish fund'},
 lgplan:{key:'lgplan',ic:'🏛️',t:'What Mukono Plans to Spend',sub:'Wages, running costs, development'},
 budget:{key:'budget',ic:'📘',t:'When NDP IV Projects Get Funded',sub:'Ask and follow up'},
 watch:{key:'watch',ic:'🔎',t:'Idle Funds and Unseen Work',sub:'Money released, little to show yet'},
 inputs:{key:'inputs',ic:'🌱',t:'Inputs and Farm Support',sub:'Farm visits and seedling survival'},
 verifyPay:{key:'verifyPay',ic:'✅',t:'Payments to Verify',sub:'Check paid work on the ground'}};
if(typeof SIMPLE_KEEP!=='undefined')delete SIMPLE_KEEP.Money;

const _bf13=blocksFor;blocksFor=function(tab){let B=_bf13(tab);if(!S.user||tabList()[tab]?.n!=='Money')return B;const order=MONEY_ORDER[role()];if(!order)return B;
  B=B.filter(b=>!String(b.key).startsWith('more:'));
  const used=new Set(),first=[];
  order.forEach(k=>{const hit=B.find(b=>!used.has(b)&&(b.key===k||String(b.t).startsWith(k)));if(hit){used.add(hit);first.push(hit)}else if(MONEY_NEW[k])first.push(MONEY_NEW[k])});
  const extras=Object.values(MONEY_NEW).filter(n=>!first.includes(n)&&['moneyArea','lgplan','watch'].includes(n.key)&&!(n.key==='lgplan'&&['lc1','lc2'].includes(role())));
  const rest=[...B.filter(b=>!used.has(b)),...extras];
  V.more=V.more||{};return V.more[tab]?[...first,...rest]:(rest.length?[...first,{key:'more:'+tab,ic:'➕',t:`More (${rest.length})`,sub:'Other money information'}]:first)};

const mSheet=(key,title,body)=>`<div class="sheet" data-key="${key}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${title}</h2></div><div class="sh-body">${body}</div></div>`;
const yourPart=a=>{const v=respFor(role(),a),L=RLEVEL[v[0]];return `<div class="yourpart lvl-${v[0]}"><span class="chip ${L[2]}">${L[3]} Your part: ${L[0]}</span> <span class="sm">${esc(v[1]||L[1])}</span></div>`};

function moneyArea(){const subs=scope(),np=['lc1','lc2'].includes(role())?1:parishesIn(subs),pj=PROJECTS.filter(p=>subs.includes(p.sub)),dist=PROJECTS.filter(p=>p.sub==='district');
  return `${yourPart('proj')}
  <div class="sec">Parish Development Model Fund</div><div class="card"><div class="row"><b class="grow">UGX ${PDM_RULE.amt}m a parish each year</b><span class="chip c-real">REAL · national rule</span></div>
   <div class="sm" style="margin-top:4px">Released in two tranches of UGX ${PDM_RULE.tranche}m, lent through the parish PDM SACCO to enterprise groups.</div>
   <div class="brow" style="margin-top:8px"><span class="grow sm">${np===1?'Your parish':`${np} parishes in your area`}</span><b class="sm">UGX ${np*PDM_RULE.amt>=1000?(np*PDM_RULE.amt/1000).toFixed(1)+'bn':np*PDM_RULE.amt+'m'} a year</b><span class="chip c-demo">ESTIMATE</span></div>
   <div class="xs mut">Estimate assumes every PDM SACCO in your area is verified and receives both tranches. Ask the Parish Chief what actually arrived.</div>
   <div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="open" data-v="opp:pdm">How households access PDM</button><button class="btn ghost sm" data-a="newReport" data-v="issue">📷 Report a PDM problem</button></div>
   <div class="exsrc">📄 ${esc(PDM_RULE.src)}</div></div>
  <div class="sec">Funded Projects in Your Area</div><div class="card" style="padding:2px 12px">${pj.length?pj.map(projRow).join(''):`<p class="sm mut" style="margin:10px 0">No funded project is recorded in your area this year. District-wide projects:</p>${dist.map(projRow).join('')||''}`}</div>
  <div class="card sm">Paid but not visible on the ground? Open the project and report what you see. Your photo is compared with what was paid.</div>`}

function watchSheet(){const late=PROJECTS.filter(p=>['delayed','stalled','idle'].includes(p.status)),unseen=PROJECTS.filter(p=>(p.paid||0)>0&&!allReports(D).some(r=>r.pj===p.id)),disp=allReports(D).filter(r=>D.verif[r.id]==='bad'),idle=ASSETS.map(a=>assetView(D,a)).filter(a=>!['Functional','Under construction'].includes(a.status));
  const um=v=>v>=1000?`UGX ${(v/1000).toFixed(2)}bn`:`UGX ${Math.round(v)}m`;
  return `${yourPart('proj')}
  <div class="sec">Money Released, Work Late or Not Started · ${late.length} projects</div><div class="card" style="padding:2px 12px">${late.map(projRow).join('')||'<p class="sm mut" style="margin:10px 0">None flagged.</p>'}</div>
  <div class="sec">Paid, but Nobody Has Reported Seeing It · ${unseen.length} projects</div><div class="card" style="padding:2px 12px">${unseen.map(p=>`<div class="brow"><span class="grow sm">${esc(p.n)}</span><b class="sm">${um(p.paid)} paid</b></div>`).join('')||'<p class="sm mut" style="margin:10px 0">Every paid project has at least one report.</p>'}<div class="xs mut" style="margin:6px 0">No report does not mean no work: it means nobody has checked yet. Ask leaders or CIMIC to verify.</div></div>
  <div class="sec">Disputed Reports · ${disp.length} reports</div><div class="card sm">${disp.length?disp.map(r=>esc(r.t||r.k)).join('<br>'):'None disputed.'}</div>
  <div class="sec">Facilities Idle, Broken or Under-used · ${idle.length} assets</div><div class="card" style="padding:2px 12px">${idle.map(a=>`<button class="list-item" data-a="open" data-v="asset:${a.id}"><div class="av soft">🏗️</div><div class="grow"><div class="t1">${esc(a.n)}</div><div class="t2">${esc(a.status)} · ${esc(a.funder||'')}</div></div></button>`).join('')}</div>`}

function inputsSheet(){const subs=scope(),fv=allReports(D).filter(r=>r.k==='farm'&&subs.includes(r.sub)),sd=allDirectives(D).find(d=>/seedling survival/i.test(d.short||d.title)),f=sd?dirFunnel(D,sd):null;
  return `${yourPart('mobil')}
  <div class="card sm"><span class="chip c-demo">DEMO</span> OWC's records of inputs supplied (seedlings, heifers, tools) are not connected in this demo. Once they are, this shows the value delivered in each parish next to what survives and produces.</div>
  ${f?`<div class="sec">Seedling Survival Check</div><div class="card"><div class="stat"><div><b>${f.total}</b><span class="xs mut">officers asked</span></div><div><b>${f.reported}</b><span class="xs mut">officers reported</span></div><div><b>${f.met}</b><span class="xs mut">met target</span></div></div><button class="btn ghost sm" style="margin-top:8px" data-a="open" data-v="dir:${sd.id}">Open the priority action</button></div>`:''}
  <div class="sec">Farm Visits in Your Area · ${fv.length} visits</div><div class="card sm">${fv.length?fv.slice(0,8).map(r=>`${esc(r.t||'Farm visit')} · ${timeLbl(r.ts)}`).join('<br>'):'No farm visits reported yet.'}<div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="newReport" data-v="farm">🌾 Record a farm visit</button></div></div>
  <div class="card sm">Match inputs to the PDM enterprise groups in each parish, so seedlings and loans support the same households. <button class="linkbtn" data-a="open" data-v="opp:pdm">About PDM</button></div>`}

function verifySheet(){const pj=PROJECTS.filter(p=>(p.paid||0)>0),um=v=>v>=1000?`UGX ${(v/1000).toFixed(2)}bn`:`UGX ${Math.round(v)}m`;
  return `${yourPart('proj')}
  <div class="card sm">These projects have been paid for. Visit, take a photo in CivicTrack and report what you find. A report from a second source turns a claim into verified evidence.</div>
  <div class="card" style="padding:2px 12px">${pj.map(p=>{const n=allReports(D).filter(r=>r.pj===p.id).length;return `<div class="rrow"><div class="grow"><div class="sm" style="font-weight:800">${esc(p.n)}</div><div class="xs mut">${um(p.paid)} paid · ${n} report${n===1?'':'s'} so far</div></div><button class="btn y sm" data-a="newReport" data-v="project:${p.id}">📷 Verify</button></div>`}).join('')}</div>`}

const _sh13=sheetHTML;
sheetHTML=function(key){
  if(key==='moneyArea')return mSheet(key,'Money in My Area',moneyArea());
  if(key==='lgplan')return mSheet(key,'What Mukono Plans to Spend',`${yourPart('budget')}${lgbBlock()}<button class="btn ghost" style="width:100%;margin-top:10px" data-a="open" data-v="budget">📘 When NDP IV projects get funded</button>`);
  if(key==='watch')return mSheet(key,'Idle Funds and Unseen Work',watchSheet());
  if(key==='inputs')return mSheet(key,'Inputs and Farm Support',inputsSheet());
  if(key==='verifyPay')return mSheet(key,'Payments to Verify',verifySheet());
  let h=_sh13(key);
  // Budget Follow-up now points to the spending view instead of repeating it
  if(key==='budget'&&h&&typeof lgbBlock==='function'){const blk=lgbBlock();if(h.includes(blk))h=h.replace(blk,`<button class="card" style="width:100%;text-align:left" data-a="open" data-v="lgplan"><b class="sm">🏛️ What Mukono plans to spend</b><div class="xs mut">Wages, running costs and development, FY2026/27 plan and FY2025/26 budget · in Money</div></button>`)}
  return h};
if(typeof TILE_IC!=='undefined')Object.values(MONEY_NEW).forEach(n=>TILE_IC[n.t]=n.ic);
render();
